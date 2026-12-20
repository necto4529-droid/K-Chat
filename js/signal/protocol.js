// K-Chat client adapter for @getmaapp/signal-wasm 0.109.1.
// WebCrypto here protects local records. The messaging protocol runs in libsignal.
import * as S from './signal_wasm.js?v=8.0.0';
const utf=new TextEncoder(),dec=new TextDecoder('utf-8',{fatal:true});
const bytes=x=>utf.encode(JSON.stringify(x));
const b64=a=>{let s='';for(let i=0;i<a.length;i+=16384)s+=String.fromCharCode(...a.subarray(i,i+16384));return btoa(s);};
const un=s=>Uint8Array.from(atob(s),x=>x.charCodeAt(0));
const day=86400000;
function check(v){if(!v)throw Error('K-Chat session verification failed');}
function useStore(){
  const all=[];
  return {own:v=>{all.push(v);return v;},clear:()=>{for(const v of all.reverse())if(v?.__wbg_ptr)v.free();}};
}
async function scoped(fn){const bag=useStore();try{return await fn(bag.own);}finally{bag.clear();}}
const compact=k=>({id:k.id,pub:b64(k.public_key),sig:b64(k.signature)});
const wrapSecret=a=>{try{return b64(a);}finally{a.fill(0);}};
export async function connect({me,database,master,rpc,guard}){
  const res=await fetch(new URL('signal_wasm_bg.wasm?v=8.0.0',import.meta.url),{integrity:'sha384-9ukucK3JcMV/fxE/OqSStsMs82f91L7uGveDxOwZ5e3E6RvyET1YOqfKjs10Pfjj'});
  if(!res.ok)throw Error('Cannot load K-Chat module');
  await S.default({module_or_path:await res.arrayBuffer()});
  check(master&&navigator.locks?.request);
  const local=['pq8',me],key=k=>[...local,k];
  const lock=fn=>navigator.locks.request('kchat8:'+me,()=>scoped(fn));
  async function load(k,empty=null){
    const db=await database();
    const record=await new Promise((ok,no)=>{
      const r=db.transaction('identity').objectStore('identity').get(key(k));
      r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error);
    });
    if(record===undefined)return empty;
    const plain=new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:record.iv,additionalData:bytes(key(k))},master,record.ct));
    try{return JSON.parse(dec.decode(plain));}finally{plain.fill(0);}
  }
  async function commit(entries){
    const rows=await Promise.all(entries.map(async ([k,v])=>{
      if(v===null)return [key(k),null];
      const iv=crypto.getRandomValues(new Uint8Array(12)),data=bytes(v);
      try{return [key(k),{iv,ct:await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:bytes(key(k))},master,data)}];}
      finally{data.fill(0);}
    }));
    const db=await database();
    await new Promise((ok,no)=>{
      const t=db.transaction('identity','readwrite',{durability:'strict'}),os=t.objectStore('identity');
      for(const [k,v] of rows){if(v===null)os.delete(k);else os.put(v,k);}
      t.oncomplete=ok;t.onabort=()=>no(t.error||Error('K-Chat storage failed'));
    });
  }
  const pairFor=(root,own)=>{const a=un(root.pair);try{return own(S.WasmIdentityKeyPair.deserialize(a));}finally{a.fill(0);}};
  async function publish(){
    return lock(async own=>{
      const server=await rpc('status');
      let root=await load('self');
      if(!root){
        check(!server.identity);
        const sk=own(S.WasmPrivateKey.generate()),pk=own(sk.getPublicKey()),id=b64(pk.serialize());
        const pair=own(new S.WasmIdentityKeyPair(pk,sk));
        root={id,reg:S.generateRegistrationId(),pair:wrapSecret(pair.serialize()),counter:0,signed:{},keys:{}};
      }
      check(!server.identity||root.id===server.identity);
      const now=Date.now(),pool=[],pair=pairFor(root,own);
      const ks=own(new S.WasmInMemKyberPreKeyStore());
      async function kyber(last,ec){
        const id=++root.counter;
        const k=own(await S.generateKyberPreKey(id,pair,ks));
        root.keys[id]={record:wrapSecret(k.record),at:now,last,ec:ec?wrapSecret(ec.record):null};
        return compact(k);
      }
      if(!root.current||now-root.current.at>=7*day){
        if(root.current){root.signed[root.current.signed.id].retired=now;root.keys[root.current.reserve.id].retired=now;}
        const sig=own(await S.generateSignedPreKey(++root.counter,pair,own(new S.WasmInMemSignedPreKeyStore())));
        root.signed[sig.id]={at:now,record:wrapSecret(sig.record)};
        root.current={signed:compact(sig),at:now,reserve:await kyber(true)};
      }
      if(server.count<6){
        const arr=await S.generatePreKeys(root.counter+1,12,own(new S.WasmInMemPreKeyStore()));
        for(const v of arr){
          const ec=own(v),k=await kyber(false,ec);
          check(ec.id===k.id);pool.push({...k,ec:b64(ec.public_key)});
        }
      }
      // Never discard an unused one-time key still held by the directory.
      // During refresh the server retires old public keys, then confirms their IDs.
      for(const group of [root.keys,root.signed]){
        for(const [id,v] of Object.entries(group))if(v.retired&&now-v.retired>35*day)delete group[id];
      }
      await commit([['self',root]]);
      const result=await rpc('publish',{identity:root.id,reg:root.reg,...root.current,pool});
      check(result.identity===root.id);
      if(Array.isArray(result.live)){
        for(const [id,k] of Object.entries(root.keys))if(!k.last&&!k.retired&&!result.live.includes(+id))k.retired=now;
        await commit([['self',root]]);
      }
      return root.id;
    });
  }
  async function context(own,p,root,state){
    const pair=pairFor(root,own);
    const ids=own(new S.WasmInMemIdentityKeyStore(pair,root.reg));
    const a=own(new S.WasmProtocolAddress(me,1)),b=own(new S.WasmProtocolAddress(p,1));
    const sessions=own(new S.WasmInMemSessionStore());
    if(state.record)await sessions.import_session(b,un(state.record));
    return {pair,ids,a,b,sessions};
  }
  const peer=p=>'peer:'+p,cache=(p,w)=>'retry:'+p+':'+w;
  function verifyPin(s,id){
    check(typeof id==='string'&&id.length===44);
    if(s.id&&s.id!==id)throw Error('Signal identity changed');
    s.id=id;
  }
  const states=()=>({seen:[],pending:{}});
  async function seal(p,w,env,base,retry,outer){
    return lock(async own=>{
      const s=await load(peer(p),states()),root=await load('self');check(root);
      if(s.id)await guard(p,s.id);
      if(retry){
        const cached=await load(cache(p,w));
        if(cached&&cached.generation===(s.generation||0))return un(cached.packet).buffer;
      }
      let bundle;
      if(!s.record){
        bundle=await rpc('claim',{target:p,...(env.type==='group-key803'?{groupId:env.groupId}:{})});
        if(bundle.empty&&!s.id)return null;
        verifyPin(s,bundle.identity);
      }
      await guard(p,s.id);
      const {pair,ids,a,b,sessions}=await context(own,p,root,s);
      if(bundle){
        const {key:k,signed:g,reg}=bundle;
        const pk=v=>own(S.WasmPublicKey.deserialize(un(v)));
        await S.processPreKeyBundle(b,a,reg,pk(s.id),g.id,pk(g.pub),un(g.sig),k.ec?k.id:undefined,
          k.ec?un(k.ec):undefined,k.id,un(k.pub),un(k.sig),sessions,ids);
        s.hint=[g.id,k.id];
      }
      const buf=bytes({v:8,from:me,to:p,wire:w,env});
      // The same four-byte length prefix also lets the receiver read older padded frames.
      const plain=new Uint8Array(buf.length+4);
      new DataView(plain.buffer).setUint32(0,buf.length);plain.set(buf,4);buf.fill(0);
      let msg;
      try{msg=own(await S.encryptMessage(plain,b,a,sessions,ids));}finally{plain.fill(0);}
      const type=msg.message_type,body=msg.body;
      check(type===2||type===3);
      // Authenticate the first binding to a Signal device inside the existing ECDH envelope.
      const meta=type===3?{id:root.id,h:s.hint,sig:b64(S.signWithIdentityKey(own(pair.private_key),body))}:{};
      const h=bytes(meta),out=new Uint8Array(4+h.length+body.length);
      out[0]=128;out[1]=type;new DataView(out.buffer).setUint16(2,h.length);out.set(h,4);out.set(body,h.length+4);
      const packet=await outer(out,base);
      s.record=wrapSecret(await sessions.export_session(b));
      const updates=[[peer(p),s]];
      if(retry)updates.push([cache(p,w),{packet:b64(new Uint8Array(packet)),generation:s.generation||0}]);
      await commit(updates);return packet;
    });
  }
  async function receive(p,w,raw,apply){
    check(typeof w==='string'&&/^[a-zA-Z0-9._@:-]{1,128}$/.test(w));
    return lock(async own=>{
      const s=await load(peer(p),states()),root=await load('self');check(root);
      const tag='m:'+w;
      if(s.seen.includes(w))return;
      if(!s.pending[tag]){
        const type=raw[1],n=new DataView(raw.buffer,raw.byteOffset).getUint16(2);
        check((type===2||type===3)&&n<1024&&raw.length>n+4);
        const meta=JSON.parse(dec.decode(raw.subarray(4,n+4))),body=raw.subarray(n+4);
        const {ids,a,b,sessions}=await context(own,p,root,s);
        const ec=own(new S.WasmInMemPreKeyStore()),sp=own(new S.WasmInMemSignedPreKeyStore()),pq=own(new S.WasmInMemKyberPreKeyStore());
        let ky;
        if(type===3){
          verifyPin(s,meta.id);
          check(S.verifyIdentitySignature(own(S.WasmPublicKey.deserialize(un(s.id))),body,un(meta.sig)));
          const [si,ki]=meta.h;
          check(Number.isSafeInteger(si)&&Number.isSafeInteger(ki));
          const sig=root.signed[si];ky=root.keys[ki];
          if(sig)await sp.import_signed_pre_key(si,un(sig.record));
          if(ky){
            await pq.import_kyber_pre_key(ki,un(ky.record));
            if(ky.ec)await ec.import_pre_key(ki,un(ky.ec));
            if(ky.usage)pq.import_kyber_usage(un(ky.usage));
          }
        }
        check(s.id);
        await guard(p,s.id,true);
        const r=own(await S.decryptMessage(body,type,b,a,sessions,ids,ec,sp,pq));
        const plain=r.plaintext;let x;
        try{
          const length=new DataView(plain.buffer,plain.byteOffset).getUint32(0);
          check(length<=plain.length-4);
          x=JSON.parse(dec.decode(plain.subarray(4,length+4)));
        }finally{plain.fill(0);}
        check(x.v===8&&x.from===p&&x.to===me&&x.wire===w&&x.env);
        const updates=[];
        if(r.kyberPreKeyId!==undefined){
          check(ky&&meta.h[1]===r.kyberPreKeyId);
          if(ky.last)ky.usage=b64(pq.export_kyber_usage());
          else{check(r.oneTimePreKeyId===r.kyberPreKeyId);delete root.keys[r.kyberPreKeyId];}
          updates.push(['self',root]);
        }
        s.record=wrapSecret(await sessions.export_session(b));
        s.pending[tag]=x.env;
        // Crash recovery: pending plaintext is encrypted at rest together with the ratchet.
        await commit([...updates,[peer(p),s]]);
      }
      await apply(s.pending[tag]);
      delete s.pending[tag];s.seen.push(w);s.seen=s.seen.slice(-512);
      await commit([[peer(p),s]]);
    });
  }
  async function reset(p,change=false){
    await lock(async()=>{
      const s=await load(peer(p));if(!s)return;
      const next=states();next.generation=(s.generation||0)+1;
      if(!change)next.id=s.id;
      await commit([[peer(p),next]]);
    });
  }
  return {publish,seal,receive,reset,release:(p,w)=>commit([[cache(p,w),null]]),
    status:async p=>{const s=await load(peer(p));return {id:s?.id,active:!!s?.record};}};
}
