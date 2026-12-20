// Static bindings for the application shell. Never evaluate strings from markup.
(()=>{
  function bind(n,event,fn){
    const el=document.querySelector('[data-kc-'+event+'="'+n+'"]');
    if(el)el['on'+event]=fn;
  }
  bind(0,'click',function(event){showContacts()});
  bind(1,'click',function(event){openSettings()});
  bind(2,'click',function(event){onNewChat()});
  bind(3,'click',function(event){onNewGroup()});
  bind(4,'click',function(event){toggleFab()});
  bind(5,'click',function(event){goHome()});
  bind(6,'click',function(event){openAddContact()});
  bind(7,'click',function(event){closeShareScreen()});
  bind(8,'click',function(event){confirmShareSend()});
  bind(9,'click',function(event){leaveChat()});
  bind(10,'click',function(event){openActiveGroupProfile()});
  bind(11,'click',function(event){openActiveGroupProfile()});
  bind(12,'click',function(event){startCall()});
  bind(13,'click',function(event){event.stopPropagation();document.getElementById('hdrMenu').classList.toggle('open')});
  bind(14,'click',function(event){this.classList.remove('open')});
  bind(15,'click',function(event){kcMenu('chat')});
  bind(16,'keydown',function(event){if(event.key==='Enter'||event.key===' '){event.preventDefault();this.click()}});
  bind(17,'click',function(event){toggleMsgSearch()});
  bind(18,'click',function(event){toggleBlockContact()});
  bind(19,'click',function(event){openAutoDelSheet()});
  bind(20,'click',function(event){exportChat()});
  bind(21,'click',function(event){toggleMuteChat()});
  bind(22,'click',function(event){deleteChat()});
  bind(23,'click',function(event){onPinnedBarClick()});
  bind(24,'click',function(event){onPinnedCloseClick(event)});
  bind(25,'input',function(event){onMsgSearch()});
  bind(26,'click',function(event){searchNav(-1)});
  bind(27,'click',function(event){searchNav(1)});
  bind(28,'click',function(event){closeMsgSearch()});
  bind(29,'click',function(event){scrollToBottom()});
  bind(30,'click',function(event){cancelEdit()});
  bind(31,'click',function(event){cancelReply()});
  bind(32,'click',function(event){deleteSelectedMessages()});
  bind(33,'click',function(event){exitSelectionMode()});
  bind(34,'click',function(event){clearMediaPreview()});
  bind(35,'click',function(event){cancelRecording()});
  bind(36,'click',function(event){stopRecordingForPreview()});
  bind(37,'click',function(event){cancelPreview()});
  bind(38,'click',function(event){togglePreviewPlay()});
  bind(39,'click',function(event){seekPreview(event)});
  bind(40,'click',function(event){resumeRecording()});
  bind(41,'click',function(event){sendPreviewVoice()});
  bind(42,'click',function(event){triggerFileSelect()});
  bind(43,'click',function(event){closeLightbox()});
  bind(44,'click',function(event){event.stopPropagation();stepChatPhoto(-1)});
  bind(45,'click',function(event){event.stopPropagation();stepChatPhoto(1)});
  bind(46,'click',function(event){cancelVideoNote()});
  bind(47,'click',function(event){togglePauseVideoNote()});
  bind(48,'click',function(event){flipCamera()});
  bind(49,'click',function(event){stopAndSendVideoNote()});
  bind(50,'change',function(event){handleFileSelect(event)});
  bind(51,'change',function(event){handleMediaSelect(event)});
  bind(52,'change',function(event){handleVideoSelect(event)});
  bind(53,'click',function(event){closeAddContactOverlay(event)});
  bind(54,'click',function(event){saveContact()});
  bind(55,'click',function(event){closeAddContact()});
  bind(56,'click',function(event){closeGroupModalOverlay(event)});
  bind(57,'click',function(event){createGroupFromModal()});
  bind(58,'click',function(event){joinGroupByPastedLink()});
  bind(59,'click',function(event){closeGroupModal()});
  bind(60,'click',function(event){closeGroupProfileOverlay(event)});
  bind(61,'click',function(event){closeGroupProfile()});
  bind(62,'change',function(event){handleGroupAvatarSelect(event)});
  bind(63,'click',function(event){closeGroupProfile()});
  bind(64,'click',function(event){copyGroupLink()});
  bind(65,'click',function(event){document.getElementById('groupEditBox').hidden=!document.getElementById('groupEditBox').hidden});
  bind(66,'click',function(event){leaveGroup()});
  bind(67,'click',function(event){saveGroupInfo()});
  bind(68,'click',function(event){copyGroupLink()});
  bind(69,'click',function(event){resetGroupLink()});
  bind(70,'click',function(event){deleteGroupFromProfile()});
  bind(71,'click',function(event){closeGroupJoinOverlay(event)});
  bind(72,'click',function(event){joinGroupFromInvite()});
  bind(73,'click',function(event){closeGroupJoin()});
  bind(74,'click',function(event){submitKeyModal()});
  bind(75,'click',function(event){cancelKeyModal()});
  bind(76,'click',function(event){closeAutoDelSheet()});
  bind(77,'click',function(event){closeAutoDelCustomSheet()});
  bind(78,'click',function(event){window.bioPrompt()});

    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js')
          .then(registration => {
            console.log('Service Worker registered with scope:', registration.scope);
          })
          .catch(error => {
            console.error('Service Worker registration failed:', error);
          });
      });
    }
  
document.addEventListener('click',e=>{const m=document.getElementById('hdrMenu');if(!m.contains(e.target))m.classList.remove('open');});
})();
(async function(){
'use strict';

const K={boot803:true,folder:'',inArchive:false,revealArchive:false,draftPid:'',search:0,opened:'',busy:new Set(),failedStore:false,visibility:0,transition:false,reading:new Set(),packs:[],stars:[],hiddenPacks:new Set(),calls:[],scheduled:[],scheduleBusy:false,views:new Map(),status:{},ready:false};
const opt=(name,def=true)=>lsGet('k7.opt.'+name,def);
function storageWarning(){if(!K.warnAt||Date.now()-K.warnAt>4000){K.warnAt=Date.now();toast('Запись не удалась. Проверьте свободное место и повторите.','err');}}
// Адрес сигнального сервера. Для локальной отладки можно открыть
// index.html?server=ws://127.0.0.1:3000 — внешние адреса игнорируются.
const SIGNAL_URL=(function(){
  try{
    const qp=new URLSearchParams(location.search).get('server');
    if(['127.0.0.1','localhost'].includes(location.hostname)&&qp&&/^wss?:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/i.test(qp))return qp;
  }catch(e){}
  return 'wss://5.230.179.99';
})();

// Device credential lives in the same encrypted vault as the outbox.
// The id of a fresh account is bound to the initial random credential.
let deviceCredential=null;
function getDeviceSecret(){
  if(!deviceCredential)throw Error('Unlock device first');
  return deviceCredential;
}
async function accountId(){
  const old=localStorage.getItem('bc_my_id');
  if(old)return old.toLowerCase();
  deviceCredential=btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(32))));
  const sum=new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('KChat-ID-802/'+deviceCredential)));
  const hex=Array.from(sum.slice(0,10),b=>b.toString(16).padStart(2,'0')).join('');
  return 'bc-'+hex.slice(0,10)+'-'+hex.slice(10);
}
async function unlockCredential(){
  const k='auth802:'+MY_ID,aad=ENC.encode(k);
  const unlock=async()=>{
    const active=localStorage.getItem('bc_my_id')?.toLowerCase();
    if(active&&active!==MY_ID){location.reload();throw Error('Account changed');}
    const previous=localStorage.getItem('bc_auth_secret');
    let record=await _vaultRawGet(k);
    if(!record){
      const secret=deviceCredential||previous;
      if(!secret||secret.length<16||secret.length>256)throw Error('Missing local credential');
      const plain=ENC.encode(secret),iv=crypto.getRandomValues(new Uint8Array(12));
      try{
        const ct=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:aad},_vaultDEK,plain);
        await _vaultRawPut(k,{ct,iv});
      }finally{plain.fill(0);}
      record=await _vaultRawGet(k);
    }
    const raw=new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:record.iv,additionalData:aad},_vaultDEK,record.ct));
    try{
      const secret=DEC.decode(raw);
      if(!secret||secret.length<16||secret.length>256)throw Error('Bad local credential');
      deviceCredential=secret;
      localStorage.setItem('bc_my_id',MY_ID);
      if(previous===secret)localStorage.removeItem('bc_auth_secret');
      // Old tabs may recreate a stale plaintext value. Never overwrite the vault.
      if(previous&&previous!==secret)localStorage.removeItem('bc_auth_secret');
    }finally{raw.fill(0);}
  };
  if(navigator.locks?.request)await navigator.locks.request('kc-device-auth802',unlock);
  else await unlock();
}
const A2_MEM=65536,A2_TIME=3,A2_PAR=1;
const QUICK_EMOJIS=['❤️','👍','😂','🔥','👏','😮','😢','➕'];
const EXTENDED_EMOJIS=['❤️‍🔥','😁','👎','🥴','👌','😭','😱','💋','🤝','🥰','🤔','🤯','😡','🎉','🤩','🤮','💩','🙏','🕊️','🤡','🥱','😍','🐳','🌚','🌭','💯','⚡','🍌','🏆','💔','😑','🍓','🍾','🖕','😈','😴','🤓','👻','👨‍💻','👀','🎃','🙈','😇','✍️','🤗','🫡','💅','🤪','🗿','🆒','💘','🦄','😘','💊','😎','👾','🤨','🙉','🥺','☠️','💦','🫂','💪','🤧'];
const WF_BARS=30,PREV_WF_BARS=25,MAX_VOICE_SEC=300,MAX_REACTIONS_PER_MSG=3;
const MAX_FILE_SIZE=500*1024*1024;
// ── АДАПТИВНЫЕ ЧАНКИ (EDGE-Mode) ──────────────────────────────────────────────
// При EDGE/GPRS размер чанка уменьшается до 8 КБ, STORE_BATCH до 1.
// При 3G — 64 КБ / 2 чанка. При 4G — 256 КБ / 3 чанка.
function getAdaptiveChunkSize(){
  const t=_netQuality&&_netQuality.type||'4g';
  if(t==='edge'||t==='2g')return 8*1024;   // EDGE/2G: 8 КБ
  if(t==='3g')return 64*1024;              // 3G: 64 КБ
  return 256*1024;                         // H/4G/WiFi: 256 КБ
}
function getAdaptiveStoreBatch(){
  const t=_netQuality&&_netQuality.type||'4g';
  // Один чанк на одно WS-сообщение. После шифрования и Base64
  // несколько чанков превращаются в слишком большой WebSocket payload
  // и backend/proxy может закрыть соединение с Max payload size exceeded.
  return 1;
}
// Для обратной совместимости — статические значения (используются как дефолт)
const CHUNK_SIZE=256*1024;
const STORE_BATCH=3;

const ENC=new TextEncoder(),DEC=new TextDecoder();
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmtTime=ts=>{if(!ts)return'';const d=new Date(ts),n=new Date();return d.toDateString()===n.toDateString()?d.toLocaleTimeString('ru',{hour:'2-digit',minute:'2-digit'}):d.toLocaleDateString('ru',{day:'numeric',month:'short'});};
const uid=()=>'m_'+Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');

// ── МАСКИРОВКА ТРАФИКА (BINARY OBFUSCATION) ──
const MAGIC_BYTE = 0x4B; // 'K'

function encodeMessage(obj) {
  const json = JSON.stringify(obj);
  const data = ENC.encode(json);
  const keyLen = 8; // Legacy framing only. TLS protects the connection.
  const key = new Uint8Array(keyLen);
  window.crypto.getRandomValues(key);
  
  const buffer = new Uint8Array(2 + keyLen + data.length);
  buffer[0] = MAGIC_BYTE;
  buffer[1] = keyLen;
  buffer.set(key, 2);
  
  for (let i = 0; i < data.length; i++) {
    buffer[2 + keyLen + i] = data[i] ^ key[i % keyLen];
  }
  return buffer;
}

function decodeMessage(arrayBuffer) {
  const buffer = new Uint8Array(arrayBuffer);
  if (buffer.length < 2 || buffer[0] !== MAGIC_BYTE) return null;
  
  const keyLen = buffer[1];
  if (buffer.length < 2 + keyLen) return null;
  
  const key = buffer.subarray(2, 2 + keyLen);
  const encryptedData = buffer.subarray(2 + keyLen);
  const data = new Uint8Array(encryptedData.length);
  
  for (let i = 0; i < encryptedData.length; i++) {
    data[i] = encryptedData[i] ^ key[i % keyLen];
  }
  
  try {
    return JSON.parse(DEC.decode(data));
  } catch (e) {
    return null;
  }
}
const fmtDur=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;

// ── TOAST ──
function toast(msg,tp=''){const el=$('toast');el.textContent=msg;el.className='toast show'+(tp?' '+tp:'');clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('show'),2800);
  // Тактильная обратная связь по типу уведомления
  if(tp==='err')_vib('notificationError');
  else if(tp==='warn')_vib('notificationWarning');
  else _vib('tick');
}
function showProcessingToast(msg){const el=$('toast');el.textContent=msg;el.className='toast processing show';clearTimeout(el._t);}
function showQueueToast(msg){const el=$('toast');el.textContent=msg;el.className='toast queue-progress show';clearTimeout(el._t);}
function hideProgressToast(){const el=$('toast');el.classList.remove('show','processing','queue-progress');}

// ── UTILS ──
function arrayBufferToBase64(buffer){const bytes=new Uint8Array(buffer);const STEP=32768;let binary='';for(let i=0;i<bytes.length;i+=STEP)binary+=String.fromCharCode.apply(null,bytes.subarray(i,Math.min(i+STEP,bytes.length)));return btoa(binary);}
function base64ToArrayBuffer(base64){const binary=atob(base64);const bytes=new Uint8Array(binary.length);for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);return bytes.buffer;}
function payloadToB64(buf){return arrayBufferToBase64(buf instanceof ArrayBuffer?buf:buf.buffer||buf);}
function readFileAsArrayBuffer(file){return new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=rej;r.readAsArrayBuffer(file);});}
// ИСПРАВЛЕНИЕ 2: читаем файл сразу как постоянный data: URL (не blob:)
function readFileAsDataURL(file){return new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=rej;r.readAsDataURL(file);});}
function getFileIcon(mt){mt=mt||'';if(mt.startsWith('video/'))return'<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" /> <path d="M14 2v5a1 1 0 0 0 1 1h5" /> <path d="M15.033 13.44a.647.647 0 0 1 0 1.12l-4.065 2.352a.645.645 0 0 1-.968-.56v-4.704a.645.645 0 0 1 .967-.56z" /> </svg>';if(mt.startsWith('audio/'))return'<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M4 6.835V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2h-.343" /> <path d="M14 2v5a1 1 0 0 0 1 1h5" /> <path d="M2 19a2 2 0 0 1 4 0v1a2 2 0 0 1-4 0v-4a6 6 0 0 1 12 0v4a2 2 0 0 1-4 0v-1a2 2 0 0 1 4 0" /> </svg>';if(mt.includes('pdf'))return'<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" /> <path d="M14 2v5a1 1 0 0 0 1 1h5" /> <path d="M10 9H8" /> <path d="M16 13H8" /> <path d="M16 17H8" /> </svg>';if(mt.includes('zip')||mt.includes('rar')||mt.includes('7z'))return'<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <rect width="20" height="5" x="2" y="3" rx="1" /> <path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" /> <path d="M10 12h4" /> </svg>';if(mt.includes('text')||mt.includes('doc'))return'<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" /> <path d="M14 2v5a1 1 0 0 0 1 1h5" /> <path d="M10 9H8" /> <path d="M16 13H8" /> <path d="M16 17H8" /> </svg>';return'<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" /> </svg>';}
function formatSize(bytes){if(bytes<1024)return bytes+' B';if(bytes<1048576)return(bytes/1024).toFixed(1)+' KB';if(bytes<1073741824)return(bytes/1048576).toFixed(1)+' MB';return(bytes/1073741824).toFixed(2)+' GB';}
function downloadFile(dataUrl,fileName){const a=document.createElement('a');a.href=dataUrl;a.download=fileName;document.body.appendChild(a);a.click();document.body.removeChild(a);}

// ══════════════════════════════════════════════════════════════
// MEDIAN.CO BRIDGE — определение и помощники для скачивания
// В Median webview navigator.userAgent содержит 'median' (или
// 'gonative' для старых проектов GoNative). Объект window.median
// внедряется нативным кодом и доступен НЕ сразу синхронно при
// первой загрузке страницы, поэтому ждём его появления.
// ══════════════════════════════════════════════════════════════
const IS_MEDIAN=/median|gonative/i.test(navigator.userAgent||'');

// Android WebView/Median уже рисует контент под статус-баром. Если к этому
// добавить env(safe-area-inset-top), шапка получает двойной отступ и сверху
// появляется пустая полоса. Измеряем реальный padding шапки: нормальный
// статус-бар Android — 24–44px, двойной отступ — 50+. Тогда обнуляем safe-area.
(function fixAndroidSafeArea(){
  try{
    const ua=navigator.userAgent||'';
    if(!/Android/i.test(ua)) return;
    const root=document.documentElement;
    // В Median WebView контент уже под статус-баром — safe-area не нужен.
    // В Median WebView контент уже под статус-баром — safe-area не нужен.
    if(IS_MEDIAN || /median|gonative/i.test(ua) || window.median) {
      root.classList.add('median-android');
    }
    const apply=()=>{
      if(root.classList.contains('median-android')) return;
      const h=document.querySelector('.home-header')||document.querySelector('.chat-header');
      if(!h) return;
      const pt=parseFloat(getComputedStyle(h).paddingTop)||0;
      const base=h.classList.contains('chat-header')?12:14;
      if(pt-base > 48) root.classList.add('median-android');
    };
    apply();
    setTimeout(apply, 300);
    setTimeout(apply, 1200);
  }catch(e){}
})();

// ── РЕЖИМ ПРОИЗВОДИТЕЛЬНОСТИ ────────────────────────────────────────────────
// Android WebView (Median) и мобильные браузеры плохо переносят backdrop-filter,
// blur-орбы и маски при анимации переходов. Включаем облегчённую отрисовку.
(function initPerfMode(){
  try{
    const ua=navigator.userAgent||'';
    const isMobile=IS_MEDIAN||/Android/i.test(ua)||/iPhone|iPad|iPod/i.test(ua)||
      (navigator.maxTouchPoints>1&&window.matchMedia&&window.matchMedia('(pointer:coarse)').matches);
    if(isMobile)document.body.classList.add('perf-mobile');
  }catch(e){}
})();

function waitForMedianBridge(timeoutMs=1500){
  return new Promise(resolve=>{
    if(window.median&&window.median.share){resolve(window.median);return;}
    if(!IS_MEDIAN){resolve(null);return;}
    const start=Date.now();
    const iv=setInterval(()=>{
      if(window.median&&window.median.share){clearInterval(iv);resolve(window.median);return;}
      if(Date.now()-start>timeoutMs){clearInterval(iv);resolve(window.median||null);}
    },50);
  });
}

// blob/dataURL → data: URI (нужен для median:// и median.share.*)
async function toDataURI(blob){
  return new Promise((res,rej)=>{
    const r=new FileReader();
    r.onload=()=>res(r.result);
    r.onerror=rej;
    r.readAsDataURL(blob);
  });
}

// Вызов median:// через скрытый iframe — самый надёжный способ,
// работает даже если JS Bridge библиотека (window.median) ещё
// не инжектирована или была отключена в Web Overrides.
function callMedianScheme(path,params){
  try{
    const qs=encodeURIComponent(JSON.stringify(params));
    const url=`median://${path}?options=${qs}`;
    const ifr=document.createElement('iframe');
    ifr.style.display='none';
    ifr.src=url;
    document.body.appendChild(ifr);
    setTimeout(()=>{ifr.remove();},1000);
    return true;
  }catch(e){
    console.error('callMedianScheme error',e);
    return false;
  }
}

// Унифицированное скачивание внутри Median-приложения.
// type: 'image' → median.share.downloadImage (сохраняет в галерею)
// type: 'file'  → median.share.downloadFile (сохраняет в Файлы/Downloads)
async function medianDownload(blob,fileName,type){
  const dataUri=await toDataURI(blob);
  const bridge=await waitForMedianBridge();
  if(bridge&&bridge.share){
    try{
      if(type==='image'&&typeof bridge.share.downloadImage==='function'){
        await bridge.share.downloadImage({url:dataUri});
        return true;
      }
      if(typeof bridge.share.downloadFile==='function'){
        await bridge.share.downloadFile({url:dataUri,filename:fileName,open:false});
        return true;
      }
    }catch(e){
      console.warn('median.share bridge call failed, falling back to scheme',e);
    }
  }
  // Фоллбэк: вызов через median:// протокол (работает без window.median)
  if(type==='image'){
    return callMedianScheme('nativebridge/share/downloadImage',{url:dataUri});
  }
  return callMedianScheme('nativebridge/share/downloadFile',{url:dataUri,filename:fileName,open:false});
}

// ── Сохранить медиа (фото/видео) в галерею ──
async function saveToGallery(dataUrlOrBlobId,mimeType,fileName,isBlob){
  try{
    let blob;
    if(isBlob){
      const buf=await loadBlob(dataUrlOrBlobId);
      if(!buf){toast('Файл недоступен','err');return;}
      blob=new Blob([buf],{type:mimeType||'image/jpeg'});
    }else{
      // dataUrl → Blob
      const res=await fetch(dataUrlOrBlobId);
      blob=await res.blob();
    }
    const isVideo=mimeType&&mimeType.startsWith('video/');
    const ext=isVideo?(fileName?.split('.').pop()||'mp4'):(fileName?.split('.').pop()||'jpg');
    const name=fileName||('kchat_'+(isVideo?'video':'photo')+'_'+Date.now()+'.'+ext);

    // ── Внутри приложения Median.co (Android/iOS) ──
    if(IS_MEDIAN){
      try{
        if(isVideo){
          // downloadImage предназначен только для изображений (Photos/Gallery).
          // Для видео используем downloadFile — на Android с разрешением
          // "Downloads Folder" файл сохранится в Загрузки и появится в галерее
          // после индексации медиа-сканером.
          const ok=await medianDownload(blob,name,'file');
          if(ok){toast('Видео сохранено');return;}
        }else{
          const ok=await medianDownload(blob,name,'image');
          if(ok){toast('Изображение сохранено');return;}
        }
      }catch(e){
        console.error('Median save error',e);
        // падаем дальше на универсальные фоллбэки
      }
    }

    // Пробуем Web Share API (работает в мобильных браузерах — Safari iOS, Chrome Android)
    if(navigator.canShare&&navigator.canShare({files:[new File([blob],name,{type:blob.type})]})){
      try{
        await navigator.share({files:[new File([blob],name,{type:blob.type})],title:name});
        toast(isVideo?'Видео сохранено':'Изображение сохранено');
        return;
      }catch(e){
        if(e.name==='AbortError')return; // пользователь отменил
        // fallback ниже
      }
    }
    // Fallback: скачивание через <a> (Android Chrome сохраняет в Downloads)
    const url=URL.createObjectURL(blob);
    const a=document.createElement('a');a.href=url;a.download=name;
    document.body.appendChild(a);a.click();document.body.removeChild(a);
    setTimeout(()=>URL.revokeObjectURL(url),5000);
    toast(isVideo?'Видео сохранено':'Изображение сохранено');
  }catch(e){
    console.error('saveToGallery error',e);
    toast('Ошибка сохранения','err');
  }
}

// ── Сохранить файл в Downloads ──
async function saveToFiles(dataUrlOrBlobId,mimeType,fileName,isBlob){
  try{
    let blob;
    if(isBlob){
      const buf=await loadBlob(dataUrlOrBlobId);
      if(!buf){toast('Файл недоступен','err');return;}
      blob=new Blob([buf],{type:mimeType||'application/octet-stream'});
    }else{
      const res=await fetch(dataUrlOrBlobId);
      blob=await res.blob();
    }
    const name=fileName||('kchat_file_'+Date.now());

    // ── Внутри приложения Median.co (Android/iOS) ──
    if(IS_MEDIAN){
      try{
        const ok=await medianDownload(blob,name,'file');
        if(ok){toast('Файл сохранён');return;}
      }catch(e){
        console.error('Median save error',e);
        // падаем дальше на универсальные фоллбэки
      }
    }

    // Пробуем File System Access API (Chrome Desktop, Android Chrome 86+)
    if(window.showSaveFilePicker){
      try{
        const ext=name.split('.').pop()||'bin';
        const fh=await window.showSaveFilePicker({suggestedName:name,types:[{description:'File',accept:{[blob.type||'application/octet-stream']:['.'+(ext)]}}]});
        const writable=await fh.createWritable();
        await writable.write(blob);
        await writable.close();
        toast('Файл сохранён');
        return;
      }catch(e){
        if(e.name==='AbortError')return;
        // fallback ниже
      }
    }
    // Fallback: <a download>
    const url=URL.createObjectURL(blob);
    const a=document.createElement('a');a.href=url;a.download=name;
    document.body.appendChild(a);a.click();document.body.removeChild(a);
    setTimeout(()=>URL.revokeObjectURL(url),5000);
    toast('Файл сохранён');
  }catch(e){
    console.error('saveToFiles error',e);
    toast('Ошибка сохранения','err');
  }
}

// ── ID ──
const MY_ID=await accountId();
// ── ОЧЕРЕДЬ ОТПРАВКИ (OUTBOX) ──
// Раньше было две очереди: устаревшая kchat_outbox (которую никто не разбирал)
// и bc_outbox_v2. Теперь очередь одна — см. _outboxPush/_drainOutbox ниже.
// Здесь только разовая миграция старых записей.
async function _migrateLegacyOutbox(){
  try{
    const legacy=JSON.parse(localStorage.getItem('kchat_outbox')||'[]');
    if(Array.isArray(legacy)&&legacy.length){
      for(const it of legacy){
        if(!it||!it.msgId||!it.target)continue;
        const base={msgId:it.msgId,peerId:it.target,ts:it.ts||Date.now()};
        if(it.type==='file'){
          _outboxPush({...base,type:'file',text:it.text||'',fileBlobId:it.fileId||it.msgId,fileInfo:it.fileInfo||null});
        }else if(it.type==='msg'&&it.text){
          _outboxPush({...base,type:'msg',text:it.text});
        }
      }
    }
    if(legacy.length)await kcQueueSaved();
    localStorage.removeItem('kchat_outbox');
  }catch(e){storageWarning();}
}
window.copyMyId=()=>copyToClipboard(MY_ID).then(()=>toast('ID скопирован ✓'));
async function copyToClipboard(text){try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(text);return;}}catch(e){}const ta=document.createElement('textarea');ta.value=text;ta.style.cssText='position:fixed;top:0;left:0;width:1px;height:1px;opacity:0';document.body.appendChild(ta);ta.focus();ta.select();try{document.execCommand('copy');}catch(e){}document.body.removeChild(ta);}

// ── STORAGE ──
// ══════════════════════════════════════════════════════
// ── ЗАЩИЩЁННЫЙ localStorage ──
// Ключи с текстом сообщений (очередь отправки, закрепы, журнал) хранятся
// на диске только в зашифрованном виде (enc1:…). Расшифрованная копия живёт
// в памяти, поэтому lsGet/lsSet остаются синхронными.
// ══════════════════════════════════════════════════════
var _vaultDEK=null,_vaultMeta=null,_vaultFailOpen=false;
var _vaultResolve=null;
var _vaultReady=new Promise(function(r){_vaultResolve=r;});
const _SLS_PREFIXES=['bc_fcm_token_v1','k7.thumbs73','bc_pm_cache_v1','k7.receipts.','k7.lastHidden.','k7.draft.', 'k7.position.', 'k7.folders', 'k7.status.', 'bc_outbox_v2','bc_pinned_','bc_chats'];
const _slsMem=new Map(),_slsChain=new Map();
var _slsLoaded=false;
const _slsIs=k=>typeof k==='string'&&_SLS_PREFIXES.some(p=>k===p||k.startsWith(p));
function _slsPersist(k){
  const prev=_slsChain.get(k)||Promise.resolve();
  const next=prev.then(async()=>{
    await _vaultReady;
    if(_slsChain.get(k)!==next)return;
    if(k===OUTBOX_KEY&&K.queueLocked)return;
    const str=_slsMem.get(k);
    try{
      if(str===undefined){localStorage.removeItem(k);return;}
      if(!_vaultDEK){storageWarning();return;}
      const iv=crypto.getRandomValues(new Uint8Array(12));
      const ct=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:ENC.encode('ls:'+k)},_vaultDEK,ENC.encode(str));
      const out=new Uint8Array(12+ct.byteLength);out.set(iv);out.set(new Uint8Array(ct),12);
      if(k===OUTBOX_KEY){
        await _vaultRawPut('outgoing7',out);
        localStorage.removeItem(k);K.failedStore=false;
      }else localStorage.setItem(k,'enc1:'+arrayBufferToBase64(out.buffer));
    }catch(e){if(k===OUTBOX_KEY)K.failedStore=true;storageWarning();console.warn('[sls] persist failed',k,e);}
  }).catch(()=>{});
  _slsChain.set(k,next);
  return next;
}
async function _slsInit(){
  try{
    const raw=await _vaultRawGet('outgoing7');
    if(raw){
      const bytes=new Uint8Array(raw);
      const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.slice(0,12),additionalData:ENC.encode('ls:'+OUTBOX_KEY)},_vaultDEK,bytes.slice(12));
      _slsMem.set(OUTBOX_KEY,DEC.decode(pt));
    }
  }catch(e){K.queueLocked=true;storageWarning();throw e;}
  const keys=[];
  for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(_slsIs(k))keys.push(k);}
  for(const k of keys){
    if(_slsMem.has(k))continue;               // уже записано в этой сессии — новее диска
    const raw=localStorage.getItem(k);
    if(raw==null)continue;
    if(raw.startsWith('enc1:')){
      try{
        const buf=new Uint8Array(base64ToArrayBuffer(raw.slice(5)));
        const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:buf.slice(0,12),additionalData:ENC.encode('ls:'+k)},_vaultDEK,buf.slice(12));
        _slsMem.set(k,DEC.decode(pt));
        if(k===OUTBOX_KEY)_slsPersist(k);
      }catch(e){if(k===OUTBOX_KEY){K.queueLocked=true;storageWarning();}console.warn('[sls] decrypt failed',k);}
    }else{                                      // старый открытый формат → шифруем
      _slsMem.set(k,raw);_slsPersist(k);
    }
  }
  _slsLoaded=true;
}
const lsGet=(k,fb)=>{
  try{
    if(_slsIs(k)){
      const m=_slsMem.get(k);
      if(m!==undefined)return JSON.parse(m)??fb;
      if(!_slsLoaded){const raw=localStorage.getItem(k);if(raw&&!raw.startsWith('enc1:'))return JSON.parse(raw)??fb;}
      return fb;
    }
    return JSON.parse(localStorage.getItem(k)||'null')??fb;
  }catch{return fb;}
};
const lsSet=(k,v)=>{
  if(_slsIs(k)){_slsMem.set(k,JSON.stringify(v));_slsPersist(k);return;}
  localStorage.setItem(k,JSON.stringify(v));
};
const lsDel=k=>{if(_slsIs(k)){_slsMem.delete(k);_slsPersist(k);return;}localStorage.removeItem(k);};

// Только агрегированная диагностика транспорта. Без адресов, ключей и размеров.
const WS_AUDIT_KEY='bc_ws_audit_v2',WS_AUDIT_MAX=100;
try{localStorage.removeItem('bc_ws_audit_v1');}catch{}
let kcLogs=lsGet(WS_AUDIT_KEY,[]).slice(-WS_AUDIT_MAX),kcLogTimer;
function kcLogFlush(){
  clearTimeout(kcLogTimer);kcLogTimer=0;
  try{lsSet(WS_AUDIT_KEY,kcLogs);}catch(_){}
}
function wsAudit(event){
  try{
    if(!/^[a-z_]{1,60}$/.test(event))return;
    if(!K.detailed&&!/(error|failed|blocked|timeout|rejected)$/.test(event))return;
    const slot=Math.floor(Date.now()/900000)*900000;
    const prev=kcLogs.find(r=>r.ts===slot&&r.event===event);
    if(prev)prev.count++;
    else kcLogs.push({ts:slot,event,count:1});
    if(kcLogs.length>WS_AUDIT_MAX)kcLogs.shift();
    if(!kcLogTimer)kcLogTimer=setTimeout(kcLogFlush,4000);
  }catch(_){}
}
K.detailed=opt('trace',false);
window.addEventListener('pagehide',kcLogFlush);
window.exportWsAudit=()=>{
  const rows=kcLogs;
  const report={format:'kchat-ws-audit-v2',createdAt:new Date().toISOString(),count:rows.length,events:rows};
  const blob=new Blob([JSON.stringify(report,null,2)],{type:'application/json'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='kchat-ws-audit-'+new Date().toISOString().replace(/[:.]/g,'-')+'.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
  toast('Журнал сохранён в файл');
};
window.clearWsAudit=()=>{
  if(!confirm('Удалить весь журнал сетевых событий?'))return;
  kcLogs=[];localStorage.removeItem(WS_AUDIT_KEY);wsAudit('audit_cleared');toast('Журнал очищен');
};
wsAudit('app_start',{href:location.href.split('?')[0]});

// ══════════════════════════════════════════════════════════════
// ХАПТИКА / ВИБРАЦИЯ ──────────────────────────────────────────────
// Внутри Median.co-приложения используем нативный Haptics Plugin:
//   median.haptics.trigger({ style })
// style: impactLight | impactMedium | impactHeavy |
//        notificationSuccess | notificationWarning | notificationError |
//        tick | click | double_click  (последние три — Android-only)
// Если бридж ещё не инжектирован — пробуем median:// схему (как и для
// share/download). В обычном браузере/PWA — Web Vibration API.
// Управляется тогглом "📳 Вибрация" в настройках (bc_haptics_enabled).
// ══════════════════════════════════════════════════════════════
const VIB_FALLBACK_MS={
  impactLight:8, impactMedium:18, impactHeavy:32,
  notificationSuccess:[12,45,12], notificationWarning:[18,70,18], notificationError:[25,70,25,70,25],
  tick:5, click:12, double_click:[10,40,10],
};
function _vib(style='impactLight'){
  if(!lsGet('bc_haptics_enabled',true))return;
  try{
    if(window.median&&window.median.haptics&&typeof window.median.haptics.trigger==='function'){
      window.median.haptics.trigger({style});
      return;
    }
    if(IS_MEDIAN){
      // Бридж может быть ещё не готов сразу после старта — пробуем через
      // median:// схему (тот же механизм что и для share/download)
      callMedianScheme('nativebridge/haptics/trigger',{style});
      return;
    }
  }catch(e){}
  // Веб/PWA fallback — Vibration API (Android Chrome; iOS Safari её не поддерживает)
  if(navigator.vibrate){
    try{navigator.vibrate(VIB_FALLBACK_MS[style]||10);}catch(e){}
  }
}
const DB_NAME='KChatMessages',STORE_NAME='messages';
// IDB version 5: добавлено identity-хранилище для автоматического ECDH
const DB_VERSION=7;
let db=null;
let _dbOpenPromise=null;

// ═══════════════════════════════════════════════════════════
// НАДЁЖНЫЙ IDB v3 — исправления:
// 1. Чаты (bc_chats) хранятся в IDB 'meta', а не только в localStorage
// 2. Сообщения хранятся в IDB 'messages' + ls-backup (только текст, без медиа)
// 3. openMessagesDB: проверка живости через objectStoreNames вместо abort()
// 4. saveMsgs: ls-backup очищен от data: URL (только структура) → не переполняет quota
// 5. loadMsgs: умный merge IDB + ls для защиты от любой потери данных
// ═══════════════════════════════════════════════════════════
function openMessagesDB(){
  // Проверяем живость кэшированного соединения через свойство (не через транзакцию!)
  if(db){
    try{
      // objectStoreNames.contains() не создаёт транзакций — безопасная проверка
      if(db.objectStoreNames.contains(STORE_NAME)) return Promise.resolve(db);
    }catch(e){}
    db=null; _dbOpenPromise=null;
  }
  if(_dbOpenPromise) return _dbOpenPromise;
  _dbOpenPromise=new Promise((resolve,reject)=>{
    const req=indexedDB.open(DB_NAME,DB_VERSION);
    req.onerror=()=>{_dbOpenPromise=null;reject(req.error);};
    req.onsuccess=()=>{
      db=req.result;
      _dbOpenPromise=null;
      db.onversionchange=()=>{db.close();db=null;_dbOpenPromise=null;};
      db.onclose=()=>{db=null;_dbOpenPromise=null;};
      resolve(db);
    };
    req.onupgradeneeded=ev=>{
      const d=ev.target.result;
      if(!d.objectStoreNames.contains(STORE_NAME))
        d.createObjectStore(STORE_NAME,{keyPath:'peerId'});
      if(!d.objectStoreNames.contains('blobs'))
        d.createObjectStore('blobs');
      // NEW в v3: хранилище для метаданных (чаты, настройки и т.д.)
      if(!d.objectStoreNames.contains('meta'))
        d.createObjectStore('meta');
      // NEW в v4: CryptoKey на каждый чат (неэкспортируемый, без пароля в LS)
      if(!d.objectStoreNames.contains('keys'))
        d.createObjectStore('keys');
      // NEW в v5: приватный identity CryptoKey и публичный ключ устройства.
      if(!d.objectStoreNames.contains('identity'))
        d.createObjectStore('identity');
      // NEW в v7: ключ шифрования данных на устройстве (vault)
      if(!d.objectStoreNames.contains('vault'))
        d.createObjectStore('vault');
    };
  });
  return _dbOpenPromise;
}

// ══════════════════════════════════════════════════════
// ── VAULT: шифрование данных на устройстве ──
// Сообщения, вложения, список чатов и ключи групп хранятся в IndexedDB только
// в зашифрованном виде (AES-256-GCM, привязка записи к её ключу через AAD).
//   • DEK — случайный ключ данных. На диске лежит только в «обёрнутом» виде.
//   • Режим «device»: обёртка — неэкспортируемый CryptoKey браузера.
//   • Режим «pin»: обёртка выводится из пароля приложения (PBKDF2-SHA256,
//     600 000 итераций) — без пароля данные не расшифровать.
// ══════════════════════════════════════════════════════
const VAULT_PBKDF2_ITER=600000;
async function _vaultRawGet(k){const d=await openMessagesDB();return new Promise((res,rej)=>{const r=d.transaction('vault','readonly').objectStore('vault').get(k);r.onsuccess=()=>res(r.result||null);r.onerror=()=>rej(r.error);});}
async function _vaultRawPut(k,v){const d=await openMessagesDB();return new Promise((res,rej)=>{const tx=d.transaction('vault','readwrite');tx.objectStore('vault').put(v,k);tx.oncomplete=()=>res();tx.onerror=()=>rej(tx.error);tx.onabort=()=>rej(tx.error||new Error('vault put aborted'));});}
const _vImport=raw=>crypto.subtle.importKey('raw',raw,{name:'AES-GCM'},false,['encrypt','decrypt']);
async function _vPinKek(pin,salt,iter){
  const base=await crypto.subtle.importKey('raw',ENC.encode(String(pin)),'PBKDF2',false,['deriveKey']);
  return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:iter,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
}
async function _vWrap(kek,dekRaw){const iv=crypto.getRandomValues(new Uint8Array(12));const wrapped=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:ENC.encode('vault-dek')},kek,dekRaw);return {iv,wrapped};}
async function _vUnwrap(kek,rec){return new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:rec.iv,additionalData:ENC.encode('vault-dek')},kek,rec.wrapped));}
// Расшифровка «сырого» DEK нужна только на время смены режима; после использования буфер обнуляется.
async function _vaultRawDek(pin){
  const rec=await _vaultRawGet('master');if(!rec)throw new Error('no-vault');
  if(rec.mode==='device')return _vUnwrap(rec.kek,rec);
  return _vUnwrap(await _vPinKek(pin,rec.salt,rec.iter),rec);
}
// Атомарное создание master-записи: если две вкладки стартуют одновременно,
// побеждает первая, вторая использует уже записанный ключ (иначе данные первой стали бы нечитаемыми).
function _vaultCreateIfAbsent(rec){
  return openMessagesDB().then(d=>new Promise((res,rej)=>{
    const tx=d.transaction('vault','readwrite'),os=tx.objectStore('vault');let out=null;
    const g=os.get('master');
    g.onsuccess=()=>{if(g.result){out=g.result;}else{os.put(rec,'master');out=rec;}};
    tx.oncomplete=()=>res(out);tx.onerror=()=>rej(tx.error);tx.onabort=()=>rej(tx.error||new Error('vault create aborted'));
  }));
}
async function _vaultBootOnce(){
  let rec=await _vaultRawGet('master');
  let dek=null;
  if(!rec){
    const cand=crypto.getRandomValues(new Uint8Array(32));
    const kek=await crypto.subtle.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt']);
    const w=await _vWrap(kek,cand);
    const mine={ver:1,mode:'device',kek,iv:w.iv,wrapped:w.wrapped,migrated:false,created:Date.now()};
    rec=await _vaultCreateIfAbsent(mine);
    if(rec===mine)dek=cand;else cand.fill(0);
  }
  if(!dek){
    if(rec.mode==='device')dek=await _vUnwrap(rec.kek,rec);
    else dek=await _vaultUnlockUI(rec);
  }
  _vaultDEK=await _vImport(dek);dek.fill(0);
  _vaultMeta=rec;
  return rec;
}
async function _vaultBoot(){
  let rec=null,lastErr=null;
  // Временная ошибка IndexedDB не должна отключать шифрование: пробуем несколько раз.
  for(let i=0;i<4&&!rec;i++){
    try{rec=await _vaultBootOnce();}
    catch(e){lastErr=e;db=null;_dbOpenPromise=null;await new Promise(r=>setTimeout(r,250*(i+1)));}
  }
  if(!rec){
    K.queueLocked=true;storageWarning();
    // Закрываем запись в недоступное хранилище до следующего открытия.
    console.warn('[vault] unavailable',lastErr);
    _vaultFailOpen=true;_vaultDEK=null;_slsLoaded=true;_vaultResolve();
    return;
  }
  try{await unlockCredential();}
  catch{deviceCredential=null;K.credentialLocked=true;toast('Не удалось открыть ключ входа. Не очищайте данные приложения.','err');}
  try{
    await _slsInit();
  }catch(e){K.queueLocked=true;storageWarning();console.warn('[vault] sls init',e);_slsLoaded=true;}
  _vaultResolve();
  try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist();}catch(e){}
  if(!rec.migrated)setTimeout(()=>_vaultMigrate().catch(e=>console.warn('[vault] migrate',e)),2500);
}
async function _vk(){await _vaultReady;return _vaultDEK;}
async function _vSeal(bytes,aad){
  const k=await _vk();if(!k)return null;
  const iv=crypto.getRandomValues(new Uint8Array(12));
  const ct=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:ENC.encode(aad)},k,bytes);
  return {iv,ct};
}
async function _vOpen(rec,aad){
  const k=await _vk();if(!k)throw new Error('vault-locked');
  return crypto.subtle.decrypt({name:'AES-GCM',iv:rec.iv,additionalData:ENC.encode(aad)},k,rec.ct);
}
const _vIsEnc=r=>!!r&&typeof r==='object'&&r.__v===1&&r.ct;
async function _vSealJson(value,aad){const r=await _vSeal(ENC.encode(JSON.stringify(value)),aad);return r?{__v:1,iv:r.iv,ct:r.ct}:null;}
async function _vOpenJson(rec,aad){return JSON.parse(DEC.decode(await _vOpen(rec,aad)));}
async function _vSealBlob(buffer,aad){
  let kind='ab',type='',bytes;
  if(typeof Blob!=='undefined'&&buffer instanceof Blob){kind='blob';type=buffer.type||'';bytes=await buffer.arrayBuffer();}
  else if(ArrayBuffer.isView(buffer)){kind='u8';bytes=buffer.buffer.slice(buffer.byteOffset,buffer.byteOffset+buffer.byteLength);}
  else bytes=buffer;
  const r=await _vSeal(bytes,aad);return r?{__v:1,iv:r.iv,ct:r.ct,k:kind,type}:null;
}
async function _vOpenBlob(rec,aad){
  const pt=await _vOpen(rec,aad);
  if(rec.k==='blob')return new Blob([pt],{type:rec.type||''});
  if(rec.k==='u8')return new Uint8Array(pt);
  return pt;
}

// ── Вспомогательные IDB-операции (с шифрованием) ──
// Последние 96–191 сообщений доступны по прежнему ключу чата.
// Более ранние блоки имеют составной ключ. Меняем все блоки и хвост
// в ОДНОЙ транзакции, после успешного шифрования.
const KC_PAGE=96;
function kcPageRange(pid,from=0){return IDBKeyRange.bound(['history7',pid,from],['history7',pid,Number.MAX_SAFE_INTEGER]);}
async function _idbGet(peerId,tailOnly=false){
  const d=await openMessagesDB();
  const records=await new Promise((ok,no)=>{
    const tx=d.transaction(STORE_NAME,'readonly'),os=tx.objectStore(STORE_NAME);
    const head=os.get(peerId);let pages;
    head.onsuccess=()=>{if(!tailOnly&&head.result?.pages7)pages=os.getAll(kcPageRange(peerId));};
    tx.oncomplete=()=>ok([head.result,pages?.result||[]]);tx.onabort=()=>no(tx.error||Error('read aborted'));
  });
  const [rec,pages]=records;
  if(!rec)return [];
  const count=rec.pages7||0;
  if(!tailOnly&&pages.length!==count)throw Error('missing history page');
  const result=[];
  for(let n=0;n<pages.length;n++){
    const page=pages[n];if(page.peerId[2]!==n)throw Error('page order');
    const data=await _vOpenJson(page,'m:'+page.peerId);
    if(!Array.isArray(data)||data.length!==KC_PAGE)throw Error('invalid history page');
    result.push(...data);
  }
  const main=_vIsEnc(rec)?await _vOpenJson(rec,'m:'+peerId):(rec.messages||[]);
  if(!Array.isArray(main))throw Error('invalid history');
  const a=result.concat(main);
  if(tailOnly&&count)a.hasOlder=true;
  return a;
}
// Указатель на страницы. Поиск, звонки и очередь используют тот же зашифрованный индекс.
// Основные записи оставлены в формате 7.2. Старые чаты индексируются при первом обращении.
const kcIndices=new Map(),kcBlocks=new Map();
const kcPid=pid=>String(pid).replace(/^group:/,'');
const kcIxKey=(id,n)=>['ix73',id,n];
const kcIxRange=(id,n=0)=>IDBKeyRange.bound(kcIxKey(id,n),kcIxKey(id,Number.MAX_SAFE_INTEGER));
const kcIxRev=id=>'ix73.rev.'+id;
const kcPageKey=(id,n,last)=>n===last?id:['history7',id,n];
function kcBrief(m){
  return {id:m.id,t:_messageTimeMs(m),r:m.type==='recv',a:m.albumId||undefined,
    read:m._readReceiptSent||undefined,wait:m._metaPending||undefined,
    tick:m.type==='sent'&&m.delivered||undefined,heard:m.voiceListened||undefined,
    file:(m.fileAvailable||m._vnPending)?m.groupFileId||m.fileAvailable?.fileId||m._vnFileId||m.id:undefined,
    audio:m.voice||/^audio/.test(m.file?.type)||/\.(mp3|m4a|aac|ogg|opus|wav|flac)$/i.test(m.file?.name||'')?true:undefined,
    shared:!!(m.voice||m.videoNote||m.media||/^(image|video)\//.test(m.file?.type))||undefined,
    blob:m.media?.blobId||m.file?.blobId||m.voice?.blobId||m.videoBlobId,
    kind:m.voice?'voice':m.videoNote?'video':m.media||m.file?(/^video/.test(m.media?.type||m.file?.type)?'video':m.media||/^image/.test(m.file?.type)?'photo':'file'):undefined,
    call:m.call?String(m.text||' '):undefined,pending:m.groupPending||undefined,
    fields:[m.text,m.caption,m.file?.name,m.fileAvailable?.name,m.name].filter(x=>typeof x==='string'&&x).map(x=>x.toLowerCase())};
}
function kcTouch(map,k,v,max){
  map.delete(k);map.set(k,v);
  while(map.size>max)map.delete(map.keys().next().value);
  return v;
}
function kcMakeIndex(id,rev,parts){
  const byId=new Map(),rows=[];
  for(const list of parts)for(const m of list){byId.set(m.id,rows.length);rows.push(m);}
  const ix={id,rev,parts,byId,rows,last:parts.length-1};
  return kcTouch(kcIndices,id,ix,5);
}
async function kcIndex(pid){
  const id=kcPid(pid),rev=await kcRaw('meta',kcIxRev(id));
  const cached=kcIndices.get(id);
  if(cached&&rev&&cached.rev===rev.token)return kcTouch(kcIndices,id,cached,5);
  if(rev?.token){
    try{
      const d=await openMessagesDB();
      const blocks=await new Promise((ok,no)=>{
        const req=d.transaction('meta').objectStore('meta').getAll(kcIxRange(id));
        req.onsuccess=()=>ok(req.result);req.onerror=()=>no(req.error);
      });
      if(blocks.length===rev.last+1){
        const parts=[];
        for(let i=0;i<blocks.length;i+=12)parts.push(...await Promise.all(blocks.slice(i,i+12).map((r,j)=>_vOpenJson(r,'meta:'+kcIxKey(id,i+j)))));
        const now=await kcRaw('meta',kcIxRev(id));
        if(now?.token!==rev.token)return kcIndex(id);
        return kcMakeIndex(id,rev.token,parts);
      }
    }catch(e){console.warn('index rebuild',e);}
    const d=await openMessagesDB();
    await new Promise((ok,no)=>{
      const tx=d.transaction('meta','readwrite'),os=tx.objectStore('meta');
      const prev=os.get(kcIxRev(id));
      prev.onsuccess=()=>{if(prev.result?.token===rev.token){os.delete(kcIxRange(id));os.delete(kcIxRev(id));}};
      tx.oncomplete=ok;tx.onabort=()=>no(tx.error);
    });
    kcIndices.delete(id);return kcIndex(id);
  }
  const all=await loadMsgs(id);
  const current=await kcRaw('meta',kcIxRev(id));
  if(current?.token!==rev?.token)return kcIndex(id);
  if(all.length){
    // Не меняем основную историю при чтении, в т.ч. на старых устройствах.
    const head=await kcRaw(STORE_NAME,id);
    if(head?.pages7===Math.max(0,Math.floor(all.length/KC_PAGE)-1)&&!rev){
      const parts=kcDivide(all).map(part=>part.map(kcBrief));
      const token=uid(),indexes=await kcSealIndices(id,parts.map((v,i)=>[i,v]));
      const descriptor=await kcDescriptor(id,token,parts.length-1);
      const d=await openMessagesDB();
      const done=await new Promise(ok=>{
        const tx=d.transaction(['meta',STORE_NAME],'readwrite'),os=tx.objectStore('meta');
        const test=os.get(kcIxRev(id)),h=tx.objectStore(STORE_NAME).get(id);
        let saved=false;
        h.onsuccess=()=>{
          if(test.result||!h.result||String(h.result.iv)!==String(head.iv))return;
          for(const [i,r] of indexes)os.put(r,kcIxKey(id,i));
          os.put(descriptor,kcIxRev(id));saved=true;
        };
        tx.oncomplete=()=>ok(saved);tx.onabort=()=>ok(false);
      });
      if(done)return kcMakeIndex(id,token,parts);
    }
  }
  return kcMakeIndex(id,null,[all.map(kcBrief)]);
}
function kcDivide(rows){
  const count=Math.max(0,Math.floor(rows.length/KC_PAGE)-1),parts=[];
  for(let n=0;n<count;n++)parts.push(rows.slice(n*KC_PAGE,(n+1)*KC_PAGE));
  parts.push(rows.slice(count*KC_PAGE));return parts;
}
async function kcDescriptor(id,token,last){
  const value=await _vSealJson({token,last},'meta:'+kcIxRev(id));
  if(!value)throw Error('storage unavailable');
  return {...value,token,last};
}
async function kcSealIndices(id,entries){
  const out=[];
  for(const [n,list] of entries){
    const record=await _vSealJson(list,'meta:'+kcIxKey(id,n));
    if(!record)throw Error('vault locked');
    out.push([n,record]);
  }
  return out;
}
async function kcGetBlock(ix,n){
  if(!ix.rev)return loadMsgs(ix.id);
  const key=kcPageKey(ix.id,n,ix.last),r=await kcRaw(STORE_NAME,key);
  if(!r)throw Error('history block missing');
  const tag=String(key)+'/'+String(r.iv);
  let data=kcBlocks.get(tag);
  if(!data){
    data=await _vOpenJson(r,'m:'+key);
    if(data.length!==ix.parts[n]?.length||data.some((m,i)=>m.id!==ix.parts[n][i].id))throw Error('history changed');
    if(r.ct.byteLength<=786432)kcTouch(kcBlocks,tag,data,8);
  }
  return data;
}
function kcBlockAt(ix,i){return Math.min(ix.last,Math.floor(i/KC_PAGE));}
async function kcRange(ix,a,b){
  a=Math.max(0,a);b=Math.min(b,ix.rows.length);if(a>=b)return [];
  const start=kcBlockAt(ix,a),end=kcBlockAt(ix,b-1);
  const blocks=[];
  for(let n=start;n<=end;n++)blocks.push(...await kcGetBlock(ix,n));
  return blocks.slice(a-start*KC_PAGE,b-start*KC_PAGE);
}
async function kcSelected(pid,test){
  const ix=await kcIndex(pid),out=[];
  for(let n=0;n<=ix.last;n++)if(ix.parts[n].some(test)){
    const list=await kcGetBlock(ix,n);
    list.forEach((m,i)=>{if(test(ix.parts[n][i]))out.push(JSON.parse(JSON.stringify(m)));});
  }
  return out;
}
async function kcOne(pid,id){
  const ix=await kcIndex(pid),i=ix.byId.get(id);
  if(i===undefined)return null;
  const m=(await kcRange(ix,i,i+1))[0];
  return m?JSON.parse(JSON.stringify(m)):null;
}
async function kcPersist(id,changes,last,pack,base,keep){
  const parts=base?base.parts.slice():[],sealed=[],index=[];
  for(const [n,list] of changes){
    const key=kcPageKey(id,n,last),val=await _vSealJson(list,'m:'+key);
    if(!val)throw Error('history unavailable');
    sealed.push({peerId:key,...val,...(n===last?{pages7:last}:{})});
    parts[n]=list.map(kcBrief);index.push([n,parts[n]]);
  }
  const token=uid(),indexes=await kcSealIndices(id,index);
  const descriptor=await kcDescriptor(id,token,last);
  const packKey=pack&&kcSetKey(id,pack.id);
  const snapshot=pack&&await _vSealJson(pack.data,'meta:'+packKey);
  if(pack&&!snapshot)throw Error('sticker set unavailable');
  const d=await openMessagesDB();
  await new Promise((ok,no)=>{
    const tx=d.transaction([STORE_NAME,'meta'],'readwrite'),os=tx.objectStore(STORE_NAME),meta=tx.objectStore('meta');
    tx.oncomplete=ok;tx.onabort=()=>no(tx.error||Error('history write aborted'));
    const check=meta.get(kcIxRev(id));
    check.onsuccess=()=>{
      try{
        if(base&&check.result?.token!==base.rev){tx.abort();return;}
        if(!base){
          os.delete(kcPageRange(id,last));meta.delete(kcIxRange(id,last+1));
          const keys=meta.getAllKeys(kcSetRange(id));
          keys.onsuccess=()=>{for(const k of keys.result)if(!keep.has(k.slice(-64)))meta.delete(k);};
        }
        if(snapshot&&(!keep||keep.has(pack.id)))meta.put(snapshot,packKey);
        for(const page of sealed)os.put(page);
        for(const [n,r] of indexes)meta.put(r,kcIxKey(id,n));
        meta.put(descriptor,kcIxRev(id));
      }catch(e){tx.abort();no(e);}
    };
  });
  if(base&&last===base.last&&changes.size===1&&changes.has(last)){
    const old=base.parts[last],tail=parts[last];
    const byId=base.byId,rows=base.rows;
    for(const m of old)byId.delete(m.id);
    rows.length-=old.length;
    for(const m of tail){byId.set(m.id,rows.length);rows.push(m);}
    kcTouch(kcIndices,id,{id,rev:token,parts,byId,rows,last},5);
  }else kcMakeIndex(id,token,parts);
}
async function _idbPut(id,messages,pack){
  const parts=kcDivide(messages);
  await kcPersist(id,new Map(parts.entries()),parts.length-1,pack,null,new Set(messages.map(m=>m.setHash).filter(Boolean)));
}
async function kcAppend(pid,m,pack){
  const id=kcPid(pid),ix=await kcIndex(id);
  const prev=ix.rows[ix.rows.length-1],t=_messageTimeMs(m);
  if(!ix.rev||m.albumId||ix.byId.has(m.id)||prev&&(t<prev.t||t===prev.t&&String(m.id)<String(prev.id))){
    if(ix.rev&&ix.byId.has(m.id)&&!pack&&!m.albumId&&!m.setHash){
      const old=ix.rows[ix.byId.get(m.id)];
      if(!old.a&&(!('time' in m||'ts' in m)||old.t===t)){
        return kcChange(id,[m.id],obj=>{Object.assign(obj,m);return true;},ix);
      }
    }
    const all=await loadMsgs(id),i=all.findIndex(x=>x.id===m.id);
    if(i>=0)all[i]={...all[i],...m};else all.push(m);
    return saveMsgs(id,all,pack);
  }
  const tail=(await kcGetBlock(ix,ix.last)).concat([m]);
  const changes=new Map([[ix.last,tail]]);
  if(tail.length>=2*KC_PAGE)changes.set(ix.last+1,tail.splice(KC_PAGE));
  return kcPersist(id,changes,ix.last+changes.size-1,pack,ix);
}
// Вызывается внутри withChatLock. Меняем только страницы, содержащие нужные ID.
async function kcChange(pid,ids,mutate,source){
  const id=kcPid(pid),ix=source||await kcIndex(id),wanted=new Set(ids),pages=new Set(),changes=new Map();
  for(const key of wanted)if(ix.byId.has(key))pages.add(kcBlockAt(ix,ix.byId.get(key)));
  for(const n of pages){
    const block=JSON.parse(JSON.stringify(await kcGetBlock(ix,n)));
    let dirty=false;
    for(const m of block)if(wanted.has(m.id)&&mutate(m))dirty=true;
    if(dirty)changes.set(n,block);
  }
  if(!changes.size)return;
  if(!ix.rev)return saveMsgs(id,changes.get(0));
  await kcPersist(id,changes,ix.last,null,ix);
}

async function kcTail(pid){
  pid=pid.replace(/^group:/,'');
  if(localStorage.getItem('bc_msgs_'+pid))return loadMsgs(pid);
  const latest=await _idbGet(pid,true);
  if(latest.hasOlder&&_buildDisplayItems(latest).length<31)return loadMsgs(pid);
  return latest;
}
async function _idbDelete(peerId){
  const d=await openMessagesDB();
  return new Promise((res,rej)=>{
    const tx=d.transaction([STORE_NAME,'meta'],'readwrite');
    kcIndices.delete(peerId);kcBlocks.clear();
    tx.objectStore('meta').delete(kcIxRange(peerId));
    tx.objectStore('meta').delete(kcIxRev(peerId));
    tx.objectStore('meta').delete(kcSetRange(peerId));
    tx.onabort=()=>rej(tx.error||Error('delete aborted'));
    tx.objectStore(STORE_NAME).delete(peerId);tx.objectStore(STORE_NAME).delete(kcPageRange(peerId));
    tx.oncomplete=()=>res();
    tx.onerror=()=>rej(tx.error);
  });
}

// ── META store (для чатов и других ключ→значение данных) ──
async function _metaGet(key){
  const d=await openMessagesDB();
  const v=await new Promise((res,rej)=>{
    const tx=d.transaction('meta','readonly');
    const req=tx.objectStore('meta').get(key);
    req.onsuccess=()=>res(req.result!==undefined?req.result:null);
    req.onerror=()=>rej(req.error);
    tx.onerror=()=>rej(tx.error);
  });
  if(_vIsEnc(v)){try{return await _vOpenJson(v,'meta:'+key);}catch(e){console.warn('[vault] meta decrypt failed',key);throw e;}}
  return v;
}

async function _metaPut(key,value){
  const sealed=await _vSealJson(value,'meta:'+key);
  if(!sealed){storageWarning();throw Error('vault unavailable');}
  const d=await openMessagesDB();
  return new Promise((res,rej)=>{
    const tx=d.transaction('meta','readwrite');
    const os=tx.objectStore('meta');
    const req=os.put(sealed,key);
    req.onerror=()=>rej(req.error);
    tx.oncomplete=()=>res();
    tx.onerror=()=>rej(tx.error);
    tx.onabort=()=>rej(new Error('tx aborted'));
  });
}

// Фоновое шифрование данных, сохранённых старой версией (в открытом виде).
// Запись заменяется только если за это время её никто не успел перезаписать.
async function _vaultMigrate(){
  if(!_vaultDEK)return;
  const d=await openMessagesDB();
  const keysOf=store=>new Promise((res,rej)=>{const r=d.transaction(store,'readonly').objectStore(store).getAllKeys();r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error);});
  const getRaw=(store,k)=>new Promise((res,rej)=>{const r=d.transaction(store,'readonly').objectStore(store).get(k);r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error);});
  const putIfLegacy=(store,k,sealed,legacyTest)=>new Promise((res)=>{
    const tx=d.transaction(store,'readwrite'),os=tx.objectStore(store),g=os.get(k);
    g.onsuccess=()=>{if(g.result!==undefined&&legacyTest(g.result)){os.put(store===STORE_NAME?{peerId:k,...sealed}:sealed,store===STORE_NAME?undefined:k);}};
    tx.oncomplete=()=>res(true);tx.onerror=()=>res(false);tx.onabort=()=>res(false);
  });
  const idle=()=>new Promise(r=>setTimeout(r,25));
  let n=0;
  for(const k of await keysOf(STORE_NAME)){
    const rec=await getRaw(STORE_NAME,k);if(!rec||_vIsEnc(rec)||!rec.messages)continue;
    const sealed=await _vSealJson(rec.messages,'m:'+k);if(sealed&&await putIfLegacy(STORE_NAME,k,sealed,r=>!_vIsEnc(r)))n++;await idle();
  }
  for(const k of await keysOf('meta')){
    const rec=await getRaw('meta',k);if(rec===undefined||rec===null||_vIsEnc(rec))continue;
    const sealed=await _vSealJson(rec,'meta:'+k);if(sealed&&await putIfLegacy('meta',k,sealed,r=>!_vIsEnc(r)))n++;await idle();
  }
  for(const k of await keysOf('blobs')){
    const rec=await getRaw('blobs',k);if(rec==null||_vIsEnc(rec))continue;
    const size=rec.size??rec.byteLength??0;if(size>120*1024*1024)continue;   // огромные файлы не держим целиком в памяти
    const sealed=await _vSealBlob(rec,'b:'+k);if(sealed&&await putIfLegacy('blobs',k,sealed,r=>!_vIsEnc(r)))n++;await idle();
  }
  const m=await _vaultRawGet('master');if(m){m.migrated=true;await _vaultRawPut('master',m);_vaultMeta=m;}

}
_vaultBoot();

// Единое время сообщения для сортировки. Офлайн-события могут прийти
// позже старых событий, поэтому порядок массива нельзя определять по
// порядку доставки/вставки в IndexedDB.
function _messageTimeMs(m){
  const raw=m?.time??m?.ts;
  const n=typeof raw==='number'?raw:Date.parse(raw||'');
  return Number.isFinite(n)?n:0;
}
function _sortMessagesChronologically(list){
  return (Array.isArray(list)?list:[]).map((m,i)=>({m,i})).sort((a,b)=>{
    const dt=_messageTimeMs(a.m)-_messageTimeMs(b.m);
    if(dt)return dt;
    const aid=String(a.m?.id||''),bid=String(b.m?.id||'');
    return aid<bid?-1:aid>bid?1:a.i-b.i;
  }).map(x=>x.m);
}

// Каноническая форма истории. Один и тот же envelope может попасть в IDB
// повторно после восстановления соединения. Для альбома дополнительно
// допускается только одна запись на albumIndex: это не меняет порядок фото и
// не даёт повторной доставке создать лишнюю плитку.
function _normalizeMessageHistory(list){
  const byId=new Map();
  for(const raw of (Array.isArray(list)?list:[])){
    if(!raw||typeof raw!=='object')continue;
    const id=String(raw.id||'');
    if(!id)continue;
    const prev=byId.get(id);
    if(!prev){byId.set(id,raw);continue;}
    // Оставляем более полную запись, не теряя поля из другой попытки сохранения.
    byId.set(id,{...prev,...raw,media:raw.media||prev.media,voice:raw.voice||prev.voice,file:raw.file||prev.file});
  }
  const albumIndexes=new Map(),out=[];
  for(const m of byId.values()){
    if(m.albumId&&m.media&&Number.isFinite(m.albumIndex)){
      const key=String(m.albumId)+'\u0000'+String(m.albumIndex);
      const old=albumIndexes.get(key);
      if(old){
        const oldScore=Number(!!old.media?.blobId)+Number(!!old.media?.data)+Number(!!old.media?.type);
        const newScore=Number(!!m.media?.blobId)+Number(!!m.media?.data)+Number(!!m.media?.type);
        if(newScore>oldScore){const oi=out.indexOf(old);if(oi>=0)out[oi]=m;albumIndexes.set(key,m);}
        continue;
      }
      albumIndexes.set(key,m);
    }
    out.push(m);
  }
  return _sortMessagesChronologically(out);
}

// История сообщений хранится ТОЛЬКО в IndexedDB. Раньше здесь был
// открытый текстовый бэкап в localStorage — убран по требованиям безопасности.
async function loadMsgs(peerId){
  peerId=String(peerId).replace(/^group:/,'');
  let idbResult=null,idbOk=false;
  // Попытка 1: IDB (основное хранилище)
  try{ idbResult=await _idbGet(peerId); idbOk=true; }catch(e){ db=null;_dbOpenPromise=null; }
  if(!idbOk){
    // Небольшая пауза и retry
    await new Promise(r=>setTimeout(r,120));
    try{ idbResult=await _idbGet(peerId); idbOk=true; }catch(e){ db=null;_dbOpenPromise=null; }
  }
  // Разовая миграция из старого открытого бэкапа (v<=1.0.5).
  // После переноса в IDB запись удаляется и больше не создаётся.
  const legacy=lsGet(`bc_msgs_${peerId}`,null);
  if(idbOk){
    if((!idbResult||!idbResult.length)&&legacy&&legacy.length){
      await _idbPut(peerId,legacy);
      localStorage.removeItem(`bc_msgs_${peerId}`);
      return _normalizeMessageHistory(legacy);
    }
    if(legacy) localStorage.removeItem(`bc_msgs_${peerId}`);
    return _normalizeMessageHistory(idbResult||[]);
  }
  // Отказ чтения не должен превращаться в пустую переписку при следующей записи.
  storageWarning();throw new Error('history unavailable');
}

async function saveMsgs(peerId,messages,pack){
  peerId=String(peerId).replace(/^group:/,'');
  // Сохраняем канонический порядок, чтобы любой следующий рендер
  // начинался с хронологически отсортированной истории.
  const ordered=_normalizeMessageHistory(messages);
  for(let i=0;i<3;i++){
    try{ await _idbPut(peerId,ordered,pack); return; }catch(e){ db=null;_dbOpenPromise=null; }
    if(i<2) await new Promise(r=>setTimeout(r,i===0?80:200));
  }
  wsAudit('storage_failed');
  storageWarning();throw new Error('history write failed');
}

async function clearMsgs(peerId){
  peerId=String(peerId).replace(/^group:/,'');
  if(!await _vk())throw Error('vault unavailable');
  localStorage.removeItem(`bc_msgs_${peerId}`);
  for(let i=0;i<2;i++){
    try{ await _idbDelete(peerId); return; }catch(e){ db=null;_dbOpenPromise=null;if(i===1){storageWarning();throw e;} }
    if(i===0) await new Promise(r=>setTimeout(r,100));
  }
}

// ══════════════════════════════════════════════════════
// ── BLOB STORAGE (медиа/файлы/голосовые в IDB 'blobs') ──
// ══════════════════════════════════════════════════════
function _blobStore(mode){
  return openMessagesDB().then(d=>d.transaction('blobs',mode).objectStore('blobs'));
}

// Большие файлы. Публикуем дескриптор только после записи всех зашифрованных частей.
const KC_PART=1024*1024;
function kcPartKey(id,gen,n){return ['blob73',id,gen,n];}
function kcPartRange(id,gen){return IDBKeyRange.bound(['blob73',id,gen,0],['blob73',id,gen,Number.MAX_SAFE_INTEGER]);}
async function kcRaw(store,key){
  const d=await openMessagesDB();
  return new Promise((ok,no)=>{
    const r=d.transaction(store,'readonly').objectStore(store).get(key);
    r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error);
  });
}
async function kcBlobCommit(key,record){
  const d=await openMessagesDB();
  return new Promise((ok,no)=>{
    const tx=d.transaction('blobs','readwrite'),os=tx.objectStore('blobs');
    const get=os.get(key);
    get.onsuccess=()=>{
      try{
        if(record)os.put(record,key);else os.delete(key);
        if(get.result?.parts73)os.delete(kcPartRange(key,get.result.parts73));
      }catch(e){tx.abort();no(e);}
    };
    tx.oncomplete=ok;tx.onabort=()=>no(tx.error||Error('storage failure'));
  });
}
async function saveBlob(id,value){
  const size=value.size??value.byteLength;
  if(size<=KC_PART||Array.isArray(id))return kcSaveSmall(id,value);
  const gen=uid(),blob=value instanceof Blob?value:new Blob([value]);
  const desc={gen,size,kind:value instanceof Blob?'blob':ArrayBuffer.isView(value)?'u8':'ab',mime:blob.type};
  try{
    for(let offset=0;offset<size;offset+=KC_PART)
      await kcSaveSmall(kcPartKey(id,gen,offset/KC_PART),blob.slice(offset,offset+KC_PART,blob.type));
    const sealed=await _vSealJson(desc,'b:'+id);
    if(!sealed)throw Error('storage unavailable');
    await kcBlobCommit(id,{...sealed,parts73:gen});
  }catch(e){
    try{(await openMessagesDB()).transaction('blobs','readwrite').objectStore('blobs').delete(kcPartRange(id,gen));}catch(_){}
    throw e;
  }
}
async function kcMultipart(id,rec,stream){
  const info=await _vOpenJson(rec,'b:'+id);
  if(info.gen!==rec.parts73)throw Error('invalid file version');
  let last=-1,cached;
  async function part(n){
    if(n===last)return cached;
    const key=kcPartKey(id,info.gen,n),block=await kcRaw('blobs',key);
    if(!block)throw Error('incomplete file');
    const blob=await _vOpenBlob(block,'b:'+key);
    if(blob.size!==Math.min(KC_PART,info.size-n*KC_PART))throw Error('invalid file length');
    last=n;cached=blob;return blob;
  }
  if(stream)return {size:info.size,type:info.mime,slice(start,end){return {async arrayBuffer(){
    const pieces=[];
    end=Math.min(end,info.size);
    for(let n=Math.floor(start/KC_PART);n*KC_PART<end;n++){
      const offset=n*KC_PART;
      pieces.push((await part(n)).slice(Math.max(0,start-offset),end-offset));
    }
    return new Blob(pieces).arrayBuffer();
  }}}};
  const pieces=[];
  for(let n=0;n*KC_PART<info.size;n++)pieces.push(await part(n));
  const result=new Blob(pieces,{type:info.mime});
  return info.kind==='blob'?result:info.kind==='u8'?new Uint8Array(await result.arrayBuffer()):result.arrayBuffer();
}
async function kcUploadSource(id){
  const rec=await kcRaw('blobs',id);
  if(rec?.parts73)return kcMultipart(id,rec,true);
  return _blobFromId(id);
}
async function kcSaveSmall(blobId,buffer){

  let sealedBlob=null;
  try{sealedBlob=await _vSealBlob(buffer,'b:'+blobId);if(!sealedBlob)throw Error('vault unavailable');}catch(e){storageWarning();throw e;}
  for(let i=0;i<2;i++){
    try{
      const d=await openMessagesDB();
      await new Promise((res,rej)=>{
        const tx=d.transaction('blobs','readwrite');
        const os=tx.objectStore('blobs');
        if(!Array.isArray(blobId)){
          const old=os.get(blobId);
          old.onsuccess=()=>{if(old.result?.parts73)os.delete(kcPartRange(blobId,old.result.parts73));};
        }
        os.put(sealedBlob,blobId);
        tx.onabort=()=>rej(tx.error||Error('blob write aborted'));
        tx.oncomplete=()=>res();
        tx.onerror=()=>rej(tx.error);
      });
      return;
    }catch(e){db=null;_dbOpenPromise=null;if(i===0)await new Promise(r=>setTimeout(r,80));}
  }
  const err=new Error('blob-storage-failed:'+blobId);
  wsAudit('blob_storage_failed',{blobId:String(blobId),error:String(err)});
  throw err;
}

async function loadBlob(blobId){
  for(let i=0;i<2;i++){
    try{
      const d=await openMessagesDB();
      const buf=await new Promise((res,rej)=>{
        const tx=d.transaction('blobs','readonly');
        const req=tx.objectStore('blobs').get(blobId);
        req.onsuccess=()=>res(req.result);
        req.onerror=()=>rej(req.error);
      });
      if(buf?.parts73)return await kcMultipart(blobId,buf,false);
      if(_vIsEnc(buf)){try{return await _vOpenBlob(buf,'b:'+blobId);}catch(e){wsAudit('blob_error');return null;}}
      return buf||null;
    }catch(e){db=null;_dbOpenPromise=null;if(i===0)await new Promise(r=>setTimeout(r,80));}
  }
  return null;
}

async function deleteBlob(blobId){
  try{await kcBlobCommit(blobId,null);}catch(e){console.warn('[blobs] delete failed',e);}
}

function _outboxItemLabel(item){
  if(item.type==='live')return'Статус';
  if(item.type==='media')return'Фото';
  if(item.type==='video_note')return'Видеокружок';
  if(item.type==='voice')return'Голосовое';
  if(item.type==='file')return'Файл';
  if(item.type==='sticker')return'Стикер';
  return'Сообщение';
}
function _outboxItemSize(item){
  const n=Number(item.fileInfo?.size||item.size||0);
  return n?formatSize(n):(item.type==='media'?'размер уточняется':'—');
}
const DOWNLOAD_RETRY_KEY='bc_download_retry_v1';
function _downloadRetryLoad(){return lsGet(DOWNLOAD_RETRY_KEY,[]).filter(x=>x&&x.fileId).slice(-100);}
function _downloadRetrySave(items){try{lsSet(DOWNLOAD_RETRY_KEY,items.slice(-100));}catch(e){}}
function _rememberDownloadFailure(fileId,senderId,error){
  const items=_downloadRetryLoad();
  const old=items.find(x=>x.fileId===fileId);
  const item={fileId,senderId:senderId||old?.senderId||'',error:String(error||'unknown'),attempts:Number(old?.attempts||0)+1,ts:Date.now()};
  _downloadRetrySave([...items.filter(x=>x.fileId!==fileId),item]);
  wsAudit('download_retry_recorded',{fileId,senderId:item.senderId,error:item.error,attempts:item.attempts});
}
function _discardDownloadRetry(fileId){
  _downloadRetrySave(_downloadRetryLoad().filter(x=>x.fileId!==fileId));
  wsAudit('download_retry_discarded',{fileId});
  window.refreshDownloadRetryInspector?.();
}
window.refreshDownloadRetryInspector=()=>{
  const box=document.getElementById('downloadRetryInspector');
  const count=document.getElementById('downloadRetryCount');
  if(!box)return;
  const items=_downloadRetryLoad();
  if(count)count.textContent=String(items.length);
  box.innerHTML=items.length?items.map(x=>`<div style="padding:10px 12px;border-top:1px solid rgba(255,255,255,.06);display:flex;gap:8px;align-items:center"><div style="min-width:0;flex:1"><div style="font-size:13px;font-weight:600">Загрузка файла · ${esc(String(x.fileId))}</div><div style="font-size:11px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(String(x.error))} · попыток: ${Number(x.attempts||0)}</div></div><button class="btn btn-ghost" data-download-retry-delete="${esc(x.fileId)}" style="margin:0;padding:7px 8px;font-size:11px;color:var(--err)">Удалить</button></div>`).join(''):'<div style="padding:12px;color:var(--muted);font-size:12px">Неудачных загрузок нет</div>';
  box.querySelectorAll('[data-download-retry-delete]').forEach(btn=>btn.onclick=()=>{_discardDownloadRetry(btn.dataset.downloadRetryDelete);});
};
async function discardOutboxItem(msgId){
  const item=_outboxLoad().find(x=>x.msgId===msgId);
  if(!item)return false;
  if(!confirm(`Удалить только это неотправленное: ${_outboxItemLabel(item)} (${_outboxItemSize(item)})?\nИстория остальных чатов не изменится.`))return false;
  _outboxRemove(msgId);
  const blobIds=[item.fileBlobId,item.mediaBlobId,item.voiceBlobId].filter(Boolean);
  for(const id of blobIds)await deleteBlob(id);
  if(item.peerId){
    await withChatLock(item.peerId,async()=>{
      const msgs=await loadMsgs(item.peerId);
      const next=msgs.filter(m=>m.id!==msgId);
      if(next.length!==msgs.length)await saveMsgs(item.peerId,next);
    });
  }
  wsAudit('outbox_item_discarded',{msgId,type:item.type,size:Number(item.fileInfo?.size||item.size||0)});
  if(activePid===item.peerId){
    const row=Array.from(document.querySelectorAll('.msg-row[data-msgid]')).find(el=>el.dataset.msgid===String(msgId));
    if(row)(row.closest('.msg-row-outer')||row).remove();
  }
  renderChatList().catch(()=>{});
  toast('Застрявшая отправка удалена');
  return true;
}
window.discardOutboxItem=discardOutboxItem;
window.refreshOutboxInspector=()=>{
  const box=document.getElementById('outboxInspector');
  const count=document.getElementById('outboxCount');
  if(!box)return;
  const items=_outboxLoad();
  if(count)count.textContent=String(items.length);
  box.innerHTML=items.length?items.map(item=>{
    const age=Math.max(0,Math.round((Date.now()-(item.ts||Date.now()))/60000));
    const peer=esc(String(item.peerId||'—'));
    const size=esc(_outboxItemSize(item));
    return `<div style="padding:10px 12px;border-top:1px solid rgba(255,255,255,.06);display:flex;gap:8px;align-items:center"><div style="min-width:0;flex:1"><div style="font-size:13px;font-weight:600">${esc(_outboxItemLabel(item))} · ${size}</div><div style="font-size:11px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${peer} · попыток: ${Number(item.attempts||0)} · ${age} мин назад</div></div><button class="btn btn-ghost" data-outbox-delete="${esc(item.msgId)}" style="margin:0;padding:7px 8px;font-size:11px;color:var(--err)">Удалить</button></div>`;
  }).join(''):'<div style="padding:12px;color:var(--muted);font-size:12px">Очередь отправки пуста</div>';
  box.querySelectorAll('[data-outbox-delete]').forEach(btn=>btn.onclick=async()=>{await discardOutboxItem(btn.dataset.outboxDelete);window.refreshOutboxInspector();});
};

async function _blobToObjectURL(blobId,mimeType){
  const buf=await loadBlob(blobId);
  if(!buf)return null;
  const blob=new Blob([buf],{type:mimeType||'application/octet-stream'});
  return URL.createObjectURL(blob);
}
const loadContacts=()=>lsGet('bc_contacts',[]).map(c=>({...c,avatar:(c.avatar&&c.avatar!=='👤')?c.avatar:null}));
const saveContacts=a=>{lsSet('bc_contacts',a);syncAccess();};

// ── ПРОФИЛЬ ПОЛЬЗОВАТЕЛЯ ───────────────────────────────────────────────────
// Профиль хранится только на устройствах. В сеть он попадает только внутри
// уже зашифрованного chat-envelope или зашифрованных метаданных файла.
const PROFILE_KEY='bc_my_profile_v1';
// В старых версиях profile-update ошибочно выставлял этот маркер до первого
// обычного сообщения. Однократно сбрасываем только служебные маркеры, чтобы
// уже существующие устройства тоже отправили профиль в первом сообщении.
try{
  if(localStorage.getItem('bc_profile_marker_migration_v2')!=='1'){
    for(let i=localStorage.length-1;i>=0;i--){
      const k=localStorage.key(i);
      if(k&&k.startsWith('bc_profile_sent_'))localStorage.removeItem(k);
    }
    localStorage.setItem('bc_profile_marker_migration_v2','1');
  }
}catch(e){}
function getMyProfile(){
  const p=lsGet(PROFILE_KEY,{name:'',avatar:'👤',version:1});
  return {name:String(p?.name||'').trim().slice(0,80),avatar:String(p?.avatar||'👤'),about:String(p?.about||'').slice(0,140),version:Number(p?.version||1)};
}
function avatarMarkup(value,extraClass=''){
  const v=String(value||'👤');
  if(/^data:image\/(png|jpe?g|webp);base64,[A-Za-z0-9+\/]+={0,2}$/i.test(v)){
    return `<img class="${esc(extraClass)}" src="${v}" alt="" draggable="false">`;
  }
  return esc(v.slice(0,8));
}
const KC_AVATAR_MAX=180000;
function kcAvatarJpeg(canvas){
  // Включая префикс data URL. Начинаем с прежнего качества.
  for(const quality of [.82,.76,.70,.62,.50,.36,.22]){
    const jpeg=canvas.toDataURL('image/jpeg',quality);
    if(jpeg.startsWith('data:image/jpeg;base64,')&&jpeg.length<=KC_AVATAR_MAX)return jpeg;
  }
  throw Error('avatar');
}
function _validRemoteProfile(p){
  if(!p||typeof p!=='object')return false;
  if(!(typeof p.name==='string'||typeof p.avatar==='string'))return false;
  if(String(p.name||'').length>80||String(p.about||'').length>140)return false;
  const av=String(p.avatar||'');
  if(av.length>KC_AVATAR_MAX)return false;
  // аватар: короткий текст/эмодзи либо строго base64-картинка (иначе можно «выйти» из атрибута src)
  if(av.length>8&&!/^data:image\/(png|jpe?g|webp);base64,[A-Za-z0-9+\/]+={0,2}$/i.test(av))return false;
  return true;
}
const REMOTE_PROFILE_PREFIX='bc_remote_profile_v1_';
const _remoteProfileKey=pid=>REMOTE_PROFILE_PREFIX+encodeURIComponent(String(pid||'').toLowerCase());
async function applyRemoteProfile(pid,p,createChat=true){
  if(!pid||pid===MY_ID||!_validRemoteProfile(p))return;
  const contacts=loadContacts();
  const contact=contacts.find(c=>c.id===pid);
  const chats=await loadChats();
  let c=chats.find(x=>x.peerId===pid);
  const version=Number(p.version||1);
  const pending=lsGet(_remoteProfileKey(pid),null);
  const knownVersion=Math.max(Number(c?.remoteProfileVersion||0),Number(pending?.version||0));
  if(knownVersion>version||knownVersion===version&&pending&&(!createChat||c)&&pending.avatar===p.avatar&&pending.name===p.name&&pending.about===p.about)return;
  // profile-update — это служебная синхронизация. Она не должна создавать
  // новый чат у получателя только из-за добавления контакта отправителем.
  if(!c&&!createChat){
    lsSet(_remoteProfileKey(pid),p);
    let changed=false;
    const remoteName=String(p.name||'').trim();
    const remoteAvatar=(p.avatar&&p.avatar!=='👤')?String(p.avatar):'';
    if(contact){
      if(remoteName&&(!contact.name||contact.nameSource==='profile')){contact.name=remoteName;contact.nameSource='profile';changed=true;}
      if(remoteAvatar&&(!contact.avatar||contact.avatar==='👤'||contact.avatarSource==='profile')){contact.avatar=remoteAvatar;contact.avatarSource='profile';changed=true;}
      contact.remoteProfileVersion=version;
      changed=true;
    }
    if(changed)saveContacts(contacts);
    renderContacts?.();
    wsAudit('profile_received_pending',{from:pid,version});
    return;
  }
  if(!c){c={peerId:pid,peerName:pid,avatar:'👤',lastMsg:null,lastMsgTime:null,unread:0};chats.push(c);}
  lsSet(_remoteProfileKey(pid),p);
  c.remoteProfileVersion=version;
  const remoteName=String(p.name||'').trim();
  const remoteAvatar=(p.avatar&&p.avatar!=='👤')?String(p.avatar):'';
  if(remoteName)c.remoteName=remoteName;
  if(remoteAvatar)c.remoteAvatar=remoteAvatar;
  // Контакт, добавленный только по ID, получает данные из профиля.
  // Старые вручную заданные имя/аватар не перезаписываем.
  let contactsChanged=false;
  if(contact){
    if(remoteName&&(!contact.name||contact.nameSource==='profile')){
      contact.name=remoteName;
      contact.nameSource='profile';
      contactsChanged=true;
    }
    if(remoteAvatar&&(!contact.avatar||contact.avatar==='👤'||contact.avatarSource==='profile')){
      contact.avatar=remoteAvatar;
      contact.avatarSource='profile';
      contactsChanged=true;
    }
  }
  // Ручное имя чата и имя контакта всегда имеют приоритет над профилем.
  if(c.nameSource!=='manual'&&(c.nameSource==='id'||c.nameSource==='profile'||!c.nameSource)){
    if((!contact?.name||contact?.nameSource==='profile')&&remoteName){c.peerName=remoteName;c.nameSource='profile';}
  }
  const placeholderAvatar=!c.avatar||c.avatar==='👤';
  if(placeholderAvatar||!c.avatarSource||c.avatarSource==='profile'){
    if((!contact?.avatar||contact?.avatarSource==='profile')&&remoteAvatar){c.avatar=remoteAvatar;c.avatarSource='profile';}
  }
  if(contactsChanged)saveContacts(contacts);
  await saveChats(chats);renderChatList().catch(()=>{});
  if(activePid===pid&&currentScreen==='scr-chat'){
    const n=$('peerName');if(n)n.textContent=c.peerName||pid;
    const a=$('chatHeaderAvatar');if(a)a.innerHTML=avatarMarkup(c.avatar||'👤');
  }
  wsAudit('profile_received',{from:pid,version});
}
// Подтверждения только от получателя. Нет подтверждения — полная совместимая копия.
const kcAssetsSeen=new Map();
function kcReceipts(who,gid=''){return 'k7.receipts.'+encodeURIComponent(gid)+'/'+who;}
function kcKnown(who,key,g){
  if(!K.fast73)return false;
  const recipients=g?g.groupMembers.filter(p=>p!==MY_ID):[who];
  return recipients.length&&recipients.every(p=>Date.now()-(lsGet(kcReceipts(p,g?.groupId),{})[key]||0)<7*86400000);
}
function kcAttachProfile(env,pid,g){
  const p=_profileForEnvelope();
  if(kcKnown(pid,'p'+p.version,g))env.profileVersion=p.version;
  else env.profile=p;
}
async function kcNote(target,g,note){
  if(!K.fast73||!wsUp||!target||target===MY_ID||isContactBlocked(target))return;
  const k=g?await _groupKeyObj(g):await getKey(target);if(!k)return;
  const payload=payloadToB64(await encData(ENC.encode(JSON.stringify({...note,target,from:MY_ID})),k));
  if(wsUp&&payload.length<6*1024*1024)wsSend({type:'asset-note',target,epoch:g?.groupEpoch,groupId:g?.groupId,payload,ephemeral:true});
}
function kcAssetConfirm(who,g,key){
  if(!K.fast73)return;
  const cache=who+'/'+(g?.groupId||'')+'/'+key,now=Date.now();
  if(now-(kcAssetsSeen.get(cache)||0)<10000)return;
  kcTouch(kcAssetsSeen,cache,now,300);
  kcNote(who,g,{op:'ok',key}).catch(()=>{});
}
async function kcAcceptNote(msg){
  const who=msg.from;if(!K.fast73||isContactBlocked(who)||(!msg.groupId&&restrictContact(who)))return;
  const g=msg.groupId?(await _groups()).find(x=>x.groupId===msg.groupId):null;
  if(msg.groupId&&(!g||!_groupMember(g,who)||!_groupMember(g,MY_ID)))return;
  const key=g?await _groupKeyObj(g):await getKey(who);if(!key)return;
  const v=JSON.parse(DEC.decode(await decData(base64ToArrayBuffer(msg.payload),key)));
  if(v.from!==who||v.target!==MY_ID||!/^(p[0-9]{1,18}|s[a-f0-9]{64})$/.test(v.key))return;
  const id=kcReceipts(who,msg.groupId),pid=g?g.groupId:who;
  if(v.op==='ok'){
    const known=lsGet(id,{});known[v.key]=Date.now();
    lsSet(id,Object.fromEntries(Object.entries(known).sort((a,b)=>b[1]-a[1]).slice(0,100)));return;
  }
  if(v.op==='need'){
    const known=lsGet(id,{});delete known[v.key];lsSet(id,known);
    if(v.key[0]==='p'){
      if(g||(await loadChats()).some(c=>c.peerId===who))await kcNote(who,g,{op:'replace',key:v.key,profile:_profileForEnvelope()});
      return;
    }
    const set=await _metaGet(kcSetKey(pid,v.key.slice(1)));
    if(set)await kcNote(who,g,{op:'replace',key:v.key,set,msgId:v.msgId});
    return;
  }
  if(v.op!=='replace')return;
  if(v.key[0]==='p'&&_validRemoteProfile(v.profile)){
    await applyRemoteProfile(who,v.profile,false);kcAssetConfirm(who,g,'p'+v.profile.version);return;
  }
  if(v.key[0]!=='s'||!v.set||!Array.isArray(v.set.stickers)||v.set.stickers.length>60)return;
  const m=await kcOne(pid,v.msgId);
  if(m?.type!=='recv'||m.missingSet!==v.key.slice(1)||m.setFrom!==who)return;
  const snap=await kcReceiveSet({stickerPack:{...v.set,v:1,index:m.setSlot}},m);
  if(!snap||snap.id!==v.key.slice(1))return;
  await withChatLock(pid,async()=>{
    const live=await kcOne(pid,v.msgId);if(!live||live.missingSet!==snap.id)return;
    live.setHash=snap.id;live.missingSet=null;
    await kcAppend(pid,live,snap);
    kcAssetConfirm(who,g,v.key);
    if(K.missingSet===live.id&&$('kPanel')?.querySelector('.kc-set'))kcOpenSet(g?_groupPid(pid):pid,live);
  });
}
async function kcProfileIn(from,g,env,create){
  if(_validRemoteProfile(env.profile)){
    await applyRemoteProfile(from,env.profile,create);
    if(lsGet(_remoteProfileKey(from),null)?.version===env.profile.version)
      kcAssetConfirm(from,g,'p'+env.profile.version);
  }else if(env.profileVersion){
    const prior=lsGet(_remoteProfileKey(from),null);
    if(!prior||Number(prior.version||0)<Number(env.profileVersion))kcNote(from,g,{op:'need',key:'p'+env.profileVersion}).catch(()=>{});
    else if(create&&!(await loadChats()).some(c=>c.peerId===from))await applyRemoteProfile(from,prior,true);
  }
}
async function kcResolveSet(env,m,from,g){
  const ref=env.setRef;
  if(!ref||!/^[0-9a-f]{64}$/.test(ref.id)||!Number.isInteger(ref.index)||ref.index<0||ref.index>=60)return kcReceiveSet(env,m);
  const data=await _metaGet(kcSetKey(g?.groupId||from,ref.id));
  m.setSlot=ref.index;m.setFrom=from;
  if(data&&data.stickers[ref.index]===m.sticker)m.setHash=ref.id;
  else m.missingSet=ref.id;
}
function kcSavedSet(m,from,g){
  if(m.missingSet)kcNote(from,g,{op:'need',key:'s'+m.missingSet,msgId:m.id}).catch(()=>{});
  else if(m.setHash)kcAssetConfirm(from,g,'s'+m.setHash);
}

function _profileForEnvelope(){
  const p=getMyProfile();
  return {name:p.name,avatar:p.avatar,about:p.about,version:p.version};
}
async function sendProfileUpdate(pid){
  if(!pid||pid===MY_ID||!wsUp)return false;
  const key=keyCache[pid]||await getKey(pid);if(!key)return false;
  const enc=await encData(ENC.encode(JSON.stringify({type:'profile-update',profile:_profileForEnvelope(),ts:Date.now()})),key);
  wsSend({type:'send-msg',target:pid,msgId:uid(),payload:payloadToB64(enc),silentPush:true});
  wsAudit('profile_update_sent',{to:pid,version:getMyProfile().version});return true;
}
function _queueProfileSync(pid){
  if(!pid||pid===MY_ID)return;
  const item=kcProfileItem(pid,getMyProfile().version);
  const pending=_outboxLoad().filter(i=>i.type!=='profile-update'||i.peerId!==pid);
  pending.push(item);_outboxSave(pending);
  _outboxDrainSoon();
  wsAudit('profile_sync_queued',{to:pid,version:getMyProfile().version});
}
function kcProfileItem(pid,version){
  return {type:'profile-update',peerId:pid,msgId:'profile-sync-'+MY_ID+'-'+pid+'-'+version,ts:Date.now(),nextTry:0,attempts:0};
}
async function _syncProfilesAfterConnect(){
  if(!wsUp)return;
  // Группы не являются личными контактами: для них нет public key и
  // profile-update/send-msg канала. Групповой ключ и служебные события идут
  // только через отдельный group-* протокол.
  const ids=[...new Set(loadContacts().map(c=>c?.id).filter(id=>id&&id!==MY_ID).concat(activePid&&activePid!==MY_ID&&!String(activePid).startsWith('group:')?[activePid]:[]))];
  const version=getMyProfile().version;
  const todo=new Set(ids.filter(pid=>!isContactBlocked(pid)&&!kcKnown(pid,'p'+version)));
  if(!todo.size)return;
  const pending=_outboxLoad().filter(i=>i.type!=='profile-update'||!todo.has(i.peerId));
  for(const pid of todo)pending.push(kcProfileItem(pid,version));
  _outboxSave(pending);
  _outboxDrainSoon();
}
// ── CHATS: IDB 'meta' — основное хранилище; localStorage — backup ──
// ВАЖНО: раньше чаты хранились ТОЛЬКО в localStorage → терялись при очистке браузера.
// Теперь IDB — главное, ls — быстрый кэш для первого рендера.
let _chatsCache=null;
const CHATS_META_KEY='bc_chats_v3';

async function loadChats(){
  if(_chatsCache!==null) return _chatsCache;
  // 1. Быстрый старт из localStorage (синхронно, чтобы список чатов появился сразу)
  const lsChats=lsGet('bc_chats',null);
  // 2. IDB — основное хранилище (async)
  let idbChats=null;
  try{ idbChats=await _metaGet(CHATS_META_KEY); }catch(e){storageWarning();throw e;}
  if(Array.isArray(idbChats)){
    // IDB есть — это самая свежая версия (могла быть обновлена в фоне)
    _chatsCache=idbChats;
  }else if(lsChats&&lsChats.length){
    // IDB пуст (первый запуск v3 или IDB очищен) — берём из ls и пишем в IDB
    _chatsCache=lsChats;
    _metaPut(CHATS_META_KEY,lsChats).catch(()=>{});
  }else{
    _chatsCache=[];
  }
  if(wsUp)_syncMuted(false);
  return _chatsCache;
}

async function saveChats(chats){
  _chatsCache=chats;
  if(opt('muteArchive',false))_syncMuted(false);
  // Пишем в оба хранилища параллельно
  try{ lsSet('bc_chats',chats); }catch(e){}
  try{ await _metaPut(CHATS_META_KEY,chats); }catch(e){
    // Retry один раз
    await new Promise(r=>setTimeout(r,80));
    try{ await _metaPut(CHATS_META_KEY,chats); }catch(e2){storageWarning();throw e2;}
  }
}
async function initFavoritesChat(){let chats=await loadChats();if(!chats.find(c=>c.peerId===MY_ID)){chats.push({peerId:MY_ID,peerName:'⭐ Избранное',avatar:'⭐',lastMsg:null,lastMsgTime:null,unread:0});await saveChats(chats);}}
async function warmAllChatKeys(){
  const chats=await loadChats();
  for(const chat of chats.slice(0,8)){
    if(chat.peerId===MY_ID)continue;
    if(chat.isGroup||String(chat.peerId||'').startsWith('group:'))continue;
    await getKey(chat.peerId).catch(()=>{});
  }
}
const chatLocks=new Map();
async function withChatLock(pid,fn){pid=String(pid).replace(/^group:/,'');while(chatLocks.get(pid))await chatLocks.get(pid);let resolveLock;const lockPromise=new Promise(res=>{resolveLock=res;});chatLocks.set(pid,lockPromise);try{return await fn();}finally{chatLocks.delete(pid);resolveLock();}}
async function upsertMsg(pid,m,pack){return withChatLock(pid,()=>kcAppend(pid,m,pack));}

// ── CRYPTO ──
const keyCache=Object.create(null);
async function deriveKey(pwd,peerId,saltHex,legacy=false){
  if(!window.argon2){
    const library=$('kcArgon');
    if(!library||library.dataset.failed)throw Error('argon2 unavailable');
    await new Promise((resolve,reject)=>{
      const timer=setTimeout(failed,20000);
      function done(){
        clearTimeout(timer);library.removeEventListener('load',done);library.removeEventListener('error',failed);
        if(window.argon2)resolve();else reject(Error('argon2 unavailable'));
      }
      function failed(){done();}
      library.addEventListener('load',done);library.addEventListener('error',failed);
    });
  }
  let saltBuf;
  if(legacy){
    saltBuf=new Uint8Array(32);saltBuf.set(ENC.encode([MY_ID,peerId].sort().join(':')).slice(0,32));
  }else{
    if(!/^[a-f0-9]{32}$/i.test(saltHex||''))throw Error('Invalid shared code');
    const code=Uint8Array.from(saltHex.match(/../g),p=>parseInt(p,16));
    const context=ENC.encode(JSON.stringify(['KChat-Argon2-802',...[MY_ID,peerId].sort()]));
    saltBuf=new Uint8Array(await crypto.subtle.digest('SHA-256',new Uint8Array([...code,...context])));
  }
  const result=await argon2.hash({pass:pwd,salt:saltBuf,time:A2_TIME,mem:A2_MEM,parallelism:A2_PAR,hashLen:32,type:argon2.ArgonType.Argon2id});const key=await crypto.subtle.importKey('raw',result.hash,{name:'AES-GCM'},false,['encrypt','decrypt']);result.hash.fill(0);return key;}

// Ключ чата хранится в IndexedDB как CryptoKey (неэкспортируемый объект).
// Раньше здесь в localStorage лежали и сам ключ (base64), и пароль открытым
// текстом — теперь пароль не сохраняется вообще, а ключ нельзя выгрузить в JS.
async function persistKey(pid,key){
  for(let i=0;i<2;i++){
    try{
      const d=await openMessagesDB();
      await new Promise((res,rej)=>{
        const tx=d.transaction('keys','readwrite');
        tx.objectStore('keys').put(key,pid);
        tx.oncomplete=()=>res();
        tx.onerror=()=>rej(tx.error);
      });
      return true;
    }catch(e){db=null;_dbOpenPromise=null;if(i===0)await new Promise(r=>setTimeout(r,80));}
  }
  return false;
}
async function loadPersistedKey(pid){
  // 1) IndexedDB (актуальный формат)
  try{
    const d=await openMessagesDB();
    const key=await new Promise((res,rej)=>{
      const tx=d.transaction('keys','readonly');
      const req=tx.objectStore('keys').get(pid);
      req.onsuccess=()=>res(req.result||null);
      req.onerror=()=>rej(req.error);
    });
    if(key)return key;
  }catch(e){db=null;_dbOpenPromise=null;throw e;}
  // 2) Разовая миграция старого raw-ключа из localStorage
  const b64=localStorage.getItem(`bc_secret_${pid}`);
  if(b64){
    try{
      const raw=Uint8Array.from(atob(b64),c=>c.charCodeAt(0));
      const key=await crypto.subtle.importKey('raw',raw,{name:'AES-GCM'},false,['encrypt','decrypt']);
      raw.fill(0);
      if(await persistKey(pid,key))localStorage.removeItem(`bc_secret_${pid}`);
      return key;
    }catch(e){}
  }
  return null;
}
const _publicKeyWaiters=new Map();
async function _identityLoad(){
  const d=await openMessagesDB();
  return new Promise((res,rej)=>{const tx=d.transaction('identity','readonly');const req=tx.objectStore('identity').get('self');req.onsuccess=()=>res(req.result||null);req.onerror=()=>rej(req.error);});
}
let kcIdentityJob=null;
function _ensureIdentity(){
  if(!kcIdentityJob)kcIdentityJob=kcLoadIdentity().finally(()=>{kcIdentityJob=null;});
  return kcIdentityJob;
}
async function kcLoadIdentity(){
  const current=await _identityLoad();
  if(current?.privateKey&&current.publicKey)return current;
  if(current)throw Error('invalid identity');
  const pair=await crypto.subtle.generateKey({name:'ECDH',namedCurve:'P-256'},false,['deriveKey']);
  const pub=payloadToB64(await crypto.subtle.exportKey('raw',pair.publicKey));
  const created={privateKey:pair.privateKey,publicKey:pub,createdAt:Date.now(),keyVersion:1};
  const d=await openMessagesDB();
  return new Promise((ok,no)=>{
    const tx=d.transaction('identity','readwrite'),os=tx.objectStore('identity'),r=os.get('self');
    r.onsuccess=()=>{if(!r.result)os.add(created,'self');};
    tx.oncomplete=()=>ok(r.result||created);
    tx.onabort=()=>no(tx.error);
  });
}
async function _publishIdentity(){
  if(!wsUp)return false;
  try{const identity=await _ensureIdentity();wsSend({type:'publish-public-key',publicKey:identity.publicKey,keyVersion:identity.keyVersion||1});wsAudit('identity_public_key_published',{keyVersion:identity.keyVersion||1});return true;}catch(e){wsAudit('identity_publish_failed',{error:String(e)});return false;}
}
function _requestPublicKey(pid){
  pid=(pid||'').toLowerCase();
  if(!pid||!wsUp)return Promise.resolve(null);
  const existing=_publicKeyWaiters.get(pid);
  if(existing)return existing.promise;
  let resolve;
  const promise=new Promise(r=>{resolve=r;});
  const timer=setTimeout(()=>{if(_publicKeyWaiters.get(pid)?.resolve===resolve){_publicKeyWaiters.delete(pid);resolve(null);}},6000);
  _publicKeyWaiters.set(pid,{resolve,timer,promise});
  wsSend({type:'get-public-key',peerId:pid});
  wsAudit('public_key_requested',{peerId:pid});
  return promise;
}
async function _getAutoChatKey(pid){
  pid=(pid||'').toLowerCase();
  if(!pid||pid===MY_ID||!wsUp)return null;
  const identity=await _ensureIdentity();
  const peer=await _requestPublicKey(pid);
  if(!peer?.publicKey)return null;
  const pinned=await kcPin(pid);
  if(pinned&&pinned.pub!==peer.publicKey){
    await kcObservePin(pid,pinned,peer.publicKey);
    return null;
  }
  return kcInstallPeer(pid,identity,peer.publicKey,false);
}
async function kcPeerPublic(pub){
  if(typeof pub!=='string'||pub.length!==88)throw Error('invalid public key');
  const raw=base64ToArrayBuffer(pub);
  if(raw.byteLength!==65||new Uint8Array(raw)[0]!==4||payloadToB64(raw)!==pub)throw Error('invalid public key');
  return crypto.subtle.importKey('raw',raw,{name:'ECDH',namedCurve:'P-256'},false,[]);
}
const kcPinId=p=>['trust751',MY_ID,p];
const kcChecks=new Map(),kcHolds=new Set(),kcShown=new Map();
window.addEventListener('storage',e=>{
  if(!e.key?.startsWith('bc_peerpub_'))return;
  const p=e.key.slice('bc_peerpub_'.length);
  delete keyCache[p];kcChecks.delete(p);
  if(activePid===p&&wsUp)warmKey(p);
});
async function kcPin(p){
  const db=await openMessagesDB();
  const pin=await new Promise((ok,no)=>{
    const r=db.transaction('identity').objectStore('identity').get(kcPinId(p));
    r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error);
  });
  return pin||lsGet(_peerPubKey(p),null);
}
async function kcWritePin(p,old,next,key){
  const db=await openMessagesDB();
  await new Promise((ok,no)=>{
    const tx=db.transaction(['identity','keys'],'readwrite'),os=tx.objectStore('identity'),r=os.get(kcPinId(p));
    r.onsuccess=()=>{
      const saved=r.result||lsGet(_peerPubKey(p),null);
      if(saved?.pub!==old?.pub||(saved?.rev||0)!==(old?.rev||0)){tx.abort();return;}
      if(key)tx.objectStore('keys').put(key,p);
      os.put({...next,rev:(old?.rev||0)+1},kcPinId(p));
    };
    tx.oncomplete=ok;tx.onabort=()=>no(tx.error||Error('trust state changed'));
  });
  try{lsSet(_peerPubKey(p),{pub:next.pub,ts:next.ts,verified:next.verified,rev:(old?.rev||0)+1});}catch{}
  kcChecks.delete(p);
}
async function kcInstallPeer(pid,identity,pub,verified,expected,pq=null){
  const publicKey=await kcPeerPublic(pub);
  const key=await crypto.subtle.deriveKey({name:'ECDH',public:publicKey},identity.privateKey,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
  const old=await kcPin(pid);
  if(verified&&(old?.pub!==expected?.pub||old?.rev!==expected?.rev))throw Error('key changed during confirmation');
  if(old&&old.pub!==pub&&!verified)throw Error('key changed');
  if(old&&old.pub!==pub)await kcDirect.reset(pid,true);
  const pin={pub,pq:pq||old?.pq||null,ts:Date.now(),verified:verified?identity.publicKey:(old?.verified||null),strict:!!old?.strict};
  await kcWritePin(pid,old,pin,key);
  keyCache[pid]=key;kcHolds.delete(pid);return key;
}
async function kcObservePin(p,pin,pub){
  if(!pin||!pub)return false;
  if(pub!==pin.pub){
    kcHolds.add(p);kcChecks.delete(p);
    if(!pin.paused)await kcWritePin(p,pin,{...pin,paused:true});
    kcKeyNotice(p);return false;
  }
  if(pin.paused)await kcWritePin(p,pin,{...pin,paused:false});
  kcHolds.delete(p);
  kcChecks.set(p,{pub,socket:ws,time:Date.now()});return true;
}
function kcResumeQueue(p){
  const list=_outboxLoad();let changed=false;
  for(const item of list)if(item.peerId===p&&item.awaitTrust){
    delete item.awaitTrust;item.nextTry=0;changed=true;
  }
  if(changed){_outboxSave(list);_outboxDrainSoon();}
}
function kcWaitKey(p,reason){
  if(Date.now()-(kcShown.get(p)||0)>60000){kcShown.set(p,Date.now());toast(reason,'warn');}
  throw Object.assign(Error('waiting for secure channel'),{waitKey:true});
}
async function kcCanSend(p,kind,modern=false){
  if(!p||p===MY_ID||p.startsWith('group:'))return false;
  const pin=await kcPin(p);
  if(kcHolds.has(p)||pin?.paused)kcWaitKey(p,'Отправка приостановлена. Сверьте код безопасности в профиле.');
  if(!pin)return false;
  if(!pin.strict&&!wsUp)return false;
  const self=await _ensureIdentity();
  if(pin.strict&&pin.verified!==self.publicKey)kcWaitKey(p,'Снова сверьте код безопасности в профиле.');
  const last=kcChecks.get(p);
  if(!last||last.pub!==pin.pub||last.socket!==ws||Date.now()-last.time>60000){
    const peer=wsUp?await _requestPublicKey(p):null;
    if(!peer?.publicKey||!await kcObservePin(p,pin,peer.publicKey))
      kcWaitKey(p,'Ждём подтверждения ключа собеседника.');
  }
  if(!pin.strict)return false;
  if(kind!=='call'&&!(modern&&kind==='message'&&ws&&ws===pqSocket)){
    const tx=await kcDirect.load(p,'tx');
    if(kind==='file'&&tx.c?.files===false&&Date.now()-tx.c.created<300000)
      kcWaitKey(p,'Для этой отправки обновите оба приложения до версии 8.0.0.');
    if(!tx.c||(kind==='file'&&!tx.c.files)){
      kcDirect.start(p,true).catch(()=>{});
      kcWaitKey(p,'Ждём защищённого сеанса. Откройте чат на обоих устройствах.');
    }
  }
  return true;
}
async function kcActionAllowed(p,kind){
  try{await kcCanSend(p,kind,true);return true;}
  catch(e){if(!e.waitKey)toast('Не удалось проверить ключ','err');return false;}
}
function kcDeferTrust(item){
  _outboxPatch(item.msgId,{awaitTrust:true,nextTry:Date.now()+20000});
}
const kcKeyJobs=new Map(),kcWarnings=new Map();
function kcKeyNotice(p){
  if(Date.now()-(kcWarnings.get(p)||0)<15000)return;
  kcWarnings.set(p,Date.now());
  toast('Ключ собеседника изменился. Сверьте код безопасности в профиле.','warn');
}
async function getKey(pid){
  if(keyCache[pid])return keyCache[pid];
  if(kcKeyJobs.has(pid))return kcKeyJobs.get(pid);
  const job=(async()=>{
    const k=await loadPersistedKey(pid);
    if(k)return keyCache[pid]=k;
    try{return await _getAutoChatKey(pid);}
    catch(e){wsAudit('auto_chat_key_failed',{peerId:pid,error:String(e)});return null;}
  })();
  kcKeyJobs.set(pid,job);
  try{return await job;}finally{kcKeyJobs.delete(pid);}
}
async function kcWarmSession(pid){
  if(!wsUp||!pid||pid===MY_ID||pid.startsWith('group:')||isContactBlocked(pid))return;
  const pin=await kcPin(pid);
  if(pin){
    const peer=await _requestPublicKey(pid);
    if(peer?.publicKey&&!await kcObservePin(pid,pin,peer.publicKey))return;
  }
  if(keyCache[pid]){await kcDirect.start(pid);kcResumeQueue(pid);}
}
function warmKey(pid){getKey(pid).then(k=>{updateSendBtn();if(k)kcWarmSession(pid).catch(()=>{});}).catch(()=>{});}
async function forgetKey(pid){
  delete keyCache[pid];
  await kcDirect.reset(pid);
  try{
    const d=await openMessagesDB();
    await new Promise((res)=>{const tx=d.transaction('keys','readwrite');tx.objectStore('keys').delete(pid);tx.oncomplete=()=>res();tx.onerror=()=>res();});
  }catch(e){}
  try{localStorage.removeItem(`bc_secret_${pid}`);}catch(e){}
}
async function encData(data,key,additionalData){const iv=crypto.getRandomValues(new Uint8Array(12));const ct=await crypto.subtle.encrypt({name:'AES-GCM',iv,...(additionalData?{additionalData}:{})},key,data);const out=new Uint8Array(12+ct.byteLength);out.set(iv);out.set(new Uint8Array(ct),12);return out.buffer;}
async function decData(buf,key,additionalData){const d=new Uint8Array(buf);return crypto.subtle.decrypt({name:'AES-GCM',iv:d.slice(0,12),...(additionalData?{additionalData}:{})},key,d.slice(12));}
// Личные сообщения. Согласование внутри существующего зашифрованного канала.
// Каждое направление имеет отдельную эфемерную DH-пару и цепочку HMAC.
// Ключи цепочки сохраняются в identity как неэкспортируемые CryptoKey.
// Signal 8 is negotiated only with a server and recipient supporting the new directory.
// Responses bypass the chat queue so an offline-session request cannot block its own reply.
const pqWait=new Map();
let pqSocket=null,pqModule=null,pqStarting=null,pqRefresh=null,pqLocal=null;
function pqRPC(action,args={}){
  return new Promise((ok,no)=>{
    if(!wsUp||ws!==pqSocket||!ws)return no(Error('PQ offline'));
    const ticket=uid();
    const timer=setTimeout(()=>{pqWait.delete(ticket);no(Error('PQ timeout'));},12000);
    pqWait.set(ticket,m=>{clearTimeout(timer);pqWait.delete(ticket);m.error?no(Object.assign(Error('PQ unavailable'),{reason:m.error})):ok(m);});
    wsSend({type:'pq-'+action,...args,ticket,ephemeral:true});
  });
}
const recentIdentities=new Map();
async function pqGuard(p,id,receiving=false){
  const pin=await kcPin(p);
  if(pin?.paused||kcHolds.has(p))kcWaitKey(p,'Сверьте код безопасности собеседника.');
  if(!receiving){
    const checked=recentIdentities.get(p);
    if(!checked||checked.id!==id||checked.ws!==ws||Date.now()-checked.time>60000){
      const response=await pqRPC('lookup',{target:p});
      if(response.identity!==id)kcWaitKey(p,'Отправка остановлена. Проверьте новый код безопасности.');
      recentIdentities.set(p,{id,ws,time:Date.now()});
    }
  }
  if(pin?.pq&&pin.pq!==id)kcWaitKey(p,'Изменился ключ сеанса. Сверьте код безопасности.');
  if(!receiving&&pin?.strict&&pin.pq!==id)kcWaitKey(p,'Сверьте новый код безопасности в профиле для строгого режима.');
}
async function pqOpen(){
  await _vaultReady;
  if(!pqModule){
    if(!pqStarting)pqStarting=import('./signal/protocol.js?v=8.0.3').then(m=>m.connect({
      me:MY_ID,database:openMessagesDB,master:_vaultDEK,rpc:pqRPC,guard:pqGuard
    })).finally(()=>{pqStarting=null;});
    pqModule=await pqStarting;
  }
  return pqModule;
}
function pqPublish(){
  if(!pqRefresh)pqRefresh=pqOpen().then(x=>x.publish()).then(id=>{
    pqLocal=id;_outboxDrainSoon();return id;
  }).finally(()=>{pqRefresh=null;});
  return pqRefresh;
}
function pqWake(){
  if(!wsUp||!ws||ws!==pqSocket)return;
  pqPublish().then(()=>kcLater('pq-keys',6*3600000,pqWake)).catch(()=>{
    kcLater('pq-keys',60000,pqWake);
    if(!K.pqWarning){K.pqWarning=true;toast('Не удалось подготовить защищённые сеансы. Проверьте обновление приложения.','warn');}
  });
}
async function pqReady(){
  const m=await pqOpen();if(!pqLocal)await pqPublish();return m;
}
async function pqSend(p,w,env,base,retry){
  if(ws?._kcWaiting)kcWaitKey(p,'Ждём ответа сервера.');
  if(ws&&ws===pqSocket){
    try{
      const m=await pqReady();
      const packet=await m.seal(p,w,env,base,retry,encData);
      if(packet)return packet;
    }catch(e){
      if(e.waitKey)throw e;
      if(e.reason==='privacy')kcWaitKey(p,'Собеседник ограничил приём сообщений.');
      if(e.reason==='busy')kcWaitKey(p,'Сервер временно ограничил создание сеансов. Повторим позже.');
      kcWaitKey(p,'Ждём подтверждения защищённого сеанса. Проверьте подключение и ключи.');
    }
  }
  const pin=await kcPin(p);
  if(pin?.pq||await pqHasPeer(p))kcWaitKey(p,'Для этого чата требуется защищённый сеанс K-Chat 8.');
  return null;
}
async function pqHasPeer(p){
  const d=await openMessagesDB();
  return new Promise((ok,no)=>{
    const r=d.transaction('identity').objectStore('identity').getKey(['pq8',MY_ID,'peer:'+p]);
    r.onsuccess=()=>ok(!!r.result);r.onerror=()=>no(r.error);
  });
}
function kcSession(me,sendControl){
  const wc=crypto.subtle, pending=new Map(), busy=new Map();
  const id=(p,side)=>['kchat75',me,p,side];
  const bytes=v=>ENC.encode(JSON.stringify(v));
  const nonce=()=>payloadToB64(crypto.getRandomValues(new Uint8Array(18)));
  const valid=s=>typeof s==='string'&&/^[a-zA-Z0-9+/]{24}$/.test(s);
  function lock(p,side,fn){
    const tag=JSON.stringify(id(p,side));
    if(navigator.locks?.request)return navigator.locks.request(tag,fn);
    const job=(busy.get(tag)||Promise.resolve()).then(fn,fn);
    busy.set(tag,job);
    return job.finally(()=>{if(busy.get(tag)===job)busy.delete(tag);});
  }
  async function load(p,side){
    const db=await openMessagesDB();
    return new Promise((ok,no)=>{
      const r=db.transaction('identity').objectStore('identity').get(id(p,side));
      r.onsuccess=()=>ok(r.result||{revision:0});
      r.onerror=()=>no(r.error);
    });
  }
  // Optimistic revision check is also needed on older WebViews without Web Locks.
  async function save(p,side,s,wire,packet){
    const db=await openMessagesDB();
    return new Promise((ok,no)=>{
      const t=db.transaction('identity','readwrite'),os=t.objectStore('identity'),k=id(p,side),r=os.get(k);
      r.onsuccess=()=>{
        if((r.result?.revision||0)!==s.revision){t.abort();return;}
        os.put({...s,revision:s.revision+1},k);
        if(wire)os.put({packet,created:Date.now()},id(p,'wire:'+wire));
      };
      t.oncomplete=()=>ok();t.onabort=()=>no(t.error||Error('session changed'));
    });
  }
  const dh={name:'ECDH',namedCurve:'P-256'};
  const mac={name:'HMAC',hash:'SHA-256',length:256};
  async function pair(){
    const keys=await wc.generateKey(dh,false,['deriveBits']);
    return {priv:keys.privateKey,pub:payloadToB64(await wc.exportKey('raw',keys.publicKey))};
  }
  async function root(priv,pub,context){
    if(typeof pub!=='string'||pub.length!==88)throw Error('session public key');
    const remote=await wc.importKey('raw',base64ToArrayBuffer(pub),dh,false,[]);
    const secret=await wc.deriveBits({name:'ECDH',public:remote},priv,256);
    try{
      const k=await wc.importKey('raw',secret,'HKDF',false,['deriveKey']);
      return await wc.deriveKey({name:'HKDF',hash:'SHA-256',salt:new Uint8Array(32),
        info:bytes(['K-Chat/7.5/direction',...context])},k,mac,false,['sign']);
    }finally{new Uint8Array(secret).fill(0);}
  }
  async function step(c){
    async function child(label,algorithm,uses){
      const raw=await wc.sign('HMAC',c.key,Uint8Array.of(label));
      try{return await wc.importKey('raw',raw,algorithm,false,uses);}
      finally{new Uint8Array(raw).fill(0);}
    }
    const [mk,next]=await Promise.all([child(1,'AES-GCM',['encrypt','decrypt']),child(2,mac,['sign'])]);
    c.key=next;c.n++;return mk;
  }
  // Resend the same request if the other phone was offline. Private offer expires in RAM.
  async function begin(p,force=false){
    return lock(p,'tx',async()=>{
      const s=await load(p,'tx'),now=Date.now();
      if(!force&&s.c&&s.c.files!==undefined&&s.c.n<128&&now-s.c.created<86400000)return;
      let a=pending.get(p);
      if(a&&now-a.sent<10000)return;
      if(!a||now-a.created>60000){
        a={...await pair(),q:nonce(),created:now};pending.set(p,a);
        setTimeout(()=>{if(pending.get(p)===a)pending.delete(p);},61000);
      }
      const rx=await load(p,'rx');
      a.sent=now;
      return {type:'kc75-hello',from:me,to:p,q:a.q,pub:a.pub,files:1,need:!rx.chains?.length};
    });
  }
  async function start(p,force=false){
    const hello=await begin(p,force);
    if(hello)await sendControl(p,hello);
  }
  async function control(p,x){
    if(x.from!==p||x.to!==me||p===me||!valid(x.q))return;
    if(x.type==='kc75-hello'){
      let renew=false;
      const reply=await lock(p,'rx',async()=>{
        const s=await load(p,'rx');
        s.chains=s.chains||[];
        const seen=s.chains.find(c=>c.q===x.q);
        if(seen)return seen.reply;
        if(s.chains.filter(c=>!c.used&&Date.now()-c.created<60000).length>=4)return;
        const b=await pair(),sid=nonce();
        const key=await root(b.priv,x.pub,[p,me,x.q,sid,x.pub,b.pub]);
        const reply={type:'kc75-answer',from:me,to:p,q:x.q,sid,pub:b.pub,files:1};
        const fresh={sid,q:x.q,key,n:0,reply,created:Date.now(),skip:[]};
        s.chains=[fresh,...s.chains.filter((c,i)=>i===0||Date.now()-(c.used||c.created)<30*86400000)].slice(0,12);
        await save(p,'rx',s);renew=x.need===true;return reply;
      });
      if(reply){await sendControl(p,reply);await start(p,renew||(x.files===1&&(await load(p,'tx')).c?.files===false));}
    }else if(x.type==='kc75-answer'&&valid(x.sid)){
      await lock(p,'tx',async()=>{
        const a=pending.get(p);
        if(!a||a.q!==x.q||Date.now()-a.created>60000)return;
        const s=await load(p,'tx');
        const key=await root(a.priv,x.pub,[me,p,a.q,x.sid,a.pub,x.pub]);
        s.since=s.since||Date.now();
        s.c={sid:x.sid,key,n:0,created:Date.now(),files:x.files===1};
        await save(p,'tx',s);pending.delete(p);
        if(me===MY_ID)kcResumeQueue(p);
      });
    }
  }
  const auth=(from,to,wire,sid,n)=>bytes(['K-Chat/7.5/message',from,to,wire,sid,n]);
  const types=new Set(['msg','media','sticker','edit','reaction']);
  async function seal(p,wire,env,base,retry=false){
    if(!types.has(env.type))throw Error('unsupported session payload');
    if(me===MY_ID){
      await kcCanSend(p,'message',true);
      const modern=await pqSend(p,wire,env,base,retry);
      if(modern)return modern;
    }
    const strict=me===MY_ID&&await kcCanSend(p,'message');
    const packet=await lock(p,'tx',async()=>{
      const s=await load(p,'tx');
      if(!s.c){if(strict)kcWaitKey(p,'Ждём защищённого сеанса.');return null;}
      if(retry){
        const cached=await load(p,'wire:'+wire);
        if(cached.packet&&cached.created>=s.since)return cached.packet;
      }
      const c=s.c,n=c.n,sid=c.sid;
      const mk=await step(c),iv=crypto.getRandomValues(new Uint8Array(12));
      const ct=await wc.encrypt({name:'AES-GCM',iv,additionalData:auth(me,p,wire,sid,n)},mk,bytes(env));
      // Binary inner framing avoids a second Base64 copy of stickers and inline media.
      const out=new Uint8Array(41+ct.byteLength);
      out[0]=0x75;out.set(ENC.encode(sid),1);new DataView(out.buffer).setUint32(25,n);
      out.set(iv,29);out.set(new Uint8Array(ct),41);
      const enc=await encData(out,base);
      await save(p,'tx',s,retry?wire:null,enc);
      if(c.n>=128||Date.now()-c.created>=86400000)setTimeout(()=>start(p).catch(()=>{}),0);
      return enc;
    });
    if(!packet)start(p).catch(()=>{});
    if(packet)return packet;
    return encData(bytes({...env,kc75:true}),base);
  }
  async function legacyBlocked(p){
    if(me!==MY_ID)return false;
    const pin=await kcPin(p);
    if(!pin?.pq&&!await pqHasPeer(p))return false;
    if(!K.legacyAlert){K.legacyAlert=true;toast('Устаревший пакет отклонён. Попросите собеседника обновить приложение и отправить сообщение снова.','warn');}
    wsAudit('old_format_rejected');return true;
  }
  async function receive(p,wire,buf,base,apply){
    const raw=new Uint8Array(await decData(buf,base));
    if(raw[0]===128&&me===MY_ID){
      const m=await pqReady();
      return m.receive(p,wire,raw,env=>{
        if(!types.has(env.type)||!_envIdsSafe(env)||(!['edit','reaction'].includes(env.type)&&env.id!==wire))throw Error('session envelope');
        return apply(env);
      });
    }
    if(raw[0]!==0x75){
      const env=JSON.parse(DEC.decode(raw));
      if(env.type==='kc75-hello'||env.type==='kc75-answer')return control(p,env);
      if((types.has(env.type)||env.type==='voice'||env.type==='video_note')&&await legacyBlocked(p))return;
      if(env.kc75&&types.has(env.type))start(p).catch(()=>{});
      return apply(env);
    }
    if(await legacyBlocked(p))return;
    if(!wire||raw.length<57)throw Error('invalid session frame');
    const sid=DEC.decode(raw.slice(1,25)),n=new DataView(raw.buffer).getUint32(25);
    if(!valid(sid))throw Error('invalid session id');
    return lock(p,'rx',async()=>{
      const s=await load(p,'rx');
      s.chains=s.chains||[];
      const c=s.chains.find(k=>k.sid===sid);
      if(!c)throw Error('unknown session');
      const now=Date.now();
      c.skip=c.skip.filter(k=>now-k.at<30*86400000);
      let mk;
      if(n<c.n){
        const i=c.skip.findIndex(k=>k.n===n);
        if(i<0)return; // ACK repeated delivery without applying the message twice.
        mk=c.skip.splice(i,1)[0].key;
      }else{
        if(n-c.n>256)throw Error('session gap');
        while(c.n<n){const index=c.n;c.skip.push({n:index,key:await step(c),at:now});}
        mk=await step(c);
      }
      const plain=await wc.decrypt({name:'AES-GCM',iv:raw.slice(29,41),additionalData:auth(p,me,wire,sid,n)},mk,raw.slice(41));
      const env=JSON.parse(DEC.decode(plain));
      if(!types.has(env.type)||!_envIdsSafe(env)||(!['edit','reaction'].includes(env.type)&&env.id!==wire))throw Error('session envelope');
      await apply(env);
      c.skip=c.skip.slice(-256);c.used=now;
      s.chains=s.chains.filter((x,i)=>i===0||now-(x.used||x.created)<=30*86400000).slice(0,12);
      await save(p,'rx',s);
    });
  }
  async function reset(p,change=false){
    if(me===MY_ID&&await pqHasPeer(p))await (await pqOpen()).reset(p,change);
    pending.delete(p);
    for(const side of ['rx','tx'])await lock(p,side,async()=>{
      const s=await load(p,side);await save(p,side,{revision:s.revision});
    });
  }
  async function release(p,wire){
    if(me===MY_ID&&pqModule)await pqModule.release(p,wire);
    const db=await openMessagesDB();
    db.transaction('identity','readwrite').objectStore('identity').delete(id(p,'wire:'+wire));
  }
  return {start,control,seal,receive,reset,load,release};
}
const kcDirect=kcSession(MY_ID,async(p,env)=>{
  if(!wsUp||p===MY_ID||p.startsWith('group:')||isContactBlocked(p))return;
  const key=keyCache[p];if(!key)return;
  const payload=payloadToB64(await encData(ENC.encode(JSON.stringify(env)),key));
  wsSend({type:'send-msg',target:p,msgId:uid(),ephemeral:true,payload});
});

let _kmResolve=null,_kmReject=null,_kmPid=null;
function freshChatSalt(){return Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');}
function promptKey(pid){
  $('keySaltLegacy').checked=false;
  $('keySalt802').disabled=false;
  $('keySalt802').value=lsGet('k8.salt.'+pid,null)||freshChatSalt();
  $('keySaltLegacy').onchange=()=>{$('keySalt802').disabled=$('keySaltLegacy').checked;};
  return new Promise((res,rej)=>{_kmResolve=res;_kmReject=rej;_kmPid=pid;loadChats().then(chats=>{const chat=chats.find(c=>c.peerId===pid)||{};$('keyModalTitle').innerHTML=`<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4" /> <path d="m21 2-9.6 9.6" /> <circle cx="7.5" cy="15.5" r="5.5" /> </svg> Ключ для «${esc(chat.peerName||pid)}»`;});$('keyModalPwd').value='';$('keySpinner').style.display='none';$('keyModalBtn').disabled=false;$('keyModalBtn').textContent='Продолжить';$('keyModalOverlay').classList.add('open');setTimeout(()=>$('keyModalPwd').focus(),300);});}
$('keyModalPwd')?.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();submitKeyModal();}});
window.submitKeyModal=async function(){const pwd=$('keyModalPwd').value;if(pwd.length<16){toast('Пароль должен быть не менее 16 символов','err');return;}$('keySpinner').style.display='flex';$('keyModalBtn').disabled=true;$('keyModalBtn').textContent='Вычисление…';try{const salt=$('keySalt802').value.trim(),legacy=$('keySaltLegacy').checked;
  const key=await deriveKey(pwd,_kmPid,salt,legacy);
  if(!legacy)lsSet('k8.salt.'+_kmPid,salt);$('keyModalPwd').value='';keyCache[_kmPid]=key;localStorage.removeItem(`bc_pwd_${_kmPid}`);sessionStorage.removeItem(`bc_pwd_${_kmPid}`);if($('keyModalRemember').checked){await persistKey(_kmPid,key);}$('keyModalOverlay').classList.remove('open');if(_kmResolve){_kmResolve(key);_kmResolve=null;}updateSendBtn();_resolvePendingFileMeta(_kmPid).catch(()=>{});}catch(e){toast('Ошибка вычисления ключа','err');$('keySpinner').style.display='none';$('keyModalBtn').disabled=false;$('keyModalBtn').textContent='Продолжить';}};
window.cancelKeyModal=function(){$('keyModalOverlay').classList.remove('open');if(_kmReject){_kmReject(new Error('cancelled'));_kmReject=null;}};
async function ensureKey(pid){let key=await getKey(pid);if(key)return key;return promptKey(pid);}

// ══════════════════════════════════════════════════════
// ── АНИМИРОВАННЫЕ СТАТУСЫ (Telegram-style, heartbeat) ──
// ══════════════════════════════════════════════════════
// activityType: 'typing'|'recording'|'recording_video'|'sending_voice'|'sending_circle'|'sending_video'|'sending_file'|'choosing_sticker'|null
const ACTIVITY_LABELS={
  typing:'печатает',
  recording:'записывает голосовое',
  recording_video:'записывает видео',
  sending_voice:'отправляет голосовое',
  sending_circle:'отправляет видеокружок',
  sending_video:'отправляет видео',
  sending_file:'отправляет файл',
  choosing_sticker:'выбирает стикер',
};
let _peerActivityInterval=null;
let _peerActivityDots=1;
let _peerActivityType=null;
// Таймер сброса — сбрасывается при каждом heartbeat (5с > интервал 3с)
let _activityClearTimer=null;

function startPeerActivity(type){
  // Всегда сбрасываем таймер автосброса при любом входящем heartbeat-сигнале
  clearTimeout(_activityClearTimer);
  // Автосброс через 5с если heartbeat прекратились (интервал отправки 3с + 2с запас)
  _activityClearTimer=setTimeout(()=>{stopPeerActivity();updateBar();},5000);

  _stopConnDots();
  if(_peerActivityType===type) return; // уже показываем этот тип, таймер уже обновлён

  // Новый тип — перезапускаем анимацию
  if(_peerActivityInterval){clearInterval(_peerActivityInterval);_peerActivityInterval=null;}
  _peerActivityType=type;
  _peerActivityDots=1;
  const base=ACTIVITY_LABELS[type]||'печатает';
  kcHeaderLive();
  function render(){
    kcPresence('activity',base+'.'.repeat(_peerActivityDots));
    _peerActivityDots=_peerActivityDots>=3?1:_peerActivityDots+1;
  }
  render();
  _peerActivityInterval=setInterval(render,500);
}

function stopPeerActivity(){
  if(_peerActivityInterval){clearInterval(_peerActivityInterval);_peerActivityInterval=null;}
  clearTimeout(_activityClearTimer);_activityClearTimer=null;
  _peerActivityType=null;
  _peerActivityDots=1;
}

// ── WEBSOCKET ──
let ws=null,wsUp=false,wsRetry=0,pingInterval=null;
let lastHiddenTime=0,ignoreNextVisibilityReturn=false,_nativePickerOpen=false;
const WS_DELAYS=[2000,3000,5000,8000,15000,30000];

// ── SCROLL STATE (Telegram-стиль) ──
let _lastScrollPos = 0;  // Последняя позиция скролла
let _isScrollingUp = false;  // Пользователь скроллит вверх

// ── Network Quality (ручной выбор пользователем) ─────────────────────────────
// Тип сети выбирается вручную в настройках. По умолчанию — 4G.
// Возможные значения: 'wifi', '4g', 'hspa', '3g', '2g', 'edge'
const NET_TYPE_LABELS = {
  'wifi':  { label: 'WiFi', cls: 'fast' },
  '4g':    { label: '4G',   cls: 'fast' },
  'hspa':  { label: 'H',    cls: 'medium' },
  '3g':    { label: '3G',   cls: 'medium' },
  '2g':    { label: '2G',   cls: 'slow' },
  'edge':  { label: 'E',    cls: 'ultra-slow' },
};

const _netQuality = {
  type: lsGet('bc_net_type', '4g'),

  setType(t) {
    this.type = t;
    lsSet('bc_net_type', t);
    this.renderBadge();
  },

  renderBadge() {
    const b = $('netTypeBadge');
    if (!b) return;
    const info = NET_TYPE_LABELS[this.type] || NET_TYPE_LABELS['4g'];
    b.textContent = info.label;
    b.className = 'net-type-badge ' + info.cls;
  },

  // Группировка для упрощения логики в старых местах
  isSlow() { return this.type === 'edge' || this.type === '2g'; },
  isSlowOrMedium() { return this.type === 'edge' || this.type === '2g' || this.type === '3g' || this.type === 'hspa'; },

  // Детальные параметры для каждого типа сети
  getParams() {
    switch(this.type) {
      // WiFi: фото идут без перекодирования, голос — 48 kHz Opus с максимальным
      // практически поддерживаемым MediaRecorder битрейтом.
      case 'wifi': return { chunk: 512*1024, batch: 5, delay: 0,   imgW: 2560, imgH: 1440, imgQ: 0.92, voiceBr: 64000, videoBr: 4000000, vnW: 1080, vnH: 1080, vnFps: 30, vnTs: 200, mult: 0.8 };
      case '4g':   return { chunk: 256*1024, batch: 3, delay: 10,  imgW: 1280, imgH: 720,  imgQ: 0.72, voiceBr: 32000, videoBr: 800000,  vnW: 640, vnH: 640, vnFps: 30, vnTs: 300, mult: 1.0 };
      case 'hspa': return { chunk: 128*1024, batch: 2, delay: 30,  imgW: 1024, imgH: 720, imgQ: 0.65, voiceBr: 24000, videoBr: 500000,  vnW: 480, vnH: 480, vnFps: 24, vnTs: 500, mult: 1.3 };
      case '3g':   return { chunk: 64*1024,  batch: 2, delay: 60,  imgW: 800, imgH: 600, imgQ: 0.55, voiceBr: 24000,  videoBr: 350000,  vnW: 480, vnH: 480, vnFps: 20, vnTs: 600, mult: 1.6 };
      case '2g':   return { chunk: 16*1024,  batch: 1, delay: 120, imgW: 640, imgH: 480, imgQ: 0.45, voiceBr: 16000,  videoBr: 150000,  vnW: 320, vnH: 320, vnFps: 15, vnTs: 1000, mult: 2.2 };
      case 'edge': return { chunk: 8*1024,   batch: 1, delay: 200, imgW: 480, imgH: 360, imgQ: 0.35, voiceBr: 12000,  videoBr: 100000,  vnW: 240, vnH: 240, vnFps: 10, vnTs: 1500, mult: 3.0 };
      default:     return this.getParams.call({type:'4g'});
    }
  },

  multiplier() { return this.getParams().mult; }
};
_netQuality.renderBadge();

// ── ОПТИМИЗАЦИЯ 2: Adaptive Reconnect с Jitter ──────────────────────────────
// Задержка учитывает тип сети + ±30% jitter
function wsReconnectDelay(attempt) {
  const base = WS_DELAYS[Math.min(attempt, WS_DELAYS.length - 1)];
  const scaled = Math.round(base * _netQuality.multiplier());
  const jitter = scaled * 0.3;
  return Math.round(scaled - jitter + Math.random() * jitter * 2);
}

// ── Persistent Outbox (единая очередь) ───────────────────────────────────────
// Поддерживает: msg, media, file, voice, sticker, video_note.
// Метаданные — в localStorage, сами бинарные данные — в IndexedDB ('blobs').
const OUTBOX_KEY = 'bc_outbox_v2';
const OUTBOX_TTL = 30 * 24 * 60 * 60 * 1000; // 30 дней

function _outboxLoad() {
  return lsGet(OUTBOX_KEY, []).filter(x=>x&&x.msgId);
}
function _outboxSave(items) {
  if(K.queueLocked)throw Error('queue unavailable');lsSet(OUTBOX_KEY,items);
}
function _outboxPush(item) {
  const items = _outboxLoad();
  const i = items.findIndex(x => x.msgId === item.msgId);
  if (i === -1) {
    items.push({ ...item, ts: item.ts || Date.now() });
  } else {
    items[i] = { ...items[i], ...item };
  }
  _outboxSave(items);
  wsAudit('outbox_queued',{msgId:item.msgId,type:item.type,peerId:item.peerId||null});
}
function _outboxPatch(msgId, patch) {
  const items = _outboxLoad();
  const i = items.findIndex(x => x.msgId === msgId);
  if (i === -1) return;
  items[i] = { ...items[i], ...patch };
  _outboxSave(items);
}
function _outboxRemove(msgId) {
  const rows=_outboxLoad(),item=rows.find(x=>x.msgId===msgId);
  _outboxSave(rows.filter(x=>x.msgId!==msgId));
  if(item?.peerId)kcDirect.release(item.peerId,msgId).catch(()=>{});
}
let _outboxSoonTimer = null;
function _outboxDrainSoon() {
  if (!wsUp) return;
  if (_outboxSoonTimer) clearTimeout(_outboxSoonTimer);
  _outboxSoonTimer = setTimeout(() => { _outboxSoonTimer = null; _drainOutbox().catch(() => {}); }, 30);
}
// Разовая миграция старой очереди (после инициализации всех констант).
_vaultReady.then(()=>{if(!K.queueLocked)_migrateLegacyOutbox();});

function _blobToDataURL(buf, mime){
  return new Promise(res=>{
    try{
      const r=new FileReader();
      r.onload=()=>res(r.result);
      r.onerror=()=>res(null);
      r.readAsDataURL(new Blob([buf],{type:mime||'application/octet-stream'}));
    }catch(e){res(null);}
  });
}

// Отправляет запись очереди. true = отправлено в сокет (но ещё не подтверждено
// сервером; из очереди запись убирается только по msg-accepted).
async function _sendOutboxItem(item) {
  const pid = item.peerId;
  if (!pid) return true;
  if (item.type === 'file' || item.type === 'video_note' || item.type === 'voice') return false; // ими занимается uploadFileToServer

  const key = await getKey(pid);
  if (!key) return false;

  let env = null;
  if(item.type==='live'){
    const allowed=item.until>Date.now()&&!isContactBlocked(pid);
    env={type:'k7-status',text:allowed?item.text:'',until:allowed?item.until:0,ts:item.ts};
  }else if(item.type==='profile-update'){
    env={type:'profile-update',profile:_profileForEnvelope(),ts:item.ts||Date.now()};
  } else if (item.type === 'voice') {
    const buf = item.voiceBlobId ? await loadBlob(item.voiceBlobId) : null;
    if (!buf) return false;
    const dataURL = await _blobToDataURL(buf, 'audio/webm');
    if (!dataURL) return false;
    env = { type: 'voice', id: item.msgId, text: '', ts: item.ts, replyTo: item.replyTo || null, forwarded: false,
      voice: { data: dataURL, waveform: item.waveform || [] }, voiceDuration: item.duration || 0 };
  } else if (item.type === 'sticker') {
    env = { type: 'sticker', id: item.msgId, sticker: item.emoji, ts: item.ts, replyTo: item.replyTo || null };
    await kcAttachSet(env,item,pid);
  } else if (item.type === 'media') {
    let media = item.media;
    if (!media && item.mediaBlobId) {
      const buf = await loadBlob(item.mediaBlobId);
      if (!buf) return false;
      const dataURL = await _blobToDataURL(buf, item.mediaType || 'image/jpeg');
      if (!dataURL) return false;
      media = { type: item.mediaType || 'image/jpeg', data: dataURL };
    }
    if (!media) return false;
    env = { type: 'media', id: item.msgId, text: item.text || '', ts: item.ts, replyTo: item.replyTo || null,
      forwarded: false, media, caption: item.caption || item.text || '',
      albumId: item.albumId || null, albumIndex: Number.isFinite(item.albumIndex) ? item.albumIndex : null,
      albumTotal: Number.isFinite(item.albumTotal) ? item.albumTotal : null };
  } else {
    env = { type: 'msg', id: item.msgId, text: item.text || '', ts: item.ts, replyTo: item.replyTo || null, forwarded: false };
  }

  if(!['live','profile-update'].includes(item.type))kcAttachProfile(env,pid);

  const enc = ['msg','sticker','media'].includes(env.type)
    ? await kcDirect.seal(pid,item.msgId,env,key,true)
    : await encData(ENC.encode(JSON.stringify(env)),key);
  const payload=payloadToB64(enc);
  const outgoing={type:'send-msg',target:pid,msgId:item.msgId,payload,silentPush:item.type==='live'};
  wsAudit('msg_send_attempt',{msgId:item.msgId,type:item.type,target:pid,bytes:payload.length});
  // Оставляем запас относительно серверного MAX_PAYLOAD: oversized inline-
  // фото/голосовые блокируются локально и больше не выбивают весь WebSocket.
  const wireEstimate=JSON.stringify(outgoing).length;
  if(wireEstimate>6*1024*1024){
    _outboxPatch(item.msgId,{blocked:'payload-too-large',blockedSize:wireEstimate,nextTry:Date.now()+OUTBOX_TTL});
    kcFail(item,'payload-too-large');
    wsAudit('outbox_blocked_oversize',{msgId:item.msgId,type:item.type,size:wireEstimate});
    toast('Большая отправка остановлена — удалите её в настройках','warn');
    return false;
  }
  wsSend(outgoing);
  // Фиксируем факт вложения в самой durable-записи. Если сокет оборвётся,
  // повторная попытка всё равно сохранит профиль; глобальный маркер ставится
  // только после msg-accepted ниже.
  if(env.profile)_outboxPatch(item.msgId,{profileIncluded:true});
  return true;
}

// Общий будильник для отложенной работы. Пустая очередь не опрашивается.
const kcTasks=new Map();let kcWake;
function kcArmTasks(){
  clearTimeout(kcWake);if(!kcTasks.size)return;
  const t=Math.min(...[...kcTasks.values()].map(x=>x.at));
  kcWake=setTimeout(()=>{
    const now=Date.now();
    for(const [id,job] of kcTasks)if(job.at<=now){
      kcTasks.delete(id);Promise.resolve().then(job.run).catch(e=>wsAudit('task_error'));
    }
    kcArmTasks();
  },Math.min(2147483000,Math.max(0,t-Date.now())));
}
function kcLater(id,delay,run){
  if(run)kcTasks.set(id,{at:Date.now()+delay,run});else kcTasks.delete(id);
  kcArmTasks();
}
function kcWakeOutbox(){
  const list=_outboxLoad().filter(i=>!i.blocked&&i.msgId!==_uploadingFileId);
  if(!wsUp||!list.length||K.failedStore||K.queueLocked)return kcLater('outgoing');
  const next=Math.min(...list.map(i=>i.nextTry||0));
  kcLater('outgoing',Math.max(500,next-Date.now()),_drainOutbox);
}
function kcPriority(type){
  if(type==='voice')return 1;
  if(type==='video_note')return 2;
  if(type==='file')return 3;
  if(type==='profile-update'||type==='live')return 4;
  return 0;
}
function kcOrder(obj){
  if(/^(ack-|presence|active-chat|set-muted|query-presence)/.test(obj.type))return 1;
  if(obj.type==='send-msg'||obj.type==='group-send-msg')return obj.ephemeral?2:1;
  if(/^(store-chunks|group-store-chunks|fetch-file|pmusic-)/.test(obj.type))return 3;
  return 1;
}
const kcPriorities=new WeakMap();
function kcSendQueue(packet,priority){
  kcPriorities.set(packet,priority);
  let i=_wsQueue.length;
  while(i>0&&(kcPriorities.get(_wsQueue[i-1])??1)>priority)i--;
  _wsQueue.splice(i,0,packet);
}
const kcInFlight=new Map();
async function kcInbound(d){
  if(!d.eventId)return onWS(d);
  if(kcInFlight.has(d.eventId))return kcInFlight.get(d.eventId);
  const task=onWS(d);kcInFlight.set(d.eventId,task);
  try{await task;}finally{kcInFlight.delete(d.eventId);}
}


let _drainOutboxRunning = false;
let _uploadingFileId = null;
async function _drainOutbox() {
  if(!wsUp||_drainOutboxRunning||!_slsLoaded||K.queueLocked||K.failedStore)return;
  _drainOutboxRunning = true;
  try {
    // 1) Текстовые/медиа/голосовые — быстро, не ждём загрузку файла.
    const now = Date.now();
    let sentBatch=0;
    for (const item of _outboxLoad().sort((a,b)=>kcPriority(a.type)-kcPriority(b.type))) {
      if(!wsUp||sentBatch>=16||_wsQueue.length>36)break;
      if (item.type === 'file' || item.type === 'video_note' || item.type === 'voice' || item.blocked) continue;
      if (item.nextTry && item.nextTry > now) continue;
      // Не дублируем большие наборы, пока сокет занят предыдущей отправкой.
      if(item.setHash&&(ws?.bufferedAmount>262144||_wsQueue.length>4))continue;
      if(!_outboxLoad().some(i=>i.msgId===item.msgId))continue;
      if(!['live','profile-update'].includes(item.type)&&item.attempts>=8){
        _outboxPatch(item.msgId,{blocked:'timeout'});await kcFail(item,'timeout');continue;
      }
      let ok = false;
      try { ok = await _sendOutboxItem(item);if(ok)sentBatch++; }
      catch (e) { if(e.waitKey){kcDeferTrust(item);continue;}wsAudit('outbox_error'); }
      _outboxPatch(item.msgId, { nextTry: Date.now() + (ok ? 8000 : 15000), attempts: (item.attempts || 0) + 1 });
          if(!ok&&!['live','profile-update'].includes(item.type)&&(item.attempts||0)>=7&&_outboxLoad().some(x=>x.msgId===item.msgId)){_outboxPatch(item.msgId,{blocked:'timeout'});kcFail(item,'timeout');}
    }
    if(!_uploadingFileId)kcPumpFiles(now).catch(storageWarning);
  } finally {
    _drainOutboxRunning = false;kcWakeOutbox();
  }
}
async function kcPumpFiles(now){
  try{
    // 2) Файлы — по одному, с проверкой завершения.
    if (!_uploadingFileId) {
      const fileItem = _outboxLoad().sort((a,b)=>kcPriority(a.type)-kcPriority(b.type)).find(it =>
        !it.blocked && (it.type === 'file' || it.type === 'video_note' || it.type === 'voice') && (!it.nextTry || it.nextTry <= now));
      if (fileItem) {
        _uploadingFileId = fileItem.msgId;
        try {
          await kcCanSend(fileItem.peerId,'file');
          const ok = await kcWithUpload(fileItem.peerId,fileItem,()=>uploadFileToServer(fileItem));
          if (ok) {
            _outboxRemove(fileItem.msgId);
            await _finalizeUploadedFile(fileItem.msgId, fileItem.peerId, !!fileItem.photo);
          } else {
            _outboxPatch(fileItem.msgId, { nextTry: Date.now() + 20000, attempts: (fileItem.attempts || 0) + 1 });
          if((fileItem.attempts||0)>=7&&_outboxLoad().some(x=>x.msgId===fileItem.msgId)){_outboxPatch(fileItem.msgId,{blocked:'timeout'});kcFail(fileItem,'timeout');}
          }
        } catch (e) {
          if(e.waitKey){kcDeferTrust(fileItem);return;}
          console.warn('[Outbox] upload failed', e);
          _outboxPatch(fileItem.msgId, { nextTry: Date.now() + 20000, attempts: (fileItem.attempts || 0) + 1 });
          if((fileItem.attempts||0)>=7&&_outboxLoad().some(x=>x.msgId===fileItem.msgId)){_outboxPatch(fileItem.msgId,{blocked:'timeout'});kcFail(fileItem,'timeout');}
        } finally {
          _uploadingFileId = null;
        }
      }
    }
  }finally{kcWakeOutbox();}
}

// Сервер подтвердил приём сообщения — только теперь убираем из очереди.
function _onMsgAccepted(msgId) {
  const item = _outboxLoad().find(x => x.msgId === msgId);
  wsAudit('msg_accepted',{msgId});
  if (!item) return;
  if(item.type==='live'){_outboxRemove(msgId);return;}
  // Служебный profile-update мог прийти получателю до первого обычного
  // сообщения и не создавать чат. Поэтому он не должен выставлять маркер,
  // иначе первое сообщение создаст чат только с ID без имени и аватарки.
  if(item.profileIncluded&&item.type!=='profile-update')lsSet(`bc_profile_sent_${item.peerId}`,true);
  _outboxRemove(msgId);
  if(item.type!=='profile-update')_markMsgSent(item.peerId, msgId);
  if (item.nextTry) _outboxPatch(msgId, { nextTry: 0 });
}
function _onMsgRejected(msgId, reason) {
  const item = _outboxLoad().find(x => x.msgId === msgId);
  wsAudit('msg_rejected',{msgId,reason:String(reason||'')});
  if (item) {
    _outboxPatch(msgId,{blocked:reason||'rejected'});kcFail(item,reason);

    toast('Сообщение не отправлено: ' + (reason==='privacy'?'получатель ограничил сообщения':reason==='queue-full'?'очередь получателя заполнена, повторите позже':reason === 'bad-target' ? 'неверный ID' : reason), 'err');
  }
}

// Периодическая досылка: если подтверждение не пришло — повторяем.


// ── ОПТИМИЗАЦИЯ 5: wsSend с буферизацией ────────────────────────────────────
// Критические пакеты не дропаются при недоступном WS, а буферизуются.
window._wsSendBuffer = window._wsSendBuffer || [];
const _WS_BUFFER_TYPES = new Set(['chat-read','voice-listened','vn-watched','ack-msg']);
const _WS_BUFFER_MAX = 100;

// ── ОПТИМИЗАЦИЯ 9: Индикатор «ожидает отправки» ─────────────────────────────
const _TICK_SVG={
  pending:'<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  single:'<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M20 6 9 17l-5-5" /> </svg>',
  double:'<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M18 6 7 17l-5-5" /> <path d="m22 10-7.5 7.5L13 16" /> </svg>'
};
const _TICK_TITLE={pending:'Ожидает отправки',single:'Отправлено',double:'Доставлено'};
// Обновляем ВСЕ индикаторы в строке (у файлов/медиа их может быть несколько).
function _applyTicks(row,kind){
  if(!row)return;
  row.querySelectorAll('.msg-ticks').forEach(tk=>{
    tk.className='msg-ticks '+kind;
    tk.innerHTML=_TICK_SVG[kind];
    tk.title=_TICK_TITLE[kind];
  });
}
function _markMsgPending(peerId, msgId) {
  if (!peerId || !msgId) return;
  const row = document.querySelector(`.msg-row[data-msgid="${msgId}"]`);
  if (!row) return;
  _applyTicks(row,'pending');
}
function _markMsgSent(peerId, msgId) {
  if (!peerId || !msgId) return;
  // ФИКС: снимаем _pending в IDB при отправке (часики → единая галочка)
  withChatLock(peerId,async()=>{
    let failed;
    await kcChange(peerId,[msgId],m=>{
      if(!m._pending&&m.sendState!=='failed')return false;
      if(m.sendState==='failed')failed=m;
      m._pending=false;m.sendState='accepted';return true;
    });
    if(failed)appendOrReloadMsg(peerId,failed);
  }).catch(storageWarning);
  const row = document.querySelector(`.msg-row[data-msgid="${msgId}"]`);
  if (!row) return;
  _applyTicks(row,'single');
}
function _markMsgDelivered(peerId, msgId) {
  if (!peerId || !msgId) return;
  const row = document.querySelector(`.msg-row[data-msgid="${msgId}"]`);
  if (!row) return;
  const tk = row.querySelector('.msg-ticks');
  if (tk) {
    tk.className = 'msg-ticks delivered';
    tk.innerHTML = '<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/><polyline points="20 12 9 23 4 18"/></svg>';
    tk.title = 'Доставлено';
  }
}
// ── PENDING ACKS — задержанные acks до открытия чата ──
// Храним не только в памяти, но и в localStorage, чтобы reconnect /
// уход со страницы / leaveChat не ломали read-receipts.
// Ключ: peerId, Значение: [{msgId, eventId, ts}]
const PENDING_ACKS_LS_KEY='bc_pending_read_acks_v1';
function _loadPendingAcksMap(){
  const raw=lsGet(PENDING_ACKS_LS_KEY,{});
  const map=new Map();
  if(raw&&typeof raw==='object'){
    for(const [pid,list] of Object.entries(raw)){
      const clean=(Array.isArray(list)?list:[]).filter(x=>x&&x.msgId).map(x=>({msgId:x.msgId,eventId:x.eventId||null,ts:x.ts||Date.now()}));
      if(clean.length)map.set(pid.toLowerCase(),clean);
    }
  }
  return map;
}
function _savePendingAcks(){
  const obj={};
  for(const [pid,list] of _pendingAcks.entries()) if(list&&list.length) obj[pid]=list;
  try{lsSet(PENDING_ACKS_LS_KEY,obj);}catch(e){}
}
const _pendingAcks = _loadPendingAcksMap();
// Немедленное подтверждение события (доставка). Сервер удалит событие из
// очереди и отправит отправителю msg-delivered (✓✓).
function _ackEventNow(eventId){
  if(!eventId||!wsUp)return;
  try{
    wsSend({type:'ack-event',eventId});
    wsAudit('ack_event_sent',{eventId});
    if(eventId>lsGet('bc_last_event_id',0))lsSet('bc_last_event_id',eventId);
  }catch(e){}
}
function _queuePendingAck(pid,msgId,eventId){
  pid=(pid||'').toLowerCase();
  if(!pid||!msgId)return;
  const list=_pendingAcks.get(pid)||[];
  const existing=list.find(x=>x.msgId===msgId);
  if(existing){
    if(eventId&&!existing.eventId)existing.eventId=eventId;
  }else{
    list.push({msgId,eventId:eventId||null,ts:Date.now()});
  }
  _pendingAcks.set(pid,list);
  _savePendingAcks();
}
function _flushPendingAcks(pid){
  if(!kcVisible(pid))return false;
  pid=(pid||'').toLowerCase();
  const acks=_pendingAcks.get(pid);
  if(!acks||!acks.length)return false;
  if(!wsUp||!ws||ws.readyState!==WebSocket.OPEN)return false;
  const sentEventIds=new Set(),seen=kcVisibleIds(),rest=[];
  for(const entry of acks){
    const {msgId,eventId}=entry;
    if(!seen.has(msgId)||wsSend({type:'ack-msg',msgId})!==true){rest.push(entry);continue;}
    if(eventId&&!sentEventIds.has(eventId)){
      if(wsSend({type:'ack-event',eventId})!==true){rest.push(entry);continue;}
      sentEventIds.add(eventId);
    }
  }
  const allSent=!rest.length;
  if(rest.length!==acks.length){
    if(allSent)_pendingAcks.delete(pid);else _pendingAcks.set(pid,rest);
    _savePendingAcks();
  }
  wsAudit('pending_acks_flush',{peerId:pid,count:acks.length,allSent});
  return allSent;
}
function _flushAllPendingAcks(){
  for(const pid of [..._pendingAcks.keys()]) _flushPendingAcks(pid);
}

let _wsLock = false;
let _lastPong = Date.now();
let _authFailed = false;
let _wsOpenedAt = 0, _wsStableTimer = null, _wsFastCloses = 0;
let _wsReplaced = false, _wsTakeAt = 0;
let _medianWakeProbe = null;

// Android WebView иногда сохраняет WebSocket в состоянии OPEN после паузы,
// хотя TCP-соединение уже не пропускает данные. В таком состоянии обычный
// ensureWS() ничего не делает, потому что видит OPEN-сокет. При возврате в
// Median проверяем его реальным ping/pong и закрываем только зависший сокет.
function _probeMedianWebSocket(){
  if(!IS_MEDIAN||_authFailed)return;
  if(!ws||ws.readyState!==WebSocket.OPEN||!wsUp){wsAudit('median_wake_no_open_socket');ensureWS();return;}
  // Сокет молчал дольше интервала пинга — после сна он почти наверняка мёртв:
  // не ждём таймаут пробы, а сразу переподключаемся (сообщения придут по delta-sync).
  if(Date.now()-_lastPong>35000){
    wsAudit('median_wake_stale_fast_reconnect',{silentMs:Date.now()-_lastPong});
    try{ws.close();}catch(e){}
    return;
  }
  const probe={before:_lastPong};
  _medianWakeProbe=probe;
  wsAudit('median_wake_probe_start',{lastPong:new Date(probe.before).toISOString()});
  try{ws.send(encodeMessage({type:'ping'}));}
  catch(e){wsAudit('median_wake_probe_send_error',{error:String(e)});try{ws.close();}catch(_){ }return;}
  setTimeout(()=>{
    if(_medianWakeProbe!==probe)return;
    _medianWakeProbe=null;
    if(wsUp&&ws&&ws.readyState===WebSocket.OPEN&&_lastPong<=probe.before){
      console.warn('[WS] Median wake probe timed out; replacing stale socket');
      wsAudit('median_wake_probe_timeout');
      try{ws.close();}catch(e){}
    }
  },2500);
}
// Сервер закрыл это соединение, потому что тот же аккаунт подключился из другого
// окна/вкладки/приложения (код 1000 «New session started»). Раньше оба окна сразу
// переподключались и выбивали друг друга по кругу. Теперь окно, которое выбили,
// молчит, пока пользователь снова не вернётся в него.
function _wsTakeOver(){
  if(!_wsReplaced) return;
  wsAudit('session_takeover_resume');
  _wsReplaced = false; _wsTakeAt = Date.now();kcDue();
  ensureWS();
}
function kcActiveChat(){
  if(!activePid||activePid===MY_ID||K.opened!==activePid||K.transition||currentScreen!=='scr-chat'||
    document.hidden||K.nativePaused||_bioLocked||(CALL&&!CALL.mini))return null;
  // Панель стикеров и клавиатура оставляют пользователя в диалоге.
  if(document.querySelector('.modal-overlay.open,.lightbox-overlay.open,#mediaViewer,#kPanel,.vid-lightbox.open'))return null;
  return activePid.toLowerCase();
}
function _sendActiveChatState(){
  if(!wsUp)return;
  const pid=kcActiveChat();
  if(K.sentPeer===pid&&K.peerSocket===ws)return;
  K.sentPeer=pid;K.peerSocket=ws;
  wsSend({type:'active-chat',peerId:pid,ephemeral:true});
  wsAudit('active_chat_sent',{peerId:pid});
}
function kcWatchChatCover(){
  // Реагируем на открытие и закрытие окон без наблюдения за лентой сообщений.
  const cover='.modal-overlay,.lightbox-overlay,.vid-lightbox,#mediaViewer,#kPanel';
  const attrs={attributes:true,attributeFilter:['class']};
  const observer=new MutationObserver(changes=>{
    let update=false;
    for(const change of changes){
      if(change.type==='attributes'){update=true;continue;}
      for(const el of change.addedNodes)if(el.matches?.(cover)){
        observer.observe(el,attrs);update=true;
      }
      for(const el of change.removedNodes)if(el.matches?.(cover))update=true;
    }
    if(update&&activePid&&wsUp)_sendActiveChatState();
  });
  for(const el of document.querySelectorAll(cover))observer.observe(el,attrs);
  observer.observe(document.body,{childList:true});
}
// При обычном возврате в приложение WebView может оставить WebSocket формально
// открытым, хотя сообщения, пришедшие пока приложение было свёрнуто, остались
// только в durable-очереди сервера. В таком случае registered не приходит ещё
// раз, поэтому одного ensureWS() недостаточно. Запрашиваем дельту явно.
let _foregroundSyncTimer=null;
function _requestForegroundSync(reason='foreground'){
  clearTimeout(_foregroundSyncTimer);
  _foregroundSyncTimer=setTimeout(()=>{
    _foregroundSyncTimer=null;
    if(document.visibilityState==='hidden')return;
    if(ws&&ws.readyState===WebSocket.OPEN&&wsUp){
      const sinceId=Number(lsGet('bc_last_event_id',0))||0;
      wsSend({type:'delta-sync',sinceId});
      wsAudit('foreground_delta_sync',{reason,sinceId});
      // Повторные запросы: при открытии по тапу на пуш связь поднимается не мгновенно,
      // а delta-sync идемпотентен (сервер отдаёт только события новее sinceId).
      if(!K.fast73&&/visibility|focus|median-resumed|pageshow|online/.test(reason)){
        [1500,4000].forEach(ms=>setTimeout(()=>{
          if(document.visibilityState==='hidden'||!(ws&&ws.readyState===WebSocket.OPEN&&wsUp))return;
          wsSend({type:'delta-sync',sinceId:Number(lsGet('bc_last_event_id',0))||0});
        },ms));
      }
      if(activePid&&currentScreen==='scr-chat')_sendChatReadReceipt(activePid).catch(()=>{});
    }else{
      wsAudit('foreground_sync_waiting',{reason});
      ensureWS();
    }
  },250);
}
document.addEventListener('visibilitychange',()=>{
  wsAudit('visibility_change',{state:document.visibilityState});
  if(document.visibilityState==='visible'){
    _wsTakeOver();
    if(ws&&ws.readyState===WebSocket.OPEN&&wsUp&&Date.now()-_lastPong>35000){wsAudit('visible_stale_socket');try{ws.close();}catch(e){}}
    _requestForegroundSync('visibility');
    setTimeout(_sendActiveChatState,300);
  }
});
window.addEventListener('pageshow',e=>{if(e.persisted){wsAudit('pageshow_persisted');_wsTakeOver();ensureWS();_requestForegroundSync('pageshow');}});
window.addEventListener('online',()=>{wsAudit('net_online');ensureWS();_requestForegroundSync('online');});
window.addEventListener('focus',()=>{
  wsAudit('window_focus');
  _wsTakeOver();
  _requestForegroundSync('focus');
  setTimeout(_sendActiveChatState,150);
});
document.addEventListener('pointerdown',()=>{ if(_wsReplaced && Date.now()-_wsTakeAt>3000) _wsTakeOver(); },true);
function ensureWS(){
  if(!_slsLoaded){_vaultReady.then(ensureWS);return;}
  if(!deviceCredential||K.credentialLocked||K.boot803)return;
  if(_authFailed){wsAudit('connect_skipped_auth_failed');return;}
  if(_wsReplaced){wsAudit('connect_skipped_replaced');return;}
  if(_wsLock){wsAudit('connect_skipped_locked');return;}
  if(ws&&(ws.readyState===WebSocket.OPEN||ws.readyState===WebSocket.CONNECTING)){wsAudit('connect_skipped_existing',{existingState:ws.readyState});return;}
  
  _wsLock = true;
  if(ws){
    ws.onopen = ws.onmessage = ws.onclose = ws.onerror = null;
    try{ws.close();}catch(e){}
  }

  wsAudit('connect_attempt',{url:SIGNAL_URL});
  // ОБНОВЛЕНИЕ ЗАГОЛОВКА (как в Telegram):
  // Начинаем подключаться — показываем 'Соединение...'
  if(!wsUp){
    _startConnDotsLater('Соединение');
  }
  ws=new WebSocket(SIGNAL_URL);
    ws.binaryType='arraybuffer';
  
  // Тайм-аут на установку соединения (если за 10с не подключился — пробуем снова)
  const connTimeout = setTimeout(() => {
    if(ws && ws.readyState !== WebSocket.OPEN){
        console.warn('[WS] Connection timeout');
        wsAudit('connect_timeout',{state:ws.readyState,timeoutMs:10000});
        _wsLock = false;
        ensureWS();
    }
  }, 10000);

  ws.onopen=()=>{
    clearTimeout(connTimeout);
    _wsLock = false;
    ws._kcWaiting=true;wsUp=true;kcLater('downloads',600,kcRunAuto);
    _wsOpenedAt = Date.now();
    // wsRetry сбрасываем только когда соединение прожило стабильно 20с — иначе при
    // «открылось → сервер сразу закрыл» получался цикл переподключений раз в секунду.
    clearTimeout(_wsStableTimer);
    _wsStableTimer = setTimeout(()=>{ if(wsUp){ wsRetry=0; _wsFastCloses=0; } }, 20000);
    _lastPong = Date.now(); // не считаем старый pong актуальным после reconnect
    wsAudit('open');
    // ОБНОВЛЕНИЕ ЗАГОЛОВКА (как в Telegram):
    // Подключились — возвращаем 'K-Chat' и зелёный индикатор
    _stopConnDots();
    updateBar();
    // Аутентификация по секрету устройства (сервер хранит только SHA-256)
    K.privacyRequest='';
    K.sentPeer=null;K.peerSocket=ws;
    const mutes=kcMutePacket();K.mutePacket=JSON.stringify(mutes);
    ws.send(encodeMessage({type:'auth',id:MY_ID,secret:getDeviceSecret(),access802:kcAccessPacket(),...kcPrivacyPacket(),mutes,
      background:document.hidden||!!K.nativePaused}));
    wsAudit('auth_sent');
    updateSendBtn();
    if(activePid)wsSend({type:'query-presence',target:activePid});
    setTimeout(_sendActiveChatState,50);
    // ГАРАНТИРОВАННАЯ ДОСТАВКА: processOutbox() удалён здесь
    // Раньше вызывался при onopen, но ещё раз в registered event — двойная отправка!
    // Теперь только _drainOutbox() в registered event — единая надёжная очередь
    // ИСПРАВЛЕНИЕ: Синхронизируем интервал пинга с сервером (70 секунд вместо 25)
    if(pingInterval)clearInterval(pingInterval);
    pingInterval=setInterval(()=>{
        if(ws&&ws.readyState===WebSocket.OPEN) {
            ws.send(encodeMessage({type:'ping'}));
            wsAudit('ping_sent',{source:'interval'});
            // ИСПРАВЛЕНИЕ: Обновляем таймаут до 120с (синхронизировано с сервером)
            // На мобильных сетях задержки могут быть большие
            if(Date.now() - _lastPong > 120000) {
                console.warn('[WS] Zombie connection detected (no pong for 120s)');
                ws.close();
            }
        }
    }, 25000);
  };

  ws.onmessage=async e=>{
    let d;
    if (e.data instanceof ArrayBuffer) {
      d = decodeMessage(e.data);
    } else {
      try{d=JSON.parse(e.data);}catch{return;}
    }
    if (!d) return;
    if(d.type === 'pong') {
        // Понг пришел — значит связь жива
        _lastPong = Date.now();
        wsAudit('pong_received');
        return;
    }
    await kcInbound(d);
  };

  ws.onclose=(e)=>{
    _wsQueue.length=0;K.fast73=false;K.subSocket=null;
    clearTimeout(connTimeout);
    _wsLock = false;
    wsUp=false;
    for(const cancel of [...pqWait.values()])cancel({error:'closed'});
    updateSendBtn();

    wsAudit('close',{code:e&&e.code||0,reason:String(e&&e.reason||'').slice(0,160),wasClean:!!(e&&e.wasClean),lived:_wsOpenedAt?Date.now()-_wsOpenedAt:0});
    clearTimeout(_wsStableTimer);
    if(e && e.code===1000 && /New session/i.test(e.reason||'')){
      _wsReplaced = true;
      wsAudit('session_replaced',{code:e.code,reason:String(e.reason||'').slice(0,160)});
      _stopConnDots(); updateBar();
      toast('K-Chat открыт в другом окне. Коснитесь экрана, чтобы вернуться сюда.','err');
      if(pingInterval){clearInterval(pingInterval);pingInterval=null;}
      return;
    }
    const _lived = _wsOpenedAt ? Date.now() - _wsOpenedAt : 0;
    _wsOpenedAt = 0;
    try{
      const dg = lsGet('bc_ws_diag', []);
      dg.push({t:new Date().toISOString(), code:e&&e.code, reason:String(e&&e.reason||'').slice(0,80), lived:_lived});
      while(dg.length>15) dg.shift();
      lsSet('bc_ws_diag', dg);
    }catch(_){}
    if(_lived>0) toast('Обрыв связи: код '+(e&&e.code)+', через '+Math.round(_lived/1000)+' с','err');
    if(_lived>0 && _lived<15000){
      _wsFastCloses++;
      if(_wsFastCloses===3) toast('Сервер часто разрывает соединение (код '+(e&&e.code)+(e&&e.reason?', '+e.reason:'')+'). Переподключаюсь реже.','err');
    }
    // ИСПРАВЛЕНИЕ: сбрасываем локальный typing-таймер при разрыве соединения.
    // Сервер сам разошлёт presence=offline всем при разрыве, но таймер требует сброса.
    clearTimeout(window._tyd); window._tyd = null;
    // ОБНОВЛЕНИЕ ЗАГОЛОВКА (как в Telegram):
    // На главном экране — всегда обновляем заголовок
    // В чате — обновляем статус собеседника
    _startConnDotsLater('Переподключение');
    if(pingInterval){clearInterval(pingInterval);pingInterval=null;}
    
    // Экспоненциальная задержка с джиттером (чтобы не все сразу ломились на сервер)
    const delay = CALL
      ? (wsRetry===0 ? 100 + Math.random()*250 : Math.min(3000, (Math.pow(2, Math.min(wsRetry,3)) * 250) + (Math.random() * 350)))
      : (wsRetry===0 ? 300 + Math.random()*500 : Math.min(30000, (Math.pow(2, Math.min(wsRetry,5)) * 1000) + (Math.random() * 1000)));
    wsRetry++;
    wsAudit('reconnect_scheduled',{delay:Math.round(delay),nextRetry:wsRetry});
    setTimeout(ensureWS, delay);
  };

  ws.onerror=(err)=>{
    _wsLock = false;
    wsUp=false;
    console.error('[WS] Error:', err);
    wsAudit('error',{error:String(err&&err.message||err||'WebSocket error')});
  };
}

// ОПТИМИЗАЦИЯ 8: window.online/offline события
// При восстановлении интернета — сразу сбрасываем счётчик retry и reconnect
window.addEventListener('online', () => {
  wsAudit('network_online');
  _netQuality.renderBadge();
  wsRetry = 0;
  setTimeout(ensureWS, 300);
});
window.addEventListener('offline', () => {
  wsAudit('network_offline');
  _netQuality.renderBadge();
});
// УЛЬТИМАТИВНАЯ ОПТИМИЗАЦИЯ: Request-Response Deduplication & Binary Payload
const _SENT_LOG_KEY = 'bc_sent_log_v1';
const _SENT_LOG_MAX = 50;
const _sentLog = lsGet(_SENT_LOG_KEY, []);
function _addToSentLog(obj) {
  if (!obj.requestId) return;
  _sentLog.push({ id: obj.requestId, ts: Date.now() });
  if (_sentLog.length > _SENT_LOG_MAX) _sentLog.shift();
  kcLater('sentlog',3000,()=>lsSet(_SENT_LOG_KEY,_sentLog));
}

// Ограничитель скорости: сервер рвёт соединение при >RATE сообщений/сек (код 4001).
// Все пакеты идут через очередь не быстрее ~18 в секунду.
const _WS_MAX_PER_SEC = 18;
const _wsQueue = [];
const _wsSentTimes = [];
let _wsQTimer = null;
function _wsRaw(data,priority=1){
  if(!(ws && ws.readyState === WebSocket.OPEN)) throw new Error('ws closed');
  const now = Date.now();
  while(_wsSentTimes.length && now - _wsSentTimes[0] > 1000) _wsSentTimes.shift();
  if(_wsQueue.length || _wsSentTimes.length >= _WS_MAX_PER_SEC){
    kcSendQueue(data,priority);
    if(!_wsQTimer) _wsQTimer = setInterval(_wsPump, 40);
    return false;
  }
  _wsSentTimes.push(now);
  ws.send(data);
  return true;
}
function _wsPump(){
  if(!(ws && ws.readyState === WebSocket.OPEN)){ _wsQueue.length = 0; clearInterval(_wsQTimer); _wsQTimer = null; return; }
  const now = Date.now();
  while(_wsSentTimes.length && now - _wsSentTimes[0] > 1000) _wsSentTimes.shift();
  while(_wsQueue.length && _wsSentTimes.length < _WS_MAX_PER_SEC){
    _wsSentTimes.push(now);
    try{ ws.send(_wsQueue.shift()); }catch(e){ break; }
  }
  if(!_wsQueue.length){ clearInterval(_wsQTimer); _wsQTimer = null; }
}
function wsSend(obj){
  // Присваиваем уникальный ID каждому запросу для дедупликации на сервере
  if (!obj.requestId && obj.type !== 'ping') obj.requestId = uid();

  // ИСПРАВЛЕНИЕ: ephemeral-пакеты (typing, activity) НЕ буферизуем и НЕ воспроизводим при reconnect.
  // Если WS не готов — просто дропаем их (как в Telegram: устаревший статус не нужен).
  const isEphemeral = !!obj.ephemeral;

  // Дренируем буфер перед отправкой нового пакета (только не-ephemeral)
  if (!isEphemeral && ws && ws.readyState === WebSocket.OPEN && window._wsSendBuffer.length > 0) {
    const buf = window._wsSendBuffer.splice(0);
    const now = Date.now();
    for (const item of buf) {
      if (now - item.ts < OUTBOX_TTL) {
        try { _wsRaw(encodeMessage(item.obj)); } catch(e) {}
      }
    }
  }
  let sentNow = false;
  if (ws && ws.readyState === WebSocket.OPEN) {
    try {
        sentNow = _wsRaw(encodeMessage(obj),kcOrder(obj)) === true;
        if (!isEphemeral) _addToSentLog(obj);
    } catch(e) {
        // При ошибке отправки — буферизуем только не-ephemeral пакеты
        if (!isEphemeral && _WS_BUFFER_TYPES.has(obj.type) && window._wsSendBuffer.length < _WS_BUFFER_MAX) {
            window._wsSendBuffer.push({ obj, ts: Date.now() });
        }
    }
  } else if (!isEphemeral && _WS_BUFFER_TYPES.has(obj.type) && window._wsSendBuffer.length < _WS_BUFFER_MAX) {
    // Буферизуем только не-ephemeral пакеты
    window._wsSendBuffer.push({ obj, ts: Date.now() });
  }
  // ephemeral при недоступном WS — молча дропаем (stale typing/activity не нужен).
  return sentNow;
}

// ── ОПТИМИЗАЦИЯ 1: Генерация миниатюры (thumb) 20x20 для мгновенного превью ──
// Клиент генерирует маленькую картинку и вставляет её в store-file-header.
// Получатель видит её мгновенно — ещё до того как начнётся загрузка чанков.
async function generateThumb(fileInfo){
  try{
    // Для изображений — сжимаем через canvas
    if(fileInfo.type&&fileInfo.type.startsWith('image/')){
      return new Promise(res=>{
        const img=new Image();
        img.onload=()=>{
          try{
            const c=document.createElement('canvas');
            c.width=20;c.height=20;
            const ctx=c.getContext('2d');
            // Вписываем с сохранением пропорций
            const ratio=Math.min(20/img.width,20/img.height);
            const w=img.width*ratio,h=img.height*ratio;
            const x=(20-w)/2,y=(20-h)/2;
            ctx.fillStyle='#1a1a2e';
            ctx.fillRect(0,0,20,20);
            ctx.drawImage(img,x,y,w,h);
            res(c.toDataURL('image/jpeg',0.5));
          }catch(e){res('');}
        };
        img.onerror=()=>res('');
        // Используем data URL если есть, иначе blob
        if(fileInfo.data)img.src=fileInfo.data;
        else if(fileInfo.blob)img.src=URL.createObjectURL(fileInfo.blob);
        else res('');
      });
    }
    // Для видео — захватываем первый кадр
    if(fileInfo.type&&fileInfo.type.startsWith('video/')&&fileInfo.blob){
      return new Promise(res=>{
        const video=document.createElement('video');
        video.muted=true;
        video.playsInline=true;
        const url=URL.createObjectURL(fileInfo.blob);
        video.src=url;
        video.currentTime=0.1;
        const cleanup=()=>{try{URL.revokeObjectURL(url);}catch(e){}};
        video.onseeked=()=>{
          try{
            const c=document.createElement('canvas');
            c.width=20;c.height=20;
            const ctx=c.getContext('2d');
            const ratio=Math.min(20/video.videoWidth,20/video.videoHeight);
            const w=video.videoWidth*ratio,h=video.videoHeight*ratio;
            const x=(20-w)/2,y=(20-h)/2;
            ctx.fillStyle='#1a1a2e';
            ctx.fillRect(0,0,20,20);
            ctx.drawImage(video,x,y,w,h);
            cleanup();
            res(c.toDataURL('image/jpeg',0.5));
          }catch(e){cleanup();res('');}
        };
        video.onerror=()=>{cleanup();res('');};
        setTimeout(()=>{cleanup();res('');},3000);
        video.load();
      });
    }
  }catch(e){}
  return '';
}

// ── UPLOAD PROGRESS UI ──
const uploadUIs=new Map();
function registerUploadUI(fileId,spinnerEl,fillEl,pctEl){uploadUIs.set(fileId,{spinnerEl,fillEl,pctEl});}
function updateUploadProgress(fileId,pct){
  const ui=uploadUIs.get(fileId);
  if(!ui||!ui.fillEl)return;
  const dashRaw=ui.fillEl.style.strokeDasharray||ui.fillEl.getAttribute('stroke-dasharray')||(window.getComputedStyle?window.getComputedStyle(ui.fillEl).strokeDasharray:'');
  const dashTotal=Math.max(0,parseFloat(String(dashRaw||'').split(/[ ,]/)[0]))||132;
  const safePct=Math.max(0,Math.min(100,Number(pct)||0));
  ui.fillEl.style.strokeDashoffset=Math.max(0,dashTotal-dashTotal*safePct/100);
  if(ui.pctEl)ui.pctEl.textContent=Math.round(safePct)+'%';
}
async function finalizeUploadUI(fileId,pid){
  const ui=uploadUIs.get(fileId);
  if(ui){
    ui.fillEl.style.strokeDashoffset=0;
    const iconEl=ui.spinnerEl.querySelector('.upload-spinner-icon,.file-upload-spinner-icon');
    if(iconEl){iconEl.innerHTML='<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M20 6 9 17l-5-5\" /> </svg>';iconEl.style.color='var(--g)';}
    ui.spinnerEl.classList.add('spinner-done');
    await new Promise(r=>setTimeout(r,350));
    uploadUIs.delete(fileId);
  }
  if(activePid===pid){
    const m=await kcOne(pid,fileId);
    if(m){const existingRow=document.querySelector(`.msg-row[data-msgid="${fileId}"]`);if(existingRow)(existingRow.closest('.msg-row-outer')||existingRow).replaceWith(buildRow(m));}
  }
}

// ── МЕТАДАННЫЕ ФАЙЛОВ (E2EE) ────────────────────────────────────────────────
// Имя, MIME, подпись и превью файла больше не уходят на сервер открытым
// текстом: они шифруются ключом чата и кладутся в поле name как "K1:<base64>".
// Сервер видит только непрозрачную строку.
// Ключ вложения попадает только в зашифрованный заголовок K1.
function kcNewFile(id,from,to,size,count,part){
  const raw=crypto.getRandomValues(new Uint8Array(32));
  try{return {v:1,id,from,to,size,count,part,secret:payloadToB64(raw)};}
  finally{raw.fill(0);}
}
async function kcFileCipher(meta,id,from,to,size,count){
  const f=meta?.file751;
  if(f===undefined)return null;
  if(!f||f.v!==1||f.id!==id||f.from!==from||f.to!==to||f.size!==size||f.count!==count||
    !Number.isSafeInteger(size)||size<0||!Number.isSafeInteger(f.part)||f.part<=0||
    !Number.isSafeInteger(count)||count!==Math.max(1,Math.ceil(size/f.part))||
    typeof f.secret!=='string'||f.secret.length!==44)throw Error('file context mismatch');
  const raw=new Uint8Array(base64ToArrayBuffer(f.secret));
  try{
    if(raw.length!==32)throw Error('file key length');
    const key=await crypto.subtle.importKey('raw',raw,'AES-GCM',false,['encrypt','decrypt']);
    return {key,size,count,part:f.part,context:['K-Chat/file/1',id,from,to,size,count,f.part]};
  }finally{raw.fill(0);delete f.secret;}
}
function kcPartAAD(f,n){
  if(!Number.isInteger(n)||n<0||n>=f.count)throw Error('file part index');
  return ENC.encode(JSON.stringify([...f.context,n]));
}
async function kcReadPart(ft,c){
  const blob=base64ToArrayBuffer(c.data),f=ft.cipher;
  if(!f)return decData(blob,ft.key);
  const bytes=await decData(blob,f.key,kcPartAAD(f,c.index));
  if(bytes.byteLength!==Math.min(f.part,f.size-f.part*c.index))throw Error('file part size');
  return bytes;
}
async function kcUploadHeader(p,id,newHeader){
  const db=await openMessagesDB(),tag=['kchat75',MY_ID,p,'wire:'+id];
  return new Promise((ok,no)=>{
    const t=db.transaction('identity','readwrite'),os=t.objectStore('identity'),r=os.get(tag);
    let value;
    r.onsuccess=()=>{
      value=r.result?.header||newHeader;
      if(value&&!r.result)os.add({header:value,created:Date.now()},tag);
    };
    t.oncomplete=()=>ok(value);t.onabort=()=>no(t.error||Error('file header unavailable'));
  });
}
const FILE_META_PREFIX='K1:';
async function encryptFileMeta(key,meta){
  try{
    const enc=await encData(ENC.encode(JSON.stringify(meta)),key);
    return FILE_META_PREFIX+arrayBufferToBase64(enc);
  }catch(e){return '';}
}
async function decryptFileMeta(name,key){
  if(typeof name!=='string'||!name.startsWith(FILE_META_PREFIX)||!key)return null;
  try{
    const buf=base64ToArrayBuffer(name.slice(FILE_META_PREFIX.length));
    const meta=JSON.parse(DEC.decode(await decData(buf,key)));
    return (meta&&typeof meta==='object')?meta:null;
  }catch(e){return null;}
}
function _fileMetaFields(meta,fallback){
  const f=fallback||{};
  return {
    name:(meta&&typeof meta.n==='string'&&meta.n)?meta.n:(f.name||'Файл'),
    mime:(meta&&typeof meta.m==='string'&&meta.m)?meta.m:(f.mime||'application/octet-stream'),
    caption:(meta&&typeof meta.c==='string')?meta.c:(f.caption||''),
    thumb:(meta&&typeof meta.t==='string')?meta.t:(f.thumb||''),
    vnote:!!(meta&&meta.v),
    voice:!!(meta&&meta.a==='voice'),
    photo:!!(meta&&meta.a==='photo'),
    waveform:Array.isArray(meta&&meta.w)?meta.w:[],
    durSec:Number(meta&&meta.d)||0,
    replyTo:(meta&&meta.r)||f.replyTo||null,
    profile:(meta&&meta.p)||null
  };
}

// ── ФАЙЛОВЫЙ ПРОТОКОЛ ──
const fileTransfers=new Map();
const storeAckWaiters=new Map();
// Map fileId → peerId: нужен для file-delivered чтобы обновить ✔✔
// без зависимости от activePid
const _fileSentToPeer=new Map();

// Отправка сигнала активности (ephemeral, не сохраняется)
const _groupActivity=new Map(); // groupId → Map(userId → {type,timer})
let _lastGroupAct='';
async function _sendGroupActivity(pid,type){
  const g=await _groupByPid(pid);if(!g||!wsUp)return;
  const mark=g.groupId+type+Math.floor(Date.now()/2000);if(type&&mark===_lastGroupAct)return;_lastGroupAct=mark;
  wsSend({type:'group-activity',epoch:g.groupEpoch,groupId:g.groupId,payload:payloadToB64(await encData(ENC.encode(JSON.stringify({activityType:type})),await _groupKeyObj(g)))});
}
function _setGroupActivity(gid,from,type){
  const map=_groupActivity.get(gid)||new Map();_groupActivity.set(gid,map);
  clearTimeout(map.get(from)?.timer);map.delete(from);
  if(type)map.set(from,{type,timer:setTimeout(()=>_setGroupActivity(gid,from,null),6000)});
  _renderGroupStatus();
}
async function _onGroupActivity(msg){
  const g=(await _groups()).find(x=>x.groupId===msg.groupId);if(!g||!g.groupKey||!_groupMember(g,msg.from))return;
  const env=JSON.parse(DEC.decode(await decData(base64ToArrayBuffer(msg.payload),await _groupKeyObj(g))));
  _setGroupActivity(g.groupId,msg.from,env.activityType);
}
async function _renderGroupStatus(){
  if(!wsUp||!String(activePid).startsWith('group:'))return;
  const g=await _groupByPid(activePid);if(!g||activePid!==_groupPid(g.groupId))return;
  const act=[...(_groupActivity.get(g.groupId)||[])];
  if(act.length){
    const uploads=act.filter(([,a])=>ACTIVITY_LABELS[a.type]&&a.type.startsWith('sending_'));
    if(uploads.length){
      const [id,a]=uploads[0];
      const what=ACTIVITY_LABELS[a.type].slice('отправляет '.length);
      const same=uploads.filter(([,v])=>v.type===a.type);
      const plural={sending_circle:'видеокружки',sending_video:'видео',sending_voice:'голосовые',sending_file:'файлы'};
      const names=same.slice(0,2).map(([who])=>_senderName(who).split(' ')[0]);
      const label=same.length>1?(same.length===2?names.join(' и ')+' отправляют ':'Отправляют ')+plural[a.type]:names[0]+' отправляет '+what;
      setPeerStatus('activity',label+'…');return;
    }
    const names=act.map(([id])=>_senderName(id).split(' ')[0]),type=act[0][1].type;
    const one=(ACTIVITY_LABELS[type]||'печатает').replace(/[.…]+$/,'');
    setPeerStatus('activity',act.length===1?`${names[0]} ${one.toLowerCase()}…`:act.length===2?`${names[0]} и ${names[1]} печатают…`:`печатают: ${act.length}…`);
    return;
  }
  const all=g.groupMembers||[],on=all.filter(id=>id===MY_ID||online[id]).length;
  setPeerStatus('offline',`участников: ${all.length}, в сети: ${on}`);
}
// Состояние отправки привязано к получателю и к реальной передаче, а не к экрану.
// В группе несколько вложений могут отправляться одновременно.
const kcUploads=new Map(),kcActivityChain=new Map();
function kcTransferType(item){
  const f=item.fileInfo||item;
  if(item.kind==='voice'||item.type==='voice'||f.isVoice)return 'sending_voice';
  if(item.kind==='videoNote'||item.type==='video_note'||item.videoNote||f.isVideoNote)return 'sending_circle';
  if(f.isVideo||/^video\//i.test(f.mime||f.type||'')||/\.(mp4|m4v|mov|webm|avi|mkv|3gp)$/i.test(f.name||''))return 'sending_video';
  return 'sending_file';
}
function kcTransferStatus(pid){
  if(CALL?.relay)return null;
  const state=kcUploads.get(pid);
  return state?.jobs.values().next().value||state?.shown||null;
}
function kcPublishUpload(pid,state){
  if(kcUploads.get(pid)!==state)return;
  const kind=kcTransferStatus(pid);
  if(!kind&&!state.shown)return;
  if(state.shown!==kind&&kind)state.since=Date.now();
  state.shown=kind;
  _sendActivitySignal(pid,kind);
}
async function kcWithUpload(pid,item,send){
  if(!pid||pid===MY_ID||!wsUp)return send();
  await kcFileTurn();
  if(!wsUp)return false;
  let state=kcUploads.get(pid);
  if(!state){
    state={jobs:new Map(),shown:null};
    kcUploads.set(pid,state);
    state.beat=setInterval(()=>kcPublishUpload(pid,state),2400);
  }
  clearTimeout(state.end);
  const job={};
  state.jobs.set(job,kcTransferType(item));
  kcPublishUpload(pid,state);
  let ok=false;
  try{
    const result=await send();ok=!!result;return result;
  }finally{
    state.jobs.delete(job);
    if(state.jobs.size)kcPublishUpload(pid,state);
    else{
      // Для короткого сообщения даём прочитать надпись, не задерживая саму отправку.
      const finish=()=>{
        if(kcUploads.get(pid)!==state||state.jobs.size)return;
        clearInterval(state.beat);
        kcUploads.delete(pid);
        if(state.shown)_sendActivitySignal(pid,null);
      };
      const wait=ok&&state.shown?800-(Date.now()-state.since):0;
      if(wait>0)state.end=setTimeout(finish,wait);else finish();
    }
  }
}
function _sendActivitySignal(pid,activityType){
  if(!pid||pid===MY_ID||!wsUp)return Promise.resolve();
  const transfer=kcTransferStatus(pid);
  if(transfer&&activityType!==transfer)return Promise.resolve();
  // Последовательность важна, иначе запоздавший старт может прийти после остановки.
  const prior=kcActivityChain.get(pid)||Promise.resolve();
  const task=prior.then(async()=>{
    if(!wsUp)return;
    if(String(pid).startsWith('group:'))return _sendGroupActivity(pid,activityType);
    const key=keyCache[pid]||(activityType?await getKey(pid):null);
    if(!key||!wsUp)return;
    const enc=await encData(ENC.encode(JSON.stringify({type:'activity',activityType,ts:Date.now()})),key);
    if(wsUp)wsSend({type:'send-msg',target:pid,msgId:uid(),payload:payloadToB64(enc),ephemeral:true,silentPush:true});
  }).catch(()=>{}).finally(()=>{if(kcActivityChain.get(pid)===task)kcActivityChain.delete(pid);});
  kcActivityChain.set(pid,task);
  return task;
}


// ── Heartbeat "выбирает стикер..." — отправляем каждые 3с пока панель открыта ──
let _stickerActivityInterval=null;

function _startStickerActivity(){
  // Немедленно отправляем первый сигнал
  if(activePid&&wsUp)_sendActivitySignal(activePid,'choosing_sticker');
  // Потом каждые 3 секунды — чтобы таймер автосброса (5с) не успел погасить статус
  if(_stickerActivityInterval)clearInterval(_stickerActivityInterval);
  _stickerActivityInterval=setInterval(()=>{
    const panel=$('stickerPanel');
    if(!panel||!panel.classList.contains('open')){
      _stopStickerActivity();
      return;
    }
    if(activePid&&wsUp)_sendActivitySignal(activePid,'choosing_sticker');
  },3000);
}

function _stopStickerActivity(){
  if(_stickerActivityInterval){
    clearInterval(_stickerActivityInterval);
    _stickerActivityInterval=null;
  }
  // Отправляем null-сигнал чтобы собеседник немедленно убрал статус
  if(activePid&&wsUp)_sendActivitySignal(activePid,null);
}
async function _sendActivityStop(pid){await _sendActivitySignal(pid,null);}

// ИСПРАВЛЕНИЕ 2: читаем blob → data: URL ДО сохранения в IndexedDB
// msgIdFromCaller: если передан — используем его как fileId (не создаём новое сообщение в IDB/DOM)
// skipCreate: если true — сообщение уже создано в IDB/DOM вызывающей функцией
// ══════════════════════════════════════════════════════════════════════════════
// ФАЙЛОВЫЙ ПРОТОКОЛ v2 — надёжная отправка, докачка окнами, устойчивость к обрывам
// ------------------------------------------------------------------------------
// Отправка: заголовок → подтверждение → чанки с backpressure → проверка статуса
//           на сервере (пока все чанки реально не приняты). Только после этого
//           сообщение считается отправленным и убирается из outbox.
// Получение: клиент запрашивает окно из 8 чанков, расшифровывает и сразу пишет
//           Blob в IndexedDB. В памяти держится не весь файл, а одно окно.
//           Прогресс сохраняется в localStorage — после перезапуска скачивание
//           продолжается с того же места.
// ══════════════════════════════════════════════════════════════════════════════

const _sleep=ms=>new Promise(r=>setTimeout(r,ms));
function kcNetworkWindow(){
  if(CALL?.relay)return 1;
  const net=_netQuality?.type;
  return /edge|2g/.test(net)?2:net==='3g'?4:8;
}
const MAX_WS_BUFFER=384*1024;
function _dlChunkId(fileId,index){return 'dl:'+fileId+':'+index;}
function _dlStateKey(fileId){return 'bc_dl_'+fileId;}

async function _blobFromId(blobId){
  try{
    const v=await loadBlob(blobId);
    if(!v)return null;
    return (v instanceof Blob)?v:new Blob([v]);
  }catch(e){return null;}
}
// Ждём, пока WebSocket-буфер разгрузится — защита от переполнения на больших файлах.
async function kcFileTurn(){
  // Во время разговора останавливаем очередную порцию, уже принятые части сохраняются.
  const call=CALL;
  if(!call?.relay)return;
  if(!call.fileNotice){call.fileNotice=true;toast('Передача файлов продолжится после звонка');}
  while(wsUp&&CALL===call&&call.relay)await _sleep(350);
}
async function _waitWsBuffer(maxBytes=MAX_WS_BUFFER,timeoutMs=20000){
  await kcFileTurn();
  const t0=Date.now();
  while(ws&&ws.readyState===WebSocket.OPEN&&(ws.bufferedAmount>maxBytes||_wsQueue.length>5)){
    if(Date.now()-t0>timeoutMs)throw Error('transfer stalled');
    await _sleep(60);
  }
  if(!ws||ws.readyState!==WebSocket.OPEN)throw new Error('offline');
}

function _waitStoreAck(key,timeoutMs=5000){
  return new Promise(resolve=>{
    const timer=setTimeout(()=>{storeAckWaiters.delete(key);resolve(null);},timeoutMs);
    storeAckWaiters.set(key,{resolve:(data)=>{clearTimeout(timer);storeAckWaiters.delete(key);resolve(data===undefined?{}:data);}});
  });
}

async function _requestFileStatus(fileId){
  const p=_waitStoreAck('status_'+fileId,5000);
  wsSend({type:'get-file-status',fileId});
  return await p;
}

// Определяем размеры/постер видео заранее, чтобы интерфейс не «прыгал» при
// повторной отрисовке (раньше каждый рендер начинался с 120×67 и увеличивался).
async function probeVideoBlob(blob){
  return new Promise(resolve=>{
    if(!blob||!blob.type||!blob.type.startsWith('video/'))return resolve(null);
    let url=null,done=false;
    const finish=(res)=>{if(done)return;done=true;try{if(url)URL.revokeObjectURL(url);}catch(e){}resolve(res);};
    try{
      url=URL.createObjectURL(blob);
      const v=document.createElement('video');
      v.preload='metadata';v.muted=true;v.playsInline=true;v.src=url;
      const to=setTimeout(()=>finish(null),8000);
      v.onloadedmetadata=()=>{
        const w=v.videoWidth,h=v.videoHeight,d=v.duration;
        if(!w||!h){clearTimeout(to);return finish(null);}
        try{v.currentTime=Math.min(0.1,Math.max(0.01,(isFinite(d)?d:1)/10));}catch(e){}
        const draw=()=>{
          let poster='';
          try{
            const maxW=480,ratio=Math.min(1,maxW/w);
            const cw=Math.max(2,Math.round(w*ratio)),ch=Math.max(2,Math.round(h*ratio));
            const c=document.createElement('canvas');c.width=cw;c.height=ch;
            c.getContext('2d').drawImage(v,0,0,cw,ch);
            poster=c.toDataURL('image/jpeg',0.6);
          }catch(e){}
          clearTimeout(to);
          finish({w,h,d:(isFinite(d)?d:0),poster});
        };
        v.onseeked=draw;
        setTimeout(draw,1500);
      };
      v.onerror=()=>{clearTimeout(to);finish(null);};
    }catch(e){finish(null);}
  });
}

// ── ОТПРАВКА ────────────────────────────────────────────────────────────────



// Загружает файл до подтверждённого сервером состояния. true = все чанки на месте.
async function uploadFileToServer(item){
  const fileId=item.msgId,targetPid=item.peerId;
  const blob=await kcUploadSource(item.fileBlobId||item.voiceBlobId);
  if(!blob){wsAudit('upload_error');return false;}
  const key=await getKey(targetPid);
  if(!key)return false;

  const strict=await kcCanSend(targetPid,'file');
  const size=blob.size;
  const previous=await kcUploadHeader(targetPid,fileId);
  let chunkSize=previous?.chunkSize||item.chunkSize||getAdaptiveChunkSize();
  let totalChunks=Math.max(1,Math.ceil(size/chunkSize));
  let metaName=previous?.metaName||item.metaName;
  if(typeof metaName!=='string'||!metaName.startsWith(FILE_META_PREFIX)){
    const tx=await kcDirect.load(targetPid,'tx');
    if(!tx.c||tx.c.files===undefined)kcDirect.start(targetPid).catch(()=>{});
    const file751=tx.c?.files?kcNewFile(fileId,MY_ID,targetPid,size,totalChunks,chunkSize):undefined;
    const isVoice=item.type==='voice';
    const isPhoto=!!item.photo||!!item.fileInfo?.isPhoto;
    const includeProfile=isVoice||!!item.videoNote||!!item.fileInfo?.isVideoNote;
    metaName=await encryptFileMeta(key,{file751,
      n:item.fileInfo?.name||(isVoice?'voice.webm':'Файл'),
      m:item.fileInfo?.type||(isVoice?'audio/webm':'application/octet-stream'),c:item.caption||'',t:item.thumb||'',
      v:(item.videoNote||item.fileInfo?.isVideoNote)?1:0,
      a:isVoice?'voice':(isPhoto?'photo':''),w:isVoice?(item.waveform||[]):[],
      d:item.duration||item.fileInfo?.durSec||0,r:item.replyTo||null
      // Профиль нужен для голосовых и видеокружков, но не для обычных
      // файлов и видео: это уменьшает заголовок и ускоряет чанковую передачу.
      ,...(includeProfile?(kcKnown(targetPid,'p'+getMyProfile().version)?{pv:getMyProfile().version}:{p:_profileForEnvelope()}): {})
    });
    if(!metaName||!metaName.startsWith(FILE_META_PREFIX))throw Error('file metadata encryption failed');
  }
  const header=previous||await kcUploadHeader(targetPid,fileId,{metaName,chunkSize});
  metaName=header.metaName;chunkSize=header.chunkSize;
  totalChunks=Math.max(1,Math.ceil(size/chunkSize));
  const parsed=await decryptFileMeta(metaName,key);
  if(!parsed)kcWaitKey(targetPid,'Ключ файла изменился. Отмените старую отправку и отправьте файл заново.');
  const cipher=await kcFileCipher(parsed,fileId,MY_ID,targetPid,size,totalChunks);
  if(strict&&!cipher)kcWaitKey(targetPid,'Этот файл был подготовлен раньше. Отмените отправку и выберите файл заново.');
  _outboxPatch(fileId,{metaName,chunkSize,totalChunks});
  const encryptPart=(buf,n)=>cipher?encData(buf,cipher.key,kcPartAAD(cipher,n)):encData(buf,key);


  // 1) Заголовок + подтверждение
  const hdrKey='hdr_'+fileId;
  const hdrWait=_waitStoreAck(hdrKey,5000);
  wsSend({
    type:'store-file-header',fileId,recipientId:targetPid,
    name:metaName,size,
    mimeType:cipher?'application/octet-stream':item.fileInfo?.type||(item.type==='voice'?'audio/webm':'application/octet-stream'),
    totalChunks,caption:'',thumb:'',ts:item.ts||Date.now()
  });
  const hdrAck=await hdrWait;
  if(!hdrAck)return false;

  // 2) Какие чанки уже есть на сервере (докачка)
  let status=await _requestFileStatus(fileId);
  let have=new Set((status&&status.receivedChunks)||[]);
  if(have.size>=totalChunks)return true;

  const batchSize=getAdaptiveStoreBatch();
  let sentCounter=have.size;
  let batch=[];
  const flush=async()=>{
    if(!batch.length)return;
    await _waitWsBuffer();
    wsSend({type:'store-chunks',fileId,chunks:batch});
    batch=[];
  };

  for(let i=0;i<totalChunks;i++){
    if(have.has(i))continue;
    if(!wsUp)return false;
    const slice=blob.slice(i*chunkSize,Math.min(size,(i+1)*chunkSize));
    const buf=await slice.arrayBuffer();
    const encBuf=await encryptPart(buf,i);
    batch.push({index:i,data:arrayBufferToBase64(encBuf)});
    if(batch.length>=batchSize){await flush();sentCounter+=batchSize;updateUploadProgress(fileId,Math.round(Math.min(sentCounter,totalChunks)/totalChunks*100));}
  }
  await flush();
  updateUploadProgress(fileId,100);

  // 3) Проверяем, что сервер реально принял ВСЕ чанки, и досылаем недостающие.
  for(let attempt=0;attempt<30;attempt++){
    if(!wsUp)return false;
    status=await _requestFileStatus(fileId);
    if(status&&status.exists&&status.receivedChunks&&status.receivedChunks.length>=status.totalChunks)return true;
    if(status&&status.exists){
      const hs=new Set(status.receivedChunks);
      let retryBatch=[];
      const retryTotal=Math.min(status.totalChunks, totalChunks);
      for(let k=0;k<retryTotal;k++){
        if(hs.has(k))continue;
        const slice=blob.slice(k*chunkSize,Math.min(size,(k+1)*chunkSize));
        const buf=await slice.arrayBuffer();
        const encBuf=await encryptPart(buf,k);
        retryBatch.push({index:k,data:arrayBufferToBase64(encBuf)});
        if(retryBatch.length>=batchSize){
          await _waitWsBuffer();
          wsSend({type:'store-chunks',fileId,chunks:retryBatch});
          retryBatch=[];
        }
      }
      if(retryBatch.length){
        await _waitWsBuffer();
        wsSend({type:'store-chunks',fileId,chunks:retryBatch});
      }
    }
    await _sleep(1500);
  }
  wsAudit('verification_failed');
  return false;
}

async function _finalizeUploadedFile(fileId,pid,isPhoto=false){
  await withChatLock(pid,()=>kcChange(pid,[fileId],m=>{
    m.uploading=false;m._pending=false;
    if(isPhoto&&m.file){
      m.media={type:m.file.type||'image/jpeg',blobId:fileId};
      m.caption=m.text||'';m.file=null;
    }
    return true;
  }));
  // Сразу снимаем часики в DOM (не ждём 350мс анимации спиннера).
  _markMsgSent(pid,fileId);
  updateUploadProgress(fileId,100);
  await finalizeUploadUI(fileId,pid);
}

// ── ПОЛУЧЕНИЕ ───────────────────────────────────────────────────────────────

const _dlWindows=new Map(); // fileId -> {chunks, resolve, timer}

function _openDownloadWindow(fileId,fromIndex,groupId){
  return new Promise(resolve=>{
    const w={chunks:[],resolve};
    w.timer=setTimeout(()=>{
      if(_dlWindows.get(fileId)===w){_dlWindows.delete(fileId);resolve({timeout:true,chunks:w.chunks});}
    },20000);
    _dlWindows.set(fileId,w);
    // Группа остаётся отдельным режимом доступа, но получает тот же формат
    // file-data-header/chunk/end, что и личный чат. Старые group-fetch-file
    // события продолжают обрабатываться ниже для совместимости с очередями.
    if(groupId)wsAudit('group_file_fetch_sent',{fileId,groupId,fromIndex,limit:kcNetworkWindow()});
    try{wsSend({type:'fetch-file',fileId,fromIndex,limit:kcNetworkWindow(),...(groupId?{groupId}:{})});}
    catch(e){clearTimeout(w.timer);_dlWindows.delete(fileId);resolve({timeout:true,chunks:[]});}
  });
}

function handleFileDataHeader(msg){
  const ft=fileTransfers.get(msg.fileId);
  if(!ft)return;
  if(msg.groupId)wsAudit('group_file_data_header',{fileId:msg.fileId,groupId:msg.groupId,totalChunks:msg.totalChunks,chunksReady:msg.chunksReady});
  if(msg.totalChunks)ft.total=msg.totalChunks;
  if(msg.chunksReady!==undefined)ft.chunksReady=msg.chunksReady;
  if(!ft.mime||ft.mime==='application/octet-stream')ft.mime=msg.mimeType||ft.mime;
}

function handleFileDataChunk(msg){
  const w=_dlWindows.get(msg.fileId);
  if(w)w.chunks.push(msg);
}

function handleFileDataEnd(msg){
  const w=_dlWindows.get(msg.fileId);
  if(!w)return;
  if(msg.groupId)wsAudit('group_file_data_end',{fileId:msg.fileId,groupId:msg.groupId,nextIndex:msg.nextIndex,totalChunks:msg.totalChunks,chunksReady:msg.chunksReady,done:!!msg.done});
  clearTimeout(w.timer);
  _dlWindows.delete(msg.fileId);
  w.resolve({end:msg,chunks:w.chunks});
}

async function _driveDownload(ft){
  if(!ft||ft._running)return;
  if(ft.state==='done')return;
  ft._running=true;
  ft.state='downloading';
  try{
    while(ft.state==='downloading'){
      if(!wsUp){ft.state='paused';break;}
      if(ft.automatic&&!kcCanLoad({kind:ft.automatic,size:ft.bytes})){
        ft.state='paused';resetDownloadSpinner(ft.fileId);break;
      }
      if(ft.total&&ft.next>=ft.total){await _finalizeDownload(ft);if(ft.state==='downloading')continue;return;}
      await kcFileTurn();
      if(ft.state!=='downloading'||!wsUp)continue;
      const res=await _openDownloadWindow(ft.fileId,ft.next,ft.groupId);
      if(ft.state!=='downloading')break;
      if(!res||res.timeout){
        ft.waitTries=(ft.waitTries||0)+1;
        if(ft.waitTries>10){ft.state='paused';resetDownloadSpinner(ft.fileId);toast('Скачивание приостановлено. Нажмите, чтобы продолжить.','warn');break;}
        await _sleep(1500);
        continue;
      }
      const end=res.end||{};
      if(ft.cipher&&end.totalChunks&&end.totalChunks!==ft.cipher.count){
        ft.state='paused';resetDownloadSpinner(ft.fileId);toast('Не удалось проверить размер файла','warn');break;
      }
      if(end.totalChunks)ft.total=end.totalChunks;
      if(end.chunksReady!==undefined)ft.chunksReady=end.chunksReady;
      const chunks=(res.chunks||[]).sort((a,b)=>a.index-b.index);
      let advanced=false;
      for(const c of chunks){
        if(c.index<ft.next)continue;
        if(c.index>ft.next)break; // дырка — запросим это окно заново
        try{
          const buf=await kcReadPart(ft,c);
          await saveBlob(_dlChunkId(ft.fileId,c.index),new Blob([buf]));
          ft.next=c.index+1;
          advanced=true;
          lsSet(_dlStateKey(ft.fileId),{next:ft.next,total:ft.total,manual:!ft.automatic,ts:Date.now()});
          if(ft.total)updateSpinnerProgress(ft.fileId,Math.round(ft.next/ft.total*100));
        }catch(e){
          console.warn('[download] decrypt failed',c.index,e);
          ft.state='paused';resetDownloadSpinner(ft.fileId);
          break;
        }
      }
      if(ft.total&&ft.next>=ft.total){await _finalizeDownload(ft);if(ft.state==='downloading')continue;return;}
      if(!advanced){
        ft.waitTries=(ft.waitTries||0)+1;
        const noMoreOnServer=(end.chunksReady!==undefined&&end.chunksReady<=ft.next);
        if(noMoreOnServer){
          if(ft.waitTries>90){ft.state='paused';resetDownloadSpinner(ft.fileId);toast('Отправитель ещё загружает файл','warn');break;}
          await _sleep(2000);
        }else if(ft.waitTries>8){
          ft.state='paused';resetDownloadSpinner(ft.fileId);toast('Не удалось продолжить скачивание','err');break;
        }else{
          await _sleep(1200);
        }
      }else{
        ft.waitTries=0;
      }
      await _sleep(0);
    }
  }catch(e){
    console.warn('[download] drive error',e);
    ft.state='paused';resetDownloadSpinner(ft.fileId);
  }finally{
    ft._running=false;
    if(kcAutoQueue.size)kcLater('downloads',50,kcRunAuto);
    if(ft.state==='downloading'&&!wsUp)ft.state='paused';
  }
}

function resetDownloadSpinner(fileId){
  const sp=document.querySelector(`.tg-spinner[data-fileid="${fileId}"]`);
  if(sp)resetSpinnerToDownload(sp,fileId,fileTransfers.get(fileId)?.senderId||'');
}

async function kcDropChunks(id,total){
  const d=await openMessagesDB();
  for(let i=0;i<total;i+=128)await new Promise((ok,no)=>{
    const tx=d.transaction('blobs','readwrite'),os=tx.objectStore('blobs');
    for(let n=i;n<Math.min(i+128,total);n++)os.delete(_dlChunkId(id,n));
    tx.oncomplete=ok;tx.onabort=()=>no(tx.error);
  });
}
async function _finalizeDownload(ft){
  ft.state='assembling';
  const parts=[];
  for(let i=0;i<ft.total;i++){
    const b=await loadBlob(_dlChunkId(ft.fileId,i));
    if(!b){
      ft.state='downloading';ft.next=i;
      lsSet(_dlStateKey(ft.fileId),{next:i,total:ft.total,ts:Date.now()});
      return _driveDownload(ft);
    }
    parts.push(b instanceof Blob?b:new Blob([b]));
  }
  const blob=new Blob(parts,{type:ft.mime||'application/octet-stream'});
  if(ft.cipher&&blob.size!==ft.cipher.size){
    ft.state='paused';resetDownloadSpinner(ft.fileId);toast('Размер файла не совпадает','warn');return;
  }
  try{await saveBlob(ft.fileId,blob);}
  catch(e){
    ft.state='paused';resetDownloadSpinner(ft.fileId);
    _rememberDownloadFailure(ft.fileId,ft.senderId,e);
    toast('Не удалось сохранить файл. Освободите место и повторите загрузку','err');
    return;
  }
  let probe=null;
  if((ft.mime||'').startsWith('video/'))probe=await probeVideoBlob(blob);

  const historyId=ft.groupId||ft.senderId;
  const old=await kcOne(historyId,ft.fileId)||(await kcSelected(historyId,x=>x.file===ft.fileId))[0];
  if(!old){
    if(ft.groupId)wsAudit('group_file_finalize_missing_message',{fileId:ft.fileId,groupId:ft.groupId});
    ft.state='done';fileTransfers.delete(ft.fileId);return;
  }
  let upd;
  if(ft.photo||old._photoPending){
    upd={media:{type:ft.mime||old.fileAvailable?.mimeType||'image/jpeg',blobId:ft.fileId},caption:old.text||old.fileAvailable?.caption||'',
      fileAvailable:null,_photoPending:false,file:null,text:''};
  }else if(ft.voice||old._voicePending){
    upd={voice:{blobId:ft.fileId,waveform:ft.waveform||old._voiceWaveform||[]},voiceDuration:ft.duration||old.voiceDuration||old.duration||0,
      voiceListened:false,_voicePending:false,fileAvailable:null,file:null,text:old.text||''};
  }else if(ft.vnote||old.videoNote){
    upd={videoNote:true,videoBlobId:ft.fileId,videoMime:ft.mime||'video/webm',
      voiceDuration:ft.duration||old.voiceDuration||old.duration||0,voiceListened:false,
      _vnPending:false,fileAvailable:null,file:null,text:''};
  }else{
    upd={fileAvailable:null,file:{
      name:ft.name||old.fileAvailable?.name||'Файл',
      type:ft.mime||old.fileAvailable?.mimeType||'application/octet-stream',
      size:blob.size,blobId:ft.fileId,
      width:probe&&probe.w||undefined,height:probe&&probe.h||undefined,
      poster:probe&&probe.poster||undefined,duration:probe&&probe.d||undefined
    },text:old.text||old.fileAvailable?.caption||''};
  }
  let updated=null;
  await withChatLock(historyId,()=>kcChange(historyId,[old.id],m=>{
    Object.assign(m,upd);delete m._vnEncName;updated=m;return true;
  }));
  if(!updated){ft.state='paused';return;}
  const ix=await kcIndex(historyId);
  if(ix.rows[ix.rows.length-1]?.id===old.id)  await updateChat(ft.groupId?_groupPid(ft.groupId):ft.senderId,{lastMsg:ft.photo?'Фото':(ft.voice?'Голосовое':(ft.vnote?'Видео-кружок':(ft.name||'Файл'))),lastMsgTime:_messageTimeMs(old)});

  if(activePid===(ft.groupId?_groupPid(ft.groupId):ft.senderId)){

    if(updated){
      const displayPid=ft.groupId?_groupPid(ft.groupId):ft.senderId;
      // Альбом — один DOM-блок, даже если в IndexedDB каждое фото хранится
      // отдельным сообщением. Нельзя заменять только одну строку: это временно
      // разрывает сетку и возвращает старую проблему «фото по отдельности».
      if(updated.albumId&&updated.media) scheduleAlbumRender(displayPid);
      else{
        const row=document.querySelector(`.msg-row[data-msgid="${ft.fileId}"],.msg-row[data-msgid="${updated.id}"]`);
        if(row)(row.closest('.msg-row-outer')||row).replaceWith(buildRow(updated));
        else appendOrReloadMsg(displayPid,updated);
      }
    }
  }

  // До записи сообщения и файла оставляем состояние докачки нетронутым.
  localStorage.removeItem(_dlStateKey(ft.fileId));
  kcDropChunks(ft.fileId,ft.total).catch(storageWarning);
  // Сообщаем серверу, что файл сохранён — только теперь его можно удалять.
  try{
    if(ft.groupId)wsAudit('group_file_ack_sent',{fileId:ft.fileId,groupId:ft.groupId});
    wsSend(ft.groupId?{type:'group-ack-file',groupId:ft.groupId,fileId:ft.fileId}:{type:'ack-file',fileId:ft.fileId});
  }catch(e){}
  try{
    if(wsUp&&ft.senderId!==MY_ID){
      const key=await getKey(ft.senderId);
      if(key){
        const enc=await encData(ENC.encode(JSON.stringify({type:'file-delivered',fileId:ft.fileId,ts:Date.now()})),key);
        wsSend({type:'send-msg',target:ft.senderId,msgId:uid(),payload:payloadToB64(enc),silentPush:true});
      }
    }
  }catch(e){}
  ft.state='done';
  _discardDownloadRetry(ft.fileId);
  fileTransfers.delete(ft.fileId);
  toast(`${ft.photo?'Фото':(ft.voice?'Голосовое':(ft.vnote?'Видео-кружок':(ft.name||'Файл')))} загружен`);
}

async function startDownload(fileId,senderId,opts){
  senderId=(senderId||'').toLowerCase();
  if(!wsUp){toast('Нет соединения — попробуйте позже','warn');return;}
  const existing=fileTransfers.get(fileId);
  if(!opts?.automatic){kcAutoQueue.delete(fileId);if(existing)existing.automatic=null;}
  // file-available и incoming-msg могут прийти почти одновременно. До
  // первого await fileTransfers ещё не существовал, поэтому оба обработчика
  // иногда запускали два окна с fromIndex=0. Резервируем fileId сразу.
  if(existing&&['starting','downloading','assembling'].includes(existing.state))return;
  const groupId=senderId.startsWith('group:')?senderId.slice(6):null;
  const startGuard={fileId,senderId,state:'starting',groupId};
  fileTransfers.set(fileId,startGuard);
  try{
  const group=groupId?await _groupByPid(senderId):null;
  const historyId=groupId||senderId;
  const m=await kcOne(historyId,fileId)||(await kcSelected(historyId,x=>x.file===fileId))[0]||{};
  const key=group?await _groupKeyObj(group,group.secure803?(m.groupEpoch===1&&group.retired803?.[0]&&!group.retired803[1]&&group.groupEpoch!==1?0:m.groupEpoch||0):group.groupEpoch):await getKey(senderId);
  if(!key){
    if(fileTransfers.get(fileId)===startGuard)fileTransfers.delete(fileId);
    toast('Нет ключа шифрования — введите пароль','err');return;
  }

  // Файл уже скачан. Повторная
  // загрузка упиралась в уже удалённый на сервере файл и давала «не скачивается».
  if(m.media||m.file||m.videoBlobId||m.voice?.blobId){if(fileTransfers.get(fileId)===startGuard)fileTransfers.delete(fileId);return;}
  const photo=!!(opts&&opts.photo)||!!m._photoPending;
  const voice=!photo&&(!!(opts&&opts.voice)||!!m._voicePending);
  const vnote=!photo&&!voice&&(!!(opts&&opts.vnote)||!!m.videoNote||!!m._vnPending);
  const total=(m.fileAvailable&&m.fileAvailable.totalChunks)||m._vnTotalChunks||0;
  let cipher=null;
  const wrapped=m.fileAvailable?._encName||m._vnEncName;
  if(!groupId&&wrapped?.startsWith(FILE_META_PREFIX)){
    const meta=await decryptFileMeta(wrapped,key);
    if(!meta){fileTransfers.delete(fileId);toast('Не удалось прочитать ключ файла','warn');return;}
    cipher=await kcFileCipher(meta,fileId,senderId,MY_ID,m.fileAvailable?.size??m._vnSize,total);
  }
  const state=lsGet(_dlStateKey(fileId),null);
  let next=0;
  if(state&&state.total===total&&state.next>0)next=state.next;
  else{
    // начинаем заново — чистим возможные старые чанки
    if(state&&state.total)await kcDropChunks(fileId,state.total);
    lsSet(_dlStateKey(fileId),{next:0,total,ts:Date.now()});
  }

  const ft={
    fileId,senderId,groupId,key,cipher,next,total,state:'downloading',automatic:opts?.automatic,bytes:opts?.bytes,
    mime:(opts&&opts.mime)||m.videoMime||(m.fileAvailable&&m.fileAvailable.mimeType)||'application/octet-stream',
    name:(m.fileAvailable&&m.fileAvailable.name)||'Файл',
    duration:m.voiceDuration||0,vnote,voice,photo,waveform:m._voiceWaveform||[],waitTries:0
  };
  fileTransfers.set(fileId,ft);
  updateSpinnerProgress(fileId,Math.round((next/(total||1))*100));
  _driveDownload(ft);
  }catch(e){if(fileTransfers.get(fileId)===startGuard)fileTransfers.delete(fileId);throw e;}
}


const KC_MB=1048576,KC_THUMBS='k7.thumbs73';
const kcDownloadNet=()=>/^(wifi|ethernet)$/.test(navigator.connection?.type)?'wifi':'mobile';
const kcDlDefault=(net,type)=>type==='voice'||type==='circle'||type==='photo'&&net==='wifi';
const kcDlLimit=net=>opt('limit.'+net,net==='wifi'?25:5);
const kcAutoQueue=new Map();
function kcCanLoad(job){
  const net=kcDownloadNet();
  return opt('dl.'+net+'.'+job.kind,kcDlDefault(net,job.kind))&&job.size>0&&job.size<=kcDlLimit(net)*KC_MB;
}
function kcRunAuto(){
  if(!wsUp||navigator.onLine===false||!kcAutoQueue.size)return;
  for(const [id,item] of kcAutoQueue){
    if([...fileTransfers.values()].filter(ft=>/^(starting|downloading|assembling)$/.test(ft.state)).length>=2){
      kcLater('downloads',900,kcRunAuto);break;
    }
    kcAutoQueue.delete(id);
    if(kcCanLoad(item))startDownload(id,item.pid,{...item.opts,automatic:item.kind,bytes:item.size}).catch(storageWarning);
  }
}
function _autoDownloadIncoming(m,pid,kind,mime){
  if(!m||!m.id||m._metaPending||m.media||m.file||m.videoBlobId||m.voice?.blobId)return;
  const f=m.fileAvailable||{},id=m.groupFileId||f.fileId||m._vnFileId||m.id;
  mime=m.videoMime||mime||f.mimeType||m.mime;
  const vnote=!!(kind==='videoNote'||kind==='video_note'||m.videoNote||m._vnPending);
  const voice=!!(kind==='voice'||m._voicePending);
  const photo=!!(m._photoPending||kind==='media'&&!/^video\//.test(mime));
  const type=vnote?'circle':voice?'voice':/^video\//.test(mime)?'video':photo||/^image\//.test(mime)?'photo':'file';
  const item={pid,kind:type,size:Number(f.size||m._vnSize||m.size),opts:{vnote,voice,photo,mime}};
  if(kcCanLoad(item)){kcAutoQueue.set(id,item);if(!kcTasks.has('downloads'))kcLater('downloads',10,kcRunAuto);}
}
function kcMode(){return opt('mode',lsGet('bc_energy_save',false)?'economy':'auto');}
function kcPower(mode){
  if(mode){lsSet('k7.opt.mode',mode);lsSet('bc_energy_save',mode==='economy');}
  const pick=kcMode();
  const low=pick==='economy'||pick==='auto'&&(navigator.connection?.saveData||(navigator.deviceMemory||8)<=2||matchMedia('(prefers-reduced-motion: reduce)').matches);
  applyEnergySave(!!low);
  $('energySaveSw')?.classList.toggle('on',!!low);
}
document.addEventListener('visibilitychange',()=>{
  document.body.classList.toggle('kc-background',document.hidden);
  if(!document.hidden){kcRunAuto();kcPower();}
});
navigator.connection?.addEventListener?.('change',()=>{kcPower();kcRunAuto();});
function kcFeature(name){
  const cache=K.features||(K.features=new Map());
  if(!cache.has(name))cache.set(name,new Promise((resolve,reject)=>{
    const script=document.createElement('script'),key='kc73_'+name;
    script.src='js/'+name+'.js?v=8.0.0';
    script.onerror=()=>{cache.delete(name);script.remove();reject(Error('Не удалось загрузить модуль'));};
    script.onload=()=>{
      const fn=window[key];delete window[key];
      if(typeof fn!=='function')return script.onerror();
      script.remove();resolve(fn);
    };
    document.head.append(script);
  }));
  return cache.get(name);
}
// Очищаем исключительно вторичные копии. Все исходные вложения остаются в хранилище.
function kcCopies(){
  const music=lsGet(PM_CACHE_KEY,[]).filter(x=>typeof x.k==='string'&&x.k.startsWith('pm_')&&!x.k.startsWith('pm_'+MY_ID+'_'))
    .map(x=>({...x,owner:x.owner||x.k.slice(3).split('_')[0],kind:'music'}));
  return music.concat(lsGet(KC_THUMBS,[]).filter(x=>typeof x.k==='string'&&x.k.startsWith('thumb73:')));
}
let kcCleanWork=Promise.resolve();
function kcClean(filter){
  const job=async()=>{
    const copies=kcCopies().sort((a,b)=>a.ts-b.ts);
    const ttl=opt('keep',30)*86400000,limit=opt('cacheSize',256)*KC_MB;
    let total=copies.reduce((n,x)=>n+(x.bytes||0),0);
    const gone=new Map();
    try{
      for(const x of copies){
        if(filter?!filter(x):(!(ttl&&Date.now()-x.ts>ttl)&&total<=limit))continue;
        if(_pmDl.has(x.k)||!kcCopies().some(v=>v.k===x.k&&v.ts===x.ts))continue;
        await kcBlobCommit(x.k,null);
        gone.set(x.k,x.ts);total-=x.bytes||0;
      }
    }finally{
      if(gone.size)for(const key of [PM_CACHE_KEY,KC_THUMBS])lsSet(key,lsGet(key,[]).filter(v=>gone.get(v.k)!==v.ts));
    }
    if(filter){kcBlocks.clear();kcIndices.clear();}
    return gone.size;
  };
  return kcCleanWork=kcCleanWork.catch(()=>{}).then(job);
}
function kcSweep(){kcLater('sweep',3000,()=>kcClean());}
function kcRecordCopy(list,entry){
  const data=lsGet(list,[]).filter(x=>x.k!==entry.k);
  data.push({...entry,ts:Date.now()});lsSet(list,data);kcSweep();
}
function _pmTouchCache(key,owner,bytes){
  if(owner!==MY_ID)kcRecordCopy(PM_CACHE_KEY,{k:key,owner,bytes});
}
const kcWatched=new WeakMap(),kcPaintJobs=[];
let kcDecoding=0;
function kcPaintNext(){
  while(kcDecoding<2&&kcPaintJobs.length){
    const el=kcPaintJobs.shift(),fn=kcWatched.get(el);
    if(!el.isConnected||!fn){kcAttached.delete(el);continue;}
    kcWatched.delete(el);kcAttached.delete(el);kcDecoding++;
    Promise.resolve().then(fn).catch(()=>{}).finally(()=>{kcDecoding--;kcPaintNext();});
  }
}
const kcNear=window.IntersectionObserver&&new IntersectionObserver(items=>{
  for(const {target,isIntersecting} of items)if(isIntersecting){
    kcNear.unobserve(target);kcPaintJobs.push(target);
  }
  kcPaintNext();
},{rootMargin:'240px'});
// Снимаем наблюдение и освобождаем только созданные этой строкой URL.
const kcAttached=new Set(),kcImgRefs=new WeakMap();
let kcGcTimer;
function kcTrackImg(img,src){kcImgRefs.set(img,src);kcAttached.add(img);}
function kcReleaseDetached(){
  kcGcTimer=null;
  for(const el of kcAttached)if(!el.isConnected){
    kcNear?.unobserve(el);kcWatched.delete(el);
    const url=kcImgRefs.get(el);
    if(url){URL.revokeObjectURL(url);kcImgRefs.delete(el);}
    kcAttached.delete(el);
  }
}
new MutationObserver(records=>{
  if(kcAttached.size&&!kcGcTimer&&records.some(r=>r.removedNodes.length))kcGcTimer=setTimeout(kcReleaseDetached,250);
}).observe(document.body,{childList:true,subtree:true});
function kcObserve(el,fn){
  kcWatched.set(el,fn);kcAttached.add(el);
  if(kcNear)kcNear.observe(el);else{kcPaintJobs.push(el);queueMicrotask(kcPaintNext);}
}
async function kcMini(key,owner,kind,src){
  const k='thumb73:'+key;
  const found=lsGet(KC_THUMBS,[]).find(x=>x.k===k);
  if(found){
    const blob=await loadBlob(k);
    if(blob){
      if(Date.now()-found.ts>3600000)kcRecordCopy(KC_THUMBS,found);
      return blob;
    }
  }
  const input=await src();if(!input)return;
  const url=input instanceof Blob?URL.createObjectURL(input):input;
  try{
    const img=await kcLoadPhoto(url),c=kcEl('canvas');
    const s=Math.min(1,160/Math.max(img.naturalWidth,img.naturalHeight));
    c.width=Math.max(1,Math.round(img.naturalWidth*s));c.height=Math.max(1,Math.round(img.naturalHeight*s));
    c.getContext('2d').drawImage(img,0,0,c.width,c.height);
    const blob=await new Promise(ok=>c.toBlob(ok,'image/webp',.76));
    if(!blob)return;
    try{
      const list=lsGet(KC_THUMBS,[]);
      if(list.length>=600){
        const stale=new Set(list.slice(0,40).map(x=>x.k));await kcClean(x=>stale.has(x.k));
      }
      await saveBlob(k,blob);kcRecordCopy(KC_THUMBS,{k,owner,kind,bytes:blob.size});
    }catch(_){}
    return blob;
  }finally{if(input instanceof Blob)URL.revokeObjectURL(url);}
}
function kcMiniImg(img,blob){
  if(!img.isConnected||!blob)return;
  const url=URL.createObjectURL(blob);
  img.onload=img.onerror=()=>URL.revokeObjectURL(url);img.src=url;
}
async function kcStorage(){
  try{
    const ui=await kcFeature('storage');
    return ui({kcPage,kcSection,kcOption,kcSwitch,kcEl,kcPop,kcDanger,kcConfirm,kcRenderPage,kcPower,kcMode,kcDownloadNet,kcDlDefault,kcDlLimit,kcCopies,kcClean,KC_MB,K,lsSet,opt,openMessagesDB,STORE_NAME,loadChats,toast,kcSweep,kcLogs,kcIndex,MY_ID});
  }catch(e){toast('Не удалось открыть настройки памяти','err');}
}

function downloadFileFromServer(fileId,senderId){return startDownload(fileId,senderId,{});}
function _downloadVideoNote(fileId,senderId,videoMime){return startDownload(fileId,senderId,{vnote:true,mime:videoMime||'video/webm'});}

// После перезапуска приложения продолжаем начатые ранее скачивания (не больше 2).
async function _autoResumeDownloads(pid){
  try{
    if(activePid!==pid||!wsUp)return;
    const msgs=await kcSelected(pid,m=>m.file&&lsGet(_dlStateKey(m.file),null)?.next>0);
    let started=0;
    for(const m of msgs){
      if(!m.fileAvailable?.totalChunks&&!m._vnTotalChunks)continue;
      const fileId=m.groupFileId||m.fileAvailable?.fileId||m.id,st=lsGet(_dlStateKey(fileId),null);
      if(!st||!(st.next>0))continue;
      if(fileTransfers.has(fileId))continue;
      if(st.manual)startDownload(fileId,pid,{}).catch(storageWarning);
      else _autoDownloadIncoming(m,pid,m.kind,m.fileAvailable?.mimeType);
      if(++started>=2)break;
    }
  }catch(e){}
}

function _retryDownload(fileId){
  const ft=fileTransfers.get(fileId);
  if(!ft||ft.state==='done'||ft.state==='assembling'||ft._running)return;
  ft.state='downloading';ft.waitTries=0;
  _driveDownload(ft);
}

// ── ВХОДЯЩИЙ ФАЙЛ (file-available) ──────────────────────────────────────────

async function handleFileAvailable(msg){
  const fileId=msg.fileId;
  const senderId=(msg.senderId||'').toLowerCase();
  const size=msg.size,totalChunks=msg.totalChunks,chunksReady=msg.chunksReady||0,ts=msg.ts;
  const rawName=typeof msg.name==='string'?msg.name:'';
  if(senderId===MY_ID)return true;
  const ct=loadContacts().find(c=>c.id===senderId);
  await getOrCreateChat(senderId,ct?.name,ct?.avatar);

  const key=await getKey(senderId);
  const isEncrypted=rawName.startsWith(FILE_META_PREFIX);
  const meta=await decryptFileMeta(rawName,key);
  if(meta?.file751){
    try{await kcFileCipher(meta,fileId,senderId,MY_ID,size,totalChunks);}
    catch{toast('Не удалось проверить заголовок файла','warn');return false;}
  }

  if(isEncrypted&&!meta){
    const existingPending=await kcOne(senderId,fileId);
    if(!existingPending){
      const ph={
        id:fileId,text:'',type:'recv',time:new Date(ts||Date.now()).toISOString(),
        reactions:{},edited:false,replyTo:null,delivered:true,forwarded:false,_metaPending:true,
        fileAvailable:{name:'Зашифрованный файл',size,mimeType:'application/octet-stream',totalChunks,senderId,thumb:'',chunksReady,_encName:rawName}
      };
      await upsertMsg(senderId,ph);
      await updateChat(senderId,{lastMsg:'Зашифрованный файл',lastMsgTime:new Date(ph.time).getTime()});
      if(currentScreen==='scr-chat'&&activePid===senderId){
        if(!document.querySelector(`.msg-row[data-msgid="${fileId}"]`))appendOrReloadMsg(senderId,ph);
      }
    }
    return false;
  }

  const f=_fileMetaFields(meta,{name:rawName,mime:msg.mimeType,caption:msg.caption,thumb:msg.thumb});
  if(f.profile||meta?.pv)await kcProfileIn(senderId,null,{profile:f.profile,profileVersion:meta?.pv},true);
  if(!meta&&rawName.startsWith(VN_FILE_PREFIX)){
    f.vnote=true;f.mime=msg.mimeType||'video/webm';
    try{const legacy=JSON.parse(msg.caption||'{}');f.durSec=legacy.durSec||0;f.replyTo=legacy.replyTo||null;}catch(e){}
  }

  const existingMsg=await kcOne(senderId,fileId);
  if(existingMsg){
    if(existingMsg._metaPending&&meta){
      await withChatLock(senderId,()=>kcChange(senderId,[fileId],m=>{
          m._metaPending=false;m.text=f.caption;m.voiceDuration=f.durSec||m.voiceDuration||0;
          m.replyTo=f.replyTo||m.replyTo||null;m.videoMime=f.mime;
          if(f.vnote){
            m.videoNote=true;m.voiceListened=false;m._vnPending=true;m._vnFileId=fileId;
            m._vnSenderId=senderId;m._vnSize=size;m._vnTotalChunks=totalChunks;m._vnEncName=rawName;
            m.fileAvailable=null;
          }else if(m.fileAvailable){
            m.fileAvailable.name=f.name;m.fileAvailable.mimeType=f.mime;m.fileAvailable.thumb=f.thumb;m.fileAvailable.chunksReady=chunksReady||totalChunks;
            if(f.voice){m._voicePending=true;m._voiceWaveform=f.waveform||[];m.voiceDuration=f.durSec||m.voiceDuration||0;}
            if(f.photo){m._photoPending=true;}
          }
          return true;
      }));
      if(currentScreen==='scr-chat'&&activePid===senderId){
        const updated=await kcOne(senderId,fileId);
        if(updated){const row=document.querySelector(`.msg-row[data-msgid="${fileId}"]`);if(row)(row.closest('.msg-row-outer')||row).replaceWith(buildRow(updated));else appendOrReloadMsg(senderId,updated);}
      }
      const updated=await kcOne(senderId,fileId);
      if(updated){
        _autoDownloadIncoming(updated,senderId,updated.videoNote?'videoNote':updated._voicePending?'voice':updated.kind,updated.videoMime||updated.fileAvailable?.mimeType);
      }
      return true;
    }
    if(currentScreen==='scr-chat'&&activePid===senderId){
      const existingRow=document.querySelector(`.msg-row[data-msgid="${fileId}"]`);
      if(!existingRow)appendOrReloadMsg(senderId,existingMsg);
    }
    return true;
  }

  if(f.vnote){
    const vnMsg={
      id:fileId,text:'',type:'recv',time:new Date(ts||Date.now()).toISOString(),
      reactions:{},edited:false,replyTo:f.replyTo||null,delivered:true,forwarded:false,
      videoNote:true,voiceDuration:f.durSec||0,voiceListened:false,
      videoMime:f.mime||'video/webm',_vnPending:true,_vnFileId:fileId,_vnSenderId:senderId,
      _vnSize:size,_vnTotalChunks:totalChunks,_vnEncName:rawName
    };
    await upsertMsg(senderId,vnMsg);
    await updateChat(senderId,{lastMsg:'Видео-кружок',lastMsgTime:new Date(vnMsg.time).getTime()});
    if(kcVisible(senderId)&&kcBottom()){      if(!document.querySelector(`.msg-row[data-msgid="${fileId}"]`))appendOrReloadMsg(senderId,vnMsg);
    }else{
      let _vnToastName;
      await withChatLock(senderId,async()=>{
        const chats=await loadChats();
        const chat=chats.find(c=>c.peerId===senderId);
        _vnToastName=chat?.peerName||senderId;
        await updateChat(senderId,{unread:(chat?.unread||0)+1});
      });
      if(!kcSilentArchive(senderId))toast(`${_vnToastName||senderId}: Видео-кружок`);
    }
    _autoDownloadIncoming(vnMsg,senderId,'videoNote',vnMsg.videoMime);
    return true;
  }

  const placeholderMsg={
    id:fileId,text:f.caption,type:'recv',time:new Date(ts||Date.now()).toISOString(),
    reactions:{},edited:false,replyTo:f.replyTo||null,delivered:true,forwarded:false,
    fileAvailable:{name:f.name,size,mimeType:f.mime,totalChunks,senderId,thumb:f.thumb,chunksReady:chunksReady||0,_encName:rawName},
    _voicePending:!!f.voice,_voiceWaveform:f.waveform||[],_photoPending:!!f.photo,voiceDuration:f.durSec||0
  };
  await upsertMsg(senderId,placeholderMsg);
  await updateChat(senderId,{lastMsg:`${f.name}`,lastMsgTime:new Date(placeholderMsg.time).getTime()});
  if(kcVisible(senderId)&&kcBottom()){    if(!document.querySelector(`.msg-row[data-msgid="${fileId}"]`))appendOrReloadMsg(senderId,placeholderMsg);
  }else{
    let _faToastName;
    await withChatLock(senderId,async()=>{
      const chats=await loadChats();
      const chat=chats.find(c=>c.peerId===senderId);
      _faToastName=chat?.peerName||senderId;
      await updateChat(senderId,{unread:(chat?.unread||0)+1});
    });
    if(!kcSilentArchive(senderId))toast(`${_faToastName||senderId}: ${f.name}`);
  }
  _autoDownloadIncoming(placeholderMsg,senderId,f.voice?'voice':null,f.mime);
  return true;
}

// Общий durable file-available для группы. Файл может прийти раньше
// зашифрованного сообщения, поэтому при отсутствии сообщения создаём
// стабильный placeholder и позже дополняем его данными из group-msg.
async function _handleGroupFileAvailable(msg){
  const gid=String(msg.groupId||'').toLowerCase();
  const g=gid?await _groupByPid(_groupPid(gid)):null;
  if(!g||!msg.fileId)return false;
  let fixed=null;
  await withChatLock(gid,async()=>{
    let mm=await kcOne(gid,msg.msgId||msg.fileId)||(await kcSelected(gid,x=>x.file===msg.fileId))[0];
    if(!mm){
      const kind=msg.kind||((msg.mimeType||'').startsWith('image/')?'media':'file');
      mm={id:msg.msgId||msg.fileId,text:msg.caption||'',type:'recv',time:new Date(msg.ts||Date.now()).toISOString(),senderId:String(msg.from||msg.senderId||'').toLowerCase(),groupId:gid,reactions:{},edited:false,delivered:true,kind,name:msg.name||'',mime:msg.mimeType||'',size:msg.size||0,albumId:msg.albumId||null,albumIndex:Number.isFinite(msg.albumIndex)?msg.albumIndex:null,albumTotal:Number.isFinite(msg.albumTotal)?msg.albumTotal:null};
    }
    mm.groupFileId=msg.fileId;if(msg.epoch)mm.groupEpoch=msg.epoch;
    // Повторное durable-уведомление после reconnect не должно превращать уже
    // скачанное фото обратно в download-card и не должно ломать альбом.
    const alreadyDownloaded=!!(mm.media||mm.file||mm.videoBlobId||mm.voice?.blobId);
    if(!alreadyDownloaded){
      if(msg.kind&&(!msg.epoch||!mm._counted))mm.kind=msg.kind;
      _groupAttachFile(mm,gid,{name:msg.name,size:msg.size,mime:msg.mimeType,totalChunks:msg.totalChunks});
      mm.fileAvailable={...(mm.fileAvailable||{}),groupId:gid,senderId:_groupPid(gid),name:mm.name||msg.name||'Файл',size:msg.size||mm.size||0,mimeType:msg.mimeType||mm.mime||'application/octet-stream',totalChunks:msg.totalChunks||0,chunksReady:msg.chunksReady||msg.totalChunks||0};
    }
    await kcAppend(gid,mm);fixed=mm;
  });
  const pid=_groupPid(gid);
  if(fixed&&activePid===pid){
    if(fixed.albumId&&(fixed.media||fixed.fileAvailable)) scheduleAlbumRender(pid);
    else{
      const row=document.querySelector(`.msg-row[data-msgid="${fixed.id}"]`);
      if(row)(row.closest('.msg-row-outer')||row).replaceWith(buildRow(fixed));else appendOrReloadMsg(pid,fixed);
    }
  }
  if(fixed)_autoDownloadIncoming(fixed,_groupPid(gid),fixed.kind||msg.kind,msg.mimeType);
  return true;
}

async function _resolvePendingFileMeta(pid){
  const key=await getKey(pid);if(!key)return;
  const changedIds=[];
  await withChatLock(pid,async()=>{
    const msgs=await kcSelected(pid,r=>r.wait);
    for(const m of msgs){
      if(!m._metaPending)continue;
      const enc=(m.fileAvailable&&(m.fileAvailable._encName||m.fileAvailable.name))||'';
      const meta=await decryptFileMeta(enc,key);
      if(!meta)continue;
      if(meta.file751){
        try{await kcFileCipher(meta,m.id,pid,MY_ID,m.fileAvailable?.size,m.fileAvailable?.totalChunks);}catch{continue;}
      }
      const f=_fileMetaFields(meta,{name:'Файл',mime:'application/octet-stream'});
      m._metaPending=false;m.text=f.caption;m.voiceDuration=f.durSec||m.voiceDuration||0;
      m.replyTo=f.replyTo||m.replyTo||null;m.videoMime=f.mime;
      if(f.voice){m._voicePending=true;m._voiceWaveform=f.waveform||[];}
      if(f.photo)m._photoPending=true;
      if(f.vnote){
        m.videoNote=true;m.voiceListened=false;m._vnPending=true;m._vnFileId=m.id;
        m._vnSenderId=pid;m._vnSize=m.fileAvailable?.size||0;
        m._vnTotalChunks=m.fileAvailable?.totalChunks||0;m._vnEncName=enc;m.fileAvailable=null;
      }else if(m.fileAvailable){
        m.fileAvailable.name=f.name;m.fileAvailable.mimeType=f.mime;m.fileAvailable.thumb=f.thumb;m.fileAvailable._encName=enc;
      }
      changedIds.push(m.id);
    }
    if(changedIds.length){
      const fixed=new Map(msgs.map(m=>[m.id,m]));
      await kcChange(pid,changedIds,m=>{Object.assign(m,fixed.get(m.id));return true;});
    }
  });
  if(changedIds.length&&currentScreen==='scr-chat'&&activePid===pid){
    for(const id of changedIds){
      const m=await kcOne(pid,id);if(!m)continue;
      const row=document.querySelector(`.msg-row[data-msgid="${id}"]`);
      if(row)(row.closest('.msg-row-outer')||row).replaceWith(buildRow(m));
    }
  }
  // Метаданные могли расшифроваться уже после file-available. В этот момент
  // видеокружок получает полный тип и запускается тем же pipeline.
  for(const id of changedIds){
    const m=await kcOne(pid,id);
    if(m){
      _autoDownloadIncoming(m,pid,m.videoNote?'videoNote':m._voicePending?'voice':m.kind,m.videoMime||m.fileAvailable?.mimeType);
    }
  }
}

function updateSpinnerProgress(fileId, pct) {
  // ФИКС: Запоминаем максимальный достигнутый процент, чтобы не было "откатов" в 0%
  if (!window._fileMaxPct) window._fileMaxPct = new Map();
  const currentMax = window._fileMaxPct.get(fileId) || 0;
  if (pct < currentMax) {
    // Если новый процент меньше текущего максимума (например, при начале скачивания),
    // мы игнорируем его, чтобы не пугать пользователя прыжком в 0.
    return;
  }
  window._fileMaxPct.set(fileId, pct);

  const spinner = document.querySelector(`.tg-spinner[data-fileid="${fileId}"]`);
  if (spinner) {
    const fill = spinner.querySelector('.tg-spinner-fill');
    if (fill) fill.style.strokeDashoffset = Math.max(0, 119 - 119 * pct / 100);
    const icon = spinner.querySelector('.tg-spinner-icon');
    if (icon && pct >= 100) { icon.innerHTML = '<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M20 6 9 17l-5-5\" /> </svg>'; icon.style.color = 'var(--g)'; }
  }
  // Видео-кружок: спиннер по центру кружка
  const vnSpinner = document.querySelector(`.vn-dl-spinner[data-fileid="${fileId}"]`);
  if (vnSpinner) {
    const fill = vnSpinner.querySelector('.vn-dl-spinner-fill');
    if (fill) fill.style.strokeDashoffset = Math.max(0, 119 - 119 * pct / 100);
    const icon = vnSpinner.querySelector('.vn-dl-spinner-icon');
    if (icon && pct >= 100) { icon.innerHTML = '<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M20 6 9 17l-5-5\" /> </svg>'; icon.style.color = 'var(--g)'; }
  }
}
function resetSpinnerToDownload(spinner,fileId,fromId){
  const iconWrap=document.createElement('div');
  // Поддерживаем и старый .file-card и новый .tg-file-wrap
  const isNewStyle = spinner.closest('.tg-file-wrap,.tg-audio-pending-wrap');
  if(isNewStyle){
    iconWrap.className='tg-file-icon tg-file-icon-dl';
    iconWrap.innerHTML='<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M12 15V3\" /> <path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" /> <path d=\"m7 10 5 5 5-5\" /> </svg>';
  } else {
    iconWrap.className='file-icon-wrap file-icon-download';
    const arrow=document.createElement('div');
    arrow.className='file-dl-arrow';
    arrow.innerHTML='<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M12 15V3\" /> <path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" /> <path d=\"m7 10 5 5 5-5\" /> </svg>';
    iconWrap.appendChild(arrow);
  }
  iconWrap.onclick=e=>{e.stopPropagation();startDownloadUI(iconWrap,fileId,fromId);};
  spinner.replaceWith(iconWrap);
}
function startDownloadUI(iconWrap,fileId,fromId){
  const spinner=document.createElement('div');
  spinner.className='tg-spinner';
  spinner.dataset.fileid=fileId;
  spinner.innerHTML=`<svg viewBox="0 0 42 42"><circle class="tg-spinner-track" cx="21" cy="21" r="19"/><circle class="tg-spinner-fill" cx="21" cy="21" r="19" stroke-dasharray="119" stroke-dashoffset="119"/></svg><div class="tg-spinner-icon"><svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 15V3" /> <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /> <path d="m7 10 5 5 5-5" /> </svg></div>`;
  const card=iconWrap.closest('.tg-file-wrap,.tg-audio-pending-wrap,.file-card');
  iconWrap.replaceWith(spinner);
  if(card){const sizeEl=card.querySelector('.tg-file-size,.file-size');if(sizeEl)sizeEl.textContent='Загрузка…';}
  downloadFileFromServer(fileId,fromId).then(()=>{
    if(!fileTransfers.has(fileId))resetSpinnerToDownload(spinner,fileId,fromId);
  }).catch(()=>{fileTransfers.delete(fileId);resetSpinnerToDownload(spinner,fileId,fromId);storageWarning();});
}

// handleFileRef — запасной путь, если file-available не пришёл (оффлайн-кейс).
// Строгая проверка: если сообщение уже есть — пропускаем.
async function handleFileRef(from,env){
  const{id:fileId,text,ts,replyTo:rt,file:finfo}=env;
  const ct=loadContacts().find(c=>c.id===from);
  await getOrCreateChat(from,ct?.name,ct?.avatar);
  const existing=await kcOne(from,fileId);
  if(existing){
    // Дубль — только обновляем DOM если нужно, счётчик НЕ трогаем
    if(currentScreen==='scr-chat'&&activePid===from){
      const existingRow=document.querySelector(`.msg-row[data-msgid="${fileId}"]`);
      if(!existingRow){
        const placeholderMsg=existing;
        if(placeholderMsg)appendOrReloadMsg(from,placeholderMsg);
      }
    }
    return;
  }
  const placeholderMsg={id:fileId,text:text||'',type:'recv',time:new Date(ts||Date.now()).toISOString(),reactions:{},edited:false,replyTo:rt||null,delivered:true,forwarded:false,fileAvailable:{name:finfo.name,size:finfo.size,mimeType:finfo.mimeType,totalChunks:finfo.totalChunks,senderId:from}};
  await upsertMsg(from,placeholderMsg);
  await updateChat(from,{lastMsg:`${finfo.name}`,lastMsgTime:new Date(placeholderMsg.time).getTime()});
  if(kcVisible(from)&&kcBottom()){
    const existingRow=document.querySelector(`.msg-row[data-msgid="${fileId}"]`);
    if(!existingRow)appendOrReloadMsg(from,placeholderMsg);
  }else{
    // ИСПРАВЛЕНИЕ: атомарный инкремент unread через withChatLock
    let _frToastName;
    await withChatLock(from, async () => {
      const chats = await loadChats();
      const chat = chats.find(c => c.peerId === from);
      _frToastName = chat?.peerName || from;
      await updateChat(from, { unread: (chat?.unread || 0) + 1, marked: false });
    });
    if(!kcSilentArchive(from))toast(`${_frToastName || from}: ${finfo.name}`);
  }
}

// ── WS ──

async function markDelivered(id,pid,read){return kcDeliver(pid,[id],read);}
async function kcDeliver(pid,ids,read){
  if(!pid)return;
  await withChatLock(pid,()=>kcChange(pid,ids,m=>{
    if(m.delivered||!read&&(m.file||m.videoNote||m.media||m.voice))return false;
    m.delivered=true;m._pending=false;return true;
  }));
  if(activePid===pid&&currentScreen==='scr-chat')await syncDeliveredStatuses();
}
// Где лежит сообщение, которое прослушали/просмотрели: в личном чате с отправителем или в группе, где он участник.
async function _listenedHome(msgId,from){
  try{
    if((await kcIndex(from)).byId.has(msgId))return from;
    for(const g of _groupsCache||[]){
      if(!(g.groupMembers||[]).includes(from))continue;
      if((await kcIndex(g.groupId)).byId.has(msgId))return _groupPid(g.groupId);
    }
  }catch(e){}
  return from;
}
async function _hideListenedUi(home,from,msgId,sel){
  if(activePid!==home&&activePid!==from)return;
  for(let i=0;i<30;i++){
    const row=document.querySelector(`.msg-row[data-msgid="${msgId}"]`);
    if(row){row.querySelectorAll(sel).forEach(el=>el.classList.add('hidden'));break;}
    await new Promise(r=>setTimeout(r,100));
  }
}
async function markVoiceListened(voiceMsgId,senderPid){
  if(!senderPid)return;
  const home=await _listenedHome(voiceMsgId,senderPid);
  await _hideListenedUi(home,senderPid,voiceMsgId,'.voice-unread-dot');
  await withChatLock(home,()=>kcChange(home,[voiceMsgId],m=>{
    if(!m.voice||m.voiceListened)return false;
    m.voiceListened=true;return true;
  })).catch(storageWarning);
}

// ── Получатель посмотрел видео-кружок — скрываем dot у отправителя ──
async function markVnWatched(vnMsgId,fromPid){
  if(!fromPid)return;
  const home=await _listenedHome(vnMsgId,fromPid);
  // Скрываем ОБА индикатора: точку в мета-строке и бейдж на самом кружке
  await _hideListenedUi(home,fromPid,vnMsgId,'.vn-unread-dot,.vn-circle-unread-badge');
  await withChatLock(home,()=>kcChange(home,[vnMsgId],m=>{
    if(!m.videoNote||m.voiceListened)return false;
    m.voiceListened=true;return true;
  })).catch(storageWarning);
  // Кружок мог быть перерисован уже после первого скрытия — повторяем, когда данные сохранены
  await _hideListenedUi(home,fromPid,vnMsgId,'.vn-unread-dot,.vn-circle-unread-badge');
  setTimeout(()=>_hideListenedUi(home,fromPid,vnMsgId,'.vn-unread-dot,.vn-circle-unread-badge'),700);
}

// ── Надёжная отправка vn-watched (работает офлайн) ──────────────────────────
// Если WS недоступен — сигнал сохраняется в localStorage и
// автоматически отправляется при следующем подключении.
const VN_WATCHED_QUEUE_KEY = 'bc_pending_vn_watched';
const VOICE_LISTENED_QUEUE_KEY = 'bc_pending_voice_listened';

function _enqueueVnWatched(targetPid, vnMsgId){
  const q = lsGet(VN_WATCHED_QUEUE_KEY, []);
  // Не дублируем одинаковые записи
  if(!q.find(x=>x.targetPid===targetPid&&x.vnMsgId===vnMsgId)){
    q.push({targetPid, vnMsgId, ts:Date.now()});
    try{lsSet(VN_WATCHED_QUEUE_KEY, q);}catch(e){}
  }
}

function _enqueueVoiceListened(targetPid, voiceMsgId){
  const q = lsGet(VOICE_LISTENED_QUEUE_KEY, []);
  if(!q.find(x=>x.targetPid===targetPid&&x.voiceMsgId===voiceMsgId)){
    q.push({targetPid, voiceMsgId, ts:Date.now()});
    try{lsSet(VOICE_LISTENED_QUEUE_KEY, q);}catch(e){}
  }
}

// ИСПРАВЛЕНИЕ: Возобновляем все активные загрузки файлов при reconnect
function _resumeAllFileTransfers(){
  if(!wsUp) return;
  for(const [fileId,ft] of fileTransfers){
    if(ft.state==='downloading'||ft.state==='paused'){
      ft.state='downloading';
      ft.waitTries=0;
      _driveDownload(ft);
    }
  }
}

// Дренируем очереди — вызывается при каждом 'registered' (ws.onopen)
function _drainWatchedQueues(){
  // vn-watched
  const vnQ = lsGet(VN_WATCHED_QUEUE_KEY, []);
  if(vnQ.length){
    const remaining = [];
    for(const item of vnQ){
      if(wsUp && item.targetPid && item.vnMsgId){
        wsSend({type:'vn-watched', target:item.targetPid, vnMsgId:item.vnMsgId});
      } else {
        remaining.push(item);
      }
    }
    try{lsSet(VN_WATCHED_QUEUE_KEY, remaining);}catch(e){}
  }
  // voice-listened
  const vlQ = lsGet(VOICE_LISTENED_QUEUE_KEY, []);
  if(vlQ.length){
    const remaining = [];
    for(const item of vlQ){
      if(wsUp && item.targetPid && item.voiceMsgId){
        wsSend({type:'voice-listened', target:item.targetPid, voiceMsgId:item.voiceMsgId});
      } else {
        remaining.push(item);
      }
    }
    try{lsSet(VOICE_LISTENED_QUEUE_KEY, remaining);}catch(e){}
  }
}

// Главная функция: отправить vn-watched (с offline-гарантией)
function sendVnWatched(targetPid, vnMsgId){
  if(!targetPid || targetPid === MY_ID) return;
  // Всегда ставим в очередь (защита от потери при закрытии вкладки сразу после отправки)
  _enqueueVnWatched(targetPid, vnMsgId);
  if(wsUp){
    wsSend({type:'vn-watched', target:targetPid, vnMsgId});
    // Если WS работает — убираем из очереди сразу (оптимизация)
    const q = lsGet(VN_WATCHED_QUEUE_KEY, []);
    const filtered = q.filter(x=>!(x.targetPid===targetPid&&x.vnMsgId===vnMsgId));
    try{lsSet(VN_WATCHED_QUEUE_KEY, filtered);}catch(e){}
  }
}

// Главная функция: отправить voice-listened (с offline-гарантией)
function sendVoiceListened(targetPid, voiceMsgId){
  if(!targetPid || targetPid === MY_ID) return;
  _enqueueVoiceListened(targetPid, voiceMsgId);
  if(wsUp){
    wsSend({type:'voice-listened', target:targetPid, voiceMsgId});
    const q = lsGet(VOICE_LISTENED_QUEUE_KEY, []);
    const filtered = q.filter(x=>!(x.targetPid===targetPid&&x.voiceMsgId===voiceMsgId));
    try{lsSet(VOICE_LISTENED_QUEUE_KEY, filtered);}catch(e){}
  }
}
async function syncDeliveredStatuses(){
  const pid=activePid;if(!pid)return;
  const ix=await kcIndex(pid);if(pid!==activePid)return;
  for(const row of kcRows()){
    const item=ix.rows[ix.byId.get(row.dataset.msgid)];
    if(item?.tick&&!row.querySelector('.msg-ticks.double'))_applyTicks(row,'double');
    if(item?.heard)row.querySelectorAll('.voice-unread-dot,.vn-unread-dot,.vn-circle-unread-badge').forEach(el=>el.classList.add('hidden'));
  }
}

const online={};

// Подписка на presence только по своим контактам (+ открытый чат).
// Сервер больше не рассылает список всех онлайн-пользователей.
function _sendPresenceSubscriptions(extra=[]){
  try{
    const ids=loadContacts().map(c=>c&&c.id).filter(id=>id&&id!==MY_ID);
    for(const c of _chatsCache||[])if(c.peerId!==MY_ID&&!c.isGroup&&!ids.includes(c.peerId))ids.push(c.peerId);
    for(const g of _groupsCache||[])for(const id of g.groupMembers||[])if(id!==MY_ID&&!ids.includes(id))ids.push(id);
    if(activePid&&activePid!==MY_ID&&!activePid.startsWith('group:')){
      const at=ids.indexOf(activePid);if(at>=0)ids.splice(at,1);
      ids.unshift(activePid);
    }
    for(const id of extra)if(!ids.includes(id))ids.unshift(id);
    const next=ids.slice(0,500),signature=next.slice().sort().join(',');
    if(wsUp&&(K.subSocket!==ws||signature!==K.subKey)){
      wsSend({type:'presence-subscribe',ids:next,delta:K.subSocket===ws});
      K.subSocket=ws;K.subKey=signature;
    }
  }catch(e){}
}

async function onWS(msg){
  try{if(window.__uiTypes&&window.__uiTypes.length<300)window.__uiTypes.push(msg.type);}catch(e){}
  if(msg.eventId)wsAudit('event_received',{eventId:msg.eventId,type:msg.type,msgId:msg.msgId||null,fileId:msg.fileId||null});
  if(msg.type==='incoming-msg'&&msg.from===MY_ID)return;
  
  // ГАРАНТИРОВАННАЯ ДОСТАВКА: bc_last_event_id обновляется ТОЛЬКО ПОСЛЕ успешной обработки
  // Раньше обновлялся ДО обработки — если приложение упало в момент обработки, сообщение терялось
  const eventId=msg.eventId;
  // НЕ обновляем bc_last_event_id здесь — делаем это в конце каждого case после обработки
  switch(msg.type){
    case 'auth-failed':
      if(['try-later','registration-closed','registration-limit','update-required'].includes(msg.reason)){
        _authFailed=true;wsUp=false;ws?.close();_stopConnDots();
        toast(msg.reason==='registration-closed'?'Регистрация закрыта':msg.reason==='update-required'?'Для регистрации обновите клиент. Ваш профиль сохранён.':'Слишком много попыток. Повторите вход позже.','warn');return;
      }
      // Сервер отклонил секрет устройства: ID занят другим устройством или
      // локальный секрет потерян. Переподключения прекращаем, показываем диалог.
      _authFailed=true;
      try{wsUp=false;if(ws)ws.close();}catch(e){}
      _stopConnDots();
      showConfirm({
        title:'Не удалось войти',
        text:'Сервер отклонил ключ этого устройства. Если вы не сбрасывали данные браузера — возможно, ваш ID занят другим устройством. Создать новый профиль? Контакты придётся добавить заново.',
        yesLabel:'Создать новый профиль',
        noLabel:'Позже',
        onYes:()=>{try{localStorage.removeItem('bc_my_id');localStorage.removeItem('bc_auth_secret');}catch(e){} location.reload();},
        onNo:()=>{toast('Вход заблокирован. Перезагрузите страницу после проверки.','err');}
      });
      break;
    case 'muted-error':
      if(!msg.requestId||msg.requestId===K.muteRequest){
        K.mutePacket=null;toast('Сервер не сохранил настройки уведомлений','err');
      }
      break;
    case 'muted-saved':
      if((!msg.requestId||msg.requestId===K.muteRequest)&&msg.archiveCount===undefined&&opt('muteArchive',false))
        toast('Для заглушения архива обновите сервер K-Chat','warn');
      break;
    case 'presence-saved':kcPrivacyReceived(msg);break;
    case 'asset-note':await kcAcceptNote(msg).catch(()=>{});break;
    case 'fcm-registered':K.fcmReady=ws;kcLater('fcm');return;
    case 'pq-result':pqWait.get(msg.ticket)?.(msg);return;
    case 'pq-low':pqWake();return;
    case 'access-result':
      if(!msg.ok){if(ws)ws.lastAccess=null;toast('Не удалось сохранить ограничения на сервере','warn');}return;
    case 'call-unavailable':
      if(CALL?.id===msg.callId){toast('Звонок сейчас недоступен','warn');endCall(false);}return;
    case 'registered':
      if(ws){ws.access802=!!msg.access802;syncAccess();}
      if(ws)ws._kcWaiting=false;
      pqSocket=msg.pq8===true?ws:null;
      K.fast73=!!msg.fast73;
      kcPrivacyReceived(msg);
      _groupOnRegistered();
      _publishIdentity().then(ok=>{if(pqSocket&&ok)pqWake();if(activePid&&keyCache[activePid])kcWarmSession(activePid).catch(()=>{});}).catch(()=>{});
      _sendActiveChatState();
      setTimeout(()=>_syncMuted(),700);
      setTimeout(()=>{try{_pmSyncOwn();}catch(e){}},1500);
      updateSendBtn();
      // ИСПРАВЛЕНИЕ: немедленно сбрасываем "Переподключение..."/"Соединение..." после успешной регистрации.
      // Не ждём presence-reply — сразу показываем текущий статус (как в Telegram).
      updateBar();
      // Приватность: подписываемся только на статусы своих контактов.
      _sendPresenceSubscriptions();
      if(activePid) wsSend({type:'query-presence',target:activePid});
      if(IS_MEDIAN)kcRegisterDevice(ws);

      // ИСПРАВЛЕНИЕ КЛИЕНТСКОГО ДУБЛЯ:
      // Сервер уже отправил все накопленные события через flushEventsToUser.
      // delta-sync отправляем С ЗАДЕРЖКОЙ 350мс, чтобы дать время обработчикам
      // incoming-msg обновить bc_last_event_id до того, как мы пошлём sinceId.
      // Без задержки delta-sync срабатывал с sinceId=0 (старым 0)
      // и повторно присылал все события, которые flushEventsToUser уже отправил.
      // Флаг _deltaSyncInFlight предотвращает параллельные запросы при быстрых reconnect.
      if (!K.fast73&&!window._deltaSyncInFlight) {
        window._deltaSyncInFlight = true;
        setTimeout(() => {
          window._deltaSyncInFlight = false;
          const lastEvId = lsGet('bc_last_event_id', 0);
          wsSend({ type: 'delta-sync', sinceId: lastEvId });
        }, 350);
      }

      // После reconnect — drain все pending сообщения у которых есть ключ
      _drainAllPendingOnReconnect().catch(()=>{});
      // Flush ВСЕ pending ack'и
      _flushAllPendingAcks();
      // Отправляем накопленные vn-watched и voice-listened
      _drainWatchedQueues();
      // Если чат сейчас открыт — повторяем chat-read
      if(activePid && currentScreen==='scr-chat') _sendChatReadReceipt(activePid).catch(()=>{});
      // Возобновляем загрузки файлов
      _resumeAllFileTransfers();
      // После смены сети серверный call-pair уже может существовать, но
      // собеседник мог потерять последние служебные пакеты. Повторный answer
      // безопасен и заново подтверждает активную пару без создания звонка.
      _callFlush();_askPendingCall();if(CALL?.relay){kcResetPath(CALL,Date.now());_callResume(CALL,'registered');}
      kcRegistered();
      // ГАРАНТИРОВАННАЯ ДОСТАВКА: _drainOutbox при reconnect
      _drainOutbox().catch(()=>{});
      // Повторно обмениваемся актуальными профилями после восстановления WS.
      // Это исправляет онлайн-сценарий, когда обе стороны уже писали друг другу,
      // но одноразовый флаг profile-sent был выставлен в старой версии клиента.
      setTimeout(()=>_syncProfilesAfterConnect().catch(()=>{}),350);
      // Дренируем wsSend-буфер (буфер имеет отдельный TTL 5 минут — не зависит от OUTBOX_TTL)
      if (window._wsSendBuffer.length > 0) {
        const buf = window._wsSendBuffer.splice(0);
        const now = Date.now();
        const WS_BUFFER_TTL = 5 * 60 * 1000; // 5 минут для буфера (ACK-сообщения не нужно повторять через 30 дней)
        for (const item of buf) {
          if (now - item.ts < WS_BUFFER_TTL) wsSend(item.obj);
        }
      }
      break;
    case 'public-key':{
      const peerId=(msg.peerId||'').toLowerCase();
      const waiter=_publicKeyWaiters.get(peerId);
      if(waiter){clearTimeout(waiter.timer);_publicKeyWaiters.delete(peerId);waiter.resolve(msg.publicKey?{publicKey:msg.publicKey,keyVersion:msg.keyVersion||1}:null);}
      wsAudit('public_key_received',{peerId,keyVersion:msg.keyVersion||null,available:!!msg.publicKey});
      if(msg.publicKey)setTimeout(()=>_drainOutbox().catch(()=>{}),0);
      break;
    }
    case 'presence':setOnline(msg.peerId.toLowerCase(),!!msg.online,true,msg.lastSeen,msg.now);renderGroupProfileIfOpen();break;
    case 'presence-reply':setOnline((msg.target||'').toLowerCase(),!!msg.online,false,msg.lastSeen,msg.now);renderGroupProfileIfOpen();break;
    case 'file-available':{
      if(msg.groupId){
        const groupFileOk=await _handleGroupFileAvailable(msg);
        if(eventId&&groupFileOk){_ackEventNow(eventId);if(eventId>lsGet('bc_last_event_id',0))lsSet('bc_last_event_id',eventId);}
        break;
      }
      const _faFrom=(msg.senderId||'').toLowerCase();
      let _ackOk=true;
      if(!restrictContact(_faFrom)){
        // Если метаданные зашифрованы, а ключа нет — handleFileAvailable вернёт
        // false, и событие останется в очереди сервера до ввода пароля.
        _ackOk=await handleFileAvailable(msg);
      }
      if(eventId&&_ackOk){wsSend({type:'ack-event',eventId});wsAudit('file_available_ack_sent',{eventId,fileId:msg.fileId});if(eventId>lsGet('bc_last_event_id',0))lsSet('bc_last_event_id',eventId);}
      // Если файл пришёл в уже открытый чат, повторного входа не будет.
      // Считаем вложение увиденным сразу после сохранения placeholder в истории;
      // скачивание файла для ✔✔ не требуется.
      if(_ackOk&&activePid===_faFrom&&currentScreen==='scr-chat'){
        setTimeout(()=>_sendChatReadReceipt(_faFrom).catch(()=>{}),0);
      }
      break;
    }
    // ОПТИМИЗАЦИЯ 3+4: сервер сообщает сколько чанков уже есть — обновляем UI
    case 'file-chunks-update':{
      const cuFt=fileTransfers.get(msg.fileId);
      if(cuFt){
        cuFt.chunksReady=msg.chunksReady;
        // Отправитель догрузил новые чанки — будим ожидающую докачку
        if(cuFt.state==='downloading'&&!cuFt._running&&(msg.chunksReady||0)>(cuFt.next||0)){
          _driveDownload(cuFt);
        }
      }
      break;
    }
    case 'file-data-header':handleFileDataHeader(msg);break;
    case 'file-data-chunk':handleFileDataChunk(msg);break;
    case 'file-data-end':handleFileDataEnd(msg);break;
    case 'store-file-header-ack':{
      const w=storeAckWaiters.get('hdr_'+msg.fileId);
      if(w)w.resolve({});
      break;
    }
    case 'file-chunks-rejected':case 'group-file-chunks-rejected':{
      for(const [k,w] of storeAckWaiters)if(k==='chunks_'+msg.fileId||k.startsWith('gc_'+msg.fileId+'_'))w.resolve(null);
      toast('Сервер отклонил часть файла. Проверьте размер и доступное место.','err');return;
    }
    case 'file-header-rejected':{
      if(['privacy','quota'].includes(msg.reason))toast(msg.reason==='quota'?'Лимит хранения файлов исчерпан':'Получатель ограничил приём файлов','warn');
      const w=storeAckWaiters.get('hdr_'+msg.fileId);
      if(w)w.resolve(null);
      wsAudit('file_header_rejected',{fileId:msg.fileId,reason:msg.reason||'unknown'});
      break;
    }
    case 'store-chunks-ack':{
      const w=storeAckWaiters.get('chunks_'+msg.fileId);
      if(w)w.resolve(msg);
      break;
    }
    case 'file-status':{
      const w=storeAckWaiters.get('status_'+msg.fileId);
      if(w)w.resolve(msg);
      break;
    }
    case 'file-upload-complete':{
      updateSpinnerProgress(msg.fileId,100);
      if(typeof updateUploadProgress==='function')updateUploadProgress(msg.fileId,100);
      const w=storeAckWaiters.get('complete_'+msg.fileId);
      if(w)w.resolve({});
      break;
    }
    case 'file-fetch-partial':{
      // Файл ещё не полностью загружен на сервер — повторим попытку через 5с
      const {fileId:pfId,received:pfRec,total:pfTotal}=msg;
      wsAudit('upload_retry');
      toast('Файл ещё загружается на сервер, подождите…','warn');
      setTimeout(()=>{
        const ft=fileTransfers.get(pfId);
        if(ft)wsSend({type:'fetch-file',fileId:pfId});
      },5000);
      break;
    }
    case 'group-file-fetch-error':
    case 'file-fetch-error':{
      const {fileId:efId,msg:efMsg}=msg;
      wsAudit('fetch_error');
      const failedTransfer=fileTransfers.get(efId);
      _rememberDownloadFailure(efId,failedTransfer?.senderId||'',efMsg||'download-error');
      window.refreshDownloadRetryInspector?.();
      toast(`Ошибка загрузки файла: ${efMsg}`,'err');
      // Сбрасываем спиннер обратно в кнопку Download
      const spinner=document.querySelector(`.tg-spinner[data-fileid="${efId}"]`);
      if(spinner){
        const ft=fileTransfers.get(efId);
        resetSpinnerToDownload(spinner,efId,ft?.senderId||'');
        fileTransfers.delete(efId);
      }
      break;
    }
    case 'group-file-available':{
      const gid=msg.groupId,gg=gid?await _groupByPid(_groupPid(gid)):null;
      if(gg&&msg.fileId){
        let fixed=null;
        await withChatLock(gid,async()=>{
          const mm=await kcOne(gid,msg.fileId)||(await kcSelected(gid,x=>x.file===msg.fileId))[0];
          if(!mm||mm.type!=='recv')return;
          if(msg.kind&&(!msg.epoch||!mm._counted))mm.kind=msg.kind;
          if(!_groupAttachFile(mm,gid,{name:msg.name,size:msg.size,mime:msg.mimeType,totalChunks:msg.totalChunks}))return;
          await kcAppend(gid,mm);fixed=mm;
        });
        if(fixed&&activePid===_groupPid(gid)){const row=document.querySelector(`.msg-row[data-msgid="${fixed.id}"]`);if(row)(row.closest('.msg-row-outer')||row).replaceWith(buildRow(fixed));}
        if(fixed)_autoDownloadIncoming(fixed,_groupPid(gid),fixed.kind||msg.kind,msg.mimeType);
      }
      break;
    }
    case 'call-audio':onCallAudio(msg);break;
  case 'call-signal':onCallSignal(msg);break;

  case 'group-activity':_onGroupActivity(msg).catch(()=>{});break;
  case 'group-file-status':{const w=storeAckWaiters.get('gs_'+msg.fileId)||storeAckWaiters.get('gs2_'+msg.fileId);if(w)w.resolve(msg);break;}
    case 'group-store-file-header-ack':{const w=storeAckWaiters.get('gh_'+msg.fileId);if(w)w.resolve(msg);break;}
    case 'group-store-chunks-ack':{for(const [k,w] of storeAckWaiters){if(k.startsWith('gc_'+msg.fileId+'_'))w.resolve(msg);}break;}
    case 'group-file-data-header':handleFileDataHeader(msg);break;
    case 'group-file-data-chunk':handleFileDataChunk(msg);break;
    case 'group-file-data-end':handleFileDataEnd(msg);break;
    case 'group-file-chunk':handleFileDataChunk(msg);break;
    case 'group-file-end':handleFileDataEnd(msg);break;
    case 'group-file-complete':{const w=storeAckWaiters.get('gcomplete_'+msg.fileId);if(w)w.resolve(msg);break;}
    case 'group-file-header-rejected':{if(msg.reason==='quota')toast('Лимит хранения файлов исчерпан','warn');storeAckWaiters.get('gh_'+msg.fileId)?.resolve(null);console.warn('[groups] header rejected',msg.reason);break;}
    case 'group-file-complete-rejected':{if(msg.reason==='group-budget')toast('Лимит рассылки в группе. Повторите через минуту.','warn');const w=storeAckWaiters.get('gcomplete_'+msg.fileId);if(w)w.resolve(null);break;}
    case 'group-file-chunks':for(const c of (msg.chunks||[]))handleFileDataChunk({...msg,...c});if(msg.done||msg.end)handleFileDataEnd(msg);break;
    case 'file-delivered':{
      const {fileId:fdFileId, recipientId:fdRecipient} = msg;
      // Определяем peerId: сначала из нашего Map, потом из поля recipientId от сервера
      const fdPeerId = _fileSentToPeer.get(fdFileId) || (fdRecipient||'').toLowerCase() || null;
      if(fdFileId && fdPeerId){
        _fileSentToPeer.delete(fdFileId); // чистим Map
        try{const _sftp=lsGet('_fileSentToPeer',{});delete _sftp[fdFileId];lsSet('_fileSentToPeer',_sftp);}catch(e){}
        // Скачивание — отдельное состояние и больше не меняет галочки.
        // ✔✔ выставляются через chat-read, когда файл увиден в открытом чате.
        wsAudit('file_downloaded_received',{fileId:fdFileId,by:fdPeerId});
      }
      if(eventId) wsSend({type:'ack-event',eventId});
      break;
    }
    case 'pmusic-links':case 'pmusic-list':case 'pmusic-chunks':case 'pmusic-put-ready':case 'pmusic-put-done':case 'pmusic-error':{
      _pmOnServer(msg);
      break;
    }
    case 'group-created':case 'group-joined':case 'group-members':case 'group-updated':case 'group-list':case 'group-link':case 'group-key-request':
    case 'group-member-removed':case 'group-left':case 'group-deleted':case 'group-invite-preview':case 'group-error':
    case 'msg-accepted-group':case 'group-msg-rejected':case 'incoming-group-msg':case 'group-msg-delivered':
    case 'group-join-requested':case 'group-join-approved':case 'group-join-rejected':{
      await _onGroupServerMsg(msg,eventId);
      break;
    }
    case 'incoming-msg':{
      const from=(msg.from||'').toLowerCase();
      // Группы используют тот же durable incoming-msg, но расшифровываются
      // текущим group epoch-ключом и сохраняются в истории группы.
      if(msg.groupScope==='group' || msg.groupId){
        if(eventId){
          try{await _groupReceive(msg,eventId);wsSend({type:'ack-event',eventId});if(eventId>lsGet('bc_last_event_id',0))lsSet('bc_last_event_id',eventId);}catch(e){console.warn('[groups] decrypt fail',e);}
        }else{try{await _groupReceive(msg,null);}catch(e){console.warn('[groups] decrypt fail',e);}}
        break;
      }
      // После расшифровки подтверждаем только приём durable-события.
      // Read-receipt отправляется отдельно при открытии самого чата.
      if(msg.keyFor){
        try{await g803In(msg,from,eventId);}catch{wsAudit('group_key_wait');}
        break;
      }
      if(restrictContact(from)){
        // Событие всё равно подтверждаем, чтобы сервер не держал его в очереди.
        _ackEventNow(eventId);
        break;
      }
      // Немедленно пробуем drain pending для этого отправителя (если есть ключ)
      getKey(from).then(k=>{if(k)drainPending(from,k).catch(()=>{});}).catch(()=>{});
      let key=await getKey(from);
      if(!key){const pending=lsGet(`bc_pending_${from}`,[]);if(!pending.some(p=>p.msgId===msg.msgId))pending.push({msgId:msg.msgId,payload:msg.payload,ts:Date.now()});lsSet(`bc_pending_${from}`,pending);const ct=loadContacts().find(c=>c.id===from);await getOrCreateChat(from,ct?.name,ct?.avatar);const chat=(await loadChats()).find(c=>c.peerId===from);await withChatLock(from, async () => {
        const _chats = await loadChats();
        const _chat = _chats.find(c => c.peerId === from);
        await updateChat(from, { unread: (_chat?.unread || 0) + 1, lastMsg: 'Зашифровано', lastMsgTime: Date.now() });
      });if(!kcSilentArchive(from))toast(`${ct?.name||from}: (зашифровано)`);break;}
      try{
        const buf=typeof msg.payload==='string'?base64ToArrayBuffer(msg.payload):new Uint8Array(msg.payload).buffer;
        await kcDirect.receive(from,msg.msgId,buf,key,env=>handleEnvelope(from,env));
        // Подтверждаем только обработку durable-события. Сервер больше не создаёт
        // msg-delivered на этот ACK, поэтому на отправителе остаётся одна галочка.
        _ackEventNow(eventId);
        if(eventId && eventId > lsGet('bc_last_event_id', 0)) lsSet('bc_last_event_id', eventId);
        // Если чат уже был открыт до прихода сообщения, одного входа в чат
        // больше не будет. Отправляем read-receipt после сохранения нового
        // сообщения — в том числе для файлов, голосовых и видео, без ожидания
        // скачивания или воспроизведения вложения.
        if(activePid===from && currentScreen==='scr-chat'){
          setTimeout(()=>_sendChatReadReceipt(from).catch(()=>{}),0);
        }
      }catch(e){
        wsAudit('incoming_error');
        // НЕ обновляем bc_last_event_id если расшифровка не удалась — сервер повторит отправку
      }
      break;
    }
    case 'msg-accepted':_onMsgAccepted(msg.msgId);break;
    case 'msg-rejected':_onMsgRejected(msg.msgId,msg.reason);break;
    case 'msg-delivered':await markDelivered(msg.msgId,msg.by);wsAudit('msg_delivered_received',{msgId:msg.msgId,by:msg.by,eventId:eventId||null});if(eventId){wsSend({type:'ack-event',eventId});wsAudit('ack_event_sent',{eventId});if(eventId>lsGet('bc_last_event_id',0))lsSet('bc_last_event_id',eventId);}break;
    case 'voice-listened':await markVoiceListened(msg.voiceMsgId,(msg.from||'').toLowerCase());if(eventId){wsSend({type:'ack-event',eventId});if(eventId>lsGet('bc_last_event_id',0))lsSet('bc_last_event_id',eventId);}break;
    case 'vn-watched':await markVnWatched(msg.vnMsgId,(msg.from||'').toLowerCase());if(eventId){wsSend({type:'ack-event',eventId});if(eventId>lsGet('bc_last_event_id',0))lsSet('bc_last_event_id',eventId);}break;
  }
}

async function decryptAndStore(from,payload,key,wire){try{const buf=typeof payload==='string'?base64ToArrayBuffer(payload):new Uint8Array(payload).buffer;await kcDirect.receive(from,wire,buf,key,env=>handleEnvelope(from,env));}catch(e){wsAudit('incoming_error');throw e;}}

// Идентификаторы из чужих конвертов попадают в селекторы и атрибуты — пропускаем только безопасный формат.
const _SAFE_ID=/^[A-Za-z0-9_.:@-]{1,128}$/;
function _envIdsSafe(env){
  if(!env||typeof env!=='object')return false;
  for(const f of ['id','msgId','fileId','albumId','groupId','targetId']){
    if(env[f]!==undefined&&env[f]!==null&&!(typeof env[f]==='string'&&_SAFE_ID.test(env[f])))return false;
  }
  if(env.ctl&&typeof env.ctl==='object'){
    const c=env.ctl;
    if(c.msgId!==undefined&&!(typeof c.msgId==='string'&&_SAFE_ID.test(c.msgId)))return false;
    if(Array.isArray(c.ids)&&!c.ids.every(x=>typeof x==='string'&&_SAFE_ID.test(x)))return false;
  }
  if(Array.isArray(env.deleteIds)&&!env.deleteIds.every(x=>typeof x==='string'&&_SAFE_ID.test(x)))return false;
  return true;
}
async function handleEnvelope(from,env){
  if(!_envIdsSafe(env)){wsAudit('envelope_rejected',{from,reason:'unsafe-id'});return;}
  if(env.type==='k7-status'){kcReceiveStatus(from,env);return;}
  if(env?.type==='group-key'||env?.type==='group-key803')return;
  if(env && (env.type==='group-control'||env.type==='group-msg')){ await handleGroupEnvelope(from,env); return; }
  await kcProfileIn(from,null,env,env.type!=='profile-update');
  if(env.type==='profile-update'){
    return;
  }
  if(env.type==='sticker'){
    const m={id:env.id,sticker:kcValidSticker(env.sticker),type:'recv',time:new Date(env.ts||Date.now()).toISOString(),reactions:{},edited:false,replyTo:env.replyTo||null,delivered:true,forwarded:false};
    const ct=loadContacts().find(co=>co.id===from);
    await getOrCreateChat(from,ct?.name,ct?.avatar);
    // Дедупликация
    const _existSticker=[await kcOne(from,m.id)].filter(Boolean);
    if(_existSticker.some(x=>x.id===m.id)){
      if(currentScreen==='scr-chat'&&activePid===from){
        const existingRow=document.querySelector(`.msg-row[data-msgid="${m.id}"]`);
        if(!existingRow)appendOrReloadMsg(from,_existSticker.find(x=>x.id===m.id));
      }
      return;
    }
    const snapshot=await kcResolveSet(env,m,from);
    await upsertMsg(from,m,snapshot);kcSavedSet(m,from);
    await updateChat(from,{lastMsg:'Стикер',lastMsgTime:new Date(m.time).getTime()});
  if(activePid===from&&currentScreen==='scr-chat'&&(!kcVisible(from)||!kcBottom()))appendOrReloadMsg(from,m);
    if(kcVisible(from)&&kcBottom()){
      appendOrReloadMsg(from,m);
      if(from===activePid){stopPeerActivity();updateBar();}
    }else{
      // ИСПРАВЛЕНИЕ: атомарный инкремент unread через withChatLock
      await withChatLock(from, async () => {
        const chats = await loadChats();
        const chat = chats.find(ch => ch.peerId === from);
        await updateChat(from, { unread: (chat?.unread || 0) + 1, marked: false });
      });
      const _chat = (await loadChats()).find(ch => ch.peerId === from);
      if(!kcSilentArchive(from))toast((_chat?.peerName || from) + ': Стикер');
    }
    return;
  }
  if(env.type==='msg'||env.type==='media'||env.type==='voice'||env.type==='video_note'){
    const m={id:env.id,text:env.text||'',type:'recv',time:new Date(env.ts||Date.now()).toISOString(),reactions:{},edited:false,replyTo:env.replyTo||null,delivered:true,forwarded:env.forwarded||false};
    if(env.type==='media'){
      if(env.media?.data){
        // Сначала сохраняем с data (для немедленного показа), потом мигрируем в blob
        m.media={type:env.media.type,data:env.media.data};
        m.caption=env.caption;
        // Сохраняем в blobs асинхронно в фоне — не блокируем UI
        const _mediaData=env.media.data;
        const _mediaId=env.id+'_media';
        const _mediaType=env.media.type;
        Promise.resolve().then(async()=>{
          try{
            const buf=base64ToArrayBuffer(_mediaData.replace(/^data:[^,]+,/,''));
            await saveBlob(_mediaId,buf);
            // Обновляем запись: убираем data, добавляем blobId
            await withChatLock(m.id.split('_')[0]||env.id,async()=>{
              const pid=loadContacts().find(c=>c.id===env.id)||{id:env.id};
              // Обновляем в хранилище без перерендера
            });
          }catch(e){}
        }).catch(()=>{});
      }else{m.media=env.media;m.caption=env.caption;}
      if(env.albumId){m.albumId=env.albumId;m.albumIndex=Number.isFinite(env.albumIndex)?env.albumIndex:null;m.albumTotal=Number.isFinite(env.albumTotal)?env.albumTotal:null;}
    }
    else if(env.type==='voice'){
      if(env.voice?.data){
        // Немедленно показываем с data, потом мигрируем в blob
        m.voice={waveform:env.voice.waveform,data:env.voice.data};
        m.voiceDuration=env.voiceDuration;m.voiceListened=false;
        const _voiceData=env.voice.data;
        const _voiceId=env.id+'_voice';
        Promise.resolve().then(async()=>{
          try{
            const buf=base64ToArrayBuffer(_voiceData.replace(/^data:[^,]+,/,''));
            await saveBlob(_voiceId,buf);
          }catch(e){}
        }).catch(()=>{});
      }else{m.voice=env.voice;m.voiceDuration=env.voiceDuration;m.voiceListened=false;}
    }
    else if(env.type==='video_note'){
      // Видео-кружок: data URL → сразу сохраняем blob, показываем через videoData
      m.videoNote=true;
      m.voiceDuration=env.voiceDuration||0;
      m.voiceListened=false;
      if(env.videoData){
        // Сначала сохраняем blob синхронно (await), потом рендерим
        const _vid=env.id+'_vnote';
        try{
          const buf=base64ToArrayBuffer(env.videoData.replace(/^data:[^,]+,/,''));
          await saveBlob(_vid,buf);
          // В БД храним только blobId (без videoData — слишком большой)
          m.videoBlobId=_vid;
          m.videoMime=env.videoMime||'video/webm';
          // Для рендера добавляем videoData временно (не пойдёт в БД)
          m._videoDataForRender=env.videoData;
        }catch(e){
          // Если не удалось сохранить — используем dataURL напрямую (запасной вариант)
          m.videoData=env.videoData;
          m.videoMime=env.videoMime||'video/webm';
        }
      } else if(env.videoBlobId){
        m.videoBlobId=env.videoBlobId;
        m.videoMime=env.videoMime||'video/webm';
      }
    }
    const ct=loadContacts().find(c=>c.id===from);await getOrCreateChat(from,ct?.name,ct?.avatar);
    // ── Дедупликация: проверяем нет ли уже такого сообщения в базе ──
    const _isDup=(await kcIndex(from)).byId.has(m.id);
    if(_isDup){
      // Дубль — только обновляем DOM если нужно, счётчик не трогаем
      if(currentScreen==='scr-chat'&&activePid===from){
        const existingRow=document.querySelector(`.msg-row[data-msgid="${m.id}"]`);
        if(!existingRow)appendOrReloadMsg(from,m);
      }
      return;
    }
    await upsertMsg(from,m);
    const lastPreview=env.type==='voice'?'Голосовое':env.type==='video_note'?'Видео-кружок':env.type==='media'?'Фото':kcPreview(env.text);
    await updateChat(from,{lastMsg:lastPreview,lastMsgTime:new Date(m.time).getTime()});
  if(activePid===from&&currentScreen==='scr-chat'&&(!kcVisible(from)||!kcBottom()))appendOrReloadMsg(from,m);
    if(kcVisible(from)&&kcBottom()){
      appendOrReloadMsg(from,m);
      // Сбрасываем статус активности при получении реального сообщения
      if(from===activePid){stopPeerActivity();updateBar();}
    }else{
      // ИСПРАВЛЕНИЕ: атомарный инкремент unread через withChatLock
      let _toastName;
      await withChatLock(from, async () => {
        const chats = await loadChats();
        const chat = chats.find(c => c.peerId === from);
        _toastName = chat?.peerName || from;
        await updateChat(from, { unread: (chat?.unread || 0) + 1, marked: false });
      });
      if(!kcSilentArchive(from))toast(`${_toastName || from}: ${lastPreview}`);
    }
  }else if(env.type==='file-ref'){
    if(from===activePid&&currentScreen==='scr-chat'){stopPeerActivity();updateBar();}
    await handleFileRef(from,env);
  }else if(env.type==='reaction'){
    await handleInReaction(from,env.msgId,env.emoji);
  }else if(env.type==='edit'){
    // Собеседник может править только СВОИ сообщения, а не те, что отправил я
    if((await kcOne(from,env.msgId))?.type==='recv')await handleInEdit(from,env.msgId,String(env.newText??'').slice(0,20000),env.ts);
  }else if(env.type==='chat-wipe'){
    await handleInChatWipe(from);
  }else if(env.type==='delete'){
    if((await kcOne(from,env.msgId))?.type==='recv')await handleInDelete(from,env.msgId);
  }else if(env.type==='typing'){
    if(from===activePid&&currentScreen==='scr-chat')handleTyping(env.isTyping);
  }else if(env.type==='last-seen'||env.type==='last-seen-off'){
    // Старые события могут долго лежать в очереди. Точное время выдаёт
    // только сервер с учётом текущих исключений.
    return;
  }else if(env.type==='block-status'){
    // Собеседник заблокировал / разблокировал нас
    const wasBlockedByPeer = lsGet(`bc_blocked_by_${from}`, false);
    lsSet(`bc_blocked_by_${from}`, !!env.blocked);
    if(from===activePid && currentScreen==='scr-chat'){
      if(env.blocked){
        // Нас заблокировали — показываем "вы заблокированы" и блокируем ввод
        setPeerStatus('blocked','Вы заблокированы');
        const inputBar=$('chatInputBar');
        if(inputBar)inputBar.classList.add('blocked-mode');
        $('sendBtn').disabled=true;
        const banner=$('blockedBanner');
        if(banner){banner.innerHTML='<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M4.929 4.929 19.07 19.071\" /> </svg> Вы заблокированы этим контактом';banner.classList.add('visible');}
      }else{
        // Нас разблокировали — восстанавливаем
        const inputBar=$('chatInputBar');
        if(inputBar)inputBar.classList.remove('blocked-mode');
        const banner=$('blockedBanner');
        if(banner){banner.innerHTML='<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M4.929 4.929 19.07 19.071\" /> </svg> Контакт заблокирован — отправка сообщений недоступна';banner.classList.remove('visible');}
        updateBar();
        updateSendBtn();
      }
    }
  }else if(env.type==='activity'){
    // Heartbeat-статус от собеседника: каждый новый сигнал сбрасывает таймер на 5с
    if(from===activePid&&currentScreen==='scr-chat'){
      if(env.activityType){
        startPeerActivity(env.activityType); // внутри уже сбрасывает 5с таймер
      }else{stopPeerActivity();updateBar();}
    }
  }else if(env.type==='file-delivered'){
    // Получатель скачал наш файл — ставим ✔✔
    if(env.fileId){
      await markDelivered(env.fileId, from, true);
    }
  }else if(env.type==='chat-read'){
    // Получатель открыл чат и прочитал наши сообщения → ставим ✔✔
    if(Array.isArray(env.msgIds) && env.msgIds.length){
      await kcDeliver(from,env.msgIds,true);
      wsAudit('msg_read_confirmed_local',{from,msgIds:env.msgIds.slice(0,100),count:env.msgIds.length});
    }
  }else if(env.type==='pin-msg'){
    await handleInPinMsg(from,env);
  }else if(env.type==='call-log'){
    const id=String(env.callId||'').slice(0,64);
    if(id.startsWith('call_')&&CALL?.id!==id)_logCall(from,id,'📞 Пропущенный звонок',Math.min(Date.now(),Number(env.ts)||Date.now()),true);
  }else if(env.type==='fwd'){_markFwd(env.ids);
  }else if(env.type==='autodel-set'){
    await handleInAutoDelSet(from,env);
  }
}

// Drain pending для всех чатов при reconnect (вызывается после registered)
async function _drainAllPendingOnReconnect(){
  // Небольшая задержка — даём серверу время прислать очередные incoming-msg
  await new Promise(r=>setTimeout(r,800));
  const chats = await loadChats();
  for(const chat of chats){
    if(chat.peerId===MY_ID) continue;
    // Групповые сообщения не лежат в bc_pending_<peerId> и не используют
    // личный public-key/getKey pipeline.
    if(chat.isGroup||String(chat.peerId||'').startsWith('group:')) continue;
    if(!localStorage.getItem('bc_pending_'+chat.peerId))continue;
    const key = await getKey(chat.peerId).catch(()=>null);
    if(key){
      await drainPending(chat.peerId, key).catch(()=>{});
    }
  }
  // Отдельно возобновляем groupPending после восстановления group-list/key.
  await _groupFlushPending().catch(()=>{});
}

// Отправляем собеседнику зашифрованный read-receipt
// Он получит его и поставит ✔✔ на своих отправленных сообщениях
async function _sendChatReadReceipt(pid){
  if(!kcVisible(pid)||pid.startsWith('group:'))return;
  if(pid===MY_ID) return;
  const ok = await waitForWS(5000);
  if(!ok || !wsUp) return;
  const key = keyCache[pid] || await loadPersistedKey(pid);
  if(!key) return;
  const ix=await kcIndex(pid);
  if(!kcVisible(pid))return;
  const unreadIds=[...kcVisibleIds()].filter(id=>{
    const x=ix.rows[ix.byId.get(id)];return x?.r&&!x.wait&&!x.read;
  });
  if(!unreadIds.length) return;
  try{
    const enc = await encData(ENC.encode(JSON.stringify({
      type:'chat-read', msgIds:unreadIds, ts:Date.now()
    })), key);
    if(!wsUp||!kcVisible(pid)) return;
    if(!wsSend({type:'send-msg', target:pid, msgId:uid(), payload:payloadToB64(enc), silentPush:true}))return;
    wsAudit('chat_read_sent',{to:pid,count:unreadIds.length,msgIds:unreadIds.slice(0,100)});
    // Этот ACK отправляется только после открытия чата. До этого момента
    // обычный incoming-msg подтверждается лишь как принятое durable-событие.
    for(const mid of unreadIds){
      const ackSent = wsSend({type:'ack-msg',msgId:mid})===true;
      wsAudit(ackSent?'ack_msg_sent':'ack_msg_queued',{to:pid,msgId:mid});
    }
    // Помечаем как отправленные ТОЛЬКО после успешной отправки в живой WS.
    await withChatLock(pid,()=>kcChange(pid,unreadIds,m=>{
      if(m.type!=='recv'||m._readReceiptSent)return false;
      m._readReceiptSent=true;return true;
    }));
  }catch(e){}
}

// ГАРАНТИРОВАННая ДОСТАВКА: drainPending — не удаляем bc_pending_ до успешной расшифровки
// Раньше: localStorage.removeItem вызывался ДО расшифровки — если расшифровка упала, сообщение терялось
async function drainPending(pid,key){
  const pending=lsGet(`bc_pending_${pid}`,[]);
  if(!pending.length)return;
  const failed=[];
  for(const p of pending){
    try{
      await decryptAndStore(pid,p.payload,key,p.msgId);
      // Успешно расшифровано — не добавляем в failed
    }catch(e){
      wsAudit('pending_error');
      failed.push(p); // Оставляем для повторной попытки
    }
  }
  // Удаляем ТОЛЬКО успешно расшифрованные, неудачные остаются для повторного дрейна
  if(failed.length>0){
    lsSet(`bc_pending_${pid}`,failed);
  }else{
    localStorage.removeItem(`bc_pending_${pid}`);
  }
}

// ── PRESENCE ──
// Время последнего выхода храним как СЕРВЕРНОЕ: {ts, offset}, где
// offset = serverNow - Date.now(). Тогда часы телефона не влияют на «N минут назад».
function _saveLastSeen(pid, ts, serverNow){
  if(!pid || !ts) return;
  const prev = lsGet(`bc_last_seen_${pid}`, null);
  // Не откатываем уже сохранённое серверное время назад.
  if(prev && typeof prev==='object' && prev.server && prev.ts && ts < prev.ts) return;
  const hasServer = typeof serverNow==='number' && serverNow>0;
  lsSet(`bc_last_seen_${pid}`, {
    ts,
    offset: hasServer ? (serverNow - Date.now()) : 0,
    server: hasServer
  });
}
function _getLastSeen(pid){ return lsGet(`bc_last_seen_${pid}`, null); }
function setOnline(pid, isOnline, isRealEvent, lastSeen, serverNow){
  online[pid] = isOnline;
  if(lastSeen===null){
    lsSet('bc_ls_allowed_'+pid,false);
    lsDel('bc_last_seen_'+pid);
  }
  const modal=$('userProfileModal');
  if(modal?.dataset.peer===pid&&pid!==MY_ID){
    const label=modal.querySelector('.up-hero .gm-sub');
    if(label){label.textContent=isOnline?'В сети':'Был(а) недавно';label.classList.toggle('on',isOnline);}
  }
  if(!isOnline){
    if(typeof lastSeen==='number'&&lastSeen>0){
      lsSet('bc_ls_allowed_'+pid,true);
      _saveLastSeen(pid,lastSeen,serverNow);
    }
    if(pid===activePid && currentScreen==='scr-chat'){
      stopPeerActivity();
    }
  }
  if(pid===activePid && currentScreen==='scr-chat') updateBar();
  // Подписка возвращает много статусов при подключении. Строки сохраняют жесты и позицию.
  if(!K.presenceChanges)K.presenceChanges=new Set();
  K.presenceChanges.add(pid);
  if(!K.presenceFrame)K.presenceFrame=requestAnimationFrame(()=>{
    K.presenceFrame=0;
    for(const id of K.presenceChanges){
      for(const row of [K.listRows?.get(id),K.contactRows?.get(id)])
        row?.querySelector('.presence-dot')?.classList.toggle('online',!!online[id]);
    }
    K.presenceChanges.clear();
  });
}
// ── СТАТУС СОЕДИНЕНИЯ В ШАПКЕ (Telegram-стиль) ──
// Анимация точек для статусов «Подключение» / «Переподключение» / «Соединение»
let _connStatusInterval=null;
let _connStatusDots=1;
let _connStatusBase='';
let _connBarHideTimer=null;

// Показать полоску статуса соединения под шапкой (НЕ трогает заголовок/кнопки)
function _showConnBar(text,connected){
  const bar=$('connStatusBar');
  const txt=$('connStatusText');
  if(!bar)return;
  if(_connBarHideTimer){clearTimeout(_connBarHideTimer);_connBarHideTimer=null;}
  if(txt)txt.textContent=text;
  bar.classList.toggle('connected-bar',!!connected);
  bar.classList.add('visible');
}

// Скрыть полоску статуса (с опциональной задержкой)
function _hideConnBar(delay){
  const bar=$('connStatusBar');
  if(!bar)return;
  if(_connBarHideTimer){clearTimeout(_connBarHideTimer);_connBarHideTimer=null;}
  if(delay){
    _connBarHideTimer=setTimeout(()=>{bar.classList.remove('visible','connected-bar');_connBarHideTimer=null;},delay);
  }else{
    bar.classList.remove('visible','connected-bar');
  }
}

let _connDotsTimer=null;
// Показываем «Соединение/Переподключение» только если связи нет дольше 3 секунд —
// короткие незаметные обрывы не должны мигать в шапке.
function _startConnDotsLater(base){
  if(_connStatusInterval||_connDotsTimer)return;
  _connDotsTimer=setTimeout(()=>{_connDotsTimer=null;if(!wsUp)_startConnDots(base);},3000);
}
function _startConnDots(base){
  _stopConnDots();
  _connStatusBase=base;
  _connStatusDots=1;
  kcHeaderLive();
  const connDot=$('homeConnDot'); // индикатор соединения
  function render(){
    const text = _connStatusBase+'.'.repeat(_connStatusDots);
    kcPresence('connecting',text);
    // Обновляем полоску статуса под шапкой — заголовок K-Chat НЕ трогаем
    _showConnBar(text,false);
    // Индикатор соединения — жёлтый мигающий при переподключении
    if(connDot){connDot.classList.remove('connected');connDot.classList.add('connecting');}
    _connStatusDots=_connStatusDots>=3?1:_connStatusDots+1;
  }
  render();
  _connStatusInterval=setInterval(render,500);
}

function _stopConnDots(){
  const _wasShown=!!_connStatusInterval;
  if(_connDotsTimer){clearTimeout(_connDotsTimer);_connDotsTimer=null;}
  if(_connStatusInterval){clearInterval(_connStatusInterval);_connStatusInterval=null;}
  _connStatusBase='';
  _connStatusDots=1;
  // Заголовок «K-Chat» всегда остаётся на месте — ничего не меняем в шапке
  // Индикатор соединения — зелёный при подключении
  const connDot=$('homeConnDot');
  if(connDot&&wsUp){
    connDot.classList.add('connected');
    connDot.classList.remove('connecting');
    // Кратко показываем «Подключено» и скрываем полоску (только если было видно «Соединение»)
    if(_wasShown){_showConnBar('Подключено',true);_hideConnBar(2000);}
  }else if(connDot){
    connDot.classList.remove('connected','connecting');
    _hideConnBar(0);
  }
}

// setBar теперь — no-op (statusBar убран), оставляем для совместимости
function setBar(_cls,_txt){}

// Статус собеседника и время посещения обновляются независимо.
function kcVisibleStatus(id){
  if(!id||id===MY_ID||id.startsWith('group:')||isContactBlocked(id)||lsGet('bc_blocked_by_'+id,false))return '';
  return String(kcPeerStatus(id)||'').trim();
}
function kcProfileLive(){
  const modal=$('userProfileModal'),info=modal?.querySelector('.up-info');
  if(!info)return;
  const text=kcVisibleStatus(modal.dataset.peer);
  let field=info.querySelector('.up-live');
  if(!text){field?.remove();return;}
  if(!field){
    field=kcEl('div','up-field up-live');
    field.append(kcEl('div','up-about'),kcEl('span','','Статус'));
    info.prepend(field);
  }
  if(field.firstChild.textContent!==text)field.firstChild.textContent=text;
}
function kcHeaderLive(blocked=false){
  const el=$('peerLiveStatus');if(!el)return;
  const text=blocked?'':kcVisibleStatus(activePid);
  if(el.textContent!==text){el.textContent=text;el.title=text;}
  el.hidden=!text;el.parentElement.classList.toggle('has-live',!!text);
}
function kcFitPresence(){
  const el=$('peerStatus'),label=el?.querySelector('.peer-presence-label');
  if(!label||!el.clientWidth)return;
  const full=el.title;
  label.textContent=full;
  if(!el.classList.contains('offline')||!full.startsWith('был(а) '))return;
  // scrollWidth и clientWidth округляются. Даже доля пикселя вызывает многоточие.
  const span=document.createRange();
  const fits=()=>{
    span.selectNodeContents(label);
    return span.getBoundingClientRect().width<=el.getBoundingClientRect().width-.5;
  };
  if(fits())return;
  // Для узкого экрана сокращаем подпись, сохраняя дату и время.
  const compact=full.replace(/минут(у|ы)? /,'мин ');
  if(compact!==full){
    label.textContent=compact;
    if(fits())return;
  }
  label.textContent=compact.slice(7).replace(/^в /,'');
  if(fits())return;
  const value=lsGet('bc_last_seen_'+activePid,null),ts=Number(value?.ts||value);
  if(ts&&lsGet('bc_ls_allowed_'+activePid,false)&&/\d\d:\d\d$/.test(full)){
    const d=new Date(ts);
    const date=d.toLocaleDateString('ru',{day:'2-digit',month:'2-digit',year:'2-digit'})+' '+full.slice(-5);
    label.textContent='был(а) '+date;
    if(!fits())label.textContent=date;
  }
}
function kcPresence(cls,txt){
  const el=$('peerStatus');if(!el)return;
  el.className='chat-peer-status '+cls;
  el.title=txt;
  let label=el.querySelector('.peer-presence-label');
  if(!label){el.textContent='';label=kcEl('span','peer-presence-label');el.append(label);}
  label.textContent=txt;
  if(cls==='offline')kcFitPresence();
}

function setPeerStatus(cls,txt){
  // Если устанавливаем не-connecting статус — останавливаем анимацию точек
  if(cls!=='connecting')_stopConnDots();
  kcHeaderLive(cls==='blocked');
  kcPresence(cls,txt);
}

function updateBar(){
  if(_peerActivityType){kcHeaderLive();return;}
  if(!wsUp){
    // Нет связи — «Соединение...» с анимацией точек
    _stopConnDots();
    _startConnDots('Соединение');
    return;
  }
  // Подключены — сбрасываем заголовок на главном экране (возвращаем K-Chat)
  _stopConnDots();
  if(!activePid)return;
  if(String(activePid).startsWith('group:')){
    _renderGroupStatus();
    return;
  }
  // Если контакт заблокирован нами
  if(isContactBlocked(activePid)){setPeerStatus('blocked','Контакт заблокирован');return;}
  // Если нас заблокировал собеседник
  if(lsGet(`bc_blocked_by_${activePid}`,false)){setPeerStatus('blocked','Вы заблокированы');return;}
  if(online[activePid]){
    _stopConnDots();
    setPeerStatus('online','В сети');
  } else {
    _stopConnDots();
    const lastSeenTs=lsGet(`bc_last_seen_${activePid}`,null);
    const lastSeenAllowed=lsGet(`bc_ls_allowed_${activePid}`,false);
    if(lastSeenTs&&lastSeenAllowed){
      setPeerStatus('offline',fmtLastSeen(lastSeenTs));
    }else{
      setPeerStatus('offline','Был(а) недавно');
    }
  }
}
function fmtLastSeen(v){
  if(!v) return 'Был(а) недавно';
  let ts=0, offset=0;
  if(typeof v==='object'){ ts=Number(v.ts)||0; offset=Number(v.offset)||0; }
  else { ts=Number(v)||0; }
  if(!ts) return 'Был(а) недавно';

  // Считаем по серверным часам: Date.now() + (serverNow - clientNow).
  const nowMs = Date.now() + offset;
  const d = new Date(ts);
  const now = new Date(nowMs);
  const diffMs = Math.max(0, nowMs - ts);
  const diffMin = Math.floor(diffMs / 60000);

  if(diffMin < 1) return 'только что в сети';

  if(diffMin < 60){
    const m = diffMin;
    const word = (m % 10 === 1 && m % 100 !== 11) ? 'минуту'
      : ((m % 10 >= 2 && m % 10 <= 4 && (m % 100 < 10 || m % 100 >= 20)) ? 'минуты' : 'минут');
    return `был(а) ${m} ${word} назад`;
  }

  // Сегодня / вчера / дата — по локальному представлению серверного времени.
  const nowDay  = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const dDay    = new Date(d.getFullYear(),   d.getMonth(),   d.getDate());
  const dayDiff = Math.round((nowDay - dDay) / 86400000);
  const timeStr = d.toLocaleTimeString('ru', {hour:'2-digit', minute:'2-digit'});

  if(dayDiff === 0) return `был(а) в ${timeStr}`;
  if(dayDiff === 1) return `был(а) вчера в ${timeStr}`;

  const thisYear = now.getFullYear();
  const months = ['янв.','февр.','марта','апр.','мая','июня','июля','авг.','сент.','окт.','нояб.','дек.'];
  const dayNum = d.getDate();
  const mon = months[d.getMonth()];

  if(d.getFullYear() === thisYear) return `был(а) ${dayNum} ${mon} в ${timeStr}`;
  return `был(а) ${dayNum} ${mon} ${d.getFullYear()} г. в ${timeStr}`;
}

function kcPresenceTimer(){
  if(document.hidden)return kcLater('presence');
  kcLater('presence',30000,()=>{
    if(activePid&&currentScreen==='scr-chat'){
      if(!online[activePid])updateBar();
      if(wsUp&&Date.now()-(K.presenceAt||0)>=60000&&!activePid.startsWith('group:')){
        K.presenceAt=Date.now();wsSend({type:'query-presence',target:activePid});
      }
    }
    kcPresenceTimer();
  });
}
kcPresenceTimer();document.addEventListener('visibilitychange',kcPresenceTimer);
function updateSendBtn(){
  if(!activePid){$('sendBtn').disabled=true;return;}
  if(isContactBlocked(activePid)||lsGet(`bc_blocked_by_${activePid}`,false)){$('sendBtn').disabled=true;updateBar();return;}
  // Улучшение для 2G/3G: Кнопка отправки ВСЕГДА активна, если есть текст.
  // Если интернета нет (!wsUp), сообщение уйдет в Outbox автоматически.
  $('sendBtn').disabled=false;
  updateBar();
}

// ── CHATS ──
async function getOrCreateChat(pid,peerName,avatar){let chats=await loadChats();let c=chats.find(c=>c.peerId===pid);if(!c){c={peerId:pid,peerName:peerName||(pid===MY_ID?'⭐ Избранное':pid),avatar:avatar||(pid===MY_ID?'⭐':'👤'),nameSource:peerName?'contact':'id',avatarSource:avatar?'contact':'default',lastMsg:null,lastMsgTime:null,unread:0};chats.push(c);}else{if(peerName&&c.nameSource!=='manual'){c.peerName=peerName;c.nameSource='contact';}if(avatar&&c.avatarSource!=='manual'){c.avatar=avatar;c.avatarSource='contact';}}await saveChats(chats);return c;}
async function updateChat(pid,upd){
  const chats=await loadChats(),i=chats.findIndex(x=>x.peerId===pid);
  if(i!==-1){
    const old=chats[i],next={...old,...upd};
    // Новое непрочитанное, включая вложения и сообщения группы. Изменения
    // профиля, отметки, исходящие сообщения и синхронизация чата сюда не попадают.
    if(old.archived&&upd.unread>(old.unread||0)&&!kcKeepArchived(pid))next.archived=false;
    chats[i]=next;await saveChats(chats);
  }
  if(currentScreen==='scr-home')return renderChatList();
}
function _resetProfileSyncState(pid){
  if(!pid)return;
  lsDel(kcReceipts(pid));
  try{localStorage.removeItem(`bc_profile_sent_${pid}`);}catch(e){}
  // Не оставляем служебную синхронизацию от уже удалённого диалога.
  try{_outboxSave(_outboxLoad().filter(x=>!(x.peerId===pid&&x.type==='profile-update')));}catch(e){}
}
async function deleteChatData(pid){_resetProfileSyncState(pid);await saveChats((await loadChats()).filter(c=>c.peerId!==pid));renderChatList();}
window.clearAllData=()=>{ showConfirm({icon:'<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21\" /> <path d=\"m5.082 11.09 8.828 8.828\" /> </svg>',title:'Стереть все данные?',text:'Все чаты, история, контакты и ключи шифрования будут удалены навсегда.',yesLabel:'<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21" /> <path d="m5.082 11.09 8.828 8.828" /> </svg> Да, стереть всё',onYes:()=>{_chatsCache=null;localStorage.clear();indexedDB.deleteDatabase(DB_NAME);setTimeout(()=>location.reload(),200);}});};

// ── TABS / FAB ──
let currentTab='chats';
window.setTab=t=>{currentTab=t;const a=$('tabChats'),b=$('tabGroups');if(a)a.classList.toggle('active',t==='chats');if(b)b.classList.toggle('active',t==='groups');renderChatList();};
let fabOpen=false;
window.toggleFab=()=>{fabOpen=!fabOpen;$('fabMenu').classList.toggle('open',fabOpen);$('fabMain').classList.toggle('open',fabOpen);};
function closeFab(){fabOpen=false;$('fabMenu').classList.remove('open');$('fabMain').classList.remove('open');}
document.addEventListener('click',e=>{if(fabOpen&&!$('fabWrap').contains(e.target))closeFab();});
window.onNewChat=()=>{closeFab();_openChatAfterSave=true;openAddContact();};
// ── THROTTLE — ограничиваем частоту scroll-событий в power-save ──────────────
function _throttle(fn, ms){
  let last=0, raf=null;
  return function(...args){
    const now=Date.now();
    if(now-last >= ms){
      last=now;
      fn.apply(this,args);
    } else if(!raf){
      raf=setTimeout(()=>{raf=null;last=Date.now();fn.apply(this,args);}, ms-(now-last));
    }
  };
}

function _onMessagesScroll(){
  if(K.nativePlace?.token===_openingToken||K.fixPlace?.token===_openingToken)return;
  kcScroll();
  const area=$('messagesArea');
  if(!area)return;
  
  const currentScrollPos=area.scrollTop;
  const scrollDirection=currentScrollPos<_lastScrollPos?'up':'down';
  
  // ИСПРАВЛЕНИЕ: Логика Telegram — кнопка появляется при скролле вверх
  // если пользователь отдалился от конца чата
  const distanceFromBottom=area.scrollHeight-area.scrollTop-area.clientHeight;

  // Догрузка старых сообщений при подходе к верхнему краю
  if(currentScrollPos<180&&!_historyNoMore&&!K.transition)loadOlderMessages();
  else if(scrollDirection==='down'&&distanceFromBottom<180&&K.after&&!K.transition&&!_loadingOlder)
    kcNext(true).catch(storageWarning);
  else if(currentScrollPos<620&&scrollDirection==='up'&&!_historyNoMore&&!K.prefetch){
    K.prefetch=true;
    const first=kcRows()[0]?.dataset.msgid;
    kcIndex(activePid).then(ix=>{const n=ix.byId.get(first);if(n>0)return kcGetBlock(ix,kcBlockAt(ix,n-1));})
      .catch(()=>{}).finally(()=>K.prefetch=false);
  }
  
  if(scrollDirection==='up'&&distanceFromBottom>100){
    // Скроллим вверх и далеко от конца — показываем кнопку
    _isScrollingUp=true;
    updateScrollBtn();
  }else if(scrollDirection==='down'&&distanceFromBottom<100){
    // Скроллим вниз и близко к концу — скрываем кнопку
    _isScrollingUp=false;
    updateScrollBtn();
  }
  
  _lastScrollPos=currentScrollPos;
  showFloatingDate();
}
let _scrollHandler=_onMessagesScroll;
function _rebuildScrollHandler(){
  const area=$('messagesArea');
  if(!area)return;
  area.removeEventListener('scroll',_scrollHandler);
  _scrollHandler=document.body.classList.contains('power-save')?_throttle(_onMessagesScroll,80):()=>{
    if(!K.frame)K.frame=requestAnimationFrame(()=>{K.frame=0;if(activePid&&!K.transition)_onMessagesScroll();});
  };
  area.addEventListener('scroll',_scrollHandler,{passive:true});
}

// ── ЭНЕРГОСБЕРЕЖЕНИЕ ──────────────────────────────────────────────────────────
function applyEnergySave(on){
  document.body.classList.toggle('power-save', !!on);
  document.querySelectorAll('.bg-orb').forEach(o=>{
    o.style.display = on ? 'none' : '';
  });
  _rebuildScrollHandler();
}

// Применяем при старте
kcPower();kcSweep();

window.openSettings=()=>openSettingsModal();
window.closeSettingsModal=()=>closeSettingsModal();
window.closeSettingsModal=()=>closeSettingsModal();

// Автоматическая регистрация FCM в K-Chat после авторизации WebSocket.
// Токен сохраняем локально: если Median выдаёт его с задержкой или WS
// переподключается, регистрация не теряется и повторяется безопасно.
const NOTIFICATIONS_ENABLED_KEY='bc_notifications_enabled';
function areNotificationsEnabled(){return lsGet(NOTIFICATIONS_ENABLED_KEY,true)!==false;}
let _fcmRegistrationPromise=null;
const FCM_TOKEN_CACHE_KEY='bc_fcm_token_v1';
const FCM_DEVICE_ID_KEY='bc_fcm_device_id_v1';
function getFcmDeviceId(){
  let id=lsGet(FCM_DEVICE_ID_KEY,'');
  if(!id){id='fcm-'+uid();lsSet(FCM_DEVICE_ID_KEY,id);}
  return id;
}
function kcRegisterDevice(socket,attempt=0){
  if(socket!==ws||!wsUp||K.fcmReady===socket)return;
  registerMedianFcmToken().catch(()=>{});
  if(attempt<3&&areNotificationsEnabled())kcLater('fcm',[1500,3500,10000][attempt],()=>kcRegisterDevice(socket,attempt+1));
}
async function registerMedianFcmToken(){
  await _vaultReady;
  if(!IS_MEDIAN)return null;
  if(wsUp&&K.fcmReady===ws&&areNotificationsEnabled())return lsGet(FCM_TOKEN_CACHE_KEY,'');
  if(!areNotificationsEnabled()){
    const cachedOff=lsGet(FCM_TOKEN_CACHE_KEY,'');
    if(wsUp)wsSend({type:'unregister-fcm',token:cachedOff,deviceId:getFcmDeviceId()});
    return null;
  }
  if(_fcmRegistrationPromise)return _fcmRegistrationPromise;
  _fcmRegistrationPromise=(async()=>{
  const fcm=window.median&&window.median.firebaseMessaging;
  const cached=lsGet(FCM_TOKEN_CACHE_KEY,'');
  if(!fcm){
    if(cached&&wsUp&&areNotificationsEnabled())wsSend({type:'register-fcm',token:cached,deviceId:getFcmDeviceId(),platform:'android',app:'median'});
    return cached||null;
  }
  const call=(method,args={})=>new Promise(resolve=>{
    try{
      if(typeof fcm[method]!=='function'){resolve({ok:false,reason:'method-unavailable'});return;}
      const timer=setTimeout(()=>resolve({ok:false,reason:'timeout'}),8000);
      fcm[method]({...args,callback:result=>{clearTimeout(timer);resolve(result||{});}});
    }catch(error){resolve({ok:false,error:String(error&&error.message||error)});}
  });
  try{
    const permission=await call('requestPermission');
    if(permission.granted!==true){
      if(cached&&wsUp&&areNotificationsEnabled())wsSend({type:'register-fcm',token:cached,deviceId:getFcmDeviceId(),platform:'android',app:'median'});
      return cached||null;
    }
    let result=await call('register');
    let token=typeof result.token==='string'?result.token:'';
    if(!token){result=await call('getToken');token=typeof result.token==='string'?result.token:'';}
    if(!token)token=cached;
    if(!token)return null;
    lsSet(FCM_TOKEN_CACHE_KEY,token);
    if(wsUp&&areNotificationsEnabled()){
      wsSend({type:'register-fcm',token,deviceId:getFcmDeviceId(),platform:'android',app:'median'});
      wsAudit('fcm_token_registration_sent',{length:token.length});
    }
    return token;
  }catch(e){
    wsAudit('fcm_token_registration_error',{error:String(e&&e.message||e)});
    if(cached&&wsUp&&areNotificationsEnabled())wsSend({type:'register-fcm',token:cached,deviceId:getFcmDeviceId(),platform:'android',app:'median'});
    return cached||null;
  }
  })();
  try{return await _fcmRegistrationPromise;}finally{_fcmRegistrationPromise=null;}
}

function disableMedianFcmToken(){
  K.fcmReady=null;kcLater('fcm');
  if(!IS_MEDIAN||!wsUp)return;
  wsSend({type:'unregister-fcm',token:lsGet(FCM_TOKEN_CACHE_KEY,''),deviceId:getFcmDeviceId()});
  wsAudit('fcm_token_unregistration_sent');
}

// ══════════════════════════════════════════════════════
// ── ТЕМЫ / АКЦЕНТНЫЕ ЦВЕТА ──
// ══════════════════════════════════════════════════════
const THEMES = [
  {id:'green',   label:'Зелёный',  g:'#1fa971', b:'#3ddc97', grad:'linear-gradient(135deg,#1fa971,#3ddc97)'},
  {id:'blue',    label:'Синий',    g:'#2f8cf0', b:'#5cb0ff', grad:'linear-gradient(135deg,#2f8cf0,#5cb0ff)'},
  {id:'purple',  label:'Фиолет.',  g:'#8b5cf0', b:'#c27bff', grad:'linear-gradient(135deg,#8b5cf0,#c27bff)'},
  {id:'red',     label:'Красный',  g:'#e5484d', b:'#ff7b80', grad:'linear-gradient(135deg,#e5484d,#ff7b80)'},
  {id:'orange',  label:'Оранж.',   g:'#e5792b', b:'#ffa05c', grad:'linear-gradient(135deg,#e5792b,#ffa05c)'},
  {id:'yellow',  label:'Жёлтый',   g:'#c98f12', b:'#f0b93a', grad:'linear-gradient(135deg,#c98f12,#f0b93a)'},
  {id:'pink',    label:'Розовый',  g:'#e0498f', b:'#ff7fb5', grad:'linear-gradient(135deg,#e0498f,#ff7fb5)'},
  {id:'cyan',    label:'Голубой',  g:'#0c9fbf', b:'#46c8e6', grad:'linear-gradient(135deg,#0c9fbf,#46c8e6)'},
  {id:'teal',    label:'Бирюза',   g:'#14998c', b:'#3fc7b8', grad:'linear-gradient(135deg,#14998c,#3fc7b8)'},
  {id:'indigo',  label:'Индиго',   g:'#5b5fe0', b:'#8b8fff', grad:'linear-gradient(135deg,#5b5fe0,#8b8fff)'},
  {id:'rose',    label:'Роза',     g:'#d6406a', b:'#f77f9f', grad:'linear-gradient(135deg,#d6406a,#f77f9f)'},
  {id:'emerald', label:'Изумруд',  g:'#168a5d', b:'#34c48c', grad:'linear-gradient(135deg,#168a5d,#34c48c)'},
];

function applyTheme(themeId){
  const t = THEMES.find(x=>x.id===themeId) || THEMES[0];
  const r = document.documentElement.style;
  r.setProperty('--g', t.g);
  r.setProperty('--b', t.b);
  r.setProperty('--border',    'rgba(255,255,255,.075)');
  r.setProperty('--border-hi', hexToRgba(t.g, 0.35));
  // Все alpha-версии акцентного цвета
  const alphas = [
    ['--g-06',.06],['--g-08',.08],['--g-10',.10],['--g-12',.12],
    ['--g-14',.14],['--g-15',.15],['--g-18',.18],['--g-20',.20],
    ['--g-25',.25],['--g-28',.28],['--g-30',.30],['--g-35',.35],
    ['--g-40',.40],['--g-85',.85],['--g-glow',.70],
  ];
  alphas.forEach(([name,a]) => r.setProperty(name, hexToRgba(t.g, a)));
  // --g-rgb для использования в rgba(var(--g-rgb), alpha)
  const _hex=t.g;
  const _rr=parseInt(_hex.slice(1,3),16);
  const _gg=parseInt(_hex.slice(3,5),16);
  const _bb=parseInt(_hex.slice(5,7),16);
  r.setProperty('--g-rgb', `${_rr},${_gg},${_bb}`);
  // Фон пузыря отправителя — затемнённый акцентный цвет
  const bubbleBg = `linear-gradient(135deg,${hexToRgba(t.g,.45)},${hexToRgba(t.g,.28)})`;
  const bubbleBorder = hexToRgba(t.g, 0.5);
  r.setProperty('--bubble-sent-bg', bubbleBg);
  r.setProperty('--bubble-sent-border', bubbleBorder);
  // Перекрашиваем bg-orbs
  const orb1 = document.querySelector('.bg-orb-1');
  if(orb1) orb1.style.background = `radial-gradient(circle,${hexToRgba(t.g,0.07)} 0%,transparent 70%)`;
  const orb2 = document.querySelector('.bg-orb-2');
  if(orb2) orb2.style.background = `radial-gradient(circle,${hexToRgba(t.b,0.06)} 0%,transparent 70%)`;
  // Обновляем body::before (сетка) через CSS custom property не работает,
  // поэтому меняем через style на body
  document.body.style.setProperty('--grid-color', hexToRgba(t.g, 0.025));
  lsSet('bc_theme', themeId);
}

function hexToRgba(hex, alpha){
  const r=parseInt(hex.slice(1,3),16);
  const g=parseInt(hex.slice(3,5),16);
  const b=parseInt(hex.slice(5,7),16);
  return `rgba(${r},${g},${b},${alpha})`;
}

function loadSavedTheme(){
  // Тема «Чернила» удалена; старый сохранённый выбор переводим на зелёную тему.
  let saved = lsGet('bc_theme','green');
  if(saved==='ink') saved='green';
  if(!lsGet('bc_design_v4',false)) lsSet('bc_design_v4',true);
  applyTheme(saved);
}

// ══════════════════════════════════════════════════════
// ── КАСТОМНЫЙ CONFIRM ──
// ══════════════════════════════════════════════════════
// Склонение слова "сообщение" по числительному (1 сообщение / 2 сообщения / 5 сообщений)
function _pluralMsgWord(n){
  const mod10=n%10, mod100=n%100;
  if(mod10===1 && mod100!==11) return 'сообщение';
  if(mod10>=2 && mod10<=4 && (mod100<12||mod100>14)) return 'сообщения';
  return 'сообщений';
}

function showConfirm({icon='<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" /> <path d="M12 9v4" /> <path d="M12 17h.01" /> </svg>', title, text, yesLabel='Да', noLabel='Отмена', onYes}){
  const overlay = $('confirmOverlay');
  const groupAllBtn=$('confirmGroupAllBtn');
  if(groupAllBtn)groupAllBtn.style.display='none';
  $('confirmIcon').innerHTML = icon;
  $('confirmTitle').textContent = title;
  $('confirmText').textContent = text;
  $('confirmYesBtn').innerHTML = yesLabel;
  $('confirmNoBtn').innerHTML = noLabel;

  const close = () => overlay.classList.remove('open');

  _vib('notificationWarning'); // тактильный отклик — диалог подтверждения (обычно деструктивное действие)
  $('confirmYesBtn').onclick = () => { _vib('impactMedium'); close(); onYes(); };
  $('confirmNoBtn').onclick = () => { _vib('tick'); close(); };
  overlay.onclick = e => { if(e.target===overlay){_vib('tick');close();} };

  overlay.classList.add('open');
}

// ══════════════════════════════════════════════════════
// ── SETTINGS MODAL ──
// ══════════════════════════════════════════════════════
function _refreshProfileSettingsCard(){
  const p=getMyProfile(),name=$('settingsProfileName'),av=$('settingsProfileAvatar');
  if(name)name.textContent=p.name||'Профиль не заполнен';
  if(av)av.innerHTML=avatarMarkup(p.avatar||'👤');
}
function openProfileModal(){
  let modal=$('profileModal');
  if(!modal){
    modal=document.createElement('div');modal.id='profileModal';modal.className='modal-overlay page';
    modal.innerHTML=`<div class="profile-sheet">
      <div class="profile-topbar"><button class="back-btn" id="profileBackBtn">‹</button><div class="bar-title">Изменить профиль</div></div>
      <div class="profile-editor">
        <label class="profile-avatar-edit" for="profileAvatarInput"><div id="profileAvatarPreview">👤</div><span>Изменить фото</span></label>
        <input id="profileAvatarInput" type="file" accept="image/*" hidden>
        <div class="pf-card"><label class="section-label" for="profileNameInput">Имя</label><input class="input" id="profileNameInput" maxlength="80" placeholder="Как вас будут видеть собеседники" autocomplete="off">
        <label class="section-label" for="profileAboutInput">Описание</label><textarea class="input" id="profileAboutInput" maxlength="140" rows="3" placeholder="Расскажите о себе"></textarea><div class="pf-count"><span id="profileAboutCount">0</span>/140</div></div>
        <div class="pf-note">Имя, фото и описание видят ваши собеседники. Описание передаётся вместе с текстовыми и голосовыми сообщениями.</div>
        <button class="btn" id="profileSaveBtn">Сохранить</button>
      </div></div>`;
  }
  document.body.appendChild(modal);
  $('profileBackBtn').onclick=()=>modal.classList.remove('open');
  modal.onclick=e=>{if(e.target===modal)modal.classList.remove('open');};
  const input=$('profileAvatarInput'),preview=$('profileAvatarPreview');
  const session=modal._photoSession={};
  input.onchange=async()=>{
    const file=input.files?.[0];input.value='';
    if(!file||input.disabled)return;
    input.disabled=true;
    try{
      const img=await kcCrop(file,modal,0,1,null,session);
      if(!img||!modal.classList.contains('open')||session!==modal._photoSession)return;
      preview.innerHTML=avatarMarkup(img);preview.dataset.avatar=img;
    }catch(_){toast('Выберите изображение JPG, PNG, WebP или GIF до 20 МБ','err');}
    finally{input.disabled=false;}
  };
  $('profileAboutInput').oninput=()=>{$('profileAboutCount').textContent=$('profileAboutInput').value.length;};
  $('profileSaveBtn').onclick=async()=>{
    const p=getMyProfile(),name=$('profileNameInput').value.trim();
    const img=$('profileAvatarPreview').dataset.avatar||p.avatar||'👤';
    if(!name){toast('Введите имя','err');return;}
    const next={name,avatar:img,about:$('profileAboutInput').value.trim(),version:(p.version||0)+1};
    try{lsSet(PROFILE_KEY,next);}catch(_){storageWarning();return;}
    const chats=await loadChats();for(const c of chats)lsSet(`bc_profile_sent_${c.peerId}`,false);
    _refreshProfileSettingsCard();renderChatList();
    // Закрываем редактор и показываем обновлённую страницу профиля
    modal.classList.remove('open');openUserProfile(MY_ID);toast('Профиль сохранён ✓');
    // Синхронизируем не только существующие чаты, но и контакты без истории.
    // Иначе профиль ждал бы следующего обычного сообщения.
    const profilePeers=[...new Set(chats.filter(c=>!c.isGroup&&!String(c.peerId||'').startsWith('group:')).map(c=>c.peerId).concat(loadContacts().map(c=>c.id)))];
    for(const pid of profilePeers){
      if(pid===MY_ID)continue;
      lsSet(`bc_profile_sent_${pid}`,false);
      _queueProfileSync(pid);
    }
    // Не полагаемся только на setTimeout: пользователь может сразу закрыть
    // приложение после сохранения. Durable-запись уже создана, а этот await
    // даёт ей немедленную попытку уйти в открытый WebSocket.
    if(wsUp)await _drainOutbox().catch(()=>{});
  };
  const p=getMyProfile();$('profileNameInput').value=p.name||'';
  $('profileAboutInput').value=p.about||'';$('profileAboutCount').textContent=($('profileAboutInput').value||'').length;
  $('profileAvatarPreview').innerHTML=avatarMarkup(p.avatar||'👤');$('profileAvatarPreview').dataset.avatar=/^data:image\//.test(p.avatar||'')?p.avatar:'';
  modal.classList.add('open');
}
window.openProfileModal=openProfileModal;
// Передаём правило при входе, до первого оповещения подписчиков.
// Если локального списка нет, сервер сохраняет прежние исключения и возвращает их владельцу.
const kcPrivacyKey='k7.lastHidden.'+MY_ID;
function kcExceptions(){return lsGet(kcPrivacyKey,null)?.hidden||[];}
function kcPrivacyPacket(){
  const saved=lsGet(kcPrivacyKey,null);
  const enabled=lsGet('bc_last_seen_enabled',false)===true;
  const packet={privacyVersion:1,privacyEnabled:enabled,lastSeenVisible:enabled&&!saved?.hidden?.length};
  // После подтверждения не передаём список повторно: вернувшаяся вкладка
  // не должна отменять изменения из другого окна.
  if(saved?.pending)packet.lastSeenPolicy={enabled,hidden:saved.hidden};
  return packet;
}
function kcPrivacyReceived(msg){
  if(msg.type==='registered'){
    K.privacySupport=Object.prototype.hasOwnProperty.call(msg,'lastSeenPolicy');
    if(!K.privacySupport){kcPrivacyLabel();return;}
    if(K.privacyRequest)return;
  }else if(msg.requestId!==K.privacyRequest)return;
  const policy=msg.lastSeenPolicy;
  if(!Array.isArray(policy?.hidden)){
    toast('Не удалось применить исключения','err');return;
  }
  const local=lsGet(kcPrivacyKey,null);
  if(local?.pending||JSON.stringify(local?.hidden)!==JSON.stringify(policy.hidden))
    lsSet(kcPrivacyKey,{hidden:policy.hidden,pending:false});
  K.privacyRequest='';kcPrivacyLabel();
}
function kcPrivacySend(){
  const packet=kcPrivacyPacket();
  if(wsUp){
    K.privacyRequest=uid();
    wsSend({...packet,type:'presence-visibility',visible:packet.lastSeenVisible,
      requestId:K.privacyRequest,ephemeral:true});
  }
  kcPrivacyLabel();
}
function kcPrivacyLabel(){
  const row=$('hiddenSeenRow');if(!row)return;
  const n=kcExceptions().length;
  row.querySelector('.settings-tog-desc').textContent=n?'Выбрано · '+n:'Нет исключений';
  $('hiddenSeenNote').textContent=K.privacySupport===false&&n
    ?'Обновите сервер K-Chat. До обновления время захода скрыто для всех, статус в сети виден.'
    :'Выбранные люди не видят время вашего захода. Статус «В сети» виден каждому из них, только пока у вас открыт личный чат с ним.';
}
function kcPrivacyInit(){
  for(const b of document.querySelectorAll('[data-access-back]'))b.onclick=()=>window.settingsBack();
  for(const b of document.querySelectorAll('[data-access-close]'))b.onclick=()=>window.closeSettingsModal();
  const access=$('accessCard802');
  if(access&&!access.childElementCount){
    kcSwitch(access,'contactsInbox','message-circle','Сообщения только от контактов','Ограничить входящие личные сообщения и файлы',syncAccess,false);
    kcSwitch(access,'contactsCalls','phone','Звонки только от контактов','Отклонять вызовы от незнакомых пользователей',syncAccess,false);
  }
  const card=$('hiddenSeenCard');
  if(!card.childElementCount){
    const row=kcOption(card,'eye-off','Всегда скрывать','Нет исключений',kcHiddenPage);
    row.id='hiddenSeenRow';
  }
  kcPrivacyLabel();
}
function kcHiddenPage(){
  return kcPage('Всегда скрывать',async p=>{
    const chats=await loadChats();if(!p.isConnected)return;
    const old=kcExceptions(),ids=new Set(old),people=new Map();
    function add(raw,name,avatar){
      const id=String(raw||'').trim().toLowerCase();
      if(!/^[a-z0-9][a-z0-9-]{2,39}$/.test(id)||id===MY_ID)return;
      const prev=people.get(id);
      people.set(id,{peerId:id,peerName:prev?.peerName||name||id,avatar:prev?.avatar||avatar});
    }
    for(const c of loadContacts())add(c.id,c.name,c.avatar);
    for(const c of chats)if(!c.isGroup)add(c.peerId,c.peerName,c.avatar);
    for(const g of _groupsCache||[])for(const id of g.groupMembers||[]){
      if(!people.has(id)&&id!==MY_ID){const profile=_memberProfile(id);add(id,profile.name,profile.avatar);}
    }
    for(const id of ids)if(!people.has(id))add(id);
    const search=kcInput('search','','Поиск по имени или ID');
    kcSection(p,'','settings-card pf-card').append(search);
    const card=kcSection(p,'Пользователи');
    const list=[...people.values()].sort((a,b)=>Number(ids.has(b.peerId))-Number(ids.has(a.peerId))||
      a.peerName.localeCompare(b.peerName,'ru'));
    if(list.length){
      kcPeople(card,list,ids);
      for(const row of card.children){
        const id=row.dataset.peer;
        if(people.get(id).peerName!==id)row.querySelector('.settings-tog-info').append(kcEl('div','settings-tog-desc',id));
      }
    }
    const empty=kcEl('div','pf-note',list.length?'Ничего не найдено':'Здесь появятся контакты и собеседники');
    card.append(empty);
    const count=card.previousElementSibling;
    function refresh(){
      const q=search.value.trim().toLowerCase();
      let shown=0;
      for(const row of card.querySelectorAll('[data-peer]')){
        row.hidden=!row.textContent.toLowerCase().includes(q);
        if(!row.hidden)shown++;
      }
      empty.hidden=!!shown;
      count.textContent=ids.size?'Выбрано · '+ids.size:'Пользователи';
    }
    search.oninput=refresh;
    card.addEventListener('click',()=>queueMicrotask(refresh),true);refresh();
    p.append(kcEl('div','sec-foot','Выбранные люди увидят «В сети», только пока вы в личном чате с ними. Время последнего захода останется скрытым.'));
    kcSaveButton(p,'Сохранить',async()=>{
      if(!p.isConnected)return;
      // В другой вкладке или после подключения исходный список мог измениться.
      // Меняем только отметки, которые пользователь переключил здесь.
      const next=new Set(kcExceptions());
      for(const id of old)if(!ids.has(id))next.delete(id);
      for(const id of ids)if(!old.includes(id))next.add(id);
      lsSet(kcPrivacyKey,{hidden:[...next].sort(),pending:true});
      kcPrivacySend();
      await _slsChain.get(kcPrivacyKey);
      if(!p.isConnected)return;
      kcPop();
      if(!wsUp)toast('Исключения применятся при подключении');
      else if(K.privacySupport===false&&ids.size)toast('Для исключений обновите сервер','warn');
      else toast('Исключения сохранены');
    });
  });
}

function openSettingsModal(){
  let modal = document.getElementById('settingsModal');
  if(!modal){
    modal = document.createElement('div');
    modal.id = 'settingsModal';
    modal.className = 'modal-overlay page';
    // Строим sheet с новым дизайном
    modal.innerHTML = `
      <div class="settings-sheet">
      <div class="profile-topbar"><button class="back-btn" data-access-back>‹</button><div class="bar-title" id="settingsBarTitle">Настройки</div></div>

      <!-- Мой профиль -->
        <div class="settings-sec">
          <div class="settings-card settings-profile-open" id="settingsProfileOpen">
            <div class="settings-profile-avatar" id="settingsProfileAvatar">👤</div>
            <div class="settings-profile-info">
              <div class="settings-profile-name" id="settingsProfileName">Профиль не заполнен</div>
              <div class="settings-profile-sub">Имя, аватар и мой ID</div>

            </div>
            <span class="settings-profile-chevron">›</span>
          </div>
        </div>


        <div class="sp-main">
        <div class="settings-sec">
          <div class="settings-card">
            ${kcHomeRow('status','user-round','Мой статус','Текст, срок и получатели')}
          </div>
        </div>
        <div class="settings-sec">
          <div class="settings-card">
            <div class="settings-tog-row sp-nav" data-go="notif">
              <span class="settings-tog-icon"><svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg></span>
              <div class="settings-tog-info"><div class="settings-tog-title">Уведомления и звуки</div><div class="settings-tog-desc">Push-уведомления, вибрация</div></div>
              <span class="settings-profile-chevron">›</span>
            </div>
            <div style="height:1px;background:rgba(255,255,255,.06);margin:0 2px"></div>
            <div class="settings-tog-row sp-nav" data-go="priv">
              <span class="settings-tog-icon"><svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></span>
              <div class="settings-tog-info"><div class="settings-tog-title">Конфиденциальность</div><div class="settings-tog-desc">Время захода, биометрия</div></div>
              <span class="settings-profile-chevron">›</span>
            </div>
            <div style="height:1px;background:rgba(255,255,255,.06);margin:0 2px"></div>
            <div class="settings-tog-row sp-nav" data-go="sec">
              <span class="settings-tog-icon"><svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg></span>
              <div class="settings-tog-info"><div class="settings-tog-title">Безопасность</div><div class="settings-tog-desc">Шифрование, пароль, автоблокировка</div></div>
              <span class="settings-profile-chevron">›</span>
            </div>
          </div>
        </div>
        <div class="settings-sec">
          <div class="settings-card">
            ${kcHomeRow('chats','message-circle','Чаты','Архив, черновики, реакции и стикеры')}
            <div style="height:1px;background:rgba(255,255,255,.06);margin:0 2px"></div>
            ${kcHomeRow('folders','folder','Папки чатов','Создание папок и выбор чатов')}
            <div style="height:1px;background:rgba(255,255,255,.06);margin:0 2px"></div>
            ${kcHomeRow('phones','phone','Звонки','История, музыка и микрофон')}
            <div style="height:1px;background:rgba(255,255,255,.06);margin:0 2px"></div>
            ${kcHomeRow('storage','folder','Данные и память','Автозагрузка, кэш и производительность')}
          </div>
        </div>
        <div class="settings-sec">
          <div class="settings-card">
            <div class="settings-tog-row sp-nav" data-go="look">
              <span class="settings-tog-icon"><svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.9 0 1.6-.7 1.6-1.6 0-.4-.2-.8-.4-1.1-.3-.3-.4-.7-.4-1.1 0-.9.7-1.6 1.6-1.6H16c3.3 0 6-2.7 6-6 0-4.4-4.5-8-10-8z"/></svg></span>
              <div class="settings-tog-info"><div class="settings-tog-title">Оформление</div><div class="settings-tog-desc">Цвет, обои чатов, энергосбережение</div></div>
              <span class="settings-profile-chevron">›</span>
            </div>
            <div style="height:1px;background:rgba(255,255,255,.06);margin:0 2px"></div>
            <div class="settings-tog-row sp-nav" data-go="data">
              <span class="settings-tog-icon"><svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></svg></span>
              <div class="settings-tog-info"><div class="settings-tog-title">Данные и сеть</div><div class="settings-tog-desc">Резервная копия, тип сети</div></div>
              <span class="settings-profile-chevron">›</span>
            </div>
          </div>
        </div>
        <div class="settings-sec">
          <div class="settings-card">
            <div class="settings-tog-row sp-nav" data-go="diag">
              <span class="settings-tog-icon"><svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/></svg></span>
              <div class="settings-tog-info"><div class="settings-tog-title">Диагностика</div><div class="settings-tog-desc">Журнал соединения, очереди</div></div>
              <span class="settings-profile-chevron">›</span>
            </div>
          </div>
        </div>
        <!-- Опасная зона -->
        <div class="settings-sec">
          <div class="settings-sec-label">Опасная зона</div>
          <div class="settings-danger-card">
            <div class="settings-danger-row" id="settingsDangerRow">
              <span class="settings-danger-icon"><svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M10 11v6" /> <path d="M14 11v6" /> <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" /> <path d="M3 6h18" /> <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /> </svg></span>
              <div class="settings-danger-info">
                <div class="settings-danger-title">Стереть все данные</div>
                <div class="settings-danger-desc">Удаление необратимо — восстановление невозможно</div>
              </div>
              <span class="settings-danger-chevron" id="settingsDangerChevron">›</span>
            </div>
            <div id="settingsDangerConfirm" style="display:none" class="settings-danger-confirm">
              <div class="settings-danger-confirm-text">Все сообщения, контакты и ключи шифрования будут удалены без возможности восстановления. Вы уверены?</div>
              <div class="settings-danger-confirm-btns">
                <button class="settings-dcbtn-cancel" id="settingsDcCancel">Отмена</button>
                <button class="settings-dcbtn-yes" id="settingsDcYes">Удалить</button>
              </div>
            </div>
          </div>
        </div>
        </div>
        <div class="sp-page" data-sp="notif">
        <div class="settings-sec">
          <div class="settings-sec-label">Уведомления</div>
          <div class="settings-card">
            <div class="settings-tog-row" id="notificationsRow">
              <span class="settings-tog-icon"><svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg></span>
              <div class="settings-tog-info">
                <div class="settings-tog-title">Push-уведомления</div>
                <div class="settings-tog-desc" id="notificationsDesc">Новые сообщения и звонки отображаются даже когда K-Chat закрыт</div>
              </div>
              <div class="settings-tog-sw" id="notificationsSw"><div class="settings-tog-knob"></div></div>
            </div>
            <div style="height:1px;background:rgba(255,255,255,.06);margin:0 2px"></div>
            <div class="settings-tog-row" id="hapticsRow">
              <span class="settings-tog-icon"><svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m2 8 2 2-2 2 2 2-2 2" /> <path d="m22 8-2 2 2 2-2 2 2 2" /> <rect width="8" height="14" x="8" y="5" rx="1" /> </svg></span>
              <div class="settings-tog-info">
                <div class="settings-tog-title">Вибрация</div>
                <div class="settings-tog-desc">Тактильный отклик на действия: запись, отправка, кнопки</div>
              </div>
              <div class="settings-tog-sw" id="hapticsSw"><div class="settings-tog-knob"></div></div>
            </div>
          </div>
        </div>
        </div>
        <div class="sp-page" data-sp="priv">
        <div class="settings-sec">
          <div class="settings-sec-label">Конфиденциальность</div>
          <div class="settings-card">
            <div class="settings-tog-row" id="lastSeenRow">
              <span class="settings-tog-icon"><svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <circle cx="12" cy="12" r="10" /> <path d="M12 6v6l4 2" /> </svg></span>
              <div class="settings-tog-info">
                <div class="settings-tog-title">Время захода</div>
                <div class="settings-tog-desc">Показывать другим, когда вы были в сети</div>
              </div>
              <div class="settings-tog-sw" id="lastSeenSw"><div class="settings-tog-knob"></div></div>
            </div>
            <div style="height:1px;background:rgba(255,255,255,.06);margin:0 2px"></div>
            <div class="settings-tog-row" id="bioLockRow" style="display:none">
              <span class="settings-tog-icon"><svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4" /> <path d="M14 13.12c0 2.38 0 6.38-1 8.88" /> <path d="M17.29 21.02c.12-.6.43-2.3.5-3.02" /> <path d="M2 12a10 10 0 0 1 18-6" /> <path d="M2 16h.01" /> <path d="M21.8 16c.2-2 .131-5.354 0-6" /> <path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2" /> <path d="M8.65 22c.21-.66.45-1.32.57-2" /> <path d="M9 6.8a6 6 0 0 1 9 5.2v2" /> </svg></span>
              <div class="settings-tog-info">
                <div class="settings-tog-title">Блокировка по биометрии</div>
                <div class="settings-tog-desc" id="bioLockDesc">Touch ID / Face ID при открытии приложения</div>
              </div>
              <div class="settings-tog-sw" id="bioLockSw"><div class="settings-tog-knob"></div></div>
            </div>
          </div>
        </div>
        <div class="settings-sec">
          <div class="settings-sec-label">Исключения</div>
          <div class="settings-card" id="hiddenSeenCard"></div>
          <div class="sec-foot" id="hiddenSeenNote"></div>
        </div>
        <div class="settings-sec">
          <div class="settings-sec-label">Личные сообщения и звонки</div>
          <div class="settings-card" id="accessCard802"></div>
          <div class="sec-foot">При включении сервер получает ID разрешённых контактов. Имена и номера телефонов остаются на устройстве.</div>
        </div>
        </div>
        <div class="sp-page" data-sp="sec">
          <div class="sec-hero">
            <div class="sec-hero-ic" id="secHeroIc"><svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg></div>
            <div class="sec-hero-title" id="secHeroTitle">Данные защищены</div>
            <div class="sec-hero-sub">Сообщения, фото и файлы на этом устройстве хранятся в зашифрованном виде (AES-256)</div>
          </div>
          <div class="settings-sec">
            <div class="settings-card">
              <div class="settings-tog-row" id="secPinRow">
                <span class="settings-tog-icon"><svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/></svg></span>
                <div class="settings-tog-info"><div class="settings-tog-title">Пароль приложения</div></div>
                <span class="sec-val" id="secPinVal">Выкл.</span>
                <span class="settings-profile-chevron">›</span>
              </div>
              
              <div class="settings-tog-row" id="secAutoLockRow" style="display:none">
                <span class="settings-tog-icon"><svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="10" x2="14" y1="2" y2="2"/><line x1="12" x2="15" y1="14" y2="11"/><circle cx="12" cy="14" r="8"/></svg></span>
                <div class="settings-tog-info"><div class="settings-tog-title">Автоблокировка</div></div>
                <span class="sec-val" id="secAutoLockVal"></span>
                <span class="settings-profile-chevron">›</span>
              </div>
            </div>
            <div class="sec-foot" id="secPinFoot"></div>
          </div>
          <div class="settings-sec">
            <div class="settings-card">
              <div class="settings-tog-row" id="secVerify">
                <span class="settings-tog-icon"><svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/></svg></span>
                <div class="settings-tog-info"><div class="settings-tog-title">Проверка данных</div></div>
                <span class="settings-profile-chevron">›</span>
              </div>
              <div class="sec-sep"></div>
              <div class="settings-tog-row sec-accent" id="secLockNow">
                <span class="settings-tog-icon"><svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></span>
                <div class="settings-tog-info"><div class="settings-tog-title">Заблокировать сейчас</div></div>
              </div>
            </div>
            <div class="sec-foot">Проверка прочитает все чаты и файлы и покажет, нет ли повреждённых записей. Код безопасности для сверки ключей с собеседником находится в его профиле.</div>
          </div>
        </div>
        <div class="sp-page" id="kcPage" data-sp="extra"></div>
        <div class="sp-page" data-sp="look">
        <div class="settings-sec">
          <div class="settings-card">
            ${kcHomeRow('walllist','image','Обои чатов','Отдельный фон для каждого чата')}
          </div>
        </div>
<!-- Акцентный цвет -->
        <div class="settings-sec">
          <div class="settings-sec-label">Акцентный цвет</div>
          <div class="settings-card">
            <div class="settings-accent-grid" id="settingsAccentGrid"></div>
          </div>
        </div>

        <div class="settings-sec">
          <div class="settings-sec-label">Производительность</div>
          <div class="settings-card">
            <div class="settings-tog-row" id="energySaveRow">
              <span class="settings-tog-icon"><svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" /> </svg></span>
              <div class="settings-tog-info">
                <div class="settings-tog-title">Энергосбережение</div>
                <div class="settings-tog-desc">Отключает тяжёлые анимации — экономит батарею</div>
              </div>
              <div class="settings-tog-sw" id="energySaveSw"><div class="settings-tog-knob"></div></div>
            </div>
          </div>
        </div>
        </div>
        <div class="sp-page" data-sp="data">
<!-- Тип сети -->
        <div class="settings-sec">
          <div class="settings-sec-label">Тип сети</div>
          <div class="settings-card">
            <div class="settings-net-grid" id="settingsNetGrid"></div>
          </div>
        </div>

        <div class="settings-sec">
          <div class="settings-sec-label">Резервная копия</div>
          <div class="settings-card">
            <div class="settings-tog-row" id="backupExportRow">
              <span class="settings-tog-icon">📤</span>
              <div class="settings-tog-info"><div class="settings-tog-title">Экспорт резервной копии</div><div class="settings-tog-desc">Профиль, контакты и текст переписки под паролем</div></div>
              <span class="settings-profile-chevron">›</span>
            </div>
            <div style="height:1px;background:rgba(255,255,255,.06);margin:0 2px"></div>
            <div class="settings-tog-row" id="backupImportRow">
              <span class="settings-tog-icon">📥</span>
              <div class="settings-tog-info"><div class="settings-tog-title">Импорт резервной копии</div><div class="settings-tog-desc">Восстановить профиль или добавить переписку</div></div>
              <span class="settings-profile-chevron">›</span>
            </div>
            <input type="file" id="backupImportInput" accept=".json,application/json" hidden>
          </div>
        </div>
        </div>
        <div class="sp-page" data-sp="diag">
<!-- Диагностика соединения -->
        <div class="settings-sec">
          <div class="settings-sec-label">Диагностика соединения</div>
          <div class="settings-card">
            <div class="settings-tog-row" style="cursor:default">
              <span class="settings-tog-icon"><svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="m7 16 4-5 3 3 6-8"/></svg></span>
              <div class="settings-tog-info">
                <div class="settings-tog-title">Журнал WebSocket</div>
                <div class="settings-tog-desc">Разрывы, коды закрытия, переподключения и события Median сохраняются локально. Записей: <b id="wsAuditCount">0</b></div>
              </div>
            </div>
            <div style="display:flex;gap:8px;padding:10px 12px 12px">
              <button class="btn" id="exportWsAuditBtn" style="margin:0;flex:1;padding:10px 8px;font-size:13px">Скачать журнал</button>
              <button class="btn btn-ghost" id="clearWsAuditBtn" style="margin:0;padding:10px 8px;font-size:13px">Очистить</button>
            </div>
          </div>
        </div>

        <!-- Очередь неотправленных сообщений -->
        <div class="settings-sec">
          <div class="settings-sec-label">Застрявшие отправки · <b id="outboxCount">0</b></div>
          <div class="settings-card">
            <div id="outboxInspector"></div>
          </div>
        </div>

        <!-- Неудачные загрузки файлов -->
        <div class="settings-sec">
          <div class="settings-sec-label">Неудачные загрузки · <b id="downloadRetryCount">0</b></div>
          <div class="settings-card">
            <div id="downloadRetryInspector"></div>
          </div>
        </div>

        </div>


        <!-- Кнопка закрыть: прикреплена к низу страницы -->
        <div class="settings-footer">
          <button class="btn btn-ghost" data-access-close>Закрыть</button>
        </div>
      </div>
    `;
    modal.addEventListener('click', e => { if(e.target===modal) closeSettingsModal(); });
    document.body.appendChild(modal);
  }

  _refreshProfileSettingsCard();
  const profileOpen=document.getElementById('settingsProfileOpen');
  if(profileOpen)profileOpen.onclick=()=>openUserProfile(MY_ID);

  const auditCount=document.getElementById('wsAuditCount');
  if(auditCount)auditCount.textContent=String(kcLogs.length);
  const exportAuditBtn=document.getElementById('exportWsAuditBtn');
  if(exportAuditBtn)exportAuditBtn.onclick=window.exportWsAudit;
  const clearAuditBtn=document.getElementById('clearWsAuditBtn');
  if(clearAuditBtn)clearAuditBtn.onclick=()=>{window.clearWsAudit();if(auditCount)auditCount.textContent=String(kcLogs.length);};
  window.refreshOutboxInspector();
  window.refreshDownloadRetryInspector();

  // Копирование ID
  const copyPill = document.getElementById('settingsCopyPill');
  if(copyPill){
    copyPill.onclick = () => {
      copyToClipboard(MY_ID).then(()=>{
        copyPill.innerHTML = '<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M20 6 9 17l-5-5\" /> </svg> Скопировано';
        copyPill.style.background = 'var(--g-20)';
        setTimeout(()=>{copyPill.innerHTML='<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\" /> <path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\" /> </svg> Копировать';copyPill.style.background='';},1500);
        toast('ID скопирован ✓');
      });
    };
  }

  // Рендерим акцентные свотчи
  const grid = document.getElementById('settingsAccentGrid');
  if(grid){
    const currentTheme = lsGet('bc_theme','green');
    grid.innerHTML = '';
    THEMES.forEach(t => {
      const opt = document.createElement('div');
      opt.className = 'settings-accent-opt' + (t.id===currentTheme?' active':'');
      const sw = document.createElement('div');
      sw.className = 'settings-accent-sw' + (t.id===currentTheme?' active':'');
      sw.style.background = t.grad;
      if(t.id===currentTheme){
        const chk = document.createElement('div');
        chk.className = 'settings-accent-sw-check';
        chk.innerHTML = '<svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2.5 7L5.5 10L11.5 4" stroke="white" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
        sw.appendChild(chk);
      }
      const lbl = document.createElement('span');
      lbl.className = 'settings-accent-lbl';
      lbl.textContent = t.label;
      opt.appendChild(sw);
      opt.appendChild(lbl);
      opt.onclick = () => {
        applyTheme(t.id);
        // Перерисовываем сетку
        const g2 = document.getElementById('settingsAccentGrid');
        if(g2){
          const cur = t.id;
          g2.querySelectorAll('.settings-accent-opt').forEach((el,i)=>{
            const tid = THEMES[i]?.id;
            el.classList.toggle('active', tid===cur);
            const s2 = el.querySelector('.settings-accent-sw');
            s2.classList.toggle('active', tid===cur);
            let chk2 = s2.querySelector('.settings-accent-sw-check');
            if(tid===cur && !chk2){
              chk2 = document.createElement('div');
              chk2.className = 'settings-accent-sw-check';
              chk2.innerHTML = '<svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2.5 7L5.5 10L11.5 4" stroke="white" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
              s2.appendChild(chk2);
            } else if(tid!==cur && chk2){
              chk2.remove();
            }
            const lbl2 = el.querySelector('.settings-accent-lbl');
            if(lbl2) lbl2.className = 'settings-accent-lbl' + (tid===cur?' active':'');
          });
        }
        toast('Тема: '+t.label);
      };
      grid.appendChild(opt);
    });
  }

  // Рендерим сетку типа сети
  const netGrid = document.getElementById('settingsNetGrid');
  if(netGrid){
    const NET_TYPES = [
      { id: 'wifi', label: 'WiFi' },
      { id: '4g',   label: '4G'   },
      { id: 'hspa', label: 'H'    },
      { id: '3g',   label: '3G'   },
      { id: '2g',   label: '2G'   },
      { id: 'edge', label: 'E'    },
    ];
    const currentNet = lsGet('bc_net_type', '4g');
    netGrid.innerHTML = '';
    NET_TYPES.forEach(nt => {
      const isActive = nt.id === currentNet;
      const opt = document.createElement('div');
      opt.className = 'settings-net-opt' + (isActive ? ' active' : '');
      opt.dataset.netId = nt.id;
      const tile = document.createElement('div');
      tile.className = 'settings-net-tile' + (isActive ? ' active' : '');
      // Текст внутри плитки (всегда виден)
      const tileText = document.createElement('span');
      tileText.className = 'settings-net-tile-text';
      tileText.textContent = nt.label;
      tile.appendChild(tileText);
      if(isActive){
        const chk = document.createElement('div');
        chk.className = 'settings-net-tile-check';
        chk.innerHTML = '<svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2.5 7L5.5 10L11.5 4" stroke="white" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
        tile.appendChild(chk);
      }
      const lbl = document.createElement('span');
      lbl.className = 'settings-accent-lbl' + (isActive ? ' active' : '');
      lbl.textContent = nt.label;
      opt.appendChild(tile);
      opt.appendChild(lbl);
      opt.onclick = () => {
        _netQuality.setType(nt.id);
        _vib('tick');
        // Перерисовываем сетку
        const ng2 = document.getElementById('settingsNetGrid');
        if(ng2){
          ng2.querySelectorAll('.settings-net-opt').forEach((el, i) => {
            const tid = NET_TYPES[i]?.id;
            const isCur = tid === nt.id;
            el.classList.toggle('active', isCur);
            const t2 = el.querySelector('.settings-net-tile');
            t2.classList.toggle('active', isCur);
            let chk2 = t2.querySelector('.settings-net-tile-check');
            if(isCur && !chk2){
              chk2 = document.createElement('div');
              chk2.className = 'settings-net-tile-check';
              chk2.innerHTML = '<svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2.5 7L5.5 10L11.5 4" stroke="white" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
              t2.appendChild(chk2);
            } else if(!isCur && chk2){
              chk2.remove();
            }
            const lbl2 = el.querySelector('.settings-accent-lbl');
            if(lbl2) lbl2.className = 'settings-accent-lbl' + (isCur ? ' active' : '');
          });
        }
        const info = NET_TYPE_LABELS[nt.id];
        toast('Тип сети: ' + (info ? info.label : nt.label));
      };
      netGrid.appendChild(opt);
    });
  }

  // Toggle "Push-уведомления" — включены по умолчанию.
  const notifSaved=areNotificationsEnabled();
  const notifSw=document.getElementById('notificationsSw');
  _secBindSettings();
  const notifRow=document.getElementById('notificationsRow');
  const notifDesc=document.getElementById('notificationsDesc');
  if(notifSw)notifSw.classList.toggle('on',notifSaved);
  if(notifDesc)notifDesc.textContent=notifSaved
    ? 'Сообщения и звонки через Firebase в приложении для Android'
    : 'Push-уведомления отключены на этом устройстве';
  if(notifRow){
    notifRow.onclick=()=>{
      const sw2=document.getElementById('notificationsSw');
      if(!sw2)return;
      const nowOn=sw2.classList.toggle('on');
      lsSet(NOTIFICATIONS_ENABLED_KEY,nowOn);
      const desc2=document.getElementById('notificationsDesc');
      if(desc2)desc2.textContent=nowOn
        ? 'Сообщения и звонки через Firebase в приложении для Android'
        : 'Push-уведомления отключены на этом устройстве';
      _vib('tick');
      if(nowOn){
        registerMedianFcmToken().catch(()=>{});
        toast(IS_MEDIAN?'Уведомления включены':'Push доступны в приложении для Android');
      }else{
        disableMedianFcmToken();
        toast('Уведомления выключены');
      }
    };
  }

  // Toggle "Время захода" — без input[type=checkbox], JS-управляемый
  kcPrivacyInit();
  const lastSeenEnabled = lsGet('bc_last_seen_enabled', false);
  const sw = document.getElementById('lastSeenSw');
  const row = document.getElementById('lastSeenRow');
  if(sw) sw.classList.toggle('on', lastSeenEnabled);
  if(row){
    row.onclick = () => {
      const sw2 = document.getElementById('lastSeenSw');
      if(!sw2) return;
      const nowOn = sw2.classList.toggle('on');
      lsSet('bc_last_seen_enabled', nowOn);
      kcPrivacySend();_vib('tick');
      toast(nowOn ? 'Время захода включено' : 'Время захода скрыто');
    };
  }

  // Toggle "⚡ Энергосбережение"
  const esSaved = document.body.classList.contains('power-save');
  const esSw  = document.getElementById('energySaveSw');
  const esRow = document.getElementById('energySaveRow');
  if(esSw) esSw.classList.toggle('on', esSaved);
  if(esRow){
    esRow.onclick = () => {
      const esSw2 = document.getElementById('energySaveSw');
      if(!esSw2) return;
      const nowOn = esSw2.classList.toggle('on');
      kcPower(nowOn?'economy':'smooth');
      toast(nowOn ? 'Энергосбережение включено' : 'Анимации восстановлены');
    };
  }

  // Toggle "📳 Вибрация"
  const hapSaved = lsGet('bc_haptics_enabled', true);
  const hapSw  = document.getElementById('hapticsSw');
  const hapRow = document.getElementById('hapticsRow');
  if(hapSw) hapSw.classList.toggle('on', hapSaved);
  if(hapRow){
    hapRow.onclick = () => {
      const hapSw2 = document.getElementById('hapticsSw');
      if(!hapSw2) return;
      const nowOn = hapSw2.classList.toggle('on');
      lsSet('bc_haptics_enabled', nowOn);
      // Сразу даём почувствовать включение/выключение —
      // если включаем, временно форсируем вибрацию для демонстрации
      if(nowOn){_vib('impactMedium');}
      else if(navigator.vibrate){try{navigator.vibrate(20);}catch(e){}}
      toast(nowOn ? 'Вибрация включена' : 'Вибрация выключена');
    };
  }

  // ── Тоггл биометрии — инициализация ──
  (function(){
    var bioRow  = document.getElementById('bioLockRow');
    var bioSw   = document.getElementById('bioLockSw');
    var bioDesc = document.getElementById('bioLockDesc');
    if(!bioRow || !bioSw) return;

    // Проверяем наличие Median API
    if(typeof median === 'undefined' || !median || !median.auth || !median.auth.status){
      bioRow.style.display = 'none'; // не в Median — прячем
      return;
    }

    // Проверяем доступность биометрии через callback (единственный надёжный способ)
    median.auth.status({callbackFunction: function(data){
      if(!data || !data.hasTouchId){
        bioRow.style.display = 'none';
        return;
      }
      // Биометрия есть — показываем строку
      bioRow.style.display = 'flex';
      var enabled = lsGet('bc_bio_lock', false);
      bioSw.classList.toggle('on', enabled);
      if(bioDesc) bioDesc.textContent = enabled
        ? 'Включена — запрашивается при открытии приложения'
        : 'Touch ID / Face ID при открытии приложения';

      bioRow.onclick = function(){
        var bioSw2 = document.getElementById('bioLockSw');
        if(!bioSw2) return;
        var isOn = bioSw2.classList.contains('on');
        if(!isOn){
          // Включаем: сначала удалим старый секрет (если был), затем сохраним новый
          median.auth.delete({callbackFunction: function(){
            median.auth.save({secret:'kchat_bio_unlock', callbackFunction: function(res){
              if(res && res.success){
                bioSw2.classList.add('on');
                lsSet('bc_bio_lock', true);
                var d2 = document.getElementById('bioLockDesc');
                if(d2) d2.textContent = 'Включена — запрашивается при открытии приложения';
                toast('Биометрия включена');
              } else {
                // duplicateItem — секрет уже существует, считаем успехом
                var errCode = res && res.error;
                if(errCode === 'duplicateItem'){
                  bioSw2.classList.add('on');
                  lsSet('bc_bio_lock', true);
                  var d3 = document.getElementById('bioLockDesc');
                  if(d3) d3.textContent = 'Включена — запрашивается при открытии приложения';
                  toast('Биометрия включена');
                } else {
                  toast('Ошибка сохранения биометрии: ' + (errCode||'?'), 'err');
                }
              }
            }});
          }});
        } else {
          // Выключаем
          median.auth.delete({callbackFunction: function(){
            bioSw2.classList.remove('on');
            lsSet('bc_bio_lock', false);
            var d2 = document.getElementById('bioLockDesc');
            if(d2) d2.textContent = 'Touch ID / Face ID при открытии приложения';
            toast('Биометрия отключена');
          }});
        }
      };
    }});
  })();

  // Danger zone — открываем отдельный sheet-диалог
  // Шаг 1: открываем inline аккордеон
  let _dangerOpen = false;
  const dangerRow = document.getElementById('settingsDangerRow');
  const dangerConfirm = document.getElementById('settingsDangerConfirm');
  const dangerChevron = document.getElementById('settingsDangerChevron');
  const dcCancel = document.getElementById('settingsDcCancel');
  const dcYes = document.getElementById('settingsDcYes');

  function _toggleDanger(){
    _dangerOpen = !_dangerOpen;
    if(dangerConfirm) dangerConfirm.style.display = _dangerOpen ? 'block' : 'none';
    if(dangerChevron) dangerChevron.style.transform = _dangerOpen ? 'rotate(90deg)' : 'rotate(0deg)';
  }
  if(dangerRow) dangerRow.onclick = _toggleDanger;
  if(dcCancel) dcCancel.onclick = e => { e.stopPropagation(); _toggleDanger(); };
  // Шаг 2: «Удалить» → открываем sheet-диалог с вводом подтверждения
  if(dcYes) dcYes.onclick = e => {
    e.stopPropagation();
    _toggleDanger(); // закрываем аккордеон
    openDangerConfirmDialog(); // открываем финальный sheet
  };

  kcResetPages();kcStatusTitle();
  _settingsNavBind(modal);
  _spShow('');
  modal.classList.add('open');
}

// ── Навигация по группам настроек ──
const _SP_TITLES={notif:'Уведомления и звуки',priv:'Конфиденциальность',sec:'Безопасность',look:'Оформление',data:'Данные и сеть',diag:'Диагностика'};
let _spCur='';
function _spShow(name){
  const m=document.getElementById('settingsModal');if(!m)return;
  _spCur=name||'';m.classList.toggle('has-subpage',_spCur==='extra');
  m.querySelector('.sp-main')?.classList.toggle('off',!!_spCur);
  m.querySelectorAll('.sp-page').forEach(p=>p.classList.toggle('on',p.dataset.sp===_spCur));
  const pr=document.getElementById('settingsProfileOpen')?.closest('.settings-sec');if(pr)pr.classList.toggle('off',!!_spCur);
  const t=document.getElementById('settingsBarTitle');if(t)t.textContent=_spCur?_SP_TITLES[_spCur]:'Настройки';
  const sh=m.querySelector('.settings-sheet');if(sh)sh.scrollTop=0;
  if(_spCur==='sec'){try{_secRefresh();}catch(e){}}
}
window.settingsBack=()=>{
  if(kcHold?.layer)return kcPeekBack(kcHold);
  if($('kPanel'))return kcDismiss();
  if(_spCur==='extra')return kcPop();
  if(_spCur)_spShow('');else closeSettingsModal();
};
function _settingsNavBind(modal){
  modal.querySelectorAll('.sp-nav[data-go]').forEach(el=>{
    const key=el.dataset.go;
    kcBind(el,()=>Object.prototype.hasOwnProperty.call(_SP_TITLES,key)?_spShow(key):kcMenu(key));
  });
  const ex=document.getElementById('backupExportRow');if(ex)ex.onclick=()=>exportAllData();
  const im=document.getElementById('backupImportRow'),inp=document.getElementById('backupImportInput');
  if(im&&inp){im.onclick=()=>inp.click();inp.onchange=importAllData;}
}

function openDangerConfirmDialog(){
  // Создаём диалог если нет
  let dlg = document.getElementById('dangerConfirmDialog');
  if(!dlg){
    dlg = document.createElement('div');
    dlg.id = 'dangerConfirmDialog';
    dlg.className = 'danger-dialog-overlay';
    dlg.innerHTML = `
      <div class="danger-dialog-sheet" id="dangerDialogSheet">
        <div class="danger-dialog-handle"></div>

        <div class="danger-dialog-header">
          <div class="danger-dialog-icon-wrap"><svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M10 11v6" /> <path d="M14 11v6" /> <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" /> <path d="M3 6h18" /> <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /> </svg></div>
          <div class="danger-dialog-header-text">
            <div class="danger-dialog-title">Стереть все данные</div>
            <div class="danger-dialog-subtitle">НЕОБРАТИМОЕ ДЕЙСТВИЕ</div>
          </div>
        </div>

        <div class="danger-dialog-body">
          <div class="danger-dialog-warning">
            <div class="danger-dialog-warning-row">
              <span class="danger-dialog-warning-icon"><svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" /> </svg></span>
              <span class="danger-dialog-warning-text">Все чаты и история сообщений будут удалены</span>
            </div>
            <div class="danger-dialog-warning-row">
              <span class="danger-dialog-warning-icon"><svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4" /> <path d="m21 2-9.6 9.6" /> <circle cx="7.5" cy="15.5" r="5.5" /> </svg></span>
              <span class="danger-dialog-warning-text">Ключи шифрования и пароли будут удалены</span>
            </div>
            <div class="danger-dialog-warning-row">
              <span class="danger-dialog-warning-icon"><svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <circle cx="12" cy="8" r="5" /> <path d="M20 21a8 8 0 0 0-16 0" /> </svg></span>
              <span class="danger-dialog-warning-text">Все контакты будут удалены</span>
            </div>
            <div class="danger-dialog-warning-row">
              <span class="danger-dialog-warning-icon"><svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" /> <path d="M12 9v4" /> <path d="M12 17h.01" /> </svg></span>
              <span class="danger-dialog-warning-text">Восстановление невозможно — данные удалятся навсегда</span>
            </div>
          </div>

          <div class="danger-dialog-input-wrap">
            <div class="danger-dialog-input-label">Введите «УДАЛИТЬ» для подтверждения</div>
            <input class="danger-dialog-input" id="dangerConfirmInput" type="text"
              placeholder="Введите УДАЛИТЬ" autocomplete="off" autocorrect="off"
              spellcheck="false" autocapitalize="off">
          </div>
        </div>

        <div class="danger-dialog-btns">
          <button class="danger-dialog-btn-yes" id="dangerDialogYes" disabled><svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M10 11v6" /> <path d="M14 11v6" /> <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" /> <path d="M3 6h18" /> <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /> </svg> Удалить все данные</button>
          <button class="danger-dialog-btn-no" id="dangerDialogNo">Отмена</button>
        </div>
      </div>
    `;
    document.body.appendChild(dlg);

    // Закрыть по клику на фон
    dlg.addEventListener('click', e => { if(e.target === dlg) _closeDangerDialog(); });

    // Проверяем ввод
    const input = document.getElementById('dangerConfirmInput');
    const yesBtn = document.getElementById('dangerDialogYes');
    input.addEventListener('input', () => {
      const ok = input.value.trim().toUpperCase() === 'УДАЛИТЬ';
      yesBtn.disabled = !ok;
      yesBtn.style.background = ok ? 'rgba(255,79,106,.28)' : '';
      yesBtn.style.borderColor = ok ? 'rgba(255,79,106,.6)' : '';
    });

    // Отмена
    document.getElementById('dangerDialogNo').onclick = () => _closeDangerDialog();

    // Подтверждение — только если введено правильное слово
    yesBtn.onclick = () => {
      const input2 = document.getElementById('dangerConfirmInput');
      if(input2.value.trim().toUpperCase() !== 'УДАЛИТЬ') return;
      _chatsCache=null;
      localStorage.clear();
      indexedDB.deleteDatabase(DB_NAME);
      setTimeout(() => location.reload(), 200);
    };
  }

  // Сбрасываем состояние при каждом открытии
  const input = document.getElementById('dangerConfirmInput');
  const yesBtn = document.getElementById('dangerDialogYes');
  if(input){ input.value = ''; }
  if(yesBtn){ yesBtn.disabled = true; yesBtn.style.background = ''; yesBtn.style.borderColor = ''; }

  dlg.classList.add('open');
  setTimeout(() => { const inp = document.getElementById('dangerConfirmInput'); if(inp) inp.focus(); }, 380);
}

function _closeDangerDialog(){
  const dlg = document.getElementById('dangerConfirmDialog');
  if(dlg) dlg.classList.remove('open');
}
window._closeDangerDialog = _closeDangerDialog;

function closeSettingsModal(){
  kcDismiss();kcResetPages();kcResumeView();
  const modal = document.getElementById('settingsModal');
  if(modal) modal.classList.remove('open');
  try{_spShow('');}catch(e){}
}



const copy803Size=48*1024*1024;
function clean803(x,secure){
  const check=b=>{if(!b)throw Error('Неверный формат резервной копии');};
  const record=o=>!!o&&typeof o==='object'&&!Array.isArray(o);
  const aid=v=>typeof v==='string'&&/^[a-z0-9][a-z0-9-]{2,39}$/.test(v)&&!Object.prototype.hasOwnProperty.call(Object.prototype,v);
  const gid=v=>typeof v==='string'&&/^[a-z0-9][a-z0-9_-]{2,63}$/.test(v)&&!Object.prototype.hasOwnProperty.call(Object.prototype,v);
  const peer=v=>aid(v)||(typeof v==='string'&&v.startsWith('group:')&&gid(v.slice(6)));
  const text=(v,n)=>{check(v==null||typeof v==='string'&&v.length<=n);return v||'';};
  check(record(x)&&x.version===(secure?3:2)&&aid(x.myId)&&Array.isArray(x.contacts)&&x.contacts.length<=4096&&
    Array.isArray(x.chats)&&x.chats.length<=8192&&record(x.messages));
  // No imported storage keys, preferences, event handlers, outbox or trust flags.
  check(x.keys===undefined||record(x.keys)&&!Object.keys(x.keys).length);
  const out={version:x.version,myId:x.myId,contacts:[],chats:[],messages:Object.create(null),groups:[]};
  for(const c of x.contacts){
    check(record(c)&&aid(c.id));out.contacts.push({id:c.id,name:text(c.name,256)||c.id,avatar:null});
  }
  const valid=new Set();
  for(const c of x.chats){
    check(record(c)&&peer(c.peerId)&&!valid.has(c.peerId));
    const isGroup=c.peerId.startsWith('group:'),id=isGroup?c.peerId.slice(6):c.peerId;
    valid.add(c.peerId);valid.add(id);
    out.chats.push({peerId:c.peerId,peerName:text(c.peerName,256)||id,unread:0,avatar:isGroup?'👥':null,
      ...(isGroup?{groupId:id,isGroup:true}:{}),lastMsg:'',lastMsgTime:0});
  }
  let total=0;
  for(const [id,rows] of Object.entries(x.messages)){
    check(valid.has(id)&&Array.isArray(rows)&&(total+=rows.length)<=200000);
    const pid=id.startsWith('group:')?id.slice(6):id;
    check(!Object.prototype.hasOwnProperty.call(out.messages,pid));
    out.messages[pid]=rows.map(m=>{
      check(record(m)&&typeof m.id==='string'&&_SAFE_ID.test(m.id)&&!Object.prototype.hasOwnProperty.call(Object.prototype,m.id));
      const t=new Date(m.time);check(Number.isFinite(t.getTime()));
      const contents=text(m.text,512000)||text(m.caption,65536)||'Вложение не включено в копию';
      return {id:m.id,type:m.type==='sent'?'sent':'recv',time:t.toISOString(),text:contents,
        ...(aid(m.senderId)?{senderId:m.senderId}:{}),reactions:{},edited:false,delivered:true};
    });
  }
  if(secure){
    check(typeof x.secret==='string'&&x.secret.length>=16&&x.secret.length<=256);
    out.secret=x.secret;
    check(Array.isArray(x.groups)&&x.groups.length<=1000);
    for(const g of x.groups){
      check(record(g)&&gid(g.id)&&Number.isSafeInteger(g.epoch)&&g.epoch>=1&&aid(g.owner)&&
        typeof g.key==='string'&&/^[A-Za-z0-9+/]{43}=$/.test(g.key));
      out.groups.push({id:g.id,epoch:g.epoch,key:g.key,owner:g.owner,name:text(g.name,200),about:text(g.about,300)});
    }
    check(Array.isArray(x.blocked)&&x.blocked.length<=4096&&x.blocked.every(aid));
    out.blocked=[...new Set(x.blocked)];out.inbox=!!x.inbox;out.calls=!!x.calls;
  }
  return out;
}
async function make803(password){
  if(!_vaultDEK||K.credentialLocked||password.length<12)throw Error('Нужен пароль от 12 символов');
  const x={version:3,myId:MY_ID,secret:getDeviceSecret(),chats:await loadChats(),
    messages:Object.create(null),groups:[],...kcAccessPacket()};
  x.contacts=loadContacts();
  for(const c of x.chats){
    const id=c.peerId.startsWith('group:')?c.peerId.slice(6):c.peerId;
    x.messages[id]=await loadMsgs(id);
  }
  for(const g of await _groups())if(g.secure803&&g.groupKey&&_groupMember(g,MY_ID)){
    x.groups.push({id:g.groupId,epoch:g.groupEpoch,key:g.groupKey,owner:g.groupOwner,name:g.groupName,about:g.groupAbout||''});
  }
  const raw=ENC.encode(JSON.stringify(clean803(x,true)));
  try{
    if(raw.length>35*1024*1024)throw Error('Копия превышает 35 МиБ');
    const salt=crypto.getRandomValues(new Uint8Array(16)),key=await _vPinKek(password,salt,600000);
    const body=await encData(raw,key,ENC.encode('KChat/backup/3'));
    return JSON.stringify({version:3,salt:payloadToB64(salt),data:payloadToB64(body)});
  }finally{raw.fill(0);}
}
async function read803(x,password){
  if(x?.version===2)return clean803(x,false);
  if(x?.version!==3||typeof x.salt!=='string'||x.salt.length!==24||typeof x.data!=='string'||x.data.length>copy803Size)throw Error('Неверный формат');
  const salt=base64ToArrayBuffer(x.salt);if(salt.byteLength!==16)throw Error('Неверный формат');
  const key=await _vPinKek(password,salt,600000);
  const raw=new Uint8Array(await decData(base64ToArrayBuffer(x.data),key,ENC.encode('KChat/backup/3')));
  try{return clean803(JSON.parse(DEC.decode(raw)),true);}finally{raw.fill(0);}
}
async function merge803(x,restore){
  if(x.myId!==MY_ID)throw Error('Другой профиль');
  const people=loadContacts(),chats=await loadChats();
  for(const c of x.contacts)if(!people.some(v=>v.id===c.id))people.push(c);
  for(const c of x.chats)if(!chats.some(v=>v.peerId===c.peerId))chats.push(c);
  for(const [id,rows] of Object.entries(x.messages)){
    await withChatLock(id,async()=>{
      const old=await loadMsgs(id),ids=new Set(old.map(m=>m.id)),next=old.slice();
      for(const m of rows)if(!ids.has(m.id)){next.push(m);ids.add(m.id);}
      if(next.length===old.length)return;
      next.sort((a,b)=>Date.parse(a.time)-Date.parse(b.time));
      await saveMsgs(id,next);
      const c=chats.find(c=>c.peerId===id||c.peerId==='group:'+id);
      const last=next[next.length-1];
      if(c&&last){c.lastMsg=String(last.text||'').slice(0,150);c.lastMsgTime=Date.parse(last.time);}
    });
  }
  if(restore){
    lsSet('bc_blocked_contacts',x.blocked);
    lsSet('k7.opt.contactsInbox',x.inbox);lsSet('k7.opt.contactsCalls',x.calls);
    for(const g of x.groups)if(!await _groupByPid(g.id)){
      await _groupPut({groupId:g.id,groupOwner:g.owner,groupName:g.name,groupAbout:g.about,groupMembers:[],
        groupKey:g.key,groupEpoch:g.epoch,secure803:true,serverSynced:true,serverMembershipConfirmed:false});
    }
  }
  saveContacts(people);await saveChats(chats);await _metaPut(CHATS_META_KEY,chats);
}
async function stage803(x){
  if(!x.secret||x.version!==3||x.myId===MY_ID||!_vaultDEK||K.credentialLocked||
    (await loadChats()).some(c=>c.peerId!==MY_ID)||loadContacts().length||(await _groups()).length||
    (await loadMsgs(MY_ID)).length||_outboxLoad().length||await _vaultRawGet('auth802:'+x.myId))
    throw Error('Для восстановления нужен пустой профиль');
  const slot='auth802:'+x.myId,label='recover803:'+x.myId;
  const iv=crypto.getRandomValues(new Uint8Array(12)),aad=ENC.encode(slot);
  const ct=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:aad},_vaultDEK,ENC.encode(x.secret));
  const staged=await _vSealJson(x,label);
  if(!staged||DEC.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv,additionalData:aad},_vaultDEK,ct))!==x.secret)throw Error('Ошибка хранилища');
  const d=await openMessagesDB();
  await new Promise((ok,no)=>{
    const tx=d.transaction('vault','readwrite'),store=tx.objectStore('vault');
    store.put(staged,label);store.add({ct,iv},slot);
    tx.oncomplete=ok;tx.onabort=()=>no(tx.error);
  });
  K.credentialLocked=true;ws?.close();
  localStorage.setItem('bc_my_id',x.myId);
}
async function init803(){
  await _vaultReady;
  const label='recover803:'+MY_ID;
  const rec=await _vaultRawGet(label);
  if(rec){
    const x=clean803(await _vOpenJson(rec,label),true);
    if(x.myId!==MY_ID||x.secret!==getDeviceSecret())throw Error('Профиль не совпадает');
    await merge803(x,true);
    await _vaultRawPut(label,null);
    toast('Профиль восстановлен. Сверьте коды безопасности заново.','warn');
  }
  K.boot803=false;
  return initFavoritesChat();
}
async function exportAllData(){
  const p=await _secPrompt({title:'Зашифрованная копия',text:'В копии будут ключ входа, активные ключи групп, контакты и текст переписки. Медиафайлы и личные сеансы не переносятся. Храните пароль отдельно.',
    fields:[{id:'a',label:'Новый пароль от 12 символов'},{id:'b',label:'Повторите пароль'}],ok:'Создать копию'});
  if(!p)return;
  if(p.a!==p.b||p.a.length<12){toast('Пароли должны совпадать и содержать от 12 символов','warn');return;}
  try{
    const body=await make803(p.a);
    const url=URL.createObjectURL(new Blob([body],{type:'application/json'}));
    const a=document.createElement('a');a.href=url;a.download='kchat-backup-'+Date.now()+'.json';
    document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
    toast('Копия создана. Проверьте сохранение файла.','ok');
  }catch(e){toast(e.message==='Копия превышает 35 МиБ'?e.message:'Не удалось создать копию','err');}
}
async function importAllData(e){
  const file=e.target.files?.[0];e.target.value='';if(!file)return;
  if(!file.size||file.size>copy803Size){toast('Нужен файл до 48 МиБ','err');return;}
  try{
    const x=JSON.parse(await file.text());
    let pass='';
    if(x?.version===3){
      const p=await _secPrompt({title:'Открыть копию',fields:[{id:'pass',label:'Пароль резервной копии'}],ok:'Продолжить'});
      if(!p)return;pass=p.pass;
    }
    const data=await read803(x,pass);
    if(data.myId!==MY_ID){
      if(!data.secret){toast('Старая копия подходит только для своего профиля','warn');return;}
      if(!await _secPrompt({title:'Восстановить '+data.myId+'?',text:'Подходит только для пустого профиля. Закройте K-Chat на других устройствах. Изменится код безопасности. После входа сверьте его с друзьями.',ok:'Восстановить'}))return;
      try{await stage803(data);}catch{toast('Для восстановления нужен пустой профиль и свободное место','warn');return;}
      location.reload();return;
    }
    if(!await _secPrompt({title:'Добавить историю?',text:'Будут добавлены контакты и тексты из копии. Существующие записи сохранятся. Используйте только свою копию.',ok:'Добавить'}))return;
    await merge803(data,false);renderChatList();closeSettingsModal();toast('Импорт завершён','ok');
  }catch{toast('Неверный пароль, повреждённый файл или ошибка записи','err');}
}
const hl=(str,q)=>{if(!q)return str;const re=new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')})`,'gi');return str.replace(re,'<span class="search-highlight">$1</span>');};

// ── Закрепить / Открепить чат ──
async function pinChat(pid){
  const chats=await loadChats();
  const c=chats.find(x=>x.peerId===pid);
  if(!c||pid===MY_ID||c.pinned)return;
  c.pinned=true;
  c.pinOrder=Date.now();
  await saveChats(chats);
  await renderChatList();
  toast('Чат закреплён');
}
async function unpinChat(pid){
  const chats=await loadChats();
  const c=chats.find(x=>x.peerId===pid);
  if(!c||pid===MY_ID||!c.pinned)return;
  c.pinned=false;c.pinOrder=0;await saveChats(chats);
  await renderChatList();
  toast('Чат откреплён');
}

async function renameChat(pid){
  const chats=await loadChats(),c=chats.find(x=>x.peerId===pid);if(!c)return;
  let modal=$('chatRenameModal');
  if(!modal){
    modal=document.createElement('div');modal.id='chatRenameModal';modal.className='modal-overlay';
    modal.innerHTML='<div class="modal"><div class="modal-handle"></div><div class="modal-title">Переименовать чат</div><div class="section-label">Новое название</div><input class="input" id="chatRenameInput" maxlength="80" autocomplete="off"><button class="btn" id="chatRenameSave">Сохранить</button><button class="btn btn-ghost" id="chatRenameCancel" style="margin-top:0">Отмена</button></div>';
    document.body.appendChild(modal);modal.addEventListener('click',e=>{if(e.target===modal)modal.classList.remove('open');});
  }
  const input=$('chatRenameInput');input.value=c.peerName||pid;modal.classList.add('open');setTimeout(()=>{input.focus();input.select();},120);
  $('chatRenameCancel').onclick=()=>modal.classList.remove('open');
  $('chatRenameSave').onclick=async()=>{const name=input.value.trim().slice(0,80);if(!name){toast('Название не может быть пустым','err');return;}c.peerName=name;c.nameSource='manual';await saveChats(chats);renderChatList();if(activePid===pid){const n=$('peerName');if(n)n.textContent=name;}wsAudit('chat_name_changed_local',{peerId:pid});modal.classList.remove('open');toast('Название чата изменено');};
}

// ── Контекстное меню чата на главном экране ──
function kcListMenu(tx,ty){
  closeAll();mkBack();
  const menu=document.createElement('div');menu.className='ctx-menu';
  const add=(ic,lb,fn,danger=false)=>{
    const el=document.createElement('div');
    el.className='ctx-item'+(danger?' danger':'');
    el.innerHTML='<span>'+ic+'</span><span>'+lb+'</span>';
    el.addEventListener('click',e=>{e.stopPropagation();fn();});
    menu.appendChild(el);
  };
  const divider=()=>{const d=document.createElement('div');d.className='ctx-divider';menu.appendChild(d);};
  document.body.appendChild(menu);_ctx=menu;
  requestAnimationFrame(()=>{
    const mw=menu.offsetWidth||190,mh=menu.offsetHeight||60;
    const vw=window.innerWidth,vh=window.innerHeight;
    let l=tx,t=ty;
    if(l+mw>vw-8)l=vw-mw-8;
    if(t+mh>vh-8)t=vh-mh-8;
    if(l<8)l=8;if(t<8)t=8;
    menu.style.left=l+'px';menu.style.top=t+'px';
  });
  return {add,divider};
}

function kcArchiveMenu(x,y){
  const {add}=kcListMenu(x,y),hide=opt('hideArchive');
  add(kcIcon(hide?'pin':'eye-off'),hide?'Показывать в списке':'Скрыть архив',()=>{
    closeAll();lsSet('k7.opt.hideArchive',!hide);K.revealArchive=false;renderChatList();
  });
  add(kcIcon('settings'),'Настройки архива',()=>{closeAll();kcArchiveSettings();});
}
function kcBindListRow(item,menu,open){
  let timer,start,held=false;
  function cancel(){clearTimeout(timer);start=null;}
  item.addEventListener('touchstart',e=>{
    cancel();held=false;
    if(e.touches.length!==1)return;
    start=e.touches[0];
    timer=setTimeout(()=>{
      if(!start||!item.isConnected||item.hidden||_ctx)return;
      held=true;
      item.classList.add('ctx-pressed');
      setTimeout(()=>item.classList.remove('ctx-pressed'),300);
      menu(start.clientX,start.clientY);
    },500);
  },{passive:true});
  for(const ev of ['touchend','touchcancel'])item.addEventListener(ev,cancel,{passive:true});
  item.addEventListener('touchmove',e=>{
    const point=e.touches[0];
    if(!start||!point||Math.hypot(point.clientX-start.clientX,point.clientY-start.clientY)>7)cancel();
  },{passive:true});
  item.addEventListener('contextmenu',e=>{
    e.preventDefault();cancel();if(!_ctx)menu(e.clientX,e.clientY);
  });
  kcBind(item,()=>{if(!held&&!_ctx)return open();held=false;});
}
async function showChatCtx(pid,tx,ty){
  const chats=await loadChats();
  const chat=chats.find(c=>c.peerId===pid)||{};
  const isPinned=!!chat.pinned&&pid!==MY_ID;
  const isBlocked=isContactBlocked(pid);
  const {add,divider}=kcListMenu(tx,ty);
  // Закрепить / Открепить
  if(pid!==MY_ID){
    if(isPinned){
      add('<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M12 17v5\" /> <path d=\"M15 9.34V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H7.89\" /> <path d=\"m2 2 20 20\" /> <path d=\"M9 9v1.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h11\" /> </svg>','Открепить',()=>{closeAll();unpinChat(pid);});
    }else{
      add('<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M12 17v5\" /> <path d=\"M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z\" /> </svg>','Закрепить',()=>{closeAll();pinChat(pid);});
    }
  }
  if(pid!==MY_ID){
    const archived=!!chat.archived;
    add(kcIcon(archived?'restore':'archive'),archived?'Вернуть из архива':'В архив',()=>{
      closeAll();kcArchiveMove(pid,!archived).catch(storageWarning);
    });
  }
  // Пометить как непрочитанное
  // Пометить: если уже помечено — снять пометку, иначе — поставить
  const isMarked=!!chat.marked;
  add('<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z\" /> </svg>',isMarked?'Снять пометку':'Пометить',async()=>{
    closeAll();
    if(isMarked){
      await updateChat(pid,{marked:false});
      toast('Пометка снята');
    }else{
      await updateChat(pid,{marked:true});
      toast('Помечено');
    }
    renderChatList();
  });
  add('<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>','Переименовать',()=>{closeAll();renameChat(pid);});
  if(pid!==MY_ID){
    const _mm=isChatMuted(pid);
    if(kcSilentArchive(pid))add(_BELL_OFF,'Уведомления архива',()=>{closeAll();kcArchiveSettings();});
    else add(_mm?_BELL:_BELL_OFF,_mm?'Включить уведомления':'Выключить уведомления',()=>{closeAll();setChatMuted(pid,!_mm);toast(!_mm?'Уведомления выключены':'Уведомления включены');renderChatList();});
  }
  // Заблокировать / Разблокировать
  if(pid!==MY_ID){
    if(isBlocked){
      add('<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"m15 9-6 6\" /> <path d=\"m9 9 6 6\" /> </svg>','Разблокировать',()=>{
        closeAll();
        showConfirm({
          icon:'<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"m15 9-6 6\" /> <path d=\"m9 9 6 6\" /> </svg>',
          title:'Разблокировать контакт?',
          text:'Контакт будет разблокирован. Вы снова сможете получать от него сообщения и общаться.',
          yesLabel:'<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"m15 9-6 6\" /> <path d=\"m9 9 6 6\" /> </svg> Разблокировать',
          noLabel:'Отмена',
          onYes:()=>{
            setContactBlocked(pid,false);
            if(activePid===pid)updateBlockUI(pid);
            _sendBlockSignal(pid,false).catch(()=>{});
            renderChatList();
            toast('Контакт разблокирован');
          }
        });
      });
    }else{
      add('<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M4.929 4.929 19.07 19.071\" /> </svg>','Заблокировать',()=>{
        closeAll();
        showConfirm({
          icon:'<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M4.929 4.929 19.07 19.071\" /> </svg>',
          title:'Заблокировать контакт?',
          text:'Контакт будет заблокирован. Новые сообщения от него перестанут поступать. Вы сможете разблокировать его в любой момент.',
          yesLabel:'<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M4.929 4.929 19.07 19.071\" /> </svg> Заблокировать',
          noLabel:'Отмена',
          onYes:()=>{
            setContactBlocked(pid,true);
            if(activePid===pid)updateBlockUI(pid);
            _sendBlockSignal(pid,true).catch(()=>{});
            renderChatList();
            toast('Контакт заблокирован');
          }
        });
      });
    }
  }
  // Удалить
  divider();
  add('<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M10 11v6\" /> <path d=\"M14 11v6\" /> <path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\" /> <path d=\"M3 6h18\" /> <path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\" /> </svg>','Удалить',()=>{
    closeAll();
    if(pid===MY_ID){toast('Чат "Избранное" нельзя удалить','warn');return;}
    if(chat.isGroup){_groupByPid(pid).then(g=>g&&_showGroupDeleteChoices(g));return;}
    _showChatDeleteChoices(pid);
  },true);
}

async function renderChatList(){
  const list=$('chatList'),empty=$('emptyChatsPlaceholder');
  const q=($('homeSearch')?.value||'').toLowerCase().trim();
  let chats=await loadChats();kcTabs(chats);
  // Сортировка: Избранное → Закреплённые (по pinOrder убыв.) → Остальные (по lastMsgTime)
  // pinOrder — timestamp закрепления. Последний закреплённый → вверху (как в Telegram).
  // Новые сообщения НЕ меняют порядок закреплённых чатов.
  chats=chats.slice().sort((a,b)=>{
    if(a.peerId===MY_ID)return -1;
    if(b.peerId===MY_ID)return 1;
    const aPinned=!!a.pinned&&a.peerId!==MY_ID;
    const bPinned=!!b.pinned&&b.peerId!==MY_ID;
    if(aPinned&&!bPinned)return -1;
    if(!aPinned&&bPinned)return 1;
    if(aPinned&&bPinned){
      // Оба закреплены — сортируем по pinOrder убыванию:
      // чем позже закреплён → тем выше (как в Telegram)
      return (b.pinOrder||0)-(a.pinOrder||0);
    }
    // Оба не закреплены — по времени последнего сообщения
    return (b.lastMsgTime||0)-(a.lastMsgTime||0);
  });
  kcArchiveSummary(chats,q);
  if(K.inArchive)chats=chats.filter(c=>c.archived&&c.peerId!==MY_ID);
  else if(!q||K.folder)chats=chats.filter(c=>!c.archived||c.peerId===MY_ID);
  if(q)chats=chats.filter(c=>(c.peerName||'').toLowerCase().includes(q)||(c.peerId||'').toLowerCase().includes(q)||(c.lastMsg||'').toLowerCase().includes(q));
  // Группы показываем в общем списке чатов; вкладка «groups» (если появится) фильтрует только группы.
  if(K.folder){const f=kcFolders().find(f=>f.id===K.folder);if(f)chats=chats.filter(c=>f.ids.includes(c.peerId));}
  if(currentTab==='groups')chats=chats.filter(c=>!!c.isGroup);
  if(!chats.length){K.listRows=new Map();K.virtual=false;list.style.padding='';list.innerHTML='';empty.style.display='block';empty.textContent=q?'Ничего не найдено':K.inArchive?'В архиве пока нет чатов':K.folder?'В этой папке пока нет чатов':currentTab==='groups'?'Нет групп':'Нет чатов';return;}
  empty.style.display='none';
  const body=$('homeBody'),h=K.rowHeight||76,rows=new Map(),old=K.listRows;
  K.virtual=chats.length>80;
  const count=K.virtual?Math.max(35,Math.ceil(body.clientHeight/h)+24):chats.length;
  const start=K.virtual?Math.min(Math.max(0,chats.length-count),Math.max(0,Math.floor(body.scrollTop/h)-12)):0;
  K.windowStart=start;K.windowCount=count;
  list.style.padding=K.virtual?start*h+'px 0 '+Math.max(0,chats.length-start-count)*h+'px':'';
  const blocked=new Set(lsGet('bc_blocked_contacts',[])),muted=_mutedSet();
  const drafts=opt('drafts'),muteArchive=opt('muteArchive',false);
  chats.slice(start,start+count).forEach(c=>{
    const on=!!online[c.peerId];
    const isPinned=!!c.pinned&&c.peerId!==MY_ID;
    const isBlocked=blocked.has(c.peerId);
    const status=kcPeerStatus(c.peerId),draft=drafts&&lsGet('k7.draft.'+c.peerId,'');
    const _isMuted=c.peerId!==MY_ID&&(muted.has(_muteKey(c.peerId))||(c.archived&&muteArchive));
    const stamp=[q,status,draft,isPinned,isBlocked,_isMuted,fmtTime(c.lastMsgTime),c.peerName,c.avatar,c.lastMsg,c.lastMsgTime,c.unread,c.marked,c.archived,K.inArchive,c.isGroup];
    const saved=old?.get(c.peerId);
    if(saved&&stamp.every((v,i)=>v===saved.kcStamp[i])){
      saved.querySelector('.presence-dot')?.classList.toggle('online',on);
      rows.set(c.peerId,saved);return;
    }
    const item=document.createElement('div');item.kcStamp=stamp;
    item.className='chat-item'+(isPinned?' pinned-chat':'')+(isBlocked?' blocked-chat':'');
    item.dataset.chat=c.peerId;
    if(c.archived)item.dataset.archived='1';
    const nameHtml=q?hl(esc(c.peerName),q):esc(c.peerName);
    const lastHtml=draft?'<b class="sec-state">Черновик · </b>'+esc(kcPreview(draft)):esc(kcPreview(c.lastMsg||'Нет сообщений'));
    const pinBadge=isPinned?'<span class="chat-pin-badge"><svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M12 17v5\" /> <path d=\"M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z\" /> </svg></span>':'';
    const blockBadge=isBlocked?'<span class="chat-pin-badge" style="opacity:.5"><svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M4.929 4.929 19.07 19.071\" /> </svg></span>':'';
    // Если есть реальные непрочитанные — показываем цифру
    // Если только пометка (marked) — показываем пустой кружок

    const badge=c.unread>0
      ?'<span class="chat-badge'+(_isMuted?' muted':'')+'">'+c.unread+'</span>'
      :(c.marked?'<span class="chat-badge dot"></span>':'');
    const muteBadge=_isMuted?'<span class="chat-pin-badge chat-mute-badge">'+_BELL_OFF+'</span>':'';
    let _hh=0;const _hs=String(c.peerId||c.peerName||'');for(let i=0;i<_hs.length;i++)_hh=(_hh*31+_hs.charCodeAt(i))>>>0;
    item.innerHTML='<div class="chat-avatar '+(c.isGroup?'is-group':'')+'" style="--av:'+(_hh%360)+'">'+avatarMarkup(c.avatar||'👥')+(c.isGroup?'':'<span class="presence-dot'+(on?' online':'')+'"></span>')+'</div>'
      +'<div class="chat-info"><div class="chat-name-row"><span class="chat-name">' +nameHtml+(c.archived&&!K.inArchive?' · Архив':'')+(status?' · '+esc(status):'')+'</span>'+pinBadge+muteBadge+blockBadge+'</div>'
      +'<div class="chat-last-msg">'+lastHtml+'</div></div>'
      +'<div class="chat-meta"><span class="chat-time">'+fmtTime(c.lastMsgTime)+'</span>'+badge+'</div>';
    kcBindListRow(item,(x,y)=>showChatCtx(c.peerId,x,y),()=>openChatById(c.peerId));
    rows.set(c.peerId,item);
  });
  for(const row of [...list.children])if(rows.get(row.dataset.chat)!==row)row.remove();
  let node=list.firstChild;
  for(const row of rows.values()){
    if(row!==node)list.insertBefore(row,node);
    node=row.nextSibling;
  }
  K.listRows=rows;
  if(K.virtual&&list.firstChild?.offsetHeight&&K.rowHeight!==list.firstChild.offsetHeight){
    K.rowHeight=list.firstChild.offsetHeight;requestAnimationFrame(()=>renderChatList());
  }
}
function kcMoveWindow(){
  if(!K.virtual||K.homeFrame)return;
  K.homeFrame=requestAnimationFrame(()=>{
    K.homeFrame=0;
    const offset=$('homeBody').scrollTop/(K.rowHeight||76)-K.windowStart;
    if(offset>18||offset<6&&K.windowStart)renderChatList();
  });
}
$('homeBody').addEventListener('scroll',kcMoveWindow,{passive:true});
window.addEventListener('resize',kcMoveWindow);
function renderContacts(){
  const q=($('contactsSearch')?.value||'').toLowerCase();
  let contacts=loadContacts();
  if(q)contacts=contacts.filter(c=>String(c.name||'').toLowerCase().includes(q)||c.id.toLowerCase().includes(q));
  const list=$('contactsList'),old=K.contactRows||new Map(),next=new Map();
  K.contactRows=next;
  if(!contacts.length){list.innerHTML='<div class="empty-state"><div class="empty-state-icon">👤</div><div class="empty-state-text">Нет контактов.<br>Нажмите «+ Добавить»</div></div>';return;}
  if(!old.size)list.textContent='';
  let node=list.firstChild;
  for(const c of contacts){
    const on=!!online[c.id],label=c.name||c.id;
    let row=old.get(c.id);
    if(!row||row.kcName!==label||row.kcAvatar!==c.avatar){
      const tmp=document.createElement('div');
      tmp.innerHTML=`<div class="contact-item"><div class="contact-avatar">${avatarMarkup(c.avatar||'👤')}<span class="presence-dot${on?' online':''}"></span></div><div class="contact-info"><div class="contact-name">${esc(label)}</div><div class="contact-id">${esc(c.id)}</div></div><div class="contact-actions"><div class="icon-btn-sm">💬</div><div class="contact-del-btn">⌫</div></div></div>`;
      row=tmp.firstElementChild;
      for(const node of row.querySelectorAll('.contact-info,.icon-btn-sm'))node.onclick=()=>window.startChatWithContact(c.id);
      row.kcName=label;row.kcAvatar=c.avatar;
      row.querySelector('.contact-del-btn').onclick=e=>window.delContact(loadContacts().findIndex(v=>v.id===c.id),e);
    }else row.querySelector('.presence-dot')?.classList.toggle('online',on);
    if(row!==node)list.insertBefore(row,node);node=row.nextSibling;
    next.set(c.id,row);
  }
  for(const [id,row] of old)if(next.get(id)!==row)row.remove();
}
window.delContact=(i,e)=>{
  e?.stopPropagation();
  const contacts=loadContacts();
  const c=contacts[i];
  if(!c)return;
  showConfirm({
    icon:'<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M10 11v6" /> <path d="M14 11v6" /> <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" /> <path d="M3 6h18" /> <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /> </svg>',
    title:'Удалить контакт?',
    text:`Контакт «${c.name||c.id}» будет удалён из списка. История переписки и ключи шифрования сохранятся.`,
    yesLabel:'<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M10 11v6" /> <path d="M14 11v6" /> <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" /> <path d="M3 6h18" /> <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /> </svg> Удалить',
    noLabel:'Отмена',
    onYes:()=>{
      const list=loadContacts();
      list.splice(i,1);
      saveContacts(list);
      _resetProfileSyncState(c.id);
      renderContacts();
      _sendPresenceSubscriptions();
      toast('Контакт удалён');
    }
  });
};
window.startChatWithContact=async id=>{const ct=loadContacts().find(c=>c.id===id);await getOrCreateChat(id,ct?.name,ct?.avatar);await renderChatList();goHome();setTimeout(()=>openChatById(id),120);};

function initAvt(){}
let _openChatAfterSave=false;
window.openAddContact=()=>{$('newContactId').value='';$('addContactModal').classList.add('open');setTimeout(()=>$('newContactId').focus(),300);};
window.closeAddContact=()=>{$('addContactModal').classList.remove('open');_openChatAfterSave=false;};
window.closeAddContactOverlay=e=>{if(e.target===$('addContactModal'))closeAddContact();};
window.saveContact=async()=>{const id=$('newContactId').value.trim().toLowerCase();if(!id){toast('Введите ID','err');return;}if(id===MY_ID){toast('Нельзя добавить себя','err');return;}const contacts=loadContacts();if(contacts.find(c=>c.id===id)){toast('Такой ID уже есть','err');return;}_resetProfileSyncState(id);contacts.push({id,name:'',nameSource:'profile',added:Date.now(),avatar:null,avatarSource:'profile'});saveContacts(contacts);const pending=lsGet(_remoteProfileKey(id),null);if(pending)await applyRemoteProfile(id,pending,false);_queueProfileSync(id);if(wsUp)await _drainOutbox().catch(()=>{});renderContacts();_sendPresenceSubscriptions();toast('Контакт добавлен');closeAddContact();if(_openChatAfterSave){_openChatAfterSave=false;const ct=loadContacts().find(c=>c.id===id);await getOrCreateChat(id,ct?.name,ct?.avatar);await renderChatList();openChatById(id);}};

// ── SCREENS ──
let currentScreen='scr-home';
let _goScreenTimer=null;
function goScreen(id){
  const target=$(id);if(!target)return;
  if(currentScreen==='scr-chat'&&id!=='scr-chat'&&activePid){
    kcRemember();kcStopAnchor();clearTimeout(K.scrollTimer);
  }
  if(_goScreenTimer){clearTimeout(_goScreenTimer);_goScreenTimer=null;}
  target.classList.remove('is-offscreen');
  document.body.classList.add('is-transitioning');
  const others=[];
  document.querySelectorAll('.screen').forEach(s=>{
    if(s===target){
      s.classList.remove('hidden');
      s.classList.add('active');
      s.classList.add('is-animating');
    }else{
      s.classList.remove('active');
      s.classList.add('hidden');
      others.push(s);
    }
  });
  currentScreen=id;
  if(id==='scr-chat'&&opt('hideArchive')){
    // Закрываем и временную строку, и открытый архив после перехода в переписку.
    K.revealArchive=false;$('archiveEntry').hidden=true;
    if(K.inArchive)kcArchiveView(false).catch(storageWarning);
  }
  if(id!=='scr-chat')_sendActiveChatState();
  _goScreenTimer=setTimeout(()=>{
    _goScreenTimer=null;
    target.classList.remove('is-animating');
    document.body.classList.remove('is-transitioning');
    // Покинутые экраны полностью убираем из отрисовки (меньше слоёв — плавнее).
    others.forEach(s=>s.classList.add('is-offscreen'));
  },360);
}
// Все экраны, кроме стартового, не рисуем до первого открытия.
document.querySelectorAll('.screen:not(.active)').forEach(s=>s.classList.add('is-offscreen'));
window.goHome=()=>{closeFab();goScreen('scr-home');renderChatList();};
window.showContacts=()=>{renderContacts();goScreen('scr-contacts');};

// ══════════════════════════════════════════════════════════════════
// ── SHARE INTO APP (Median.co "Поделиться в приложении") ──
// Median вызывает window.median_share_to_app(data) когда пользователь
// выбирает K-Chat в системном меню "Поделиться" другого приложения.
// data = { url, subject, text } — пришедшая ссылка/текст.
// Мы показываем экран выбора чата (как в Telegram "Отправить"),
// пользователь выбирает один чат, жмёт ➤ — и текст/ссылка
// отправляется как обычное сообщение в выбранный чат.
//
// ВАЖНО: на Android Median иногда вызывает median_share_to_app()
// ПОВТОРНО — например при возврате webview из фона/после анимации
// системного шаринга — но уже с ПУСТЫМ data (или вовсе без аргумента).
// Если это происходит после того, как пользователь уже открыл экран
// выбора чата, повторный пустой вызов раньше ЗАТИРАЛ _sharePayloadText
// пустой строкой — и при нажатии "Отправить" в чат уходило пустое
// сообщение. Теперь пустой/повторный вызов без полезных данных
// полностью игнорируется и не трогает уже сохранённый payload.
// Дополнительно payload сохраняется в sessionStorage, чтобы пережить
// возможный ре-рендер/повторную инициализацию страницы.
// ══════════════════════════════════════════════════════════════════
let _shareSelectedPid=null;
let _sharePayloadText='';

function _extractShareText(data){
  data=data||{};
  // Поддерживаем все известные варианты полей, которые встречаются
  // у разных версий Median/устройств/Android share-intent мостов.
  const pick=(...keys)=>{
    for(const k of keys){
      const v=data[k];
      if(typeof v==='string'&&v.trim())return v.trim();
    }
    return '';
  };
  const url=pick('url','link','uri','sharedUrl');
  const subject=pick('subject','title','sharedTitle');
  const text=pick('text','body','message','sharedText','description');
  // Собираем итоговый текст для отправки: заголовок/текст + ссылка
  const parts=[];
  if(subject&&subject!==url)parts.push(subject);
  if(text&&text!==url&&text!==subject)parts.push(text);
  if(url&&!parts.includes(url))parts.push(url);
  return parts.join('\n');
}

window.median_share_to_app=function(data){
  try{
    const payload=_extractShareText(data);
    if(!payload){
      // Пустой повторный вызов (Median resume-quirk) — игнорируем,
      // НЕ трогаем уже сохранённый _sharePayloadText.
      console.warn('median_share_to_app: empty payload, ignored',data);
      return;
    }
    _sharePayloadText=payload;
    try{sessionStorage.setItem('_pendingSharePayload',payload);}catch(e){}
    openShareScreen();
  }catch(e){console.error('median_share_to_app error',e);}
};

// При старте страницы — если есть незавершённый shared-payload
// (например, страница была перезагружена пока был открыт экран
// выбора чата) — восстанавливаем его.
try{
  const _restored=sessionStorage.getItem('_pendingSharePayload');
  if(_restored)_sharePayloadText=_restored;
}catch(e){}

function openShareScreen(){
  _shareSelectedPid=null;
  // Превью того, чем делимся
  const pv=$('sharePreview');
  const isLink=/^https?:\/\//i.test(_sharePayloadText.split('\n').pop()||'');
  pv.innerHTML=`
    <div class="share-preview-icon">${isLink?'<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71\" /> <path d=\"M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71\" /> </svg>':'<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\" /> <path d=\"M14 2v5a1 1 0 0 0 1 1h5\" /> <path d=\"M10 9H8\" /> <path d=\"M16 13H8\" /> <path d=\"M16 17H8\" /> </svg>'}</div>
    <div class="share-preview-body">
      <div class="share-preview-title">${isLink?'Ссылка':'Текст'} для отправки</div>
      <div class="share-preview-sub">${esc(_sharePayloadText)}</div>
    </div>`;
  renderShareTargets('');
  $('shareSendFab').classList.remove('visible');
  goScreen('scr-share');
}

async function renderShareTargets(query){
  const q=(query||'').toLowerCase();
  let chats=[];
  try{chats=await loadChats();}catch(e){}
  chats=chats.slice().sort((a,b)=>(b.lastMsgTime||0)-(a.lastMsgTime||0));
  let contacts=loadContacts();
  // Объединяем существующие чаты и контакты без чатов, плюс "Избранное"
  const seen=new Set();
  const targets=[];
  // Избранное (заметки самому себе) — всегда первым
  targets.push({peerId:MY_ID,peerName:'⭐ Избранное',avatar:'⭐'});
  seen.add(MY_ID);
  chats.forEach(c=>{if(!seen.has(c.peerId)){targets.push(c);seen.add(c.peerId);}});
  contacts.forEach(c=>{if(!seen.has(c.id)){targets.push({peerId:c.id,peerName:c.name,avatar:c.avatar||'👤'});seen.add(c.id);}});
  const filtered=q?targets.filter(t=>(t.peerName||'').toLowerCase().includes(q)||t.peerId.toLowerCase().includes(q)):targets;
  const list=$('shareTargetList');
  if(!filtered.length){
    list.innerHTML=`<div class="empty-state"><div class="empty-state-icon"><svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <circle cx="12" cy="8" r="5" /> <path d="M20 21a8 8 0 0 0-16 0" /> </svg></div><div class="empty-state-text">Нет чатов для отправки.<br>Сначала добавьте контакт.</div></div>`;
    return;
  }
  list.innerHTML=filtered.map(t=>{
    const sel=t.peerId===_shareSelectedPid;
    return `<div class="share-target-item${sel?' selected':''}" data-pid="${esc(t.peerId)}">
      <div class="contact-avatar">${avatarMarkup(t.avatar||(t.isGroup?'👥':'👤'))}</div>
      <div class="contact-info" style="cursor:default">
        <div class="contact-name">${esc(t.peerName||t.peerId)}</div>
        <div class="contact-id">${t.isGroup?'Группа':esc(t.peerId)}</div>
      </div>
      <div class="share-target-check"></div>
    </div>`;
  }).join('');
  for(const node of list.querySelectorAll('.share-target-item'))node.onclick=()=>window.selectShareTarget(node.dataset.pid);
}

window.selectShareTarget=function(pid){
  _shareSelectedPid=(_shareSelectedPid===pid)?null:pid;
  $('shareTargetList').querySelectorAll('.share-target-item').forEach(el=>{
    el.classList.toggle('selected',el.dataset.pid===_shareSelectedPid);
  });
  $('shareSendFab').classList.toggle('visible',!!_shareSelectedPid);
};

// Ждём подключения WebSocket (с таймаутом). На холодном старте
// приложения (например, когда оно запущено системой ради приёма
// "Поделиться") установление соединения занимает заметно больше,
// чем 150мс — раньше из-за этого sendSingleMsg сразу падал с
// "offline" и пользователь видел "Не удалось отправить", хотя
// на самом деле соединение просто ещё не успело подняться.
function waitForWS(timeoutMs=8000){
  return new Promise(resolve=>{
    if(wsUp){resolve(true);return;}
    ensureWS();
    const start=Date.now();
    const iv=setInterval(()=>{
      if(wsUp){clearInterval(iv);resolve(true);return;}
      if(Date.now()-start>timeoutMs){clearInterval(iv);resolve(false);}
    },100);
  });
}

window.confirmShareSend=async function(){
  if(!_shareSelectedPid)return;
  // Доп. защита: если payload вдруг пуст (например, был затёрт до этого
  // фикса или storage пуст) — не отправляем пустое сообщение,
  // показываем ошибку и закрываем экран шаринга.
  if(!_sharePayloadText||!_sharePayloadText.trim()){
    toast('Нет данных для отправки','err');
    closeShareScreen();
    return;
  }
  const pid=_shareSelectedPid;
  const textToSend=_sharePayloadText;
  const fab=$('shareSendFab');
  fab.style.pointerEvents='none';
  fab.style.opacity='.6';
  try{
    // Если отправляем не в "Избранное" — нужна связь с сервером.
    // На холодном старте (приложение только что открыто системой
    // через "Поделиться") WS может ещё не успеть подняться —
    // подождём, показывая пользователю статус подключения.
    if(pid!==MY_ID&&!wsUp){
      toast('Подключение...');
      const ok=await waitForWS(8000);
      if(!ok){
        toast('Нет связи с сервером. Сообщение сохранено, нажмите кнопку ещё раз','err');
        fab.style.pointerEvents='';
        fab.style.opacity='';
        return; // не закрываем экран шаринга — payload сохранён, можно повторить отправку
      }
    }
    const ct=loadContacts().find(c=>c.id===pid);
    await getOrCreateChat(pid,ct?.name,ct?.avatar);
    closeShareScreen();
    goHome();
    setTimeout(async()=>{
      await openChatById(pid);
      if(activePid!==pid)return;
      try{
        await sendSingleMsg(textToSend,null,null,pid,null);
      }catch(e){
        console.error('confirmShareSend send error',e);
        toast('Не удалось отправить','err');
      }
    },150);
  }finally{
    fab.style.pointerEvents='';
    fab.style.opacity='';
  }
};

window.closeShareScreen=function(){
  _shareSelectedPid=null;_sharePayloadText='';
  try{sessionStorage.removeItem('_pendingSharePayload');}catch(e){}
  goHome();
};

let activePid='',renderedCount=0;
let _openingToken=0;
// ── ЗВОНКИ 1:1 (голос через WebSocket) ──
let CALL=null;
// Одноразовая пара на звонок. Кадры в двух направлениях используют разные AES-ключи.
// Публичные части передаются внутри зашифрованных offer / ringing / answer.
async function kcCallPair(){
  const pair=await crypto.subtle.generateKey({name:'ECDH',namedCurve:'P-256'},false,['deriveBits']);
  return {priv:pair.privateKey,pub:payloadToB64(await crypto.subtle.exportKey('raw',pair.publicKey))};
}
async function kcCallDerive(c,other,me=MY_ID){
  if(c.remotePub&&c.remotePub!==other)throw Error('call key changed');
  if(c.audioTx)return;
  const local=c.audioPair;
  const peer=await kcPeerPublic(other);
  const shared=new Uint8Array(await crypto.subtle.deriveBits({name:'ECDH',public:peer},local.priv,256));
  try{
    const root=await crypto.subtle.importKey('raw',shared,'HKDF',false,['deriveKey']);
    const derive=(from,to,pubA,pubB,usage)=>crypto.subtle.deriveKey({
      name:'HKDF',hash:'SHA-256',salt:new Uint8Array(32),
      info:ENC.encode(JSON.stringify(['K-Chat/7.5/call',c.id,from,to,pubA,pubB]))
    },root,{name:'AES-GCM',length:256},false,[usage]);
    const [tx,rx]=await Promise.all([derive(me,c.peer,local.pub,other,'encrypt'),derive(c.peer,me,other,local.pub,'decrypt')]);
    c.audioTx=tx;c.audioRx=rx;c.remotePub=other;
    delete local.priv;
  }finally{shared.fill(0);}
}

const _callOut=[],_callDone=new Set();
const kcEndedCalls=new Map();
function _rememberCall(id,call){
  if(call?.audioPair)kcEndedCalls.set(id,{peer:call.peer,pub:call.audioPair.pub});
  _callDone.add(id);
  if(_callDone.size>512){
    const first=_callDone.values().next().value;
    _callDone.delete(first);kcEndedCalls.delete(first);
  }
}
function _callFlush(){
  while(wsUp&&ws?.readyState===WebSocket.OPEN&&_callOut.length){
    const msg=_callOut[0];
    if(msg.type==='call-signal'){
      if(msg.kind!=='end'&&CALL?.id!==msg.callId){_callOut.shift();continue;}
      try{ws.send(encodeMessage(msg));}catch(_){return;}
    }else wsSend(msg);
    _callOut.shift();
  }
}
setInterval(_callFlush,1000);
async function _callSig(c,kind,data={}){
  const key=await getKey(c.peer);if(!key)throw new Error('no-key');
  if(c.audioPair){
    data={...data,kcCall:{v:1,fixed803:true,kind,id:c.id,from:MY_ID,to:c.peer,pub:c.audioPair.pub}};
  }
  const payload=payloadToB64(await encData(ENC.encode(JSON.stringify(data)),key));
  if(kind!=='end'&&CALL!==c)return;
  _callOut.push({type:'call-signal',target:c.peer,callId:c.id,kind,payload,requestId:uid()});
  _callFlush();
}
function _callResume(c,reason='reconnect'){
  if(!c?.relay||!wsUp)return;
  const id=c.id;
  [0,350,1200].forEach(delay=>setTimeout(()=>{
    if(CALL===c&&c.id===id&&c.relay&&wsUp)
      _callSig(c,'answer',{resume:true,opus:!!c.opusLocal,reason}).catch(()=>{});
  },delay));
}
const _CI={mic:'<path d="M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3"/>',
  off:'<path d="M9 9v2a3 3 0 0 0 5 2M15 9V6a3 3 0 0 0-6-1M5 11a7 7 0 0 0 11 5.7M19 11a7 7 0 0 1-.6 3M12 18v3M3 3l18 18"/>',
  spk:'<path d="M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',
  phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>'};
function _callBtn(act,cls,icon,label){return `<div class="call-act"><button data-a="${act}" class="${cls}" aria-label="${label}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${_CI[icon]}</svg></button><span>${label}</span></div>`;}
function _callUI(status){
  const c=CALL;if(!c)return;
  if(!c.mini&&kcHold)kcCancelStickerHold();
  let o=$('callScreen');
  if(!o){o=document.createElement('div');o.id='callScreen';document.body.appendChild(o);}
  if(status)c.status=status;
  o.dataset.q=c.relay?kcCallQuality(c,Date.now()):'good';
  const p=_memberProfile(c.peer),ringing=!c.outgoing&&!c.accepted;
  o.classList.toggle('waiting',!c.since);
  o.innerHTML=`<div class="call-top">🔒 Сквозное шифрование<i class="call-bars"><b></b><b></b><b></b></i></div><div class="call-mid"><div class="call-ring"><div class="call-av">${avatarMarkup(p.avatar||'👤')}</div></div><div class="call-name">${esc(p.name||c.peer)}</div><div class="call-st">${esc(c.status)}</div></div><div class="call-btns">${ringing?_callBtn('end','no','phone','Отклонить')+_callBtn('accept','ok','phone','Принять'):_callBtn('mute',c.muted?'on':'',c.muted?'off':'mic','Микрофон')+(c.canRoute?_callBtn('spk',c.speaker?'on':'','spk','Динамик'):'')+_callBtn('end','no','phone','Завершить')}</div>`;
  kcCallControls(o,c,ringing);
  if(c.sentView!==!!c.mini){c.sentView=!!c.mini;_sendActiveChatState();}
  o.onclick=e=>{
    if(CALL!==c)return;
    const a=e.target.closest('[data-a]')?.dataset.a;
  if(a==='mini'||a==='expand'){c.mini=a==='mini';_callUI();if(c.mini)kcResumeView();return;}
    if(a==='accept')acceptCall();
    else if(a==='end')endCall(true);
    else if(a==='spk')_callRoute(c,!c.speaker);
    else if(a==='mute'){c.muted=!c.muted;c.quietSent=0;c.stream?.getAudioTracks().forEach(t=>t.enabled=!c.muted);_callUI();}
  };
}
// ── Opus (если поддерживают оба телефона), иначе сжатый ADPCM ──
async function _opusSetup(c,send){
  try{
    const cfg={codec:'opus',sampleRate:24000,numberOfChannels:1};
    if(!window.AudioEncoder||!window.AudioDecoder||!(await AudioEncoder.isConfigSupported({...cfg,bitrate:32000})).supported||!(await AudioDecoder.isConfigSupported(cfg)).supported)return;
    if(CALL!==c)return;
    c.enc=new AudioEncoder({output:ch=>{if(c.fixed803&&ch.byteLength>253){_disableCallOpus(c);return;}const p=new Uint8Array(ch.byteLength+1);p[0]=3|128;ch.copyTo(p.subarray(1));send(p);},error:e=>{console.warn('opus enc',e);c.enc=null;}});
    c.encCfg=br=>{if(c.br===br)return;c.br=br;c.enc.configure({...cfg,bitrate:br,opus:{frameDuration:20000,useinbandfec:true}});};
    c.encCfg(32000);
    c.dec=new AudioDecoder({output:ad=>{
      const x=new Float32Array(ad.numberOfFrames);ad.copyTo(x,{planeIndex:0,format:'f32-planar'});
      const k=Math.max(1,Math.round(ad.sampleRate/24000)),y=new Float32Array(Math.floor(x.length/k));
      for(let i=0;i<y.length;i++)y[i]=x[i*k];
      ad.close();c.node?.port.postMessage(y);
    },error:e=>{console.warn('opus dec',e);c.dec=null;_disableCallOpus(c);}});
    c.dec.configure(cfg);
  }catch(e){console.warn('opus',e);for(const v of [c.enc,c.dec])try{v?.close();}catch(_){}c.enc=c.dec=null;}
}
function _disableCallOpus(c){
  if(CALL!==c||c.noOpus)return;
  c.noOpus=true;c.opusLocal=false;c.peerOpus=false;
  if(c.relay)_callSig(c,'answer',{resume:true,opus:false}).catch(()=>{});
}
async function _callSupportsOpus(){
  try{
    if(!window.AudioEncoder||!window.AudioDecoder)return false;
    const cfg={codec:'opus',sampleRate:24000,numberOfChannels:1};
    const enc=await AudioEncoder.isConfigSupported({...cfg,bitrate:32000});
    const dec=await AudioDecoder.isConfigSupported(cfg);
    return !!enc.supported&&!!dec.supported;
  }catch(e){return false;}
}
// Гудки у звонящего, пока у собеседника идёт вызов.
function _callTone(c){
  const beep=()=>{const x=c.actx;if(!x)return;const o=x.createOscillator(),g=x.createGain();c.toneOsc=o;g.gain.value=.05;o.frequency.value=425;o.connect(g).connect(x.destination);o.start();o.stop(x.currentTime+1);};
  clearInterval(c.tone);beep();c.tone=setInterval(beep,4000);
}
function _callRing(c){const beep=()=>{navigator.vibrate?.(400);try{const x=c.ctx||(c.ctx=new AudioContext()),o=x.createOscillator(),g=x.createGain();g.gain.value=.08;o.frequency.value=440;o.connect(g).connect(x.destination);o.start();o.stop(x.currentTime+.8);}catch(e){}};beep();c.ring=setInterval(beep,2500);}
function _callQuiet(c){clearInterval(c.ring);navigator.vibrate?.(0);c.ctx?.close().catch(()=>{});c.ctx=null;}
// Звонки идут только через наш сервер: голос зашифрован ключом чата.
async function _callMic(c,replace=false){
  const st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true,...(c.devId?{deviceId:{exact:c.devId}}:{})}});
  if(CALL!==c){st.getTracks().forEach(t=>t.stop());throw new Error('ended');}
  st.getAudioTracks().forEach(t=>t.enabled=!c.muted);if(replace){
    const old=c.stream;
    try{
      const src=c.actx.createMediaStreamSource(st);
      src.connect(c.cap);c.src?.disconnect();c.src=src;
    }catch(err){st.getTracks().forEach(t=>t.stop());throw err;}
    old?.getTracks().forEach(t=>t.stop());
  }
  c.stream=st;_callWake();
}
// Микрофон отобрали (обычный звонок, смена гарнитуры): берём заново.
async function _callRoute(c,speaker){
  try{
    const devs=(await navigator.mediaDevices.enumerateDevices()).filter(d=>d.kind==='audioinput');
    const ear=devs.find(d=>/earpiece|handset|receiver/i.test(d.label)),loud=devs.find(d=>/speakerphone/i.test(d.label));
    const headset=devs.some(d=>/wired|bluetooth|usb/i.test(d.label));
    if(CALL!==c||!ear||!loud||headset)return; // телефон не даёт выбирать или подключена гарнитура
    if(c.remic)return;
    const ok=await _callRemic(c,(speaker?loud:ear).deviceId);
    if(CALL!==c)return;
    if(ok)c.speaker=speaker;
    else toast('Не удалось переключить динамик','warn');
    _callUI();
  }catch(e){console.warn('call route',e);}
}
async function _callDetectRoute(c){
  try{
    const devs=(await navigator.mediaDevices.enumerateDevices()).filter(d=>d.kind==='audioinput');
    const ear=devs.find(d=>/earpiece|handset|receiver/i.test(d.label));
    const loud=devs.find(d=>/speakerphone/i.test(d.label));
    const headset=devs.some(d=>/wired|bluetooth|usb/i.test(d.label));
    c.canRoute=!!(ear&&loud&&!headset);
    if(CALL===c)_callUI();
  }catch(_e){c.canRoute=false;}
}
async function _callRemic(c,id=c.devId){
  if(c.remic||CALL!==c||!c.relay)return false;
  const prev=c.devId;c.remic=true;c.devId=id;
  try{await _callMic(c,true);return true;}
  catch(e){
    c.devId=prev;
    if(CALL===c&&id&&c.stream?.getAudioTracks()[0]?.readyState==='ended'){
      c.devId=null;c.speaker=false;
      try{await _callMic(c,true);return false;}catch(err){console.warn('call mic',err);}
    }
    if(CALL===c)console.warn('call mic',e);
    return false;
  }finally{c.remic=false;}
}
navigator.mediaDevices?.addEventListener?.('devicechange',()=>{
  const c=CALL;if(!c?.relay)return;
  clearTimeout(c.deviceTimer);
  c.deviceTimer=setTimeout(async()=>{
    if(CALL!==c)return;
    await _callDetectRoute(c);
    if(CALL!==c)return;
    if(!c.canRoute){c.devId=null;c.speaker=false;}
    await _callRemic(c);
  },300);
});
// Сокет «открыт», но данные не идут (сменилась сеть): пересоздаём, не дожидаясь обычного таймаута.
let _probing=false;
function _callProbe(){
  if(_probing||!wsUp||ws?.readyState!==WebSocket.OPEN)return;
  _probing=true;const sock=ws,before=_lastPong,owner=CALL,last=owner?.last;
  try{sock.send(encodeMessage({type:'ping'}));}catch(_){_probing=false;return;}
  setTimeout(()=>{_probing=false;if(CALL&&CALL===owner&&ws===sock&&_lastPong<=before&&CALL.last===last){wsUp=false;sock.close();ensureWS();}},4000);
}
window.addEventListener('online',()=>{if(CALL)_callProbe();});
// Не даём экрану погаснуть во время звонка: иначе телефон экономит Wi-Fi и звук рвётся.
async function _callWake(){
  const c=CALL;if(!c||c.wake||document.visibilityState!=='visible')return;
  try{
    const w=await navigator.wakeLock?.request('screen');if(!w)return;
    if(CALL!==c||c.wake){w.release();return;}
    c.wake=w;w.addEventListener('release',()=>{c.wake=null;});
  }catch(e){}
}
document.addEventListener('visibilitychange',()=>{_callWake();if(CALL){CALL.actx?.resume().catch(()=>{});_callProbe();}});
async function startCall(){
  const peer=activePid;if(CALL||!peer||peer===MY_ID||String(peer).startsWith('group:'))return;
  if(!wsUp){toast('Нет связи с сервером','err');return;}
  if(isContactBlocked(peer)){toast('Контакт заблокирован','warn');return;}
  if(window._callAsking)return;
  window._callAsking=true;
  let okCall=null;
  try{okCall=await _secPrompt({title:'Позвонить?',text:`Голосовой звонок: ${($('peerName')?.textContent||peer).trim()}`,ok:'Позвонить'});}
  finally{window._callAsking=false;}
  if(!okCall||CALL||activePid!==peer)return;
  if(!wsUp){toast('Нет связи с сервером','err');return;}
  if(!(await getKey(peer))){toast('Сначала обменяйтесь сообщениями','warn');return;}
  if(!await kcActionAllowed(peer,'call'))return;
  const strictCall=!!(await kcPin(peer))?.strict;
  if(CALL||activePid!==peer||!wsUp||isContactBlocked(peer))return;
  let actx;
  try{actx=new AudioContext({latencyHint:'interactive'});}
  catch(_){toast('Звук недоступен на этом устройстве','err');return;}
  const c=CALL={id:'call_'+uid(),started:Date.now(),peer,strictCall,outgoing:true,status:'Вызов…',actx};
  kcPauseMusic(c);
  c.opusLocal=await _callSupportsOpus();if(CALL!==c)return;_callUI();
  c.noAnswer=setTimeout(()=>{if(CALL===c){toast('Нет ответа');endCall(true);}},45000);
  try{await _callMic(c);c.audioPair=await kcCallPair();await _callSig(c,'offer',{ts:Date.now(),opus:c.opusLocal});c.offered=true;}catch(e){console.warn('call',e);if(CALL===c){toast('Не удалось позвонить: проверьте доступ к микрофону','err');endCall(true);}}
}
async function acceptCall(){
  const c=CALL;if(!c||c.outgoing||c.accepted)return;c.accepted=true;kcPauseMusic(c);_callQuiet(c);clearTimeout(c.noAnswer);_callUI('Соединение…');
  try{
    c.actx=new AudioContext({latencyHint:'interactive'});
    c.noAnswer=setTimeout(()=>{if(CALL===c){toast('Не удалось подключиться');endCall(true);}},45000);
    c.opusLocal=await _callSupportsOpus();
    if(CALL!==c)return;
    await _callMic(c);
    // Сначала полностью поднимаем приём/декодирование аудио. Только после
    // этого отправляем answer: иначе вызывающая сторона начинает слать кадры
    // пока AudioWorklet у получателя ещё не создан, и первые слова теряются.
    await _relayStart(c);
    if(CALL===c)await _callSig(c,'answer',{opus:c.opusLocal});
  }catch(e){console.warn('call',e);if(CALL===c){toast('Нет доступа к микрофону','err');endCall(true);}}
}
// Запись о звонке в чате. id = id звонка, поэтому дубли невозможны.
let _logChain=Promise.resolve();
function _logCall(pid,id,text,ts,unread){
  _logChain=_logChain.then(async()=>{

    if((await loadMsgs(pid)).some(x=>x.id===id))return;
    const rec={id,type:'system',call:true,text,time:new Date(ts).toISOString()};
    await upsertMsg(pid,rec);
    const open=activePid===pid,area=open&&$('messagesArea');
    if(area)appendOrReloadMsg(pid,rec);
    const chat=(await loadChats()).find(x=>x.peerId===pid);if(!chat)return;
    const upd={};
    if(!(chat.lastMsgTime>ts)){upd.lastMsg=text;upd.lastMsgTime=ts;}
    if(unread&&!kcVisible(pid))upd.unread=(chat.unread||0)+1;
    await updateChat(pid,upd);
  }).catch(e=>console.warn('call log',e));
}
function _recordCall(c,notify){
  if(c.outgoing&&!c.offered&&!c.since)return; // вызов так и не ушёл
  const d=c.since?Math.floor((Date.now()-c.since)/1000):0,declined=notify&&!c.accepted;
  const text='📞 '+(c.since?`${c.outgoing?'Исходящий':'Входящий'} звонок · ${Math.floor(d/60)}:${String(d%60).padStart(2,'0')}`
    :c.outgoing?`Исходящий звонок · ${c.busy?'занято':c.answered?'не соединён':'без ответа'}`
    :declined?'Отклонённый звонок':c.accepted?'Входящий звонок · не соединён':'Пропущенный звонок');
  _logCall(c.peer,c.id,text,c.started,!c.outgoing&&!c.accepted&&!declined);
  // Пропущенный должен появиться и у того, кто был офлайн: шлём через обычную очередь сообщений.
  if(c.outgoing&&!c.since&&!c.busy&&!c.answered)(async()=>{
    const key=await getKey(c.peer);if(!key)return;
    _callOut.push({type:'send-msg',target:c.peer,msgId:uid(),payload:payloadToB64(await encData(ENC.encode(JSON.stringify({type:'call-log',callId:c.id,ts:c.started})),key)),silentPush:true});_callFlush();
  })().catch(e=>console.warn('call log send',e));
}
function endCall(notify){
  const c=CALL;if(!c)return;if(c.out){c.out.pause();c.out.srcObject=null;}
  clearTimeout(c.deviceTimer);clearTimeout(c.setupTimer);
  if(c.cap)c.cap.port.onmessage=null;
  if(c.node)c.node.port.onmessage=null;
  for(const codec of [c.enc,c.dec])try{codec?.close();}catch(_){}
  c.src?.disconnect();
  if(typeof _callAudioQueue!=='undefined')_callAudioQueue.length=0;
  CALL=null;_recordCall(c,notify);_rememberCall(c.id,c);_callQuiet(c);
  clearTimeout(c.noAnswer);clearInterval(c.stats);clearInterval(c.tone);c.wake?.release().catch(()=>{});
  c.stream?.getTracks().forEach(t=>t.stop());c.cap?.disconnect();c.node?.disconnect();c.actx?.close().catch(()=>{});
  kcResumeMusic(c);
  $('callScreen')?.remove();_sendActiveChatState();if(notify)_callSig(c,'end').catch(()=>{});
  kcResumeView();
}
let _callChain=Promise.resolve();
function onCallSignal(m){_callChain=_callChain.then(()=>_onCall(m)).catch(e=>console.warn('call signal',e));}
async function _onCall(m){
  const peer=m.from;let key=await getKey(peer);
  // приложение только что открыто по уведомлению: ключ может ещё загружаться
  for(let i=0;!key&&i<10;i++){await new Promise(ok=>setTimeout(ok,500));key=await getKey(peer);}
  if(!key||restrictContact(peer,true))return;
  // Собеседник не получил наше «завершить» и всё ещё на линии — повторяем.
  if(_callDone.has(m.callId)){
    const old=kcEndedCalls.get(m.callId);
    if(old&&old.peer!==peer)return;
    if(m.kind==='answer'||m.kind==='offer')await _callSig({id:m.callId,peer,audioPair:old},'end');
    return;
  }
  const d=JSON.parse(DEC.decode(await decData(base64ToArrayBuffer(m.payload),key)));
  const auth=d.kcCall;
  if(auth&&(auth.v!==1||auth.from!==peer||auth.to!==MY_ID||auth.kind!==m.kind||auth.id!==m.callId))return;
  if(m.kind==='offer'&&!CALL){
    const trust=await kcPin(peer);
    if(trust?.paused||kcHolds.has(peer)||(trust?.strict&&(!auth||trust.verified!==(await _ensureIdentity()).publicKey))){
      await _callSig({id:m.callId,peer},'end',{busy:true});return;
    }
    const c={id:m.callId,started:Date.now(),peer,strictCall:!!trust?.strict,fixed803:auth?.fixed803===true,status:'Входящий звонок',peerOpus:!!d.opus};
    if(auth){
      c.audioPair=await kcCallPair();
      await kcCallDerive(c,auth.pub);
    }
    if(CALL||_callDone.has(m.callId))return;
    CALL=c;if(!kcSilentArchive(peer))kcPauseMusic(c);_callUI();if(!kcSilentArchive(peer))_callRing(c);
    c.noAnswer=setTimeout(()=>{if(CALL===c)endCall(false);},45000);
    await _callSig(c,'ringing');return;
  }
  const c=CALL;
  if(!c||c.id!==m.callId){
    if(m.kind==='offer'||m.kind==='answer'){_rememberCall(m.callId);await _callSig({id:m.callId,peer},'end',{busy:m.kind==='offer'});}
    else if(m.kind==='end')_rememberCall(m.callId);
    return;
  }
  if(peer!==c.peer)return;
  if(!auth&&c.audioTx)return;
  if(c.strictCall&&!auth&&m.kind!=='end'){
    if(c.outgoing&&(m.kind==='answer'||m.kind==='ringing')){
      toast('Для защищённого звонка собеседнику нужно обновить приложение','warn');endCall(true);
    }
    return;
  }
  if(auth&&c.audioPair){
    if(c.remotePub&&c.remotePub!==auth.pub)return;
    if(c.outgoing&&(m.kind==='ringing'||m.kind==='answer')){await kcCallDerive(c,auth.pub);if(auth.fixed803===true)c.fixed803=true;}
  }
  if(m.kind==='offer'&&!c.outgoing&&!c.accepted){await _callSig(c,'ringing');return;}
  if(m.kind==='ringing'&&c.outgoing&&!auth)c.legacyRing=true;
  if(m.kind==='ringing'&&c.outgoing&&!c.relay&&!c.relayStarting&&!c.tone){_callUI('Звонит…');_callTone(c);}
  else if(m.kind==='answer'&&c.outgoing){c.answered=true;if(typeof d.opus==='boolean')c.peerOpus=d.opus&&!!c.opusLocal;void _relayStart(c);}
  else if(m.kind==='answer'&&!c.outgoing&&d.resume&&c.relay){c.peerOpus=!!d.opus&&!!c.opusLocal;}
  else if(m.kind==='end'){toast(d.busy?'Абонент занят':'Звонок завершён');c.busy=d.busy;endCall(false);}
}
setTimeout(()=>{window.openChatById=(o=>async pid=>{
  await o(pid);
  const group=String(pid).startsWith('group:');
  $('callBtn').hidden=group||pid===MY_ID;$('hdrMenu').classList.toggle('is-group',group);
})(window.openChatById);},0);
// ── Передача голоса через сервер ──
const _IMA=[7,8,9,10,11,12,13,14,16,17,19,21,23,25,28,31,34,37,41,45,50,55,60,66,73,80,88,97,107,118,130,143,157,173,190,209,230,253,279,307,337,371,408,449,494,544,598,658,724,796,876,963,1060,1166,1282,1411,1552,1707,1878,2066,2272,2499,2749,3024,3327,3660,4026,4428,4871,5358,5894,6484,7132,7845,8630,9493,10442,11487,12635,13899,15289,16818,18500,20350,22385,24623,27086,29794,32767];
function _imaStep(st,n){
  const s=_IMA[st.i];let d=s>>3;if(n&4)d+=s;if(n&2)d+=s>>1;if(n&1)d+=s>>2;
  st.p=Math.max(-32768,Math.min(32767,st.p+(n&8?-d:d)));
  st.i=Math.max(0,Math.min(88,st.i+[-1,-1,-1,-1,2,4,6,8][n&7]));
}
function _imaEncode(pcm,st){
  const out=new Uint8Array(4+(pcm.length>>1)),v=new DataView(out.buffer);v.setInt16(0,st.p);out[2]=st.i;
  for(let k=0;k<(pcm.length&~1);k++){
    let diff=pcm[k]-st.p,n=0,s=_IMA[st.i];if(diff<0){n=8;diff=-diff;}
    if(diff>=s){n|=4;diff-=s;}if(diff>=s>>1){n|=2;diff-=s>>1;}if(diff>=s>>2)n|=1;
    _imaStep(st,n);out[4+(k>>1)]|=k&1?n<<4:n;
  }
  return out;
}
function _imaDecode(b){
  const st={p:new DataView(b.buffer,b.byteOffset).getInt16(0),i:Math.min(88,b[2])},out=new Float32Array((b.length-4)*2);
  for(let k=0;k<out.length;k++){_imaStep(st,(b[4+(k>>1)]>>(k&1?4:0))&15);out[k]=st.p/32768;}
  return out;
}
// Обработка звука идёт в отдельном аудиопотоке, поэтому интерфейс её не прерывает.
const _WORKLET='js/call-worklet.js?v=8.0.3';
// Обновляем состояние отправки по длительности очереди, независимо от частоты кадров.
// Снижение битрейта относится только к исходящему потоку, пропуски входящего его не меняют.
function kcCallPressure(c,bytes,now){
  const q=c.link||(c.link={at:now,pressure:0,clean:0,breaks:[],until:0});
  const elapsed=now-q.at;q.at=now;
  // Долгая пауза самого WebView не является измерением сети.
  if(elapsed<0||elapsed>500){q.pressure=q.clean=0;q.deep=false;c.slow=false;return;}
  if(bytes>=8000){
    q.pressure=Math.min(3000,q.pressure+elapsed);q.clean=0;
    if(!c.muted&&q.pressure>=1400)c.slow=true;
    if(c.slow&&q.pressure>=2750)q.deep=true;
  }else if(bytes<3000){
    q.pressure=Math.max(0,q.pressure-2*elapsed);q.clean+=elapsed;
    if(q.clean>=750)q.deep=false;
    if(q.clean>=2200)c.slow=false;
  }else{
    q.pressure=Math.max(0,q.pressure-elapsed*.5);q.clean=0;
  }
}
function kcCallBreak(c,now){
  if(!c.link||c.farMuted||!c.since||now-c.since<1800||now<c.link.until)return;
  const list=c.link.breaks;
  if(!list.length||now-list[list.length-1]>=350)list.push(now);
  if(list.length>12)list.shift();
}
function kcCallLost(c,now){
  return !wsUp||now-c.last>(c.farMuted?6500:3600);
}
function kcCallQuality(c,now){
  if(kcCallLost(c,now))return 'bad';
  if(!c.since||!c.link)return 'good';
  const q=c.link;
  q.breaks=q.breaks.filter(at=>now-at<6500);
  if(c.farMuted)q.breaks=[];
  const age=now-c.last;
  if((!c.farMuted&&age>1800)||q.breaks.length>=4||(c.slow&&q.pressure>=2900))return 'bad';
  if(c.slow||(!c.farMuted&&age>850)||q.breaks.length>=2)return 'mid';
  return 'good';
}
function kcResetPath(c,now){
  c.slow=false;
  c.link={at:now,pressure:0,clean:0,breaks:[],until:now+1800};
}


function kcCallStatus(c,now=Date.now()){
  if(!wsUp)return 'Нет связи, переподключаемся…';
  if(!c.since)return 'Соединение…';
  if(kcCallLost(c,now))return 'Переподключение…';
  const t=Math.max(0,Math.floor((now-c.since)/1000));
  const duration=Math.floor(t/60)+':'+String(t%60).padStart(2,'0');
  return duration+(c.farMuted?' · Собеседник выключил микрофон':'');
}
function audio803(packet){
  // 20 ms of 24 kHz mono IMA uses 245 bytes. Opus is bounded by the encoder.
  if(packet.length>254)throw Error('Opus frame exceeds negotiated envelope');
  const out=new Uint8Array(256);out[0]=0x7f;out[1]=packet.length;out.set(packet,2);return out;
}
function _relayStart(c){
  if(CALL!==c||c.relay||!c.stream)return;
  if(c.setup)return c.setup;
  c.setupTimer=setTimeout(()=>{if(CALL===c&&!c.relay){toast('Звук не запустился','err');endCall(true);}},15000);
  c.setup=_startAudio(c).catch(err=>{
    console.warn('call setup',err);
    if(CALL===c){toast('Не удалось запустить звук','err');endCall(true);}
  }).finally(()=>clearTimeout(c.setupTimer));
  return c.setup;
}
async function _startAudio(c){
  if(CALL!==c||c.relay||c.relayStarting||!c.stream)return;
  c.relayStarting=true;clearTimeout(c.noAnswer);clearInterval(c.tone);
  try{c.toneOsc?.stop();}catch(_){}
  _callUI('Соединение…');
  if(c.strictCall&&!c.audioTx)throw Error('call keys pending');
  const key=c.audioTx||await getKey(c.peer),ctx=c.actx;
  if(CALL!==c)return;if(!key||!ctx)throw new Error('call not ready');
  ctx.resume().catch(()=>{});
  try{
    await ctx.audioWorklet.addModule(_WORKLET);
  }catch(e){c.relayStarting=false;console.warn('call worklet',e);if(CALL===c){toast('Не удалось запустить звук звонка','err');endCall(true);}return;}
  if(CALL!==c)return;
  const src=c.src=ctx.createMediaStreamSource(c.stream),cap=c.cap=new AudioWorkletNode(ctx,'k-cap');
  c.node=new AudioWorkletNode(ctx,'k-play',{numberOfInputs:0,outputChannelCount:[1]});
  kcResetPath(c,Date.now());
  c.node.port.onmessage=e=>{if(CALL===c){kcCallBreak(c,Date.now());c.buffer=Math.round(e.data/24);}};
  const st={p:0,i:0};let chain=Promise.resolve(),chainPending=0,out=Promise.resolve(),outPending=0,ts=0;c.last=Date.now();
  const send=pkt=>{
    // Не накапливаем устаревший звук при медленном шифровании/сокете.
    // На старте Android/WebView WebCrypto может кратковременно работать
    // медленнее обычного. Четыре pending-кадра — это всего 80 мс и давало
    // слышимые провалы; допускаем короткий запас, не накапливая секунды.
    if(outPending>=8)return;
    outPending++;
    out=out.then(async()=>{
    if(CALL!==c||ws?.readyState!==WebSocket.OPEN)return;
    const socket=ws;
    const msg={type:'call-audio',target:c.peer,callId:c.id,payload:payloadToB64(await encData(c.fixed803?audio803(pkt):pkt,key))};
    if(CALL===c&&socket===ws&&wsUp&&ws?.readyState===WebSocket.OPEN&&!!c.muted===(pkt.length===1))ws.send(encodeMessage(msg));
    }).catch(err=>console.warn('call send',err)).finally(()=>{outPending--;});
  };
  await _opusSetup(c,send);if(CALL!==c)return;
  if(!c.dec||!c.enc){c.opusLocal=false;c.noOpus=true;}
  cap.port.onmessage=e=>{
    if(chainPending>=8)return;
    chainPending++;
    chain=chain.then(async()=>{
    if(CALL!==c||!wsUp||ws?.readyState!==WebSocket.OPEN)return;
    const busy=ws.bufferedAmount||0;
    kcCallPressure(c,busy,Date.now());
    // Отбрасываем стареющий звук при длительном заторе, короткий всплеск допускаем.
    if(busy>262144||busy>40000&&c.link.pressure>=160)return;
    const caps=c.dec&&!c.noOpus?128:0;
    if(c.muted){
      if(!c.fixed803&&Date.now()-(c.quietSent||0)<2000)return;
      c.quietSent=Date.now();send(new Uint8Array([1|caps]));return;
    }
    const pcm=new Int16Array(e.data);
    // Подавление эха оставляем встроенному AEC. Не приглушаем второго говорящего.
    if(c.peerOpus&&c.enc&&!c.noOpus){
      try{
      if(c.enc.encodeQueueSize>=8)return;
      c.encCfg(c.slow?(c.link.deep?16000:24000):32000);
      const ad=new AudioData({format:'s16',sampleRate:24000,numberOfFrames:pcm.length,numberOfChannels:1,timestamp:ts,data:pcm});
      ts+=20000;try{c.enc.encode(ad);}finally{ad.close();}return;
      }catch(err){console.warn('opus fallback',err);_disableCallOpus(c);}
    }
    let data=pcm;
    if(c.slow){data=new Int16Array(pcm.length>>1);for(let k=0;k<data.length;k++)data[k]=(pcm[2*k]+pcm[2*k+1])>>1;}
    const body=_imaEncode(data,st),pkt=new Uint8Array(body.length+1);pkt[0]=(c.slow?4:2)|caps;pkt.set(body,1);send(pkt);
    }).catch(err=>console.warn('call encode',err)).finally(()=>{chainPending--;});
  };
  src.connect(cap);cap.connect(ctx.destination);const dst=ctx.createMediaStreamDestination();c.node.connect(dst);c.out=new Audio();c.out.srcObject=dst.stream;
  c.out.play().catch(()=>{if(CALL===c){c.direct=true;c.node.connect(ctx.destination);}});
  // Не переинициализируем микрофон автоматически во время старта. На
  // некоторых Android/WebView смена устройства в этот момент на короткое
  // время отключает исходный MediaStream. Маршрутизация выполняется только
  // по явному нажатию кнопки динамика или при devicechange.
  c.relayStarting=false;c.relay=true;_callDetectRoute(c).catch(()=>{});
  c.stats=setInterval(()=>{
    if(CALL!==c)return;
    const now=Date.now(),lag=now-c.last;
    if(lag>45000){toast('Связь потеряна','err');endCall(true);return;}
    if(ctx.state!=='running')ctx.resume().catch(()=>{});
    if(!c.direct&&c.out.paused)c.out.play().catch(()=>{});
    if(c.stream.getAudioTracks()[0]?.readyState==='ended')_callRemic(c);
    // Тишина от собеседника: заново связываем пару на сервере (он мог перезапуститься) и проверяем свой сокет.
    if(kcCallLost(c,now)&&wsUp&&now-(c.paired||0)>3000){c.paired=now;_callSig(c,'answer',{resume:true,opus:!!c.opusLocal}).catch(()=>{});_callProbe();}
    c.status=kcCallStatus(c,now);
    const el=document.querySelector('#callScreen .call-st');if(el)el.textContent=c.status;
    const box=$('callScreen');if(box){box.dataset.q=kcCallQuality(c,now);box.classList.toggle('waiting',!c.since);}
  },1000);
}
const _callAudioQueue=[];let _callAudioBusy=false;
async function _decodeCallAudio(m){
  const c=CALL;if(!c||c.id!==m.callId||m.from!==c.peer)return;
  if(c.strictCall&&!c.audioRx)return;
  if(c.outgoing&&c.audioPair&&!c.audioRx&&!c.answered&&!c.legacyRing)return;
  if(!c.relay&&(c.outgoing||c.setup)){await _relayStart(c);if(CALL!==c||!c.relay)return;} // «ответ» потерялся, но голос уже идёт
  if(!c.node||!c.relay)return;
  let b=new Uint8Array(await decData(base64ToArrayBuffer(m.payload),c.audioRx||await getKey(c.peer)));
  if(b[0]===127&&b.length===256&&b[1])b=b.slice(2,2+b[1]);
  else if(c.fixed803)return;
  if(CALL!==c||!b.length)return;
  const type=b[0]&127;
  if(!(type===1&&b.length===1||type===2&&b.length===245||type===4&&b.length===125||type===3&&b.length>1))return;
  c.last=Date.now();c.since=c.since||c.last;$('callScreen')?.classList.remove('waiting');
  if(c.farMuted!==(type===1)){
    c.farMuted=type===1;
    if(c.link){c.link.breaks=[];c.link.until=c.last+1300;}
    if(c.farMuted&&opt('muteNotice'))toast('Собеседник выключил микрофон');
    const el=$('callScreen')?.querySelector('.call-st');
    if(el){el.textContent=c.status=kcCallStatus(c,c.last);$('callScreen').classList.toggle('peer-muted',c.farMuted);}
  }
  if(b.length===1 && (b[0]&127)===1){if(!c.mutePosted)c.node.port.postMessage('mute');c.mutePosted=true;return;}c.mutePosted=false;
  if(b.length<2)return;
  c.peerOpus=!!(b[0]&128)&&!c.noOpus;
  if(type===3){if(c.dec?.state!=='configured'){_disableCallOpus(c);return;}try{c.dec.decode(new EncodedAudioChunk({type:'key',timestamp:(c.rts=(c.rts||0)+20000),data:b.slice(1)}));}catch(_){_disableCallOpus(c);}return;}
  let pcm=_imaDecode(b.slice(1));
  if(type===4){const y=new Float32Array(pcm.length*2);for(let k=0;k<y.length;k++){const f=k/2,n=f|0;y[k]=pcm[n]+((pcm[n+1]??pcm[n])-pcm[n])*(f-n);}pcm=y;}
  c.node.port.postMessage(pcm);
}
function onCallAudio(m){
  if(!CALL||CALL.id!==m.callId||CALL.peer!==m.from)return;
  // При перегрузке выбрасываем самые старые кадры: свежий голос важнее
  // воспроизведения устаревшей очереди через несколько секунд.
  // Вместим до 560 мс при пакетной доставке после сбоя:
  // максимальный запас плеера плюс четыре кадра на декодирование.
  while(_callAudioQueue.length>=28)_callAudioQueue.shift();
  _callAudioQueue.push(m);
  if(_callAudioBusy)return;
  _callAudioBusy=true;
  (async()=>{
    while(_callAudioQueue.length){
      const next=_callAudioQueue.shift();
      try{await _decodeCallAudio(next);}catch(e){console.warn('call audio',e);}
    }
  })().finally(()=>{_callAudioBusy=false;if(_callAudioQueue.length)onCallAudio(_callAudioQueue.shift());});
}

window.startCall=startCall;
// Забираем ожидающий звонок сами: после запуска, переподключения и возврата в приложение.
let _askedCall=false;
function _askPendingCall(){if(wsUp){wsSend({type:'call-pending'});_askedCall=true;}}
setInterval(()=>{
  if(!wsUp)_askedCall=false;else if(!_askedCall)setTimeout(_askPendingCall,1200),_askedCall=true;
  if(CALL&&!CALL.outgoing&&!CALL.seenSent&&!document.hidden&&wsUp){CALL.seenSent=true;wsSend({type:'call-seen',callId:CALL.id});}
},1000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden){_askPendingCall();setTimeout(_askPendingCall,2500);}});
window.deleteGroupFromProfile=()=>_gpGroup().then(g=>g&&_showGroupDeleteChoices(g));
// ── Единый просмотр фото и видео ──
setTimeout(()=>{
  let mv=null,lastId=null,opening=0;
  function release(it){
    if(it?.owned){URL.revokeObjectURL(it.src);it.src=null;it.owned=false;}
  }
  document.addEventListener('click',e=>{lastId=e.target.closest?.('.msg-row')?.dataset.msgid||null;},true);
  const part=m=>m.media||(/^(video|image)\//.test(m.file?.type||'')?m.file:null);
  const kindOf=m=>/^video/.test(part(m)?.type||'')?'video':'photo';
  const srcOf=async it=>{
    if(it.src)return it.src;
    const x=part(it.m);let u=x.data||x._tempUrl;
    if(!u){const b=await loadBlob(x.blobId);if(b){u=URL.createObjectURL(new Blob([b],{type:x.type||''}));it.owned=true;}}
    return it.src=u;
  };
  async function open(id,src,kind){
    const owner=window._mvPid;
    mv?.close();window._mvPid=owner;
    const tokenOpen=++opening;
    let list=[];
    if(id&&(window._mvPid||activePid))list=(await kcSelected(window._mvPid||activePid,m=>m.shared)).filter(m=>!m.videoNote&&part(m)&&(part(m).data||part(m).blobId)).map(m=>({m,kind:kindOf(m)}));
    // Из профиля собеседника список идёт «как в Telegram»: от новых к старым (свайп влево → старее).
    // Из самого чата — по порядку переписки (свайп влево → новее, вправо → старее).
    if(opening!==tokenOpen)return;
    if(list.length&&window._mvPid)list.reverse();
    let i=list.findIndex(x=>x.m.id===id&&x.kind===kind);
    if(i<0){list=[{src,kind,owned:!!owner&&String(src).startsWith('blob:')}];i=0;}
    else if(owner&&src){list[i].src=src;list[i].owned=String(src).startsWith('blob:');}
    const o=document.createElement('div');o.id='mediaViewer';
    o.innerHTML=`<div class="mv-stage"></div><div class="mv-top"><button data-a="close" aria-label="Назад">‹</button><div class="mv-title"><b></b><span></span></div><button class="mv-more" data-a="menu" aria-label="Ещё">⋮</button><div class="mv-menu" hidden><button data-a="save"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 11l5 5 5-5M5 20h14"/></svg>Скачать</button><button data-a="show"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>Показать в чате</button></div></div><button class="mv-nav prev" data-a="prev">‹</button><button class="mv-nav next" data-a="next">›</button><div class="mv-caption"></div><button class="mv-big" aria-label="Пауза или продолжить"></button><div class="mv-player"><button class="pl" aria-label="Пауза или продолжить"></button><span class="cur">0:00</span><input type="range" min="0" max="1000" value="0" aria-label="Перемотка"><span class="dur">0:00</span><button class="snd" aria-label="Звук"></button><button class="spd" aria-label="Скорость"></button></div>`;
    document.body.appendChild(o);
    const stage=o.querySelector('.mv-stage');
    let s=1,x=0,y=0,token=0,start=null,dist=0,tap=0,moved=false,dragX=0,axis='',busy=false,stepT=0,baseX=0;const pts=new Map();
    const slides=new Map(); // индекс → {w,el}
    const W=()=>stage.clientWidth||window.innerWidth;
    const curEl=()=>slides.get(i)?.el||null;
    const place=(anim)=>{
      const w=W();
      slides.forEach((sl,k)=>{
        // anim===undefined — только обновить позицию, не трогая режим анимации:
        // иначе подгрузка соседнего слайда сбрасывала transition и листание «прыгало» без анимации.
        if(anim!==undefined)sl.w.classList.toggle('anim',!!anim);
        sl.w.style.transform=`translate3d(${(k-i)*w+dragX}px,0,0)`;
      });
    };
    const paint=(anim)=>{const e=curEl();if(!e)return;e.classList.toggle('anim',!!anim);e.style.transform=`translate(${x}px,${y}px) scale(${s})`;};
    const setBg=a=>{o.style.background=`rgba(0,0,0,${a})`;};
    const isClean=()=>o.classList.contains('clean');
    function syncChrome(){
      const e=curEl();
      const video=e?.tagName==='VIDEO';o.classList.toggle('is-video',video);if(video)player(e);
    }
        const I={play:'<path d="M7 4v16l13-8z" fill="currentColor"/>',pause:'<path d="M7 4h4v16H7zM14 4h4v16h-4z" fill="currentColor"/>',
      sound:'<path d="M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6"/>',mute:'<path d="M4 9v6h4l5 4V5L8 9zM17 9l5 6M22 9l-5 6"/>'};
    const svg=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${I[k]}</svg>`;
    const fmt=t=>isFinite(t)?`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,'0')}`:'0:00';
    function player(v){
      const box=o.querySelector('.mv-player'),big=o.querySelector('.mv-big'),q=c=>box.querySelector(c),range=q('input');
      let drag=false,speed=v.playbackRate||1;
      const sync=()=>{
        if(curEl()!==v)return;
        q('.pl').innerHTML=big.innerHTML=svg(v.paused?'play':'pause');q('.snd').innerHTML=svg(v.muted?'mute':'sound');
        const d=isFinite(v.duration)?v.duration:0,p=drag?range.value/1000:d?v.currentTime/d:0;
        if(!drag)range.value=p*1000;range.style.setProperty('--p',p*100+'%');
        q('.cur').textContent=fmt(drag?p*d:v.currentTime);q('.dur').textContent=fmt(d);big.classList.toggle('playing',!v.paused);
      };
      const toggle=()=>{if(v.paused)v.play().catch(()=>{});else v.pause();};
      if(!v._bound){v._bound=true;for(const ev of ['play','pause','timeupdate','loadedmetadata','durationchange','volumechange','ended'])v.addEventListener(ev,sync);}
      q('.pl').onclick=big.onclick=toggle;q('.snd').onclick=()=>{v.muted=!v.muted;};
      q('.spd').textContent=speed+'×';q('.spd').onclick=()=>{speed=speed===1?1.5:speed===1.5?2:speed===2?.5:1;v.playbackRate=speed;q('.spd').textContent=speed+'×';};
      range.oninput=()=>{drag=true;sync();if(isFinite(v.duration))v.currentTime=range.value/1000*v.duration;};
      range.onchange=()=>{drag=false;sync();};
      sync();
    }
    function toggleClean(force){
      o.classList.toggle('clean',force===undefined?!isClean():force);
      syncChrome();
    }
    async function build(k){
      if(k<0||k>=list.length||slides.has(k))return;
      const it=list[k];
      const w=document.createElement('div');w.className='mv-slide';
      w.innerHTML='<div class="mv-load"></div>';
      stage.appendChild(w);
      const sl={w,el:null};slides.set(k,sl);place();
      const u=await srcOf(it).catch(()=>null);
      if(slides.get(k)!==sl){if(!slides.has(k))release(it);return;}
      if(!u){w.textContent='Файл недоступен';return;}
      const e=document.createElement(it.kind==='video'?'video':'img');
      if(it.kind==='video'){e.playsInline=true;e.preload='metadata';e.muted=k!==i;}
      e.draggable=false;e.decoding='async';e.src=u;
      w.innerHTML='';w.appendChild(e);sl.el=e;
      if(k===i)activate();
    }
    function activate(){
      const e=curEl();if(!e)return;
      if(e.tagName==='VIDEO'){e.muted=false;syncChrome();const p=e.play();p&&p.catch&&p.catch(()=>{});}
    }
    function trim(){
      for(const [k,sl] of [...slides]){
        if(Math.abs(k-i)>2){sl.w.querySelector('video')?.pause();sl.w.remove();slides.delete(k);release(list[k]);}
      }
    }
    function header(){
      const it=list[i],m=it.m;
      o.querySelector('.mv-title b').textContent=m?(m.type==='sent'?'Вы':m.senderId?_senderName(m.senderId):($('peerName')?.textContent||'')):'Просмотр';
      o.querySelector('.mv-title span').textContent=[list.length>1?`${i+1} из ${list.length}`:'',m?.time?new Date(m.time).toLocaleString('ru-RU',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}):''].filter(Boolean).join(' · ');
      o.querySelector('.mv-caption').textContent=m?.caption||'';
      o.querySelector('.mv-menu').hidden=true;o.querySelector('[data-a="show"]').hidden=!m;
      o.querySelector('.prev').hidden=i===0;o.querySelector('.next').hidden=i===list.length-1;
    }
    function show(){
      token++;s=1;x=y=0;dragX=0;
      slides.forEach((sl,k)=>{if(k!==i)sl.w.querySelector('video')?.pause();});
      build(i);build(i-1);build(i+1);build(i+2);build(i-2);trim();
      header();syncChrome();place(false);setBg(1);
      if(curEl())activate();
    }
    function step(d,fromDrag){
      if(!list[i+d]||busy){place(true);return;}
      busy=true;
      // уходящее видео ставим на паузу, соседний слайд «доезжает» по анимации
      curEl()?.tagName==='VIDEO'&&curEl().pause();
      const prevEl=curEl();if(prevEl){s=1;x=y=0;paint(true);}
      i+=d;dragX=0;s=1;x=y=0;
      // Порядок важен: place(true) должен идти ДО build(). build() читает ширину экрана,
      // из-за этого браузер применял новые позиции без transition — фото «перескакивало».
      header();place(true);
      build(i);build(i-1);build(i+1);build(i+2);build(i-2);
      clearTimeout(stepT);
      stepT=setTimeout(()=>{busy=false;trim();syncChrome();activate();},260);
    }
    const close=()=>{
      window._mvPid=null;token++;slides.forEach(sl=>sl.w.querySelector('video')?.pause());
      document.removeEventListener('keydown',key);slides.clear();list.forEach(release);mv=null;
      o.classList.add('closing');o.style.background='rgba(0,0,0,0)';
      setTimeout(()=>o.remove(),180);
    };
    const key=e=>{if(e.key==='Escape')close();else if(e.key==='ArrowLeft')step(-1);else if(e.key==='ArrowRight')step(1);};
    document.addEventListener('keydown',key);mv={close};
    const save=async()=>{
      const it=list[i],x=it.m?part(it.m):null;
      const type=x?.type||(it.kind==='video'?'video/mp4':'image/jpeg');
      const name=x?.name||`kchat_${Date.now()}.${type.split('/')[1].split(';')[0].replace('jpeg','jpg').replace('quicktime','mov')}`;
      const stored=x&&!x.data&&x.blobId,from=stored?x.blobId:(x?.data||it.src);
      if(!from){toast('Файл недоступен','err');return;}
      await saveToGallery(from,type,name,!!stored);
    };
    const showInChat=async()=>{
      const m=list[i].m,pid=window._mvPid||activePid;if(!m||!pid)return;
      close();
      document.querySelectorAll('.modal-overlay.open').forEach(el=>el.classList.remove('open'));
      if(pid!==activePid||currentScreen!=='scr-chat')await window.openChatById(pid);
      // альбом отрисован одной строкой, поэтому ищем и по id альбома
      const find=()=>[...document.querySelectorAll('#messagesArea .msg-row[data-msgid]')].find(r=>r.dataset.msgid===String(m.id)||(m.albumId&&r.dataset.albumId===String(m.albumId)));
      // старые сообщения ещё не отрисованы — догружаем историю, пока не найдём
      for(let n=0;n<200&&!find()&&!_historyNoMore&&activePid===pid;n++){await loadOlderMessages();if(_loadingOlder)await new Promise(r=>setTimeout(r,50));}
      const row=find();if(!row){toast('Сообщение не найдено','warn');return;}
      row.scrollIntoView({block:'center'});setTimeout(()=>_doMsgRowHighlight(row),150);
    };
    o.onclick=e=>{const a=e.target.closest('[data-a]')?.dataset.a,menu=o.querySelector('.mv-menu');
      if(a==='menu'){menu.hidden=!menu.hidden;return;}
      menu.hidden=true;
      if(a==='save')save();else if(a==='show')showInChat();else if(a==='close')close();else if(a==='prev')step(-1);else if(a==='next')step(1);};
    const gap=()=>{const [a,b]=[...pts.values()];return Math.hypot(a.x-b.x,a.y-b.y);};
    stage.onpointerdown=e=>{
      // Новый жест можно начинать, не дожидаясь конца анимации: слайд подхватывается на лету.
      baseX=0;
      if(busy){
        clearTimeout(stepT);busy=false;
        try{const sl=slides.get(i);if(sl){baseX=new DOMMatrix(getComputedStyle(sl.w).transform).m41||0;}}catch(_){}
        dragX=baseX;place(false);trim();syncChrome();activate();
      }
      pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
      try{stage.setPointerCapture(e.pointerId);}catch(_){}
      if(pts.size===1){start={x:e.clientX,y:e.clientY,ox:x,oy:y,t:Date.now()};moved=false;axis='';}else dist=gap()/s;
    };
    stage.onpointermove=e=>{
      if(!pts.has(e.pointerId))return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
      const el=curEl();
      if(pts.size>1){if(el?.tagName==='IMG'){s=Math.max(1,Math.min(5,gap()/dist));moved=true;axis='z';paint(false);}return;}
      const dx=e.clientX-start.x,dy=e.clientY-start.y;if(Math.hypot(dx,dy)>8)moved=true;
      if(!moved)return;
      if(s>1){x=start.ox+dx;y=start.oy+dy;paint(false);return;}
      if(!axis)axis=Math.abs(dx)>Math.abs(dy)?'h':'v';
      if(axis==='h'){
        // на краях — «резиновое» сопротивление
        const edge=(dx>0&&i===0)||(dx<0&&i===list.length-1);
        dragX=(edge?dx/3:dx)+baseX;place(false);
      }else if(axis==='v'){
        y=Math.max(0,dy);x=0;paint(false);setBg(Math.max(.2,1-y/450));
        o.classList.toggle('dragging',y>10);
      }
    };
    stage.onpointerup=stage.onpointercancel=e=>{
      if(!pts.delete(e.pointerId))return;
      if(pts.size){const p=[...pts.values()][0];start={x:p.x,y:p.y,ox:x,oy:y,t:Date.now()};return;}
      const el=curEl();
      if(s>1){
        if(!moved)dbl();
        else if(s<1.05){s=1;x=y=0;paint(true);}
        return;
      }
      if(axis==='z'){s=1;x=y=0;paint(true);return;}
      const dx=dragX,dy=y,v=Math.abs(dx)/Math.max(1,Date.now()-(start?.t||0));
      o.classList.remove('dragging');
      if(axis==='v'&&dy>110){close();return;}
      if(axis==='v'){y=0;paint(true);setBg(1);return;}
      if(axis==='h'){
        const w=W();
        if((Math.abs(dx)>w*0.22||v>0.5&&Math.abs(dx)>30)&&list[i+(dx<0?1:-1)])step(dx<0?1:-1,true);
        else{dragX=0;place(true);}
        return;
      }
      if(!moved){if(dragX){dragX=0;place(true);}dbl();}
    };
    function dbl(){
      const now=Date.now(),el=curEl();
      if(now-tap<300&&el?.tagName==='IMG'){tap=0;s=s>1?1:2.5;x=y=0;toggleClean(s>1);paint(true);return;}
      tap=now;setTimeout(()=>{if(tap===now){tap=0;if(s>1)return;toggleClean();}},300);
    }
    show();
  }
  window.openChatPhotoViewer=(m,src)=>open(m.id,src,'photo');
  window.openLightbox=src=>open(null,src,'photo');
  window.openVideoLightbox=(src,id)=>open(id||lastId,src,'video');
},0);
// ── Медиа и голосовые в профиле собеседника ──
async function _sharedMedia(pid){
  const box=$('upShared');if(!box)return;
  const ix=await kcIndex(pid),all=(await kcSelected(pid,m=>m.shared)).reverse();
  if(!box.isConnected)return;
  // «Проверить шифрование» появляется по тому же правилу, что и «Медиа / Голосовые».
  const safety=box.closest('.up-sheet')?.querySelector('[data-act="safety"]');
  if(safety)safety.hidden=!ix.rows.length;
  // Как в Telegram: пока в чате нет ни одного сообщения, блок «Медиа / Голосовые» не показываем.
  if(!ix.rows.length){box.innerHTML='';box.style.display='none';return;}
  box.style.display='';
  const part=m=>m.media||(/^(video|image)\//.test(m.file?.type||'')?m.file:null);
  const media=all.filter(m=>!m.videoNote&&!m.voice&&(part(m)?.data||part(m)?.blobId));
  const voices=all.filter(m=>m.voice?.data||m.voice?.blobId||(m.videoNote&&(m.videoData||m.videoBlobId)));
  const url=async(data,blobId,type)=>{if(data)return data;const b=await loadBlob(blobId);return b?URL.createObjectURL(new Blob([b],{type:type||''})):null;};
  const time=t=>`${Math.floor((t||0)/60)}:${String(Math.round(t||0)%60).padStart(2,'0')}`;
  const date=m=>m.time?new Date(m.time).toLocaleString('ru-RU',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'}):'';
  const month=m=>m.time?new Date(m.time).toLocaleDateString('ru-RU',{month:'long',year:'numeric'}):'';
  box.innerHTML=`<div class="up-tabs"><button class="on" data-tab="m">Медиа</button><button data-tab="v">Голосовые</button></div><div class="up-pane" data-pane="m"></div><div class="up-pane" data-pane="v" hidden></div>`;
  box.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{
    box.querySelectorAll('[data-tab]').forEach(x=>x.classList.toggle('on',x===b));
    box.querySelectorAll('.up-pane').forEach(p=>p.hidden=p.dataset.pane!==b.dataset.tab);
  });
  const [mp,vp]=box.querySelectorAll('.up-pane');
  if(!media.length)mp.innerHTML='<div class="up-none">Пока нет фото и видео</div>';
  if(!voices.length)vp.innerHTML='<div class="up-none">Пока нет голосовых сообщений</div>';
  let last='',grid;
  for(const m of media){
    if(month(m)!==last){last=month(m);mp.insertAdjacentHTML('beforeend',`<div class="up-month">${last}</div>`);grid=document.createElement('div');grid.className='up-grid';mp.appendChild(grid);}
    const x=part(m),video=/^video/.test(x.type||''),cell=document.createElement('button');grid.appendChild(cell);
    const thumb=kcEl('img');thumb.alt='';cell.append(thumb);
    if(video)cell.append(kcEl('span','','▶'+(x.duration||m.duration?' '+time(x.duration||m.duration):'')));
    kcObserve(cell,async()=>{
      const mini=await kcMini('gallery:'+pid+':'+m.id,pid,video?'video':'photo',async()=>{
        if(x.poster)return x.poster;
        const native=x.blobId?await loadBlob(x.blobId):null;
        if(!native)return video?null:x.data;
        const blob=new Blob([native],{type:x.type||'image/jpeg'});
        return video?(await probeVideoBlob(blob))?.poster:blob;
      });
      kcMiniImg(thumb,mini);
    });
    cell.onclick=async()=>{
      const u=await url(x.data||x._tempUrl,x.blobId,x.type);
      if(!u||!cell.isConnected){if(!x.data&&!x._tempUrl&&u)URL.revokeObjectURL(u);return;}
      window._mvPid=pid;
      if(video)openVideoLightbox(u,m.id);else openChatPhotoViewer(m,u);
    };
  }
  const rows=new Map();
  const paint=()=>rows.forEach((row,id)=>{
    const a=GP.key===id?GP.a:null,playing=a&&!a.paused;
    row.querySelector('.up-play').textContent=playing?'❚❚':'▶';
    row.querySelector('small').textContent=a?`${time(a.currentTime)} / ${row.dataset.dur}`:row.dataset.info;
  });
  for(const m of voices){
    const who=m.type==='sent'?'Вы':_memberProfile(pid).name||pid,dur=time(m.voiceDuration||m.duration||m.voice?.duration);
    const row=document.createElement('button');row.className='up-voice'+(m.videoNote?' round':'');
    row.dataset.dur=dur;row.dataset.info=`${date(m)} · ${dur}`;
    row.innerHTML=`<i class="up-play">▶</i><span><b>${esc(m.videoNote?'Видеосообщение':who)}</b><small>${row.dataset.info}</small></span>`;
    vp.appendChild(row);
    if(m.videoNote){
      row.onclick=async()=>{
        const u=await url(m.videoData,m.videoBlobId,m.videoMime||'video/webm');
        if(!u)return;
        window._mvPid=pid;openVideoLightbox(u,m.id);
      };
      continue;
    }
    rows.set(m.id,row);
    row.onclick=async()=>{
      if(GP.a&&GP.key===m.id){if(GP.a.paused)GP.a.play();else GP.a.pause();return;}
      const u=await url(m.voice.data,m.voice.blobId,'audio/webm');if(!u)return toast('Файл недоступен','warn');
      const a=new Audio(u);a._gp={key:m.id,pid,title:'Голосовое · '+who};
      if(!m.voice.data){
        const release=()=>URL.revokeObjectURL(u);
        for(const ev of ['ended','error','emptied'])a.addEventListener(ev,release,{once:true});
      }
      for(const ev of ['play','pause','timeupdate','ended'])a.addEventListener(ev,paint);
      a.play().catch(()=>toast('Не удалось воспроизвести','err'));
    };
  }
}
function _markFwd(ids=[]){
  const set=new Set(lsGet('bc_fwd_ids',[]));ids.forEach(x=>set.add(x));lsSet('bc_fwd_ids',[...set].slice(-3000));
  document.querySelectorAll('.msg-row').forEach(row=>{if(ids.includes(row.dataset.msgid))_fwdLabel(row);});
}
function _fwdLabel(row){
  const b=row.querySelector('.bubble');if(!b||b.querySelector('.fwd-label,.forwarded-label'))return;
  const n=document.createElement('div');n.className='fwd-label';n.textContent='↪ Переслано';b.prepend(n);
}
buildRow=(orig=>(...a)=>{const row=orig(...a);if(row&&(a[0].forwarded||lsGet('bc_fwd_ids',[]).includes(a[0].id)))_fwdLabel(row);return row;})(buildRow);
async function openForward(msgId){
  const src=activePid,m=await kcOne(src,msgId);if(!m)return;
  const chats=await loadChats();let target='';
  const o=document.createElement('div');o.className='modal-overlay page open';o.id='forwardPage';
  o.innerHTML=`<div class="modal"><div class="profile-topbar"><button class="back-btn">‹</button><div class="bar-title">Переслать</div></div>${chats.map(c=>`<button class="fw-row" data-pid="${esc(c.peerId)}"><span class="gm-av">${avatarMarkup(c.avatar||'👤')}</span><span class="fw-name">${esc(c.peerName||c.peerId)}</span><i></i></button>`).join('')}<button class="btn fw-send" hidden>Отправить</button></div>`;
  const send=o.querySelector('.fw-send');
  o.querySelector('.back-btn').onclick=()=>o.remove();
  o.querySelectorAll('.fw-row').forEach(b=>b.onclick=()=>{target=b.dataset.pid;o.querySelectorAll('.fw-row').forEach(x=>x.classList.toggle('sel',x===b));send.hidden=false;});
  send.onclick=async()=>{send.disabled=true;try{await _forwardTo(src,target,m);o.remove();}catch(e){console.warn('forward',e);toast('Не удалось переслать','err');send.disabled=false;}};
  document.body.appendChild(o);
}
async function _forwardTo(src,target,m){
  const bin=async(x)=>x?.data?.startsWith('data:')?new Blob([base64ToArrayBuffer(x.data.split(',')[1])],{type:x.type||''}):x?.blobId?await _blobFromId(x.blobId):null;
  const part=m.voice||m.media||m.file,blob=part?await bin(part):null;
  if(part&&!blob){toast('Сначала скачайте файл','warn');throw new Error('not-downloaded');}
  const data=blob&&(m.voice||m.media)?await new Promise(ok=>{const f=new FileReader();f.onload=()=>ok(f.result);f.readAsDataURL(blob);}):'';
  await openChatById(target);
  const before=new Set((await kcIndex(target)).byId.keys());
  if(activePid!==target)throw Error('chat changed');
  replyTo=null;
  if(m.voice)await sendVoiceMessage(data,m.voiceDuration||m.voice.duration||0,m.voice.waveform||m.waveform||[]);
  else if(m.media)await sendSingleMsg(m.caption||'',{isMedia:true,type:blob.type||m.media.type,data,size:blob.size,name:m.name||'photo'});
  else if(m.file)await sendSingleMsg('',{blob,name:m.file.name,type:m.file.type,size:blob.size});
  else if(m.sticker){
    const source=await kcPackOf(src,m);
    if(activePid!==target)throw Error('chat changed');
    await sendSticker(m.sticker,source);
  }
  else await sendSingleMsg(m.text);
  const ids=(await kcSelected(target,x=>!before.has(x.id))).filter(x=>x.type==='sent').map(x=>x.id);
  if(!ids.length||target===MY_ID){_markFwd(ids);return;}
  _markFwd(ids);
  if(await _groupCtl(target,{type:'fwd',ids}))return;
  const key=keyCache[target]||await loadPersistedKey(target);
  if(key&&wsUp)wsSend({type:'send-msg',target,msgId:uid(),payload:payloadToB64(await encData(ENC.encode(JSON.stringify({type:'fwd',ids,ts:Date.now()})),key)),silentPush:true});
}
window.openChatById=async function(pid){
  kcEndStickerPreview();
  // ВАЖНО: сначала готовим данные и разметку, и только потом запускаем
  // анимацию перехода. Раньше экран уезжал, а затем главный поток блокировался
  // на IndexedDB и построении сотен строк — отсюда «зависло-прыгнуло».
  kcRemember();kcStopAnchor();K.nativePlace=null;K.unreadAnchor=null;K.transition=true;K.opened='';
  _sendActiveChatState();
  const token=++_openingToken;
  closeFab();resetMsgSearch();exitSelectionMode();clearMediaPreview();
  activePid=pid;stopPeerActivity();_sendPresenceSubscriptions();
  cancelEdit();cancelReply();kcRestoreDraft(pid);kcWallpaper(pid);
  const chat=(await loadChats()).find(c=>c.peerId===pid)||{};
  if(token!==_openingToken)return;
  $('peerName').textContent=chat.peerName||pid;
  const _ha=$('chatHeaderAvatar');if(_ha){_ha.classList.toggle('is-group',!!chat.isGroup);_ha.innerHTML=avatarMarkup(chat.avatar|| (chat.isGroup?'👥':'👤'));}
  if (wsUp) {
    $('sendBtn').disabled=false;
    if (online[pid]) {
      _stopConnDots();
      setPeerStatus('online','В сети');
    } else {
      _stopConnDots();
      const _lsTs=lsGet(`bc_last_seen_${pid}`,null);
      const _lsOk=lsGet(`bc_ls_allowed_${pid}`,false);
      if(_lsTs&&_lsOk){setPeerStatus('offline',fmtLastSeen(_lsTs));}else{setPeerStatus('offline','Был(а) недавно');}
    }
  } else {
    setPeerStatus('offline','Был(а) недавно');$('sendBtn').disabled=true;_startConnDots('Подключение');
  }
  renderedCount=0;
  const blockBtn=$('blockContactBtn');
  if(blockBtn){blockBtn.style.display=(pid===MY_ID)?'none':'flex';}
  const banner=$('blockedBanner');
  if(banner)banner.innerHTML='<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M4.929 4.929 19.07 19.071\" /> </svg> Контакт заблокирован — отправка сообщений недоступна';
  updateBlockUI(pid);
  _updateMuteUI(pid);
  if(lsGet(`bc_blocked_by_${pid}`,false)&&!isContactBlocked(pid)){
    setPeerStatus('blocked','Вы заблокированы');
    const inputBar=$('chatInputBar');
    if(inputBar)inputBar.classList.add('blocked-mode');
    if(banner){banner.innerHTML='<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M4.929 4.929 19.07 19.071\" /> </svg> Вы заблокированы этим контактом';banner.classList.add('visible');}
  }

  // Рендер истории в ещё скрытый экран (последние 30 сообщений).
  await loadChatHistory(chat.isGroup?chat.groupId:pid,true);
  if(token!==_openingToken)return;

  // Теперь переход: контент уже готов, главный поток свободен.
  goScreen('scr-chat');
  try{await kcRestore(pid,chat);}catch(e){console.warn('[history] restore',e);}
  if(token!==_openingToken)return;
  K.transition=false;K.opened=pid;kcScroll();
  _sendActiveChatState();
  initPinnedBar(pid);
  initAutoDelBtn(pid);
  ensureWS();
  if(chat.isGroup||String(pid).startsWith('group:')) _groupFlushPending(chat.groupId).catch(()=>{});
  else warmKey(pid);

  // Второстепенное — после завершения перехода.
  updateSendBtn();
  if(wsUp){updateSendBtn();if(!chat.isGroup&&!String(pid).startsWith('group:'))wsSend({type:'query-presence',target:pid});}
  _flushPendingAcks(pid);
  setTimeout(()=>{
    if(activePid!==pid)return;

    if(pid!==MY_ID&&!chat.isGroup&&!String(pid).startsWith('group:'))_sendChatReadReceipt(pid).catch(()=>{});
    if(chat.isGroup||String(pid).startsWith('group:'))return;
    getKey(pid).then(async key=>{
      if(!key)return;
      await drainPending(pid,key);
      if(activePid===pid){
        const domRows=$('messagesArea')?.querySelectorAll('.msg-row[data-msgid],.sys-msg[data-msgid]');
        renderedCount=domRows?domRows.length:renderedCount;
        loadChatHistory(pid,false).catch(()=>{});
      }
    }).catch(()=>{});
    _autoResumeDownloads(pid).catch(()=>{});
  },420);
};

window.forgetPassword=()=>{
  if(!activePid)return;
  showConfirm({
    icon:'<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <circle cx="12" cy="16" r="1" /> <rect width="18" height="12" x="3" y="10" rx="2" /> <path d="M7 10V7a5 5 0 0 1 9.33-2.5" /> </svg>',
    title:'Удалить ключ доступа?',
    text:'Ключ шифрования и пароль для этого чата будут удалены. При следующем сообщении потребуется ввести пароль заново.',
    yesLabel:'<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <circle cx="12" cy="16" r="1" /> <rect width="18" height="12" x="3" y="10" rx="2" /> <path d="M7 10V7a5 5 0 0 1 9.33-2.5" /> </svg> Удалить ключ',
    noLabel:'Отмена',
    onYes:()=>{
      forgetKey(activePid).then(()=>toast('Ключ удалён')).catch(()=>toast('Ключ удалён'));
    }
  });
};
function formatText(text){
  if(!text)return'';
  let html=esc(text);
  // Ссылки прячем в плейсхолдеры ДО форматирования: внутри ссылки *, _, ~, || ничего не меняют,
  // поэтому ссылка (например, приглашение в группу) никогда не ломается.
  const links=[];
  html=html.replace(/`([^`]+)`/g,(_,v)=>{links.push('<code>'+v+'</code>');return '\u0001'+(links.length-1)+'\u0002';});
  html=html.replace(/https?:\/\/[^\s<]+/gi,m=>{
    let url=m,tail='';
    const t=url.match(/[.,!?;:)*~|]+$/);
    if(t){tail=t[0];url=url.slice(0,-tail.length);}
    if(!url||/^https?:\/\/$/i.test(url))return m;
    links.push(`<a href="${url}" target="_blank" rel="noopener noreferrer">${url}</a>`);
    return `\u0001${links.length-1}\u0002${tail}`;
  });
  html=html.replace(/(?<![\w\/=#.-])@?(bc-[a-z0-9]{2,10}-[a-z0-9]{2,10})(?![\w-])/gi,(m,id)=>`<span class="uid-link" data-uid="${id.toLowerCase()}">@${id}</span>`);

  html=html.replace(/\*([^*]+)\*/g,'<b>$1</b>');
  html=html.replace(/_([^_]+)_/g,'<i>$1</i>');
  html=html.replace(/~([^~]+)~/g,'<s>$1</s>');
  html=html.replace(/\|\|([^|]+)\|\|/g,'<span class="spoiler" role="button" tabindex="0" aria-label="Спойлер">$1</span>');
  return html.replace(/\u0001(\d+)\u0002/g,(m,i)=>links[+i]);
}

async function forwardToFavorites(msgId){const m=await kcOne(activePid,msgId);if(!m)return;const newMsg={id:uid(),text:m.text||'',type:'sent',time:new Date().toISOString(),reactions:{},edited:false,delivered:true,forwarded:true};if(m.media){newMsg.media=m.media;newMsg.caption=m.caption;}if(m.voice){newMsg.voice=m.voice;newMsg.voiceDuration=m.voiceDuration;newMsg.voiceListened=true;}if(m.file){newMsg.file=m.file;}await upsertMsg(MY_ID,newMsg);const lastPreview=m.file?`${m.file.name}`:m.voice?'Голосовое':m.media?'Фото':(m.text||'').slice(0,28);await updateChat(MY_ID,{lastMsg:lastPreview,lastMsgTime:Date.now()});if(activePid===MY_ID)appendOrReloadMsg(MY_ID,newMsg);toast('Переслано в Избранное');}

// АДАПТИВНОЕ СЖАТИЕ ФОТО
function compressImage(file,maxWidth,maxHeight,quality){
  // Адаптивные параметры сжатия по типу сети
  if(maxWidth===undefined||maxHeight===undefined||quality===undefined){
    const p=_netQuality.getParams();
    maxWidth=p.imgW;maxHeight=p.imgH||p.imgW;quality=p.imgQ;
  }
  // Пределы — для длинной и короткой стороны, чтобы вертикальные фото не ужимались сильнее горизонтальных.
  const maxLong=Math.max(maxWidth,maxHeight),maxShort=Math.min(maxWidth,maxHeight);
  const BUDGET=4000000; // символов data URL: после шифрования это ~5,4 МБ из 8 МБ лимита
  return new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=e=>{const img=new Image();img.onload=()=>{
    let k=Math.min(1,maxLong/Math.max(img.width,img.height),maxShort/Math.min(img.width,img.height)),q=quality,data='';
    const c=document.createElement('canvas');
    for(let n=0;n<8;n++){
      c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);
      const g=c.getContext('2d');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
      g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(img,0,0,c.width,c.height);
      data=c.toDataURL('image/jpeg',q);
      if(data.length<=BUDGET)break;
      if(q>.8)q-=.06;else k*=.85;
    }
    resolve({dataURL:data,type:'image/jpeg',name:file.name});
  };img.onerror=reject;img.src=e.target.result;};reader.onerror=reject;reader.readAsDataURL(file);});
}

// В режиме WiFi сохраняем исходный файл: без canvas, resize и перекодирования.
function readOriginalImage(file){
  return new Promise((resolve,reject)=>{
    const reader=new FileReader();
    reader.onload=e=>resolve({dataURL:e.target.result,type:file.type||'image/jpeg',name:file.name});
    reader.onerror=reject;
    reader.readAsDataURL(file);
  });
}

let pendingFiles=[];
function updateFilePreview(){const container=$('mediaPreview');if(!pendingFiles.length){$('mediaPreviewContainer').style.display='none';return;}$('mediaPreviewContainer').style.display='flex';const file=pendingFiles[0];if(file.isMedia&&file.type.startsWith('image/')&&file.data)container.innerHTML=`<img class="media-preview-img" src="${file.data}"><span class="media-preview-info"><svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <rect width="18" height="18" x="3" y="3" rx="2" ry="2" /> <circle cx="9" cy="9" r="2" /> <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" /> </svg> ${pendingFiles.length>1?pendingFiles.length+' фото':esc(file.name)}</span>`;else if(file.isVideo||file.type.startsWith('video/'))container.innerHTML=`<span style="class="media-preview-file-icon"><svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5" /> <rect x="2" y="6" width="14" height="12" rx="2" /> </svg></span><span class="media-preview-info">${pendingFiles.length>1?pendingFiles.length+' видео':esc(file.name)} (${formatSize(file.size)})</span>`;else{const icon=getFileIcon(file.type);container.innerHTML=`<span style="font-size:36px">${icon}</span><span class="media-preview-info">${esc(file.name)} (${formatSize(file.size)})</span>`;}}
window.clearMediaPreview=()=>{pendingFiles=[];$('mediaPreviewContainer').style.display='none';$('mediaPreview').innerHTML='';};

let processingFiles=false,queueInProgress=false;
function setInputsDisabled(d){const a=document.querySelector('.attach-btn'),m=$('micBtn'),s=$('sendBtn');if(a){a.style.pointerEvents=d?'none':'';a.style.opacity=d?'0.5':'';}if(m){m.style.pointerEvents=d?'none':'';m.style.opacity=d?'0.5':'';}if(s)s.disabled=d||!activePid||isContactBlocked(activePid)||!!lsGet(`bc_blocked_by_${activePid}`,false);}

window.triggerFileSelect=()=>{if(processingFiles)return;openAttachSheet();};

// ══════════════════════════════════════════════════════
// 📎 ATTACH SHEET — панель выбора медиа
// ══════════════════════════════════════════════════════
let _attachDragStartY=0;
let _attachDragCurrentY=0;
let _attachDragging=false;
let _attachSheetInited=false;

function openAttachSheet(){
  if(!activePid||isContactBlocked(activePid))return;
  // Если открыта панель стикеров — закрываем её первой
  const sp=$('stickerPanel');
  if(sp&&sp.classList.contains('open')){closeStickerPanel();}

  const sheet=$('attachSheet');
  const backdrop=$('attachBackdrop');
  const inputBar=$('chatInputBar');
  if(!sheet||!backdrop)return;

  // Сбрасываем анимацию items перед открытием (на случай повторного открытия)
  const grid=sheet.querySelector('.attach-grid');
  if(grid){
    grid.classList.remove('attach-items-animate');
    // Принудительный reflow — гарантирует сброс animation-fill-mode
    void grid.offsetWidth;
  }

  $('messageInput').blur();
  sheet.style.transform='';
  sheet.classList.remove('dragging');
  sheet.classList.add('open');
  backdrop.classList.add('open');
  if(inputBar)inputBar.classList.add('attach-mode');

  _initAttachSheetHandlers();

  // Запускаем анимацию items ПОСЛЕ завершения slide-in transition sheet-а.
  // В power-save режиме transition=0.15s, в обычном=0.32s.
  // Слушаем transitionend на sheet, с фоллбэком по таймауту.
  let _itemAnimFired=false;
  function _triggerItemAnim(){
    if(_itemAnimFired)return;
    _itemAnimFired=true;
    if(grid)grid.classList.add('attach-items-animate');
  }
  function _onSheetTransitionEnd(e){
    if(e.target!==sheet||e.propertyName!=='transform')return;
    sheet.removeEventListener('transitionend',_onSheetTransitionEnd);
    _triggerItemAnim();
  }
  sheet.addEventListener('transitionend',_onSheetTransitionEnd);
  // Фоллбэк: если transitionend не сработал (power-save, очень быстро, или анимация отключена)
  const _powerSave=document.body.classList.contains('power-save');
  setTimeout(_triggerItemAnim,_powerSave?80:340);

  setTimeout(()=>{document.addEventListener('click',_attachOutsideClick);},80);
}

function closeAttachSheet(){
  const sheet=$('attachSheet');
  const backdrop=$('attachBackdrop');
  const inputBar=$('chatInputBar');
  if(!sheet)return Promise.resolve();
  if(!sheet.classList.contains('open'))return Promise.resolve();

  // Сбрасываем класс анимации items перед закрытием
  const grid=sheet.querySelector('.attach-grid');
  if(grid)grid.classList.remove('attach-items-animate');

  sheet.classList.remove('open','dragging');
  sheet.style.transform='';
  if(backdrop)backdrop.classList.remove('open');
  if(inputBar)inputBar.classList.remove('attach-mode');
  document.removeEventListener('click',_attachOutsideClick);

  return new Promise(res=>setTimeout(res,340));
}

function _attachOutsideClick(e){
  const sheet=$('attachSheet');
  if(!sheet)return;
  if(!sheet.contains(e.target)){
    const ab=document.querySelector('.attach-btn');
    if(ab&&ab.contains(e.target))return;
    closeAttachSheet();
  }
}

function _initAttachSheetHandlers(){
  if(_attachSheetInited)return;
  _attachSheetInited=true;

  const sheet=$('attachSheet');
  const backdrop=$('attachBackdrop');
  const handle=$('attachSheetHandle');

  // ── Тап на фон закрывает панель ──
  if(backdrop){
    backdrop.addEventListener('click',()=>closeAttachSheet());
  }

  // ── Свайп вниз для закрытия (drag-to-close) ──
  function onDragStart(clientY){
    _attachDragStartY=clientY;
    _attachDragCurrentY=clientY;
    _attachDragging=true;
    sheet.classList.add('dragging');
  }
  function onDragMove(clientY){
    if(!_attachDragging)return;
    _attachDragCurrentY=clientY;
    const dy=Math.max(0,clientY-_attachDragStartY);
    sheet.style.transform=`translateY(${dy}px)`;
    // Затемнение фона уменьшается пропорционально свайпу
    const sheetH=sheet.offsetHeight||300;
    const ratio=Math.min(1,dy/sheetH);
    if(backdrop)backdrop.style.opacity=String(1-ratio);
  }
  function onDragEnd(){
    if(!_attachDragging)return;
    _attachDragging=false;
    sheet.classList.remove('dragging');
    const dy=Math.max(0,_attachDragCurrentY-_attachDragStartY);
    const sheetH=sheet.offsetHeight||300;
    if(backdrop)backdrop.style.opacity='';
    if(dy>sheetH*0.28){
      // Достаточно далеко — закрываем
      closeAttachSheet();
    }else{
      // Возвращаем на место
      sheet.style.transform='';
    }
  }

  // Touch
  handle.addEventListener('touchstart',e=>{onDragStart(e.touches[0].clientY);},{passive:true});
  handle.addEventListener('touchmove',e=>{onDragMove(e.touches[0].clientY);},{passive:true});
  handle.addEventListener('touchend',onDragEnd,{passive:true});
  // Mouse (desktop)
  handle.addEventListener('mousedown',e=>{
    onDragStart(e.clientY);
    const mm=ev=>onDragMove(ev.clientY);
    const mu=()=>{onDragEnd();document.removeEventListener('mousemove',mm);document.removeEventListener('mouseup',mu);};
    document.addEventListener('mousemove',mm);
    document.addEventListener('mouseup',mu);
  });

  // ── Также позволяем тянуть весь sheet за свободную область сверху ──
  // (handle уже покрывает это; доп. зона не нужна — handle достаточно широкая)

  // ── Кнопки выбора ──
  $('attachItemPhoto').onclick=()=>{
    closeAttachSheet();
    _nativePickerOpen=true;ignoreNextVisibilityReturn=true;$('mediaInput').click();
  };
  $('attachItemVideo').onclick=()=>{
    closeAttachSheet();
    _nativePickerOpen=true;ignoreNextVisibilityReturn=true;$('videoInput').click();
  };
  $('attachItemFile').onclick=()=>{
    closeAttachSheet();
    _nativePickerOpen=true;ignoreNextVisibilityReturn=true;$('fileInput').click();
  };
  $('attachItemSticker').onclick=async()=>{
    await closeAttachSheet();
    window._stickerUserOpen=true;   // стикеры открываются ТОЛЬКО отсюда
    openStickerPanel();
  };
}

window.handleMediaSelect=async e=>{
  const token=_openingToken,pid=activePid;
  _nativePickerOpen=false;
  if(processingFiles)return;
  const files=Array.from(e.target.files);
  if(!files.length)return;
  $('mediaInput').value='';
  processingFiles=true;
  setInputsDisabled(true);
  showProcessingToast('Обработка фото…');
  try{
    for(const f of files){
      if(f.size>MAX_FILE_SIZE){
        toast('Файл слишком большой','err');
        continue;
      }
      if(f.type.startsWith('image/')){
        const c=await compressImage(f);
        if(token!==_openingToken||pid!==activePid)return;
        pendingFiles.push({name:c.name,type:c.type,data:c.dataURL,size:f.size,blob:f,isMedia:true,isPhoto:true});
      }
    }
  }finally{
    processingFiles=false;
    setInputsDisabled(false);
    hideProgressToast();
    if(pendingFiles.length)updateFilePreview();
  }
};
// ── Сжатие видео до 1080p перед отправкой (как в Telegram) ─────────────────
// Раздел «Видео» в меню вложений всегда уменьшает ролик до 1080p (длинная сторона
// ≤ 1920, короткая ≤ 1080), частота кадров ≤ 30. Ролики, которые уже не больше
// 1080p, уходят без перекодирования. Раздел «Файл» отправляет оригинал без изменений.
// Кодирование выполняет браузер: canvas → MediaRecorder (H.264/MP4, иначе WebM).
// Идёт в реальном времени, поэтому минутный ролик сжимается около минуты.
const VIDEO_MAX_LONG=1920,VIDEO_MAX_SHORT=1080,VIDEO_OUT_FPS=30,VIDEO_OUT_BPS=5000000;
function _vcPickMime(){
  if(typeof MediaRecorder==='undefined'||!MediaRecorder.isTypeSupported)return '';
  if(!(window.HTMLCanvasElement&&HTMLCanvasElement.prototype.captureStream))return '';
  const c=['video/mp4;codecs=avc1.640028,mp4a.40.2','video/mp4;codecs=avc1.4D4028,mp4a.40.2','video/mp4;codecs=avc1,mp4a.40.2','video/webm;codecs=vp8,opus','video/webm;codecs=vp9,opus','video/webm'];
  return c.find(m=>{try{return MediaRecorder.isTypeSupported(m);}catch(e){return false;}})||'';
}
function _vcNeeds(w,h){return Math.max(w,h)>VIDEO_MAX_LONG+16||Math.min(w,h)>VIDEO_MAX_SHORT+16;}
function _vcTarget(w,h){
  const k=Math.min(1,VIDEO_MAX_LONG/Math.max(w,h),VIDEO_MAX_SHORT/Math.min(w,h));
  const even=x=>Math.max(2,Math.round(x*k/2)*2);
  return {w:even(w),h:even(h)};
}
function _vcLoadMeta(url){
  return new Promise(res=>{
    const v=document.createElement('video');
    v.muted=true;v.playsInline=true;v.preload='metadata';
    const to=setTimeout(()=>res(null),10000);
    v.onloadedmetadata=()=>{clearTimeout(to);res({w:v.videoWidth,h:v.videoHeight,d:v.duration});v.removeAttribute('src');v.load();};
    v.onerror=()=>{clearTimeout(to);res(null);};
    v.src=url;
  });
}
// MediaRecorder пишет WebM без длительности. Добавляем элемент Duration в блок Info,
// чтобы плеер показывал время и позволял перематывать.
async function _webmInjectDuration(blob,sec){
  try{
    if(!(sec>0)||!isFinite(sec))return blob;
    const head=new Uint8Array(await blob.slice(0,4096).arrayBuffer());
    let p=-1;
    for(let i=0;i<head.length-4;i++){if(head[i]===0x15&&head[i+1]===0x49&&head[i+2]===0xA9&&head[i+3]===0x66){p=i;break;}}
    if(p<0)return blob;
    const s0=p+4,first=head[s0];
    let n=1;while(n<=8&&!(first&(0x80>>(n-1))))n++;
    if(n>8)return blob;
    let size=first&(0xFF>>n);
    for(let k=1;k<n;k++)size=size*256+head[s0+k];
    const cs=s0+n,ce=cs+size;
    if(ce>head.length)return blob;
    for(let i=cs;i<ce-1;i++){if(head[i]===0x44&&head[i+1]===0x89)return blob;}
    const add=new Uint8Array(11);
    add[0]=0x44;add[1]=0x89;add[2]=0x88;
    new DataView(add.buffer).setFloat64(3,sec*1000,false);
    const newSize=size+11;
    if(newSize>Math.pow(2,7*n)-2)return blob;
    const sb=new Uint8Array(n);let t=newSize;
    for(let k=n-1;k>=0;k--){sb[k]=t%256;t=Math.floor(t/256);}
    sb[0]|=(0x80>>(n-1));
    return new Blob([head.slice(0,s0),sb,head.slice(cs,ce),add,blob.slice(ce)],{type:blob.type});
  }catch(e){return blob;}
}
// Панель прогресса: нижнее меню в стиле панели автоудаления (kcLayer, kcAction).
// Закрытие по касанию фона отключено, чтобы не прервать сжатие случайно.
// Кнопка «Отменить сжатие», Esc и открытие другой панели останавливают подготовку.
let _vcCur=null;
function _vcStop(){
  const c=_vcCur;if(!c)return;
  c.ui.cancelled=true;
  if(c.ui.failFn)c.ui.failFn(new Error('cancelled'));
}
function _vcStart(name,idx=0,total=1){
  const ui={cancelled:false,failFn:null,aborted:null,progress:null,opened:false,open:null};
  // Панель открывается только когда уже известно, что видео нужно сжимать,
  // поэтому обычные ролики не вызывают мерцания.
  ui.open=()=>{
    if(ui.opened)return;ui.opened=true;
    let c=_vcCur;
    const panel=$('kPanel');
    if(!c||!panel||panel.dataset.vc!=='1'||!panel.isConnected){
      const body=kcLayer('Сжатие видео');
      const cover=$('kPanel');cover.dataset.vc='1';
      cover.onclick=null;
      const shade=cover.querySelector('.autodel-backdrop');if(shade)shade.onclick=null;
      const row=kcEl('div','autodel-opt vc-info');
      const text=kcEl('div','autodel-opt-label vc-text');
      const nameEl=kcEl('div','vc-name'),subEl=kcEl('div','vc-sub');
      text.append(nameEl,subEl);
      const pct=kcEl('span','vc-pct','0%');
      row.append(kcRowIcon('video','autodel-opt-icon'),text,pct);
      const track=kcEl('div','vc-track'),fill=kcEl('i');track.append(fill);
      const wrap=kcEl('div','vc-progress');wrap.append(track);
      body.append(row,wrap,kcEl('div','vc-hint','Не закрывайте приложение: видео уменьшается до 1080p, чтобы оно открылось на любом телефоне.'),kcEl('div','autodel-divider'));
      kcAction(body,'x','Отменить сжатие',()=>_vcStop());
      cover.onDismiss=()=>_vcStop();
      c=_vcCur={els:{nameEl,subEl,pct,fill},ui:null};
    }
    c.ui=ui;
    const {nameEl,subEl,pct,fill}=c.els;
    const prefix=total>1?`Видео ${idx+1} из ${total} · `:'';
    nameEl.textContent=name||'Видео';
    subEl.textContent=prefix+'Подготовка…';
    pct.textContent='0%';fill.style.width='0%';
    hideProgressToast();
    const fmt=t=>{t=Math.max(0,Math.floor(t));return Math.floor(t/60)+':'+String(t%60).padStart(2,'0');};
    ui.progress=(ratio,cur,dur)=>{
      const v=Math.round(Math.min(1,Math.max(0,ratio))*100);
      fill.style.width=v+'%';pct.textContent=v+'%';
      subEl.textContent=prefix+(dur?fmt(cur)+' из '+fmt(dur):'Идёт сжатие…');
    };
    if(ui.cancelled)ui.failFn&&ui.failFn(new Error('cancelled'));
  };
  return ui;
}
function _vcEnd(){
  const cover=$('kPanel');
  _vcCur=null;
  if(!cover||cover.dataset.vc!=='1')return;
  cover.onDismiss=null;cover.classList.remove('open');
  setTimeout(()=>{if(cover.isConnected)cover.remove();},260);
}
// Возвращает {blob,name,type,size,duration,w,h} либо null, если сжатие не нужно или недоступно.
// Бросает Error('cancelled') при отмене и обычную ошибку при сбое кодирования.
async function _compressVideo1080(file,ui){
  const mime=_vcPickMime();
  if(!mime)return null;
  const url=URL.createObjectURL(file);
  let v=null,ac=null,rec=null,wake=null,timer=null,done=false;
  const onVis=()=>{
    if(done||!v||!rec)return;
    try{
      if(document.hidden){v.pause();if(rec.state==='recording')rec.pause();}
      else{if(rec.state==='paused')rec.resume();v.play().catch(()=>{});}
    }catch(e){}
  };
  const cleanup=()=>{
    done=true;clearInterval(timer);
    try{document.removeEventListener('visibilitychange',onVis);}catch(e){}
    try{if(rec&&rec.state!=='inactive')rec.stop();}catch(e){}
    try{if(v){v.pause();v.removeAttribute('src');v.load();v.remove();}}catch(e){}
    try{if(ac)ac.close();}catch(e){}
    try{if(wake)wake.release();}catch(e){}
    try{URL.revokeObjectURL(url);}catch(e){}
  };
  try{
    const meta=await _vcLoadMeta(url);
    if(!meta||!meta.w||!meta.h)return null;
    if(!_vcNeeds(meta.w,meta.h))return null;
    if(ui.open)ui.open();
    const dur=(isFinite(meta.d)&&meta.d>0)?meta.d:0;
    const tg=_vcTarget(meta.w,meta.h);
    wsAudit('video_compress_start',{from:meta.w+'x'+meta.h,to:tg.w+'x'+tg.h,duration:Math.round(dur),mime,size:file.size});

    v=document.createElement('video');
    v.playsInline=true;v.preload='auto';v.muted=false;v.volume=1;
    v.style.cssText='position:fixed;left:-9999px;top:0;width:2px;height:2px;opacity:0;pointer-events:none';
    document.body.appendChild(v);
    v.src=url;
    await new Promise((res,rej)=>{
      const to=setTimeout(()=>rej(new Error('video-load-timeout')),15000);
      v.onloadeddata=()=>{clearTimeout(to);res();};
      v.onerror=()=>{clearTimeout(to);rej(new Error('video-decode'));};
    });

    const cv=document.createElement('canvas');cv.width=tg.w;cv.height=tg.h;
    const ctx=cv.getContext('2d',{alpha:false});
    ctx.drawImage(v,0,0,tg.w,tg.h);
    const stream=cv.captureStream(VIDEO_OUT_FPS);
    // Звук берём через WebAudio и не подключаем к динамику: пользователь ничего не слышит.
    try{
      const AC=window.AudioContext||window.webkitAudioContext;
      if(AC){
        ac=new AC();
        const src=ac.createMediaElementSource(v),dst=ac.createMediaStreamDestination();
        src.connect(dst);
        dst.stream.getAudioTracks().forEach(tr=>stream.addTrack(tr));
        if(ac.resume)ac.resume().catch(()=>{});
      }
    }catch(e){}

    const chunks=[];
    rec=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:VIDEO_OUT_BPS,audioBitsPerSecond:128000});
    rec.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data);};
    const stopped=new Promise(res=>{rec.onstop=res;});
    const failed=new Promise((_,rej)=>{ui.failFn=rej;});
    failed.catch(()=>{});
    if(ui.cancelled)throw new Error('cancelled');
    rec.start(1000);

    const draw=()=>{try{ctx.drawImage(v,0,0,tg.w,tg.h);}catch(e){}};
    const tick=()=>{
      if(done)return;
      draw();
      if(v.requestVideoFrameCallback)v.requestVideoFrameCallback(tick);else requestAnimationFrame(tick);
    };
    tick();

    document.addEventListener('visibilitychange',onVis);
    try{if(navigator.wakeLock)wake=await navigator.wakeLock.request('screen');}catch(e){}

    const ended=new Promise((res,rej)=>{v.onended=res;v.onerror=()=>rej(new Error('video-decode'));});
    await v.play();

    let lastT=-1,lastAdv=Date.now();
    timer=setInterval(()=>{
      if(done)return;
      if(ui.aborted&&ui.aborted()){ui.cancelled=true;ui.failFn(new Error('cancelled'));return;}
      const ct=v.currentTime||0;
      if(ct>lastT+0.05){lastT=ct;lastAdv=Date.now();}
      else if(!document.hidden&&!v.paused&&!v.ended&&Date.now()-lastAdv>15000)ui.failFn(new Error('stalled'));
      const total=dur||(isFinite(v.duration)?v.duration:0);
      if(ui.progress)ui.progress(total?ct/total:0,ct,total);
    },500);

    await Promise.race([ended,failed]);
    await new Promise(r=>setTimeout(r,250));
    draw();
    if(rec.state!=='inactive')rec.stop();
    await stopped;

    const type=mime.split(';')[0];
    let blob=new Blob(chunks,{type});
    if(blob.size<2048)throw new Error('empty-result');
    if(type==='video/webm')blob=await _webmInjectDuration(blob,dur||(isFinite(v.duration)?v.duration:0));
    const ext=type==='video/mp4'?'.mp4':'.webm';
    const base=(file.name||'video').replace(/\.[^.\\/]+$/,'');
    wsAudit('video_compress_done',{type,w:tg.w,h:tg.h,before:file.size,after:blob.size});
    return {blob,name:base+ext,type,size:blob.size,duration:dur,w:tg.w,h:tg.h};
  }finally{cleanup();}
}
window.handleVideoSelect=async e=>{
  const token=_openingToken,pid=activePid;
  _nativePickerOpen=false;
  if(processingFiles)return;
  const files=Array.from(e.target.files);
  if(!files.length)return;
  $('videoInput').value='';
  processingFiles=true;
  setInputsDisabled(true);
  // Индикатор подготовки показываем только если проверка затянулась: для обычных роликов он не мигает.
  let prepTimer=setTimeout(()=>showProcessingToast('Подготовка видео…'),700);
  let warned=false;
  try{
    for(let idx=0;idx<files.length;idx++){
      const f=files[idx];
      if(f.size>MAX_FILE_SIZE){
        toast('Файл слишком большой','err');
        warned=true;
        continue;
      }
      let item={name:f.name,type:f.type,data:null,size:f.size,blob:f,isMedia:false,isVideo:true};
      const ui=_vcStart(f.name,idx,files.length);
      ui.aborted=()=>token!==_openingToken||pid!==activePid;
      {const open0=ui.open;ui.open=()=>{clearTimeout(prepTimer);open0();};}
      try{
        const r=await _compressVideo1080(f,ui);
        if(r)item={...item,name:r.name,type:r.type,size:r.size,blob:r.blob};
      }catch(err){
        if(err&&err.message==='cancelled'){
          if(token!==_openingToken||pid!==activePid)return;
          break;
        }
        wsAudit('video_compress_failed',{error:String(err&&err.message||err),name:f.name,size:f.size});
        toast('Не удалось уменьшить видео — будет отправлен оригинал','warn');
        warned=true;
      }
      if(ui.cancelled)break;
      if(token!==_openingToken||pid!==activePid)return;
      pendingFiles.push(item);
    }
  }finally{
    clearTimeout(prepTimer);
    _vcEnd();
    processingFiles=false;
    setInputsDisabled(false);
    if(!warned)hideProgressToast();
    if(pendingFiles.length)updateFilePreview();
  }
};
window.handleFileSelect=async e=>{
  _nativePickerOpen=false;
  if(processingFiles)return;
  const files=Array.from(e.target.files);
  if(!files.length)return;
  $('fileInput').value='';
  processingFiles=true;
  setInputsDisabled(true);
  showProcessingToast('Обработка файлов…');
  try{
    for(const f of files){
      if(f.size>MAX_FILE_SIZE){
        toast('Файл слишком большой','err');
        continue;
      }
      pendingFiles.push({name:f.name,type:f.type,data:null,size:f.size,blob:f,isMedia:false});
    }
  }finally{
    processingFiles=false;
    setInputsDisabled(false);
    hideProgressToast();
    if(pendingFiles.length)updateFilePreview();
  }
};

// ── SEND ──
// ── SEND ──
// Ждём ответ сервера, пока жив тот же сокет. На медленной сети один чанк может
// уходить десятки секунд, поэтому короткие таймауты здесь недопустимы.
async function _groupRequest(key,packet,timeoutMs=120000){
  const sock=ws;if(!wsUp||!sock||sock.readyState!==WebSocket.OPEN)return null;
  let done=false,res=null;
  const p=_waitStoreAck(key,timeoutMs).then(v=>{done=true;res=v;});
  wsSend(packet);
  while(!done){
    await Promise.race([p,_sleep(500)]);
    if(!done&&(ws!==sock||sock.readyState!==WebSocket.OPEN)){storeAckWaiters.get(key)?.resolve(null);await p;}
  }
  return res;
}
// Размер чанка выбирается один раз на файл и сохраняется в сообщении: при смене
// сети (Wi-Fi → 3G) повторная попытка не должна менять число чанков.
async function _groupStoreBlob(g,m,id,blob){
  const base={epoch:g.groupEpoch,groupId:g.groupId,fileId:id};
  const askStatus=()=>_groupRequest('gs_'+id,{type:'group-file-status',...base},30000);
  let status=await askStatus();if(!status)return false;
  if(status.exists&&status.epoch!==undefined&&status.epoch!==g.groupEpoch&&!status.completed)status={exists:false};
  if(status.exists&&status.completed)return true;
  let chunkSize=m.chunkSize;
  const fits=c=>Math.max(1,Math.ceil(blob.size/c))===status.totalChunks;
  if(status.exists&&!(chunkSize&&fits(chunkSize)))chunkSize=[256,128,64,8].map(k=>k*1024).find(fits);
  if(!chunkSize)chunkSize=getAdaptiveChunkSize();
  const total=Math.max(1,Math.ceil(blob.size/chunkSize));
  m.chunkSize=chunkSize;m.totalChunks=total;
  await upsertMsg(g.groupId,{id:m.id,chunkSize,totalChunks:total});
  const header=await _groupRequest('gh_'+id,{type:'group-store-file-header',...base,msgId:m.id,name:'Файл',mimeType:'application/octet-stream',size:blob.size,totalChunks:total,caption:'',kind:'file',ts:_messageTimeMs(m)});
  if(!header)return false;
  const key=await _groupKeyObj(g),have=new Set(status.receivedChunks||[]);
  // Один ACK на пачку, а не на каждый чанк. Сервер принимает до 8 чанков
  // за запрос; размер пачки ограничиваем по типу сети, чтобы не превысить
  // лимит WebSocket/proxy после AES-GCM и Base64.
  const netType=_netQuality&&_netQuality.type||'4g';
  const batchSize=netType==='edge'||netType==='2g'?1:netType==='3g'?2:3;
  for(let start=0;start<total;start+=batchSize){
    const chunks=[];
    for(let i=start;i<Math.min(total,start+batchSize);i++){
      if(have.has(i))continue;
      const enc=await encData(await blob.slice(i*chunkSize,(i+1)*chunkSize).arrayBuffer(),key);
      chunks.push({index:i,data:arrayBufferToBase64(enc)});
    }
    if(chunks.length)await _waitWsBuffer();
    if(chunks.length&&!await _groupRequest('gc_'+id+'_'+start,{type:'group-store-chunks',...base,chunks}))return false;
  }
  return !!(await _groupRequest('gcomplete_'+id,{type:'group-store-file-complete',...base},30000));
}
async function _sendGroupMessage(text,fileInfo,sticker,pid=activePid,quote=replyTo,fixedId=null,info={},snapshot=null){
  const g=await _groupByPid(pid);if(!g||!_groupMember(g,MY_ID)){toast('Вы не участник группы','err');return null;}
  const id=fixedId||uid(),ts=Date.now(),kind=fileInfo?(fileInfo.isVideoNote?'videoNote':(fileInfo.isMedia||fileInfo.isPhoto)?'media':fileInfo.isVoice?'voice':'file'):'text';
  const m={id,text:text||'',type:'sent',time:new Date(ts).toISOString(),senderId:MY_ID,groupId:g.groupId,groupEpoch:g.groupEpoch,reactions:{},edited:false,delivered:false,_pending:true,sendState:'queued',groupPending:true,kind,replyTo:fileInfo?.replyTo||quote||null};
  if(sticker){m.kind='sticker';m.sticker=sticker;Object.assign(m,info);}
  if(fileInfo){m.caption=text||'';m.name=fileInfo.name||'';m.mime=fileInfo.type||'';m.size=fileInfo.size||fileInfo.blob?.size||0;m.voiceDuration=fileInfo.durSec||fileInfo.duration||0;m.duration=fileInfo.durSec||fileInfo.duration||0;m.waveform=fileInfo.waveform||[];m.albumId=fileInfo.albumId||null;m.albumIndex=Number.isFinite(fileInfo.albumIndex)?fileInfo.albumIndex:null;m.albumTotal=Number.isFinite(fileInfo.albumTotal)?fileInfo.albumTotal:null;m.fileId=id;if(fileInfo.isMedia||fileInfo.isPhoto)m.media={type:fileInfo.type,data:fileInfo.data};else if(fileInfo.isVideoNote)m.videoNote=true;else if(fileInfo.isVoice)m.voice={waveform:m.waveform};}
  if(fileInfo?.blob)await saveBlob(id,fileInfo.blob);else if(fileInfo?.data&&fileInfo.data.startsWith('data:')){try{await saveBlob(id,new Blob([base64ToArrayBuffer(fileInfo.data.split(',')[1])],{type:fileInfo.type}));}catch(e){storageWarning();throw e;}}
  // Групповые вложения хранятся локально до отправки чанков. Без этих
  // ссылок рендер видел только пустое сообщение: голосовое не имело blobId,
  // видео — videoBlobId, а фото/файл — локального blob-представления.
  if(fileInfo?.blob){
    if(kind==='voice')m.voice={waveform:m.waveform,blobId:id};
    else if(kind==='videoNote'){m.videoNote=true;m.videoBlobId=id;m.videoMime=m.mime||fileInfo.type||'video/webm';}
    else if(kind==='media')m.media={type:m.mime||fileInfo.type||'image/jpeg',data:fileInfo.data||'',blobId:id};
    else m.file={name:m.name||'Файл',type:m.mime||fileInfo.type||'application/octet-stream',size:m.size||fileInfo.blob.size,blobId:id};
  }
  await upsertMsg(g.groupId,m,snapshot);await updateChat(_groupPid(g.groupId),{lastMsg:sticker?'Стикер':fileInfo?(kind==='media'?'Фото':kind==='voice'?'Голосовое':kind==='videoNote'?'Видео-кружок':m.name||'Файл'):kcPreview(m.text),lastMsgTime:ts});appendOrReloadMsg(_groupPid(g.groupId),m);
  _groupQueueMessage(g,m,fileInfo).catch(e=>{console.warn('[groups] queue',e);toast('Группа: сообщение будет повторено','warn');});return id;
}
// Несколько файлов группы могут загружаться параллельно. Полная очередь по
// одному файлу делала альбом из 6–10 фото искусственно медленным.
const _groupUploading=new Set();
const _groupUploadWaiters=[];
let _groupUploadActive=0;
async function _withGroupUploadSlot(fn){
  if(_groupUploadActive>=3)await new Promise(resolve=>_groupUploadWaiters.push(resolve));
  _groupUploadActive++;
  try{return await fn();}
  finally{_groupUploadActive--;_groupUploadWaiters.shift()?.();}
}
async function _groupQueueMessage(g,m,fi){
  if(!g.groupKey||g.serverMembershipConfirmed===false)return;
  g={...g};
  kcLater('group:'+g.groupId,15000,()=>_groupFlushPending(g.groupId));
  if(_groupUploading.has(m.id))return;
  if(m.setHash&&(ws?.bufferedAmount>262144||_wsQueue.length>4))return;
  _groupUploading.add(m.id);
  try{
    const blob=fi?.blob||((m.kind&&m.kind!=='text'&&m.kind!=='sticker')?await kcUploadSource(m.id):null);
    let fileId=null;
    if(blob){
      const uploaded=await _withGroupUploadSlot(()=>kcWithUpload(_groupPid(g.groupId),m,()=>_groupStoreBlob(g,m,m.id,blob)));
      if(!uploaded){_groupInflight.delete(m.id);return;}
      fileId=m.fileId=m.id;
    }else if(m.kind&&m.kind!=='text'&&m.kind!=='sticker'){wsAudit('group_missing_error');return;}
    const key=await _groupKeyObj(g),env={type:'group-msg',id:m.id,msgId:m.id,groupId:g.groupId,groupEpoch:g.groupEpoch,senderId:MY_ID,ts:_messageTimeMs(m),text:m.text||'',kind:m.kind||'text',caption:m.caption||'',name:m.name||'',mime:m.mime||'',size:m.size||0,duration:m.duration||0,waveform:m.waveform||[],albumId:m.albumId||null,albumIndex:m.albumIndex,albumTotal:m.albumTotal,totalChunks:m.totalChunks||0,fileId:fileId,replyTo:m.replyTo||null,sticker:m.sticker};
    if(m.sticker)await kcAttachSet(env,m,g.groupId,g);
    if(!fileId||m.videoNote||m.isVideoNote||/voice|note|sticker/i.test(m.kind||''))kcAttachProfile(env,null,g);
    if(!wsUp){toast('Нет связи — сообщение группы в очереди','warn');return;}
    const payload=payloadToB64(await encData(ENC.encode(JSON.stringify(env)),key));
    if(m.sticker&&payload.length>6*1024*1024-2048){await _groupMarkRejected(g.groupId,m.id);toast('Стикерпак слишком большой','warn');return;}
    _groupInflight.set(m.id,Date.now());
    wsSend({type:'group-send-msg',epoch:env.groupEpoch,groupId:g.groupId,msgId:m.id,fileId,payload});
  }finally{_groupUploading.delete(m.id);}
}
// Повтор неотправленного без перезапуска приложения.

async function sendSingleMsg(text,fileInfo=null,existingId=null,forcePid=null,quote=replyTo,fixedId=null){
  _isScrollingUp=false;
  const targetPid=forcePid||activePid;
  if(!targetPid||isContactBlocked(targetPid)||lsGet('bc_blocked_by_'+targetPid,false))return null;
  if(targetPid.startsWith('group:'))return _sendGroupMessage(text,fileInfo,null,targetPid,quote,fixedId);
  if(targetPid===MY_ID){


    const msgId=existingId||fixedId||uid(),ts=Date.now();
    const m={id:msgId,text,type:'sent',time:new Date(ts).toISOString(),reactions:{},edited:false,replyTo:quote||null,delivered:true,forwarded:false};
    if(fileInfo&&fileInfo.isMedia){m.media={type:fileInfo.type,data:fileInfo.data};m.caption=text;}
    else if(fileInfo&&fileInfo.isVideoNote&&fileInfo.blob){
      // В «Избранном» видеокружок тоже должен оставаться видеокружком.
      await saveBlob(msgId,fileInfo.blob);
      m.videoNote=true;m.videoBlobId=msgId;
      m.videoMime=fileInfo.type||'video/webm';m.voiceDuration=fileInfo.durSec||0;
      m.voiceListened=true;
    }
    else if(fileInfo&&fileInfo.blob){
      // Для «Избранного» храним Blob напрямую — без чтения всего файла в память.
      await saveBlob(msgId,fileInfo.blob);
      let probe=null;
      if((fileInfo.type||'').startsWith('video/'))probe=await probeVideoBlob(fileInfo.blob);
      m.file={name:fileInfo.name,type:fileInfo.type,size:fileInfo.size,blobId:msgId,
        width:probe&&probe.w||undefined,height:probe&&probe.h||undefined,
        poster:probe&&probe.poster||undefined,duration:probe&&probe.d||undefined};
    }else if(fileInfo){
      const data=fileInfo.data;
      if(data&&data.length>100000){
        try{
          const buf=base64ToArrayBuffer(data.replace(/^data:[^,]+,/,''));
          await saveBlob(msgId+'_file',buf);
          m.file={name:fileInfo.name,type:fileInfo.type,size:fileInfo.size,blobId:msgId+'_file'};
        }catch(e){m.file={name:fileInfo.name,type:fileInfo.type,size:fileInfo.size,data};}
      }else{
        m.file={name:fileInfo.name,type:fileInfo.type,size:fileInfo.size,data};
      }
    }
    await upsertMsg(MY_ID,m);
    const lp=fileInfo&&!fileInfo.isMedia?`${fileInfo.name}`:fileInfo&&fileInfo.isMedia?'Фото':kcPreview(text);
    await updateChat(MY_ID,{lastMsg:lp,lastMsgTime:ts});
    // Для видеокружочка сразу передаём ObjectURL в рендер. В IndexedDB
    // остаётся только blobId, поэтому временный URL не записывается в историю.
    const localRenderMsg=(fileInfo&&fileInfo.isVideoNote&&fileInfo.blob)
      ? {...m,videoData:URL.createObjectURL(fileInfo.blob),_previewURL:true}
      : m;
    appendOrReloadMsg(MY_ID,localRenderMsg);
    return msgId;
  }

  const msgId=existingId||fixedId||uid(),ts=Date.now();


  // Ключ нужен до постановки в очередь — иначе сообщение нечем зашифровать.
  await _vaultReady;if(K.queueLocked)throw Error('queue unavailable');try{await ensureKey(targetPid);}catch(e){return null;}

  // Для видео сразу узнаём размеры/постер, чтобы карточка не «прыгала» в размере.
  let probe=null;
  if(fileInfo&&fileInfo.blob&&!fileInfo.isMedia&&(fileInfo.type||'').startsWith('video/')){
    probe=await probeVideoBlob(fileInfo.blob);
  }

  if(fileInfo?.blob&&!fileInfo.isMedia)await saveBlob(msgId,fileInfo.blob);
  if(fileInfo?.isMedia){
    const data=fileInfo.media?.data||fileInfo.data;
    if(!data)throw Error('missing media');
    await saveBlob(msgId+'_media',new Blob([base64ToArrayBuffer(data.split(',')[1])],{type:fileInfo.type||'image/jpeg'}));
  }
  if(!existingId){
    const m={id:msgId,text,type:'sent',time:new Date(ts).toISOString(),reactions:{},edited:false,
      replyTo:quote||null,delivered:false,forwarded:false,_pending:true,sendState:'queued'};
    if(fileInfo&&fileInfo.isMedia){
      m.media=fileInfo.media||{type:fileInfo.type,data:fileInfo.data};
      m.caption=text;
      if(fileInfo.albumId){m.albumId=fileInfo.albumId;m.albumIndex=fileInfo.albumIndex;m.albumTotal=fileInfo.albumTotal;}
    }else if(fileInfo&&fileInfo.isVideoNote){
      m.videoNote=true;
      m.videoBlobId=msgId;
      m.videoMime=fileInfo.type||'video/webm';
      m.voiceDuration=fileInfo.durSec||0;
      m.voiceListened=false;
      m.uploading=true;
      m._pending=false; // у кружка свой спиннер загрузки, часики не нужны
    }else if(fileInfo){
      m.uploading=true;
      m._pending=false; // у файла свой спиннер загрузки
      m.file={name:fileInfo.name,type:fileInfo.type,size:fileInfo.size,blobId:msgId,
        width:probe&&probe.w||undefined,height:probe&&probe.h||undefined,
        poster:probe&&probe.poster||undefined,
        duration:probe&&probe.d||fileInfo.durSec||undefined};
    }
    await upsertMsg(targetPid,m);
    await updateChat(targetPid,{lastMsg:fileInfo&&!fileInfo.isMedia?fileInfo.name:fileInfo&&fileInfo.isMedia?'Фото':kcPreview(text),lastMsgTime:ts});
    // Не ждём завершения upload: отправитель должен видеть своё превью
    // сразу. URL живёт только в объекте рендера, а сам файл уже сохранён
    // отдельно в IndexedDB через msgId.
    const localRenderMsg=(fileInfo&&fileInfo.isVideoNote&&fileInfo.blob)
      ? {...m,videoData:URL.createObjectURL(fileInfo.blob),_previewURL:true}
      : (fileInfo&&fileInfo.isPhoto&&fileInfo.blob)
        ? {...m,file:{...m.file,data:URL.createObjectURL(fileInfo.blob)},_previewURL:true}
        : m;
    appendOrReloadMsg(targetPid,localRenderMsg);
  }

  // Долговечная очередь: запись попадает в localStorage ДО отправки.
  // Из очереди она исчезнет только после подтверждения сервером
  // (msg-accepted) или проверенной загрузки файла.
  try{
    if(fileInfo&&fileInfo.isMedia){
      const mediaData=(fileInfo.media&&fileInfo.media.data)||fileInfo.data||'';
      if(mediaData){
        const b64=mediaData.replace(/^data:[^,]+,/,'');

        _outboxPush({type:'media',peerId:targetPid,msgId,text,ts,replyTo:quote||null,
          caption:text,mediaType:fileInfo.type||'image/jpeg',mediaBlobId:msgId+'_media',
          albumId:fileInfo.albumId||null,albumIndex:Number.isFinite(fileInfo.albumIndex)?fileInfo.albumIndex:null,albumTotal:Number.isFinite(fileInfo.albumTotal)?fileInfo.albumTotal:null,
          nextTry:0,attempts:0});
      }else{
        _outboxPush({type:'msg',peerId:targetPid,msgId,text,ts,replyTo:quote||null,nextTry:0,attempts:0});
      }
    }else if(fileInfo&&fileInfo.blob){

      let thumb='';
      try{thumb=await generateThumb(fileInfo);}catch(e){}
      _outboxPush({type:fileInfo.isVideoNote?'video_note':'file',peerId:targetPid,msgId,fileBlobId:msgId,
        photo:!!fileInfo.isPhoto,
        fileInfo:{name:fileInfo.name,type:fileInfo.type,size:fileInfo.size,isVideoNote:!!fileInfo.isVideoNote,isPhoto:!!fileInfo.isPhoto},
        text:text||'',caption:text||'',replyTo:quote||fileInfo.replyTo||null,ts,thumb,
        videoNote:!!fileInfo.isVideoNote,duration:fileInfo.durSec||0,
        nextTry:0,attempts:0});
      _fileSentToPeer.set(msgId,targetPid);
      try{const _sftp=lsGet('_fileSentToPeer',{});_sftp[msgId]=targetPid;lsSet('_fileSentToPeer',_sftp);}catch(e){}
    }else{
      _outboxPush({type:'msg',peerId:targetPid,msgId,text,ts,replyTo:quote||null,nextTry:0,attempts:0});
    }
  }catch(e){
    storageWarning();throw e;

  }

  // Часики — только для офлайн-очереди (как в 1.1.0). Онлайн-сообщение
  // сразу показывает одну галочку, а подтверждение сервера идёт фоном.
  if(!wsUp)_markMsgPending(targetPid,msgId);
  try{await kcQueueSaved();}catch(e){
    _outboxPatch(msgId,{blocked:'storage'});await kcFail({peerId:targetPid,msgId},'storage');
    throw e;
  }
  if(wsUp)_outboxDrainSoon();return msgId;
}

async function sendMsg(){
  const pid=activePid,inp=$('messageInput'),raw=inp.value,text=raw.trim(),quote=replyTo;
  if(!pid||processingFiles||queueInProgress||K.busy.has(pid)||(!pendingFiles.length&&!text))return;
  if(editId){await commitEdit(text);return;}
  K.busy.add(pid);
  try{
    clearTimeout(window._tyd);if(wsUp)sendTyping(false).catch(()=>{});
    _vib('impactLight');
    if(pendingFiles.length){
      const batch=pendingFiles.slice();
      const done=await processSendQueue(text,batch,pid,quote);
      if(activePid===pid){
        pendingFiles=pendingFiles.filter(f=>!batch.slice(0,done).includes(f));
        if(!pendingFiles.length)clearMediaPreview();else updateFilePreview();
      }
      if(done!==batch.length)return;
    }else if(!await sendSingleMsg(text,null,null,pid,quote))return;
    if(activePid===pid&&inp.value===raw&&!editId){inp.value='';inp.style.height='';kcDraft(pid);}
    else if(lsGet('k7.draft.'+pid,'')===raw)lsDel('k7.draft.'+pid);
    if(activePid===pid&&quote===replyTo)cancelReply();
  }catch(e){storageWarning();console.warn('send',e);}
  finally{K.busy.delete(pid);}
}


// ОПТИМИЗАЦИЯ 11: processSendQueue — обработка offline
async function processSendQueue(caption,sendQueue,pid,quote){
  if(queueInProgress)return 0;let sent=0;try{
  queueInProgress=true;setInputsDisabled(true);
  const total=sendQueue.length;
  const photoCount=sendQueue.filter(f=>f&&f.isPhoto).length;
  // Telegram-style: one album contains no more than 10 photos.
  // A larger selection is split into consecutive albums (10 + remainder).
  const albumIds=new Map();
  for(let batch=0;batch<Math.ceil(photoCount/10);batch++){
    albumIds.set(batch,photoCount>1
      ? `album_${Date.now()}_${batch}_${Math.random().toString(36).slice(2,8)}`
      : null);
  }
  let photoOrdinal=0;
  for(let i=0;i<total;i++){
    const original=sendQueue[i];
    let fi=original;
    if(original&&original.isPhoto&&photoCount>1){
      const batch=Math.floor(photoOrdinal/10);
      const batchStart=batch*10;
      const batchTotal=Math.min(10,photoCount-batchStart);
      fi={...original,
        albumId:albumIds.get(batch),
        albumIndex:photoOrdinal-batchStart,
        albumTotal:batchTotal};
      photoOrdinal++;
    }
    if(!await sendSingleMsg(caption,fi,null,pid,quote))break;
    sent++;
  }
  }catch(e){storageWarning();}finally{queueInProgress=false;setInputsDisabled(false);hideProgressToast();}
  return sent;
}


$('sendBtn').addEventListener('click',e=>{if($('kPanel')||K.held||performance.now()<(K.noSendUntil||0)){e.preventDefault();return;}sendMsg().catch(console.warn);});
$('messageInput').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();sendMsg().catch(console.warn);}});
$('messageInput').addEventListener('input',function(){
  const pid=activePid;clearTimeout(K.draftTimer);
  K.draftTimer=setTimeout(()=>kcDraft(pid),230);
  this.style.height='auto';this.style.height=Math.min(this.scrollHeight,120)+'px';
  // ИСПРАВЛЕНИЕ: таймаут сброса typing уменьшен до 5с (было 30с).
  // Если пользователь перестал печатать — через 5с статус сбросится автоматически.
  if(activePid&&wsUp&&(keyCache[activePid]||String(activePid).startsWith('group:'))){sendTyping(true);clearTimeout(window._tyd);window._tyd=setTimeout(()=>sendTyping(false),5000);}
});
async function sendTyping(isTyping){
  const pid=activePid;if(!pid||pid===MY_ID)return;
  if(kcTransferStatus(pid))return;
  if(isTyping&&K.typingPid===pid&&Date.now()-K.typingTs<2500)return;
  K.typingPid=isTyping?pid:null;K.typingTs=Date.now();
  if(String(activePid).startsWith('group:'))return _sendGroupActivity(activePid,isTyping?'typing':null);const key=keyCache[activePid];if(!key||!wsUp)return;try{const enc=await encData(ENC.encode(JSON.stringify({type:'typing',isTyping,ts:Date.now()})),key);wsSend({type:'send-msg',target:pid,msgId:uid(),payload:payloadToB64(enc),ephemeral:true});}catch(e){}}

let _typTmr=null;
function handleTyping(isTyping){
  clearTimeout(_typTmr);
  if(isTyping){
    startPeerActivity('typing');
    // ИСПРАВЛЕНИЕ: таймаут автосброса = 6с (на 1с больше чем таймаут отправки stop = 5с).
    // Если stop-сигнал не пришёл (напр. разрыв сети) — статус сбросится автоматически через 6с.
    clearTimeout(_activityClearTimer);
    _activityClearTimer=setTimeout(()=>{stopPeerActivity();updateBar();},6000);
  }else{stopPeerActivity();updateBar();}
}

// ── REACTIONS ──
async function toggleReaction(msgId,emoji){
  const pid=activePid;
  if(!await kcActionAllowed(pid,'message'))return;
  let limitReached=false,resultReactions=null,notFound=false;
  await withChatLock(pid,async()=>{
    const m=await kcOne(pid,msgId);
    if(!m){notFound=true;return;}
    if(!m.reactions)m.reactions={};
    const cur=Object.keys(m.reactions).filter(k=>m.reactions[k].includes(MY_ID)).length;
    if(cur>=MAX_REACTIONS_PER_MSG&&!m.reactions[emoji]?.includes(MY_ID)){limitReached=true;return;}
    if(!m.reactions[emoji])m.reactions[emoji]=[];
    const idx=m.reactions[emoji].indexOf(MY_ID);
    if(idx===-1)m.reactions[emoji].push(MY_ID);else m.reactions[emoji].splice(idx,1);
    if(!m.reactions[emoji].length)delete m.reactions[emoji];
    await kcChange(pid,[msgId],x=>{x.reactions=m.reactions;return true;});
    resultReactions=m.reactions;
  });
  if(notFound)return;
  if(limitReached){toast(`Нельзя поставить больше ${MAX_REACTIONS_PER_MSG} реакций`,'warn');return;}
  _vib('tick');
  reRenderReactions(document.querySelector(`.msg-row[data-msgid="${msgId}"]`),resultReactions,msgId);
  if(await _groupCtl(pid,{type:'reaction',msgId,emoji,on:!!resultReactions[emoji]?.includes(MY_ID)}))return;
  if(pid===MY_ID)return;
  const key=keyCache[pid];if(!key)return;
  const wire=uid(),enc=await kcDirect.seal(pid,wire,{type:'reaction',msgId,emoji,ts:Date.now()},key);
  wsSend({type:'send-msg',target:pid,msgId:wire,payload:payloadToB64(enc),silentPush:true});
}
async function _groupCtl(pid,ctl){
  const g=await _groupByPid(pid);if(!g)return false;
  if(!wsUp){toast('Нет связи: участники не увидят это действие','warn');return true;}
  const id='ctl_'+uid(),env={type:'group-msg',groupEpoch:g.groupEpoch,kind:'ctl',id,msgId:id,groupId:g.groupId,senderId:MY_ID,ts:Date.now(),ctl};
  wsSend({type:'group-send-msg',epoch:env.groupEpoch,groupId:g.groupId,msgId:id,fileId:null,payload:payloadToB64(await encData(ENC.encode(JSON.stringify(env)),await _groupKeyObj(g)))});
  return true;
}
async function handleInReaction(from,msgId,emoji,who=from,on){await withChatLock(from,async()=>{const m=await kcOne(from,msgId);if(!m)return;if(!m.reactions)m.reactions={};if(!m.reactions[emoji])m.reactions[emoji]=[];const idx=m.reactions[emoji].indexOf(who);if(idx===-1){if(on!==false)m.reactions[emoji].push(who);}else if(on!==true)m.reactions[emoji].splice(idx,1);if(!m.reactions[emoji].length)delete m.reactions[emoji];await kcChange(from,[msgId],x=>{Object.assign(x,m);return true;});});if(String(activePid).replace(/^group:/,'')===from){const m=await kcOne(from,msgId);if(m)reRenderReactions(document.querySelector(`.msg-row[data-msgid="${msgId}"]`),m.reactions,msgId);}}
function reRenderReactions(row,reactions,msgId){if(!row)return;const os=row.querySelector('.reactions-strip');if(os)os.remove();if(!reactions||!Object.keys(reactions).some(k=>reactions[k].length>0))return;const strip=document.createElement('div');strip.className='reactions-strip';Object.entries(reactions).filter(([,v])=>v.length>0).forEach(([em,users])=>{const chip=document.createElement('div');chip.className='reaction-chip'+(users.includes(MY_ID)?' mine':'');chip.innerHTML=String(activePid).startsWith('group:')?em+users.slice(0,3).map(id=>`<span class="rc-av">${avatarMarkup(_memberProfile(id).avatar)}</span>`).join('')+(users.length>3?`<span class="rc-count">+${users.length-3}</span>`:''):`${em}<span class="rc-count">${users.length}</span>`;chip.onclick=e=>{e.stopPropagation();toggleReaction(msgId,em);};strip.appendChild(chip);});row.appendChild(strip);}

// ── EDIT ──
let editId=null;
async function startEdit(msgId){const m=await kcOne(activePid,msgId);if(!m||m.sticker||m.media||m.voice||m.file||m.fileAvailable)return;editId=msgId;$('editBar').classList.add('visible');$('editBarPreview').textContent=m.text;const inp=$('messageInput');inp.value=m.text;inp.focus();inp.style.height='auto';inp.style.height=Math.min(inp.scrollHeight,120)+'px';$('sendBtn').innerHTML='<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M20 6 9 17l-5-5" /> </svg>';}
window.cancelEdit=()=>{editId=null;$('editBar').classList.remove('visible');$('messageInput').value='';$('messageInput').style.height='';$('sendBtn').innerHTML='<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M3.714 3.048a.498.498 0 0 0-.683.627l2.843 7.627a2 2 0 0 1 0 1.396l-2.842 7.627a.498.498 0 0 0 .682.627l18-8.5a.5.5 0 0 0 0-.904z" /> <path d="M6 12h16" /> </svg>';};
async function commitEdit(newText){const target=activePid;if(!await kcActionAllowed(target,'message')||activePid!==target)return;await withChatLock(activePid,async()=>{const m=await kcOne(activePid,editId);if(!m)return;m.text=newText;m.edited=true;m.editedTs=Date.now();await kcChange(activePid,[editId],x=>{Object.assign(x,m);return true;});});const row=document.querySelector(`.msg-row[data-msgid="${editId}"]`);if(row){const bt=row.querySelector('.bubble-text');if(bt){bt.innerHTML=formatText(newText);if(!bt.querySelector('.msg-edited')){const ed=document.createElement('span');ed.className='msg-edited';ed.textContent=' ред.';bt.appendChild(ed);}}}await updateChat(activePid,{lastMsg:newText,lastMsgTime:Date.now()});if(!(await _groupCtl(activePid,{type:'edit',msgId:editId,newText,ts:Date.now()}))&&activePid!==MY_ID){const key=keyCache[activePid];if(key){const pid=activePid,wire=uid(),enc=await kcDirect.seal(pid,wire,{type:'edit',msgId:editId,newText,ts:Date.now()},key);wsSend({type:'send-msg',target:pid,msgId:wire,payload:payloadToB64(enc),silentPush:true});}}cancelEdit();}
async function handleInEdit(from,msgId,newText,ts){await withChatLock(from,async()=>{const m=await kcOne(from,msgId);if(!m)return;m.text=newText;m.edited=true;m.editedTs=ts||Date.now();await kcChange(from,[msgId],x=>{Object.assign(x,m);return true;});});if(String(activePid).replace(/^group:/,'')===from){const row=document.querySelector(`.msg-row[data-msgid="${msgId}"]`);if(row){const bt=row.querySelector('.bubble-text');if(bt){bt.innerHTML=formatText(newText);if(!bt.querySelector('.msg-edited')){const ed=document.createElement('span');ed.className='msg-edited';ed.textContent=' ред.';bt.appendChild(ed);}}}}}

// ── DELETE ──
async function _askDelete(msgId,done){
  const m=await kcOne(activePid,msgId);if(!m)return;
  const g=await _groupByPid(activePid);
  const canAll=g?(m.type==='sent'||_groupCanAdmin(g)):activePid!==MY_ID;
  const o=document.createElement('div');o.className='modal-overlay open del-dialog';
  o.innerHTML=`<div class="modal"><div class="modal-title">Удалить сообщение?</div>${canAll?'<button class="btn del-all" data-f="1">Удалить у всех</button>':''}<button class="btn btn-ghost" data-f="0">Удалить у меня</button><button class="btn btn-ghost" data-f="">Отмена</button></div>`;
  o.onclick=e=>{const f=e.target.dataset.f;if(e.target!==o&&f===undefined)return;
    if(f==='1'&&(g||activePid!==MY_ID)&&!wsUp){toast('Нет связи с сервером','err');return;}
    o.remove();if(f)done(f==='1');};
  document.body.appendChild(o);
}
async function _groupDeleteForAll(g,ids){
  const key=await _groupKeyObj(g),id='del_'+uid();
  const env={type:'group-msg',groupEpoch:g.groupEpoch,kind:'delete',id,msgId:id,groupId:g.groupId,senderId:MY_ID,ts:Date.now(),deleteIds:ids};
  wsSend({type:'group-send-msg',epoch:env.groupEpoch,groupId:g.groupId,msgId:id,fileId:null,payload:payloadToB64(await encData(ENC.encode(JSON.stringify(env)),key))});
}
function deleteMsg(msgId){
  _askDelete(msgId,async forAll=>{
      let deletedIds=[],deletedAlbumId=null;
      let remaining=[];
      await withChatLock(activePid,async()=>{
        const msgs=await loadMsgs(activePid);
        const target=msgs.find(m=>m.id===msgId);
        if(!target)return;
        const albumId=target.albumId||null;
        deletedAlbumId=albumId;
        const doomed=msgs.filter(m=>m.id===msgId||(albumId&&m.albumId===albumId));
        deletedIds=doomed.map(m=>m.id);
        for(const m of doomed){
          if(m.media?.blobId)deleteBlob(m.media.blobId);
          if(m.voice?.blobId)deleteBlob(m.voice.blobId);
          if(m.file?.blobId)deleteBlob(m.file.blobId);
        }
        remaining=msgs.filter(m=>!deletedIds.includes(m.id));
        await saveMsgs(activePid,remaining);
      });
      _removeMsgRows(deletedIds.length?deletedIds:[msgId],deletedAlbumId);
      const last=remaining[remaining.length-1];
      await updateChat(activePid,{lastMsg:last?.text||(last?.voice?'Голосовое':last?.media?'Фото':last?.file?`${last.file.name}`:''),lastMsgTime:last?.time?new Date(last.time).getTime():null});
      const g=await _groupByPid(activePid);
      if(g){if(forAll&&deletedIds.length)await _groupDeleteForAll(g,deletedIds);return;}
      if(forAll&&activePid!==MY_ID&&deletedIds.length){
        const key=keyCache[activePid];
        if(key){const enc=await encData(ENC.encode(JSON.stringify({type:'delete',msgId,albumId:deletedAlbumId,ts:Date.now()})),key);wsSend({type:'send-msg',target:activePid,msgId:uid(),payload:payloadToB64(enc),silentPush:true});}
      }
    });
}
async function handleInDelete(from,msgId){
  let albumId=null,doomedIds=[];
  await withChatLock(from,async()=>{
    const msgs=await loadMsgs(from);
    const target=msgs.find(m=>m.id===msgId);
    if(!target)return;
    albumId=target.albumId||null;
    const doomed=msgs.filter(m=>m.id===msgId||(albumId&&m.albumId===albumId));
    doomedIds=doomed.map(m=>m.id);
    for(const m of doomed){
      if(m.media?.blobId)deleteBlob(m.media.blobId);
      if(m.voice?.blobId)deleteBlob(m.voice.blobId);
      if(m.file?.blobId)deleteBlob(m.file.blobId);
    }
    await saveMsgs(from,msgs.filter(m=>!doomed.includes(m)));
  });
  if(activePid===from)_removeMsgRows([msgId,...doomedIds],albumId);
}

// ══════════════════════════════════════════════════════
// ── АВТОУДАЛЕНИЕ СООБЩЕНИЙ (Telegram-стиль) ──
// ══════════════════════════════════════════════════════
// Хранение: localStorage bc_autodel_<peerId> → {ttl: ms|null, setBy: peerId, setAt: ts}
// TTL вариантов: null = выкл, 86400000 = 1 день, 604800000 = 7 дней, 2592000000 = 1 мес

const AUTODEL_QUICK_OPTIONS=[
  {key:'off',icon:'<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <line x1=\"10\" x2=\"14\" y1=\"2\" y2=\"2\" /> <line x1=\"12\" x2=\"15\" y1=\"14\" y2=\"11\" /> <circle cx=\"12\" cy=\"14\" r=\"8\" /> </svg>',label:'Выключить',ttl:null},
  {key:'1d', icon:'<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 6v6l4 2\" /> </svg>',label:'1 день',   ttl:86400000},
  {key:'7d', icon:'<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M8 2v4\" /> <path d=\"M16 2v4\" /> <rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\" /> <path d=\"M3 10h18\" /> <path d=\"M8 14h.01\" /> <path d=\"M12 14h.01\" /> <path d=\"M16 14h.01\" /> <path d=\"M8 18h.01\" /> <path d=\"M12 18h.01\" /> <path d=\"M16 18h.01\" /> </svg>',label:'7 дней',   ttl:604800000},
  {key:'1mo',icon:'<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M8 2v4\" /> <path d=\"M16 2v4\" /> <rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\" /> <path d=\"M3 10h18\" /> <path d=\"M8 14h.01\" /> <path d=\"M12 14h.01\" /> <path d=\"M16 14h.01\" /> <path d=\"M8 18h.01\" /> <path d=\"M12 18h.01\" /> <path d=\"M16 18h.01\" /> </svg>',label:'1 месяц',  ttl:2592000000},
];

// Полный список для кастомного пикера "Автоудаление через..." (Telegram-стиль)
const _DAY=86400000;
const AUTODEL_CUSTOM_OPTIONS=[
  {key:'none', label:'Нет',       ttl:null},
  {key:'1d',   label:'1 день',    ttl:1*_DAY},
  {key:'2d',   label:'2 дня',     ttl:2*_DAY},
  {key:'3d',   label:'3 дня',     ttl:3*_DAY},
  {key:'4d',   label:'4 дня',     ttl:4*_DAY},
  {key:'5d',   label:'5 дней',    ttl:5*_DAY},
  {key:'6d',   label:'6 дней',    ttl:6*_DAY},
  {key:'1w',   label:'1 нед.',    ttl:7*_DAY},
  {key:'2w',   label:'2 нед.',    ttl:14*_DAY},
  {key:'3w',   label:'3 нед.',    ttl:21*_DAY},
  {key:'1mo',  label:'1 месяц',   ttl:30*_DAY},
  {key:'2mo',  label:'2 месяца',  ttl:60*_DAY},
  {key:'3mo',  label:'3 месяца',  ttl:90*_DAY},
  {key:'4mo',  label:'4 месяца',  ttl:120*_DAY},
  {key:'5mo',  label:'5 месяцев', ttl:150*_DAY},
  {key:'6mo',  label:'6 месяцев', ttl:180*_DAY},
  {key:'1y',   label:'1 год',     ttl:365*_DAY},
];

function _autoDelKey(pid){return`bc_autodel_${pid}`;}

function getAutoDelState(pid){
  return lsGet(_autoDelKey(pid),{ttl:null,key:'off',setBy:null,setAt:0});
}

// Определяем "ключ" варианта по ttl (для обратной совместимости со старыми
// сохранёнными состояниями, где поля key ещё не было)
function _keyForTtl(ttl){
  if(!ttl)return'off';
  const q=AUTODEL_QUICK_OPTIONS.find(o=>o.ttl===ttl);
  if(q)return q.key;
  const c=AUTODEL_CUSTOM_OPTIONS.find(o=>o.ttl===ttl);
  if(c)return c.key;
  return'off';
}

// Возвращаем подпись варианта. key имеет приоритет (различает дубликаты
// ttl, напр. "7 дней" из быстрого меню и "1 нед." из кастомного пикера —
// оба ttl=604800000, но разные подписи)
function _autoDelLabel(ttl,key){
  if(!ttl)return null;
  if(key){
    const c=AUTODEL_CUSTOM_OPTIONS.find(o=>o.key===key&&o.ttl===ttl);
    if(c)return c.label;
    const q=AUTODEL_QUICK_OPTIONS.find(o=>o.key===key&&o.ttl===ttl);
    if(q)return q.label;
  }
  const q2=AUTODEL_QUICK_OPTIONS.find(o=>o.ttl===ttl);
  if(q2)return q2.label;
  const c2=AUTODEL_CUSTOM_OPTIONS.find(o=>o.ttl===ttl);
  return c2?c2.label:null;
}

// Строим системное сообщение в DOM
function buildSysMsg(text){
  const wrap=document.createElement('div');
  wrap.className='sys-msg';
  const pill=document.createElement('div');
  pill.className='sys-msg-pill';
  pill.textContent=text;
  wrap.appendChild(pill);
  return wrap;
}

// Добавляем системное сообщение в чат и сохраняем в историю
async function _insertSysMsg(pid, text){
  // Сохраняем в историю как служебный тип
  const sysRecord={
    id:uid(),
    type:'system',
    text,
    time:new Date().toISOString()
  };
  await upsertMsg(pid, sysRecord);
  // Если чат открыт — показываем сразу
  if(activePid===pid){
    const area=$('messagesArea');
    if(area){
      const el=buildSysMsg(text);
      area.appendChild(el);
      area.scrollTop=area.scrollHeight;
    }
  }
}

// Обновляем кнопку в шапке
function _updateAutoDelBtn(pid){
  const btn=$('autoDelBtn');
  if(!btn)return;
  const st=getAutoDelState(pid||activePid);
  const stKey=st.key||_keyForTtl(st.ttl);
  btn.classList.toggle('autodel-active',!!st.ttl);
  btn.title=st.ttl?`Автоудаление: ${_autoDelLabel(st.ttl,stKey)}`:'Автоудаление сообщений';
}

// Открыть шторку выбора времени
window.openAutoDelSheet=function(){
  if(!activePid)return;
  const st=getAutoDelState(activePid);
  const stKey=st.key||_keyForTtl(st.ttl);
  const sheet=$('autoDelSheet');
  const opts=$('autoDelOptions');
  if(!sheet||!opts)return;
  opts.innerHTML='';

  // Если включён вариант не из быстрых 4 (выбран через "⚙️ Настроить") —
  // показываем его отдельной строкой ВВЕРХУ списка с галочкой (как в Telegram)
  const isCustomSelected = !!st.ttl && !AUTODEL_QUICK_OPTIONS.some(o=>o.key===stKey);
  if(isCustomSelected){
    const customLabel=_autoDelLabel(st.ttl,stKey)||'';
    const div=document.createElement('div');
    div.className='autodel-opt selected';
    div.innerHTML=`<span class="autodel-opt-icon"><svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <line x1="10" x2="14" y1="2" y2="2" /> <line x1="12" x2="15" y1="14" y2="11" /> <circle cx="12" cy="14" r="8" /> </svg></span><span class="autodel-opt-label">${customLabel}</span><span class="autodel-opt-check"><svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M20 6 9 17l-5-5" /> </svg></span>`;
    div.onclick=()=>{closeAutoDelSheet();};
    opts.appendChild(div);
    const div0=document.createElement('div');
    div0.className='autodel-divider';
    opts.appendChild(div0);
  }

  AUTODEL_QUICK_OPTIONS.forEach((opt,i)=>{
    const isSelected = !isCustomSelected && opt.key===stKey;
    const div=document.createElement('div');
    div.className='autodel-opt'+(isSelected?' selected':'');
    div.innerHTML=`<span class="autodel-opt-icon">${opt.icon}</span><span class="autodel-opt-label">${opt.label}</span><span class="autodel-opt-check"><svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M20 6 9 17l-5-5" /> </svg></span>`;
    div.onclick=()=>{closeAutoDelSheet();_applyAutoDelChoice(opt.ttl,opt.key);};
    opts.appendChild(div);
    if(i===0){
      const div2=document.createElement('div');
      div2.className='autodel-divider';
      opts.appendChild(div2);
    }
  });

  // Разделитель + кнопка "⚙️ Настроить" — открывает кастомный пикер
  const div3=document.createElement('div');
  div3.className='autodel-divider';
  opts.appendChild(div3);

  const gear=document.createElement('div');
  gear.className='autodel-opt autodel-opt-gear';
  gear.innerHTML=`<span class="autodel-opt-icon"><svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" /> <circle cx="12" cy="12" r="3" /> </svg></span><span class="autodel-opt-label">Настроить</span>`;
  gear.onclick=()=>{
    closeAutoDelSheet();
    setTimeout(()=>openAutoDelCustomSheet(),260);
  };
  opts.appendChild(gear);

  const titleEl=$('autoDelTitle');
  if(titleEl){
    const lbl=_autoDelLabel(st.ttl,stKey);
    titleEl.innerHTML=lbl
      ?`<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <line x1="10" x2="14" y1="2" y2="2" /> <line x1="12" x2="15" y1="14" y2="11" /> <circle cx="12" cy="14" r="8" /> </svg> АВТОУДАЛЕНИЕ · ${lbl.toUpperCase()}`
      :'<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <line x1=\"10\" x2=\"14\" y1=\"2\" y2=\"2\" /> <line x1=\"12\" x2=\"15\" y1=\"14\" y2=\"11\" /> <circle cx=\"12\" cy=\"14\" r=\"8\" /> </svg> АВТОУДАЛЕНИЕ СООБЩЕНИЙ';
  }

  sheet.classList.add('open');
};

window.closeAutoDelSheet=function(){
  const sheet=$('autoDelSheet');
  if(sheet)sheet.classList.remove('open');
};

// ── КАСТОМНЫЙ ПИКЕР "Автоудаление через..." (Telegram-стиль) ─────────────────
const AUTODEL_ROW_H=44; // высота одной строки пикера (синхронизирована с CSS)
let _autoDelPickerIdx=0;

window.openAutoDelCustomSheet=function(){
  if(!activePid)return;
  const sheet=$('autoDelCustomSheet');
  const scroll=$('autoDelPickerScroll');
  if(!sheet||!scroll)return;

  const st=getAutoDelState(activePid);
  const stKey=st.key||_keyForTtl(st.ttl);

  // Находим индекс текущего варианта в полном списке
  let initIdx=AUTODEL_CUSTOM_OPTIONS.findIndex(o=>o.key===stKey);
  if(initIdx<0)initIdx=AUTODEL_CUSTOM_OPTIONS.findIndex(o=>o.ttl===st.ttl);
  if(initIdx<0)initIdx=0;

  // Строим строки пикера
  scroll.innerHTML='';
  const padTop=document.createElement('div');padTop.className='autodel-picker-pad';
  scroll.appendChild(padTop);
  AUTODEL_CUSTOM_OPTIONS.forEach((opt,i)=>{
    const row=document.createElement('div');
    row.className='autodel-picker-row'+(i===initIdx?' center':'');
    row.textContent=opt.label;
    row.dataset.idx=i;
    row.onclick=()=>{_autoDelPickerScrollTo(i,true);};
    scroll.appendChild(row);
  });
  const padBot=document.createElement('div');padBot.className='autodel-picker-pad';
  scroll.appendChild(padBot);

  _autoDelPickerIdx=initIdx;
  _updateAutoDelCustomBtn(initIdx);
  _initAutoDelPickerScroll();

  // Кнопка снизу — применяет выбранный вариант (привязываем один раз)
  const btn=$('autoDelCustomBtn');
  if(btn&&!btn._bound){
    btn._bound=true;
    btn.onclick=()=>_applyAutoDelCustomChoice();
  }

  // Ставим начальную позицию без анимации
  scroll.scrollTop=initIdx*AUTODEL_ROW_H;

  sheet.classList.add('open');
};

window.closeAutoDelCustomSheet=function(){
  const sheet=$('autoDelCustomSheet');
  if(sheet)sheet.classList.remove('open');
};

function _autoDelPickerScrollTo(idx,smooth){
  const scroll=$('autoDelPickerScroll');
  if(!scroll)return;
  idx=Math.max(0,Math.min(AUTODEL_CUSTOM_OPTIONS.length-1,idx));
  scroll.scrollTo({top:idx*AUTODEL_ROW_H,behavior:smooth?'smooth':'auto'});
}

// Обновляем подпись кнопки внизу пикера в зависимости от выбранной строки
function _updateAutoDelCustomBtn(idx){
  const btn=$('autoDelCustomBtn');
  if(!btn)return;
  const opt=AUTODEL_CUSTOM_OPTIONS[idx];
  if(!opt)return;
  if(opt.ttl){
    btn.textContent='Включить удаление по таймеру';
    btn.classList.remove('btn-disable');
  }else{
    btn.textContent='Отключить автоудаление';
    btn.classList.add('btn-disable');
  }
}

// Слушаем скролл пикера — определяем центральную строку и обновляем подсветку+кнопку
function _initAutoDelPickerScroll(){
  const scroll=$('autoDelPickerScroll');
  if(!scroll||scroll._inited)return;
  scroll._inited=true;
  let raf=null;
  scroll.addEventListener('scroll',()=>{
    if(raf)return;
    raf=requestAnimationFrame(()=>{
      raf=null;
      const idx=Math.round(scroll.scrollTop/AUTODEL_ROW_H);
      const clamped=Math.max(0,Math.min(AUTODEL_CUSTOM_OPTIONS.length-1,idx));
      if(clamped!==_autoDelPickerIdx){
        _autoDelPickerIdx=clamped;
        scroll.querySelectorAll('.autodel-picker-row').forEach((r,i)=>{
          r.classList.toggle('center',i===clamped);
        });
        _updateAutoDelCustomBtn(clamped);
      }
    });
  },{passive:true});
}

// Применить выбор из кастомного пикера (кнопка снизу)
function _applyAutoDelCustomChoice(){
  const opt=AUTODEL_CUSTOM_OPTIONS[_autoDelPickerIdx];
  if(!opt)return;
  closeAutoDelCustomSheet();
  _applyAutoDelChoice(opt.ttl,opt.key);
}

// Применяем выбранный вариант
async function _applyAutoDelChoice(newTtl,newKey){
  if(!activePid)return;
  const oldSt=getAutoDelState(activePid);
  const oldKey=oldSt.key||_keyForTtl(oldSt.ttl);
  const effKey=newKey||_keyForTtl(newTtl);
  if(oldSt.ttl===newTtl&&oldKey===effKey)return; // ничего не изменилось

  // Сохраняем локально
  lsSet(_autoDelKey(activePid),{ttl:newTtl,key:effKey,setBy:MY_ID,setAt:Date.now()});
  _updateAutoDelBtn(activePid);

  // Системное сообщение
  const label=_autoDelLabel(newTtl,effKey);
  const sysText=newTtl
    ?`${_whoName(MY_ID)} включил(а) автоудаление сообщений через ${label}`
    :`${_whoName(MY_ID)} выключил(а) автоудаление сообщений`;
  await _insertSysMsg(activePid, sysText);

  // Запускаем/останавливаем таймер
  _scheduleAutoDelTimer(activePid, newTtl);

  // Синхронизируем с собеседником
  await _sendAutoDelSignal(activePid, newTtl, effKey);
}

// Имя для системного сообщения
function _whoName(id){
  if(id===MY_ID){
    const me=lsGet('bc_my_name',null);
    return me||'Вы';
  }
  const ct=loadContacts().find(c=>c.id===id);
  return ct?.name||id;
}

// Посылаем зашифрованный сигнал автоудаления собеседнику
async function _sendAutoDelSignal(pid, ttl, key){
  if(await _groupCtl(pid,{type:'autodel-set',ttl:ttl||null,key:key||null,ts:Date.now()}))return;
  if(!wsUp||pid===MY_ID)return;
  const cryptoKey=keyCache[pid]||await loadPersistedKey(pid);
  if(!cryptoKey)return;
  try{
    const payload={type:'autodel-set',ttl:ttl||null,key:key||null,setBy:MY_ID,ts:Date.now()};
    const enc=await encData(ENC.encode(JSON.stringify(payload)),cryptoKey);
    wsSend({type:'send-msg',target:pid,msgId:uid(),payload:payloadToB64(enc),silentPush:true});
  }catch(e){}
}

// Обработка входящего сигнала (вызывается из handleEnvelope)
async function handleInAutoDelSet(from, env){
  const newKey=env.key||_keyForTtl(env.ttl||null);
  lsSet(_autoDelKey(from),{ttl:env.ttl||null,key:newKey,setBy:from,setAt:env.ts||Date.now()});

  if(activePid===from) _updateAutoDelBtn(from);

  const label=_autoDelLabel(env.ttl,newKey);
  const sysText=(env.ttl)
    ?`${_whoName(String(from).startsWith('group:')?env.setBy:from)} включил(а) автоудаление сообщений через ${label}`
    :`${_whoName(String(from).startsWith('group:')?env.setBy:from)} выключил(а) автоудаление сообщений`;
  await _insertSysMsg(from, sysText);

  _scheduleAutoDelTimer(from, env.ttl||null);
}

// ── Таймер автоудаления ─────────────────────────────────────────────────────
function _scheduleAutoDelTimer(pid,ttl){
  const job='expire:'+pid;
  if(!ttl)return kcLater(job);
  async function sweep(){
    try{
      const ix=await kcIndex(pid);
      if(ix.rows.length&&ix.rows[0].t<=Date.now()-ttl)await _runAutoDelSweep(pid,ttl);
    }finally{
      if(getAutoDelState(pid).ttl===ttl)kcLater(job,30000,sweep);
    }
  }
  kcLater(job,20,sweep);
}
async function _runAutoDelSweep(pid, ttl){
  const st=getAutoDelState(pid);
  if(!st.ttl)return; // уже выключено
  const cutoff=Date.now()-ttl;
  await withChatLock(pid,async()=>{
    const msgs=await loadMsgs(pid);
    const toDelete=msgs.filter(m=>
      (m.type!=='system'||m.call) &&
      new Date(m.time).getTime()<cutoff
    );
    if(!toDelete.length)return;
    const remaining=msgs.filter(m=>
      (m.type==='system'&&!m.call)||new Date(m.time).getTime()>=cutoff
    );
    await saveMsgs(pid,remaining);
    // Удаляем blob-данные
    for(const m of toDelete){
      if(m.media?.blobId)deleteBlob(m.media.blobId).catch(()=>{});
      if(m.voice?.blobId)deleteBlob(m.voice.blobId).catch(()=>{});
      if(m.file?.blobId)deleteBlob(m.file.blobId).catch(()=>{});
    }
    // Если чат открыт — убираем из DOM
    if(activePid===pid){
      for(const m of toDelete){
        const row=document.querySelector(`.msg-row[data-msgid="${m.id}"]`);
        if(row)(row.closest('.msg-row-outer')||row).remove();
      }
    }
    // Обновляем превью чата
    const last=remaining.filter(m=>m.type!=='system').pop();
    await updateChat(pid,{
      lastMsg:last?.text||(last?.voice?'Голосовое':last?.media?'Фото':last?.file?`${last.file.name}`:''),
      lastMsgTime:last?.time?new Date(last.time).getTime():null
    });
  });
}

// Восстанавливаем таймеры при старте приложения
function _restoreAutoDelTimers(){
  // Перебираем все ключи bc_autodel_*
  for(let i=0;i<localStorage.length;i++){
    const k=localStorage.key(i);
    if(!k||!k.startsWith('bc_autodel_'))continue;
    const pid=k.replace('bc_autodel_','');
    const st=lsGet(k,{ttl:null});
    if(st.ttl)_scheduleAutoDelTimer(pid,st.ttl);
  }
}
_restoreAutoDelTimers();

// ── Инициализация кнопки при открытии чата ──────────────────────────────────
function initAutoDelBtn(pid){
  _updateAutoDelBtn(pid);
  const btn=$('autoDelBtn');
  // Скрываем кнопку в "Избранном" (MY_ID чат с собой)
  if(btn)btn.style.display=(pid===MY_ID)?'none':'flex';
}

// ── REPLY ──
let replyTo=null;
async function startReply(msgId){const m=await kcOne(activePid,msgId);if(!m)return;replyTo={id:m.id,text:(m.sticker?`${kcPicture(m.sticker)?'':m.sticker} Стикер`:m.fileAvailable?`${m.fileAvailable.name}`:m.file?`${m.file.name}`:m.voice?'Голосовое':m.media?'Фото':m.text||'')};$('replyBarPreview').textContent=kcPreview(replyTo.text);$('replyBar').classList.add('visible');$('messageInput').focus();}
window.cancelReply=()=>{replyTo=null;$('replyBar').classList.remove('visible');};

// ══════════════════════════════════════════════════════
// ── DATE SEPARATORS & FLOATING DATE ──
// ══════════════════════════════════════════════════════
function fmtDateLabel(ts){
  const d=new Date(ts);
  const now=new Date();
  const opts={day:'numeric',month:'long'};
  if(d.getFullYear()!==now.getFullYear())opts.year='numeric';
  return d.toLocaleDateString('ru',opts);
}

function isSameDay(ts1,ts2){
  const a=new Date(ts1),b=new Date(ts2);
  return a.getFullYear()===b.getFullYear()&&a.getMonth()===b.getMonth()&&a.getDate()===b.getDate();
}

function buildDateSeparator(ts){
  const wrap=document.createElement('div');
  wrap.className='date-separator';
  wrap.dataset.dateTs=String(ts);
  const pill=document.createElement('div');
  pill.className='date-separator-pill';
  pill.textContent=fmtDateLabel(ts);
  wrap.appendChild(pill);
  return wrap;
}

// ══════════════════════════════════════════════════════
// ── FLOATING DATE (Telegram-style) ──
// position:fixed — поверх всего, по центру горизонтально.
// Показывается при начале скролла, исчезает через 1.2с после остановки.
// ══════════════════════════════════════════════════════
let _floatDateHideTimer=null;
let _floatDateVisible=false;

// Вычисляет top для floatingDate: верхний край messagesArea + небольшой отступ
function _positionFloatingDate(){
  const area=$('messagesArea');
  const floatEl=$('floatingDate');
  if(!area||!floatEl)return;
  const r=area.getBoundingClientRect();
  floatEl.style.top=(r.top+8)+'px';
}

// Находит текущую отображаемую дату по положению сепараторов
function _getCurrentDateTs(){
  const area=$('messagesArea');
  if(!area)return null;
  const separators=area.querySelectorAll('.date-separator');
  if(!separators.length)return null;
  const areaRect=area.getBoundingClientRect();
  // Берём последний сепаратор, чей верхний край прокрутился выше середины области
  const threshold=areaRect.top + areaRect.height * 0.5;
  let bestTs=null;
  for(const sep of separators){
    const r=sep.getBoundingClientRect();
    const ts=parseInt(sep.dataset.dateTs);
    if(!ts)continue;
    if(r.top<=threshold){
      if(!bestTs||ts>bestTs)bestTs=ts;
    }
  }
  // Ничего не прокрутилось — показываем дату первого сепаратора
  if(!bestTs){
    const ts=parseInt(separators[0].dataset.dateTs);
    if(ts)bestTs=ts;
  }
  return bestTs;
}

function showFloatingDate(){
  const floatEl=$('floatingDate');
  const floatText=$('floatingDateText');
  if(!floatEl||!floatText)return;

  const ts=_getCurrentDateTs();
  if(!ts)return;

  // Обновляем позицию и текст
  _positionFloatingDate();
  floatText.textContent=fmtDateLabel(ts);

  // Показываем немедленно
  if(!_floatDateVisible){
    _floatDateVisible=true;
    floatEl.classList.add('visible');
  }

  // Сбрасываем таймер скрытия — пока скроллим, таймер не срабатывает
  clearTimeout(_floatDateHideTimer);
  // Скрываем через 1.2с после последнего scroll-события
  _floatDateHideTimer=setTimeout(()=>{
    _floatDateVisible=false;
    floatEl.classList.remove('visible');
  },1200);
}

function initFloatingDate(){
  const floatEl=$('floatingDate');
  if(!floatEl)return;
  _floatDateVisible=false;
  floatEl.classList.remove('visible');
  _positionFloatingDate();
}

function observeDateSeparator(_el){/* poll-based, не нужно */}
function updateFloatingDate(){showFloatingDate();}

// ── BUILD ROW ──

function mkMeta(m,isSent){const meta=document.createElement('span');meta.className='msg-meta';const timeEl=document.createElement('span');timeEl.className='msg-time-inline';timeEl.textContent=new Date(m.time).toLocaleTimeString('ru',{hour:'2-digit',minute:'2-digit'});meta.appendChild(timeEl);if(isSent){const tk=document.createElement('span');
  // ФИКС ЧАСИКОВ: если сообщение ожидает отправки (офлайн) — показываем часики
  if(m.sendState==='failed'){tk.textContent='!';tk.className='msg-ticks kError';}else if(m._pending){
    tk.className='msg-ticks pending';
    tk.innerHTML='<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>';
    tk.title='Ожидает отправки';
  } else {
    tk.className='msg-ticks'+(m.delivered?' double':' single');
    tk.innerHTML = m.delivered?'<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M18 6 7 17l-5-5" /> <path d="m22 10-7.5 7.5L13 16" /> </svg>':'<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M20 6 9 17l-5-5" /> </svg>';
  }
  meta.appendChild(tk);}return meta;}

function buildMediaUploadSpinner(fileId){
  const wrap=document.createElement('div');wrap.className='upload-overlay';
  const spinnerWrap=document.createElement('div');spinnerWrap.style.cssText='position:relative;width:52px;height:52px;';
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 52 52');svg.classList.add('upload-spinner-svg');svg.style.cssText='position:absolute;inset:0;width:52px;height:52px;';
  const track=document.createElementNS('http://www.w3.org/2000/svg','circle');track.setAttribute('cx','26');track.setAttribute('cy','26');track.setAttribute('r','21');track.classList.add('upload-spinner-track');
  const fill=document.createElementNS('http://www.w3.org/2000/svg','circle');fill.setAttribute('cx','26');fill.setAttribute('cy','26');fill.setAttribute('r','21');fill.classList.add('upload-spinner-fill');
  svg.appendChild(track);svg.appendChild(fill);
  const icon=document.createElement('div');icon.className='upload-spinner-icon';icon.innerHTML='<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M12 3v12\" /> <path d=\"m17 8-5-5-5 5\" /> <path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" /> </svg>';
  spinnerWrap.appendChild(svg);spinnerWrap.appendChild(icon);
  const pct=document.createElement('div');pct.className='upload-pct';pct.textContent='0%';
  wrap.appendChild(spinnerWrap);wrap.appendChild(pct);
  registerUploadUI(fileId,spinnerWrap,fill,pct);
  return wrap;
}

function buildFileUploadSpinnerEl(fileId){
  const spinnerEl=document.createElement('div');spinnerEl.className='file-upload-spinner';
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 46 46');
  const track=document.createElementNS('http://www.w3.org/2000/svg','circle');track.setAttribute('cx','23');track.setAttribute('cy','23');track.setAttribute('r','21');track.classList.add('file-upload-spinner-track');
  const fill=document.createElementNS('http://www.w3.org/2000/svg','circle');fill.setAttribute('cx','23');fill.setAttribute('cy','23');fill.setAttribute('r','21');fill.classList.add('file-upload-spinner-fill');
  svg.appendChild(track);svg.appendChild(fill);
  const icon=document.createElement('div');icon.className='file-upload-spinner-icon';icon.innerHTML='<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M12 3v12\" /> <path d=\"m17 8-5-5-5 5\" /> <path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" /> </svg>';
  spinnerEl.appendChild(svg);spinnerEl.appendChild(icon);
  registerUploadUI(fileId,spinnerEl,fill,null);
  return spinnerEl;
}

// ── Вспомогательная: inline-мета (время + галочки) для нижней строки TG-file ──
function buildTgFileMeta(m, isSent){
  const ov = document.createElement('div');
  ov.className = 'tg-file-meta-inline';
  const tEl = document.createElement('span');
  tEl.className = 'msg-time-inline';
  tEl.textContent = new Date(m.time||Date.now()).toLocaleTimeString('ru',{hour:'2-digit',minute:'2-digit'});
  ov.appendChild(tEl);
  if(isSent){
    const tk = document.createElement('span');
    // ФИКС ЧАСИКОВ: показываем часики если сообщение ожидает отправки
    if(m._pending){
      tk.className='msg-ticks pending';
      tk.innerHTML='<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>';
      tk.title='Ожидает отправки';
    } else {
      tk.className = 'msg-ticks'+(m.delivered?' double':' single');
      tk.innerHTML = m.delivered?'<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M18 6 7 17l-5-5" /> <path d="m22 10-7.5 7.5L13 16" /> </svg>':'<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M20 6 9 17l-5-5" /> </svg>';
    }
    ov.appendChild(tk);
  }
  return ov;
}

// ── Telegram-стиль: файл уже скачан / у отправителя ──
function buildFileCardStatic(file, m, isSent){
  const wrap = document.createElement('div');
  wrap.className = 'tg-file-wrap';

  const icon = document.createElement('div');
  icon.className = 'tg-file-icon tg-file-icon-static';
  icon.innerHTML = getFileIcon(file.type);
  wrap.appendChild(icon);

  const info = document.createElement('div');
  info.className = 'tg-file-info';

  const name = document.createElement('div');
  name.className = 'tg-file-name';
  name.textContent = file.name;
  info.appendChild(name);

  // Нижняя строка: размер · тип · spacer · время · галочки — всё в одну линию
  const bottomRow = document.createElement('div');
  bottomRow.className = 'tg-file-bottom';

  const sz = document.createElement('span');
  sz.className = 'tg-file-size';
  sz.textContent = formatSize(file.size);
  bottomRow.appendChild(sz);

  const ext = (file.name||'').split('.').pop().toUpperCase().slice(0,6);
  if(ext){
    const badge = document.createElement('span');
    badge.className = 'tg-file-type-badge';
    badge.textContent = ext;
    bottomRow.appendChild(badge);
  }

  const spacer = document.createElement('span');
  spacer.className = 'tg-file-spacer';
  bottomRow.appendChild(spacer);

  if(m) bottomRow.appendChild(buildTgFileMeta(m, isSent));

  info.appendChild(bottomRow);
  wrap.appendChild(info);

  return wrap;
}

// ── Telegram-стиль: файл загружается (отправитель) ──
function buildFileCardUploading(file, fileId, m, isSent){
  const wrap = document.createElement('div');
  wrap.className = 'tg-file-wrap';

  // Спиннер загрузки
  const spinnerEl = document.createElement('div');
  spinnerEl.className = 'file-upload-spinner';
  const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','0 0 42 42');
  const track = document.createElementNS('http://www.w3.org/2000/svg','circle');
  track.setAttribute('class','file-upload-spinner-track');
  track.setAttribute('cx','21');track.setAttribute('cy','21');track.setAttribute('r','19');
  const fill = document.createElementNS('http://www.w3.org/2000/svg','circle');
  fill.setAttribute('class','file-upload-spinner-fill');
  fill.setAttribute('cx','21');fill.setAttribute('cy','21');fill.setAttribute('r','19');
  svg.appendChild(track);svg.appendChild(fill);
  const iconEl = document.createElement('div');
  iconEl.className = 'file-upload-spinner-icon';
  iconEl.innerHTML = '<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M12 3v12\" /> <path d=\"m17 8-5-5-5 5\" /> <path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" /> </svg>';
  spinnerEl.appendChild(svg);spinnerEl.appendChild(iconEl);
  // Защита от дублирования: если upload UI уже зарегистрирован — перезаписываем fill чтобы updateUploadProgress работал с новым DOM
  registerUploadUI(fileId, spinnerEl, fill, null);
  wrap.appendChild(spinnerEl);

  const info = document.createElement('div');
  info.className = 'tg-file-info';
  const name = document.createElement('div');
  name.className = 'tg-file-name';
  name.textContent = file.name;
  info.appendChild(name);

  // Нижняя строка: "Загрузка…" · spacer · время · галочки
  const bottomRow = document.createElement('div');
  bottomRow.className = 'tg-file-bottom';
  const sz = document.createElement('span');
  sz.className = 'tg-file-size';
  sz.textContent = 'Загрузка…';
  bottomRow.appendChild(sz);
  const spacer = document.createElement('span');
  spacer.className = 'tg-file-spacer';
  bottomRow.appendChild(spacer);
  if(m) bottomRow.appendChild(buildTgFileMeta(m, isSent));
  info.appendChild(bottomRow);
  wrap.appendChild(info);

  return wrap;
}

// ── Telegram-стиль: файл доступен для скачивания (получатель) ──
function buildFileAvailableCard(m){
  const fa=m.fileAvailable,fileId=m.groupFileId||fa.fileId||m.id;
  const isSent = m.type === 'sent';

  const isAudio = fa.mimeType && fa.mimeType.startsWith('audio/');
  const isVideo = fa.mimeType && fa.mimeType.startsWith('video/');
  const isImage = fa.mimeType && fa.mimeType.startsWith('image/');

  // ИСПРАВЛЕНИЕ: thumb приходит ТОЛЬКО после полной 100% загрузки файла отправителем.
  // Если thumb есть — строим враппер с превью (файл уже загружен полностью)
  if((isImage||isVideo)&&fa.thumb){
    const wrap=document.createElement('div');
    wrap.className='tg-file-wrap tg-file-wrap-thumb';
    wrap.style.cssText='position:relative;overflow:hidden;border-radius:12px;cursor:pointer;';
    // Превью-картинка с blur-эффектом (Telegram-стиль)
    const thumbImg=document.createElement('img');
    thumbImg.src=fa.thumb;
    thumbImg.style.cssText='width:100%;height:auto;min-height:80px;object-fit:cover;filter:blur(4px) brightness(0.7);transform:scale(1.1);display:block;border-radius:12px;';
    wrap.appendChild(thumbImg);
    // Оверлей с кнопкой скачивания
    const overlay=document.createElement('div');
    overlay.style.cssText='position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;';
    const dlBtn=document.createElement('div');
    dlBtn.className='tg-file-icon tg-file-icon-dl';
    dlBtn.style.cssText='background:rgba(0,0,0,0.55);backdrop-filter:blur(4px);';
    dlBtn.innerHTML='<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M12 15V3\" /> <path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" /> <path d=\"m7 10 5 5 5-5\" /> </svg>';
    dlBtn.onclick=e=>{e.stopPropagation();startDownloadUI(dlBtn,fileId,fa.senderId);};
    overlay.appendChild(dlBtn);
    const nameEl=document.createElement('div');
    nameEl.style.cssText='color:#fff;font-size:11px;text-shadow:0 1px 3px rgba(0,0,0,.8);max-width:90%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:center;';
    nameEl.textContent=fa.name;
    overlay.appendChild(nameEl);
    const sizeEl=document.createElement('div');
    sizeEl.style.cssText='color:rgba(255,255,255,.75);font-size:10px;';
    sizeEl.textContent=formatSize(fa.size);
    overlay.appendChild(sizeEl);
    wrap.appendChild(overlay);
    return wrap;
  }

  // ── Вспомогательная: строит нижнюю строку (размер · [тип] · spacer · время) ──
  function makeBottomRow(sizeText, extText){
    const row = document.createElement('div');
    row.className = 'tg-file-bottom';
    const sz = document.createElement('span');
    sz.className = 'tg-file-size';
    sz.textContent = sizeText;
    row.appendChild(sz);
    if(extText){
      const badge = document.createElement('span');
      badge.className = 'tg-file-type-badge';
      badge.textContent = extText;
      row.appendChild(badge);
    }
    const spacer = document.createElement('span');
    spacer.className = 'tg-file-spacer';
    row.appendChild(spacer);
    row.appendChild(buildTgFileMeta(m, isSent));
    return row;
  }

  if(isAudio){
    // Голосовое до скачивания: тот же вид, что у обычного voice bubble,
    // но Play заменён на Download.
    const wrap = document.createElement('div');
    wrap.className = 'voice-bubble-cont tg-audio-pending-wrap';
    const voice = document.createElement('div');
    voice.className = 'voice-bubble';
    const dlBtn = document.createElement('button');
    dlBtn.className = 'voice-play-btn voice-download-btn';
    dlBtn.innerHTML = '<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 15V3" /> <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /> <path d="m7 10 5 5 5-5" /> </svg>';
    dlBtn.onclick = e => { e.stopPropagation(); startDownloadUI(dlBtn, fileId, fa.senderId); };
    voice.appendChild(dlBtn);
    const right = document.createElement('div'); right.className = 'voice-right';
    const wf = document.createElement('div'); wf.className = 'voice-waveform';
    const waveform=m._voiceWaveform||[];
    const bars=waveform.length?waveform:Array.from({length:42},()=>.25+Math.random()*.55);
    for(let i=0;i<Math.min(bars.length,WF_BARS);i++){
      const b=document.createElement('div');b.className='wf-bar';
      b.style.height=Math.max(3,Math.round((bars[i]||.2)*22))+'px';wf.appendChild(b);
    }
    const bot=document.createElement('div');bot.className='voice-bottom';
    const timer=document.createElement('span');timer.className='voice-timer';timer.textContent=fmtDur(m.voiceDuration||0);
    const meta=document.createElement('span');meta.className='voice-meta-inline';meta.appendChild(buildTgFileMeta(m,isSent));
    bot.appendChild(timer);bot.appendChild(meta);right.appendChild(wf);right.appendChild(bot);
    voice.appendChild(right);wrap.appendChild(voice);
    return wrap;
  }

  if(isVideo){
    // Видео — плитка с кнопкой скачать
    const wrap = document.createElement('div');
    wrap.className = 'tg-file-wrap';
    const icon = document.createElement('div');
    icon.className = 'tg-file-icon tg-file-icon-dl';
    icon.innerHTML = '<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M12 15V3\" /> <path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" /> <path d=\"m7 10 5 5 5-5\" /> </svg>';
    icon.onclick = e => { e.stopPropagation(); startDownloadUI(icon, fileId, fa.senderId); };
    wrap.appendChild(icon);
    const info = document.createElement('div');
    info.className = 'tg-file-info';
    const name = document.createElement('div');
    name.className = 'tg-file-name';
    name.textContent = fa.name || 'Видео';
    info.appendChild(name);
    const ext = (fa.name||'').split('.').pop().toUpperCase().slice(0,6);
    info.appendChild(makeBottomRow(formatSize(fa.size), ext));
    wrap.appendChild(info);
    return wrap;
  }

  // Обычный файл
  const wrap = document.createElement('div');
  wrap.className = 'tg-file-wrap';
  const icon = document.createElement('div');
  icon.className = 'tg-file-icon tg-file-icon-dl';
  icon.innerHTML = '<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M12 15V3\" /> <path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" /> <path d=\"m7 10 5 5 5-5\" /> </svg>';
  icon.onclick = e => { e.stopPropagation(); startDownloadUI(icon, fileId, fa.senderId); };
  wrap.appendChild(icon);
  const info = document.createElement('div');
  info.className = 'tg-file-info';
  const name = document.createElement('div');
  name.className = 'tg-file-name';
  name.textContent = fa.name;
  info.appendChild(name);
  const ext = (fa.name||'').split('.').pop().toUpperCase().slice(0,6);
  info.appendChild(makeBottomRow(formatSize(fa.size), ext));
  wrap.appendChild(info);
  return wrap;
}


// ── Вспомогательная функция для свайпа (Telegram-стиль) ──
function initSwipeToReply(outer, row, msgId) {
  let startX = 0, startY = 0, currentX = 0, currentY = 0;
  let isSwiping = false;
  let axis = null; // null = ещё не определено, 'h' = горизонтально, 'v' = вертикально
  const threshold = 60;
  const maxSwipe = 80;

  const indicator = document.createElement('div');
  indicator.className = 'reply-swipe-indicator';
  indicator.innerHTML = '<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M20 20v-7a4 4 0 0 0-4-4H4\" /> <path d=\"M9 14 4 9l5-5\" /> </svg>';
  row.appendChild(indicator);

  const resetVisual = () => {
    isSwiping = false;
    row.classList.remove('swiping');
    row.style.transform = '';
    indicator.classList.remove('visible', 'active');
  };

  outer.addEventListener('touchstart', e => {
    if (selectionMode || e.touches.length > 1) return;
    startX = currentX = e.touches[0].clientX;
    startY = currentY = e.touches[0].clientY;
    axis = null;
    resetVisual();
  }, { passive: true });

  outer.addEventListener('touchmove', e => {
    if (selectionMode || e.touches.length > 1) return;
    const t = e.touches[0];
    currentX = t.clientX;
    currentY = t.clientY;
    const dx = startX - currentX;      // влево — положительное
    const dy = startY - currentY;      // вверх — положительное
    const ax = Math.abs(dx), ay = Math.abs(dy);

    // Определяем ось один раз. Вертикальный скролл имеет приоритет:
    // при малейшем вертикальном преобладании жест «ответить» отменяется.
    if (axis === null) {
      if (ax < 10 && ay < 10) return;
      if (ay >= ax * 0.8 || ay > 22) { axis = 'v'; resetVisual(); return; }
      if (ax > 18 && ax > ay * 1.5) { axis = 'h'; }
      else return;
    }
    if (axis !== 'h') return;

    // Даже если начали горизонтально, но ушли по диагонали/вертикали — отменяем.
    if (ay > Math.max(26, ax * 0.9)) { axis = 'v'; resetVisual(); return; }

    if (dx > 10) {
      isSwiping = true;
      row.classList.add('swiping');
      const move = Math.min(dx, maxSwipe);
      row.style.transform = 'translateX(-' + move + 'px)';
      indicator.classList.add('visible');
      indicator.classList.toggle('active', move >= threshold);
    }
  }, { passive: true });

  outer.addEventListener('touchend', (e) => {
    if (axis !== 'h' || !isSwiping) { resetVisual(); return; }
    const dx = startX - currentX;
    const dy = Math.abs(startY - currentY);
    // Ответ только при чисто горизонтальном свайпе: смещение по вертикали
    // не должно превышать ~19° (и 20px).
    if (dx >= threshold && dy <= Math.max(20, dx * 0.35)) {
      _vib('tick');
      startReply(msgId);
    }
    resetVisual();
  }, { passive: true });

  outer.addEventListener('touchcancel', () => {
    axis = null;
    resetVisual();
  }, { passive: true });
}

const _SENDER_COLORS=['#ff7a7a','#ffb34d','#c58bff','#6fd36f','#4dd0e1','#6aa8ff','#ff8fc7','#d4e157'];
function _senderColor(id){let h=0;for(const ch of String(id))h=(h*31+ch.charCodeAt(0))>>>0;return _SENDER_COLORS[h%_SENDER_COLORS.length];}
function _refreshGroupNames(id){
  document.querySelectorAll('#messagesArea .msg-row').forEach(row=>{const n=row.dataset.sender===id&&row.querySelector('.grp-sender');if(n)n.textContent=_senderName(id);});
  renderGroupProfileIfOpen();
}
function _memberProfile(id){
  if(id===MY_ID)return getMyProfile();
  const c=loadContacts().find(x=>x.id===id)||{},p=lsGet(_remoteProfileKey(id),{})||{};
  return {name:_senderName(id),avatar:c.avatar&&c.avatar!=='👤'?c.avatar:(p.avatar||'👤'),about:p.about||''};
}
function _senderName(id){
  const c=loadContacts().find(x=>x.id===id);
  if(c&&c.name)return c.name;
  const ch=(_chatsCache||[]).find(x=>x.peerId===id);
  if(ch&&ch.peerName&&ch.peerName!==id)return ch.peerName;
  return lsGet(_remoteProfileKey(id),{})?.name||id;
}
// Имя автора над входящим сообщением группы (как в Telegram).
function _decorateGroupSender(el,m){
  const row=el.classList&&el.classList.contains('msg-row')?el:el.querySelector('.msg-row');
  if(row)row.dataset.sender=m.senderId||'';
  const bubble=el.querySelector('.bubble');
  if(!bubble||bubble.querySelector('.grp-sender'))return;
  const n=document.createElement('div');
  n.className='grp-sender'+(m.media||m.videoNote||m.albumId?' on-media':'');n.textContent=_senderName(m.senderId);n.style.color=_senderColor(m.senderId);
  bubble.insertBefore(n,bubble.firstChild);
}
function buildRow(m,silent=false){
  const el=_buildRowBase(m,silent);
  try{if(m&&m.groupId&&m.type==='recv'&&m.senderId)_decorateGroupSender(el,m);}catch(e){}
  return el;
}
// Имя показываем только у первого сообщения подряд от одного автора.
function _groupNameRuns(){
  const area=$('messagesArea');if(!area)return;
  let prev=null;
  for(const ch of area.children){
    const row=ch.classList.contains('msg-row')?ch:ch.querySelector&&ch.querySelector('.msg-row');
    if(!row){prev=null;continue;}
    const sid=row.dataset.sender||(row.classList.contains('sent')?'__me':null);
    const nm=row.querySelector('.grp-sender');
    if(nm)nm.style.display=(sid&&sid===prev)?'none':'';
    // Смена автора — отступ как в личных чатах (в группе все чужие сообщения «recv», CSS по :has() их не различает)
    ch.classList.toggle('sender-change',!!(prev&&sid&&sid!==prev));
    prev=sid;
  }
}
(function(){let t=0;const area=document.getElementById('messagesArea');if(!area)return;new MutationObserver(()=>{clearTimeout(t);t=setTimeout(_groupNameRuns,0);}).observe(area,{childList:true});})();
function _buildRowBase(m,silent=false){
  // Системные сообщения (автоудаление и др.) — центрированные, не пузырь
  if(m.type==='system'){
    const el=buildSysMsg(m.text||'');
    el.dataset.msgid=m.id;
    el.dataset.msgtime=String(_messageTimeMs(m));
    if(silent)el.classList.add('initial-render');
    return el;
  }
  const isSent=m.type==='sent';
  // Внешний враппер: полная ширина, flex-row, кружок слева + msg-row справа
  const outer=document.createElement('div');outer.className='msg-row-outer';
  const slot=document.createElement('div');slot.className='msg-check-slot';
  const check=document.createElement('div');check.className='msg-check';check.innerHTML='<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M20 6 9 17l-5-5\" /> </svg>';
  slot.appendChild(check);outer.appendChild(slot);
  const row=document.createElement('div');row.className=`msg-row ${m.type}${silent?' initial-render':''}`;row.dataset.msgid=m.id;row.dataset.msgtime=String(_messageTimeMs(m));
  if(m.albumId)row.dataset.albumId=m.albumId;
  // Помечаем закреплённое сообщение
  if(activePid&&getPinnedMsgs(activePid).some(p=>p.id===m.id)){row.classList.add('pinned-msg');
    // Inject pin badge SVG
    const _bubble = row.querySelector('.bubble');
    if(_bubble && !_bubble.querySelector('.pinned-pin-badge')){
      const _badge = document.createElement('span');
      _badge.className = 'pinned-pin-badge';
      _badge.innerHTML = `<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 17v5" /> <path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z" /> </svg>`;
      _bubble.insertBefore(_badge, _bubble.firstChild);
    }}
  outer.appendChild(row);
  const bubble=document.createElement('div');bubble.className='bubble';
  if(m.forwarded){const fl=document.createElement('span');fl.className='forwarded-label';fl.innerHTML='<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"m15 17 5-5-5-5\" /> <path d=\"M4 18v-2a4 4 0 0 1 4-4h12\" /> </svg> переслано';bubble.appendChild(fl);}
  if(m.replyTo){const rd=document.createElement('div');rd.className='reply-preview-inline';rd.innerHTML='<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M20 20v-7a4 4 0 0 0-4-4H4\" /> <path d=\"M9 14 4 9l5-5\" /> </svg> '+esc(kcPreview(m.replyTo.text).slice(0,50));rd.onclick=async e=>{
    e.stopPropagation();
    // Закрываем панель стикеров
    const sp=$('stickerPanel');
    if(sp&&sp.classList.contains('open')) await closeStickerPanel();
    const targetRow=await kcReveal(activePid,m.replyTo.id);
    if(!targetRow) return;
    targetRow.scrollIntoView({behavior:'smooth', block:'center'});
    setTimeout(()=>_doMsgRowHighlight(targetRow), 300);
  };bubble.appendChild(rd);}

  if(m.fileAvailable){
    // Получатель — плитка Telegram-стиль без пузыря
    bubble.style.cssText='padding:0;background:transparent;border:none;box-shadow:none;overflow:visible;';
    bubble.appendChild(buildFileAvailableCard(m));
    // Подпись к файлу (пришла внутри зашифрованных метаданных)
    if(m.text){
      const tn=document.createElement('span');
      tn.className='bubble-text';
      tn.style.cssText='display:block;margin-top:4px;padding:6px 8px;background:rgba(255,255,255,.05);border-radius:12px;font-size:13px';
      tn.innerHTML=formatText(m.text);
      bubble.appendChild(tn);
    }

  }else if(m.uploading&&m.file){
    // ОТПРАВИТЕЛЬ — ИДЁТ ЗАГРУЗКА
    const isImg=m.file.type&&m.file.type.startsWith('image/');
    const isVid=m.file.type&&m.file.type.startsWith('video/');
    if(isImg&&m.file.data){
      bubble.style.cssText='padding:4px 4px 7px 4px;';
      const mediaWrap=document.createElement('div');mediaWrap.className='upload-media-wrap';
      const img=document.createElement('img');img.style.cssText='width:100%;height:auto;display:block;border-radius:10px;opacity:.7;filter:brightness(.55)';
      img.src=m.file.data;mediaWrap.appendChild(img);
      mediaWrap.appendChild(buildMediaUploadSpinner(m.id));
      bubble.appendChild(mediaWrap);
      if(m.text){const tn=document.createElement('span');tn.className='bubble-text';tn.style.cssText='display:block;padding:4px 6px 0;';tn.innerHTML=formatText(m.text);bubble.appendChild(tn);}
      bubble.appendChild(mkMeta(m,isSent));
    }else if(isVid&&m.file.width&&m.file.height){
      // Видео уже имеет известные размеры/постер — показываем плеер сразу,
      // пока идёт загрузка. Никакой замены «карточка → плеер» и прыжка размера.
      bubble.style.cssText='padding:0;background:transparent;border:none;box-shadow:none;overflow:visible;';
      bubble.appendChild(buildVideoPlayer(m.file,m.type==='sent',m));
      if(m.text){const tn=document.createElement('span');tn.className='bubble-text';tn.style.cssText='display:block;margin-top:4px;padding:6px 8px;background:rgba(255,255,255,.05);border-radius:12px;font-size:13px';tn.innerHTML=formatText(m.text);bubble.appendChild(tn);}
    }else{
      // Файл загружается — плитка без пузыря (аудио, прочее)
      bubble.style.cssText='padding:0;background:transparent;border:none;box-shadow:none;overflow:visible;';
      bubble.appendChild(buildFileCardUploading(m.file,m.id,m,isSent));
      if(m.text){const tn=document.createElement('span');tn.className='bubble-text';tn.style.cssText='display:block;margin-top:4px;padding:6px 8px;background:rgba(255,255,255,.05);border-radius:12px;font-size:13px';tn.innerHTML=formatText(m.text);bubble.appendChild(tn);}
    }

  }else if(m.videoNote){
    // ── ВИДЕО-КРУЖОК ──
    bubble.style.cssText='padding:0;background:transparent;border:none;box-shadow:none;overflow:visible;';
    bubble.appendChild(buildVideoNoteBubble(m,isSent));

  }else if(m.voice?.data||m.voice?.blobId){
    bubble.style.cssText='padding:0;overflow:visible;background:transparent;border:none';
    const vb=buildVoiceBubble(m,isSent);
    const vcont=document.createElement('div');
    vcont.className='voice-bubble-cont';
    const sentBg=getComputedStyle(document.documentElement).getPropertyValue('--bubble-sent-bg').trim()||'linear-gradient(135deg,rgba(0,255,136,.45),rgba(0,255,136,.28))';
    const sentBorder=getComputedStyle(document.documentElement).getPropertyValue('--bubble-sent-border').trim()||'rgba(0,255,136,0.28)';
    vcont.style.cssText+= `;border-radius:18px;overflow:hidden;border:1px solid ${isSent?sentBorder:'rgba(255,255,255,.1)'};background:${isSent?sentBg:'rgba(255,255,255,.07)'};${isSent?'border-bottom-right-radius:4px':'border-bottom-left-radius:4px'}`;
    vcont.appendChild(vb);bubble.appendChild(vcont);

  }else if(m.media?.data||m.media?.blobId){
    // ── TELEGRAM-СТИЛЬ: динамический размер + мета поверх фото ──
    const hasCaption = !!(m.caption && m.caption.trim());

    // Внешняя обёртка
    const outerWrap = document.createElement('div');
    outerWrap.className = hasCaption ? 'media-with-caption' : 'media-bubble';

    // Обёртка фото (position:relative для overlay)
    const imgWrap = document.createElement('div');
    imgWrap.style.cssText = 'position:relative;line-height:0;display:block';
    if(hasCaption){
      imgWrap.style.borderRadius = '0';
    }

    const img = document.createElement('img');
    img.className = 'media-img';
    img.style.cssText = 'display:block;width:100%;height:auto;';

    // Telegram: min 120px, max 260px ширина, max 320px высота
    // Ограничиваем через CSS-переменные, пересчитываем по реальным размерам при загрузке
    const MAX_W = Math.min(260, window.innerWidth * 0.72);
    const MAX_H = 320;
    const MIN_W = 120;
    img.style.maxWidth = MAX_W + 'px';
    img.style.maxHeight = MAX_H + 'px';
    img.style.minWidth  = MIN_W + 'px';
    img.style.objectFit = 'cover';

    // После загрузки — вычисляем оптимальный размер
    img.addEventListener('load', function(){
      const nw = img.naturalWidth, nh = img.naturalHeight;
      if(!nw||!nh) return;
      const ratio = nw / nh;
      let w, h;
      if(ratio >= 1){
        // Альбомная / квадратная
        w = Math.min(nw, MAX_W);
        h = w / ratio;
        if(h > MAX_H){ h = MAX_H; w = h * ratio; }
      } else {
        // Портретная
        h = Math.min(nh, MAX_H);
        w = h * ratio;
        if(w > MAX_W){ w = MAX_W; h = w / ratio; }
        if(w < MIN_W){ w = MIN_W; h = w / ratio; }
      }
      w = Math.round(w); h = Math.round(h);
      img.style.width  = w + 'px';
      img.style.height = h + 'px';
      img.style.maxWidth  = '';
      img.style.maxHeight = '';
      img.style.minWidth  = '';
      img.style.objectFit = '';
      outerWrap.style.width = w + 'px';
    });

    // Загрузка src
    const _setImgSrc = (src) => {
      img.src = src;
      img.onclick = e => { e.stopPropagation(); openChatPhotoViewer(m,src); };
    };

    if(m.media.data){
      _setImgSrc(m.media.data);
    } else {
      img.src = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
      img.style.background = 'rgba(255,255,255,.07)';
      img.style.width  = '180px';
      img.style.height = '140px';
      const blobId = m.media.blobId, mimeType = m.media.type||'image/jpeg';
      const loadImg = async () => {
        const src = m.media._tempUrl || await (async()=>{
          const buf = await loadBlob(blobId);
          if(!buf){ img.style.opacity='0.3'; return null; }
          return URL.createObjectURL(new Blob([buf],{type:mimeType}));
        })();
        if(src){
          if(!m.media._tempUrl){
            if(!img.isConnected){URL.revokeObjectURL(src);return;}
            kcTrackImg(img,src);
          }
          img.style.background=''; _setImgSrc(src);
        }
      };
      kcObserve(img,loadImg);
    }

    imgWrap.appendChild(img);

    // Мета-overlay поверх фото (время + галочки) — только без подписи
    if(!hasCaption){
      const overlay = document.createElement('div');
      overlay.className = 'media-meta-overlay';
      const tEl = document.createElement('span');
      tEl.className = 'msg-time-inline';
      tEl.textContent = new Date(m.time).toLocaleTimeString('ru',{hour:'2-digit',minute:'2-digit'});
      overlay.appendChild(tEl);
      if(isSent){
        const tk = document.createElement('span');
        // ФИКС ЧАСИКОВ: показываем часики если ожидает отправки
        if(m._pending){
          tk.className='msg-ticks pending';
          tk.innerHTML='<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>';
        } else {
          tk.className = 'msg-ticks' + (m.delivered ? ' double' : ' single');
          tk.innerHTML = m.delivered ? '<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M18 6 7 17l-5-5" /> <path d="m22 10-7.5 7.5L13 16" /> </svg>' : '<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M20 6 9 17l-5-5" /> </svg>';
        }
        overlay.appendChild(tk);
      }
      imgWrap.appendChild(overlay);
    }

    outerWrap.appendChild(imgWrap);

    // Подпись — отдельная строка снизу
    if(hasCaption){
      const cap = document.createElement('div');
      cap.className = 'media-caption-row bubble-text';
      cap.innerHTML = formatText(m.caption);
      // Мета в конце подписи (обычный float right)
      cap.appendChild(mkMeta(m,isSent));
      outerWrap.appendChild(cap);
    }

    // Bubble без padding для медиа
    bubble.style.padding = '0';
    bubble.style.overflow = 'hidden';
    bubble.appendChild(outerWrap);
    // Если без подписи — мета уже в overlay, не добавляем снизу
    if(hasCaption){
      /* мета уже внутри cap */ void 0;
    }

  }else if(m.file?.data||m.file?.blobId){
    if(m.file.type.startsWith('audio/')){
      // Аудио: плеер без пузыря — сам плеер IS the message
      bubble.style.cssText='padding:0;background:transparent;border:none;box-shadow:none;overflow:visible;';
      bubble.appendChild(buildAudioPlayer(m.file, isSent, mkMeta(m, isSent)));
      if(m.text){
        const tn=document.createElement('span');
        tn.className='bubble-text';
        tn.style.cssText='display:block;margin-top:4px;font-size:13px;padding:2px 4px';
        tn.innerHTML=formatText(m.text);
        bubble.appendChild(tn);
      }
    }else if(m.file.type.startsWith('video/')){
      // Видео — кастомный плеер Telegram-стиль без пузыря
      bubble.style.padding  = '0';
      bubble.style.overflow = 'hidden';
      bubble.style.background = 'transparent';
      bubble.style.border = 'none';
      const vidPlayer = buildVideoPlayer(m.file, isSent, m);
      bubble.appendChild(vidPlayer);
      if(m.text){
        const tn=document.createElement('span');
        tn.className='bubble-text';
        tn.style.cssText='display:block;margin-top:4px;padding:4px 8px;background:rgba(255,255,255,.05);border-radius:12px;font-size:13px';
        tn.innerHTML=formatText(m.text);
        bubble.appendChild(tn);
      }
    } else {
      // Прочие файлы — TG-плитка без пузыря
      bubble.style.cssText='padding:0;background:transparent;border:none;box-shadow:none;overflow:visible;';
      bubble.appendChild(buildFileCardStatic(m.file, m, isSent));
      if(m.text){
        const tn=document.createElement('span');
        tn.className='bubble-text';
        tn.style.cssText='display:block;margin-top:4px;padding:6px 8px;background:rgba(255,255,255,.05);border-radius:12px;font-size:13px';
        tn.innerHTML=formatText(m.text);
        bubble.appendChild(tn);
      }
    }

  }else if(m.sticker){
    bubble.classList.add('sticker-message');
    const sw=kcEl('div','sticker-bubble-wrap');
    if(kcPicture(m.sticker))sw.classList.add('sticker-picture');
    // Внешний отрисовщик стикеров может менять содержимое при загрузке картинки.
    const art=kcEl('div','kc-sticker-art');
    sw.append(art);kcSticker(art,m.sticker);kcLinkSticker(sw,activePid,m);
    const meta=mkMeta(m,isSent);
    meta.classList.add('media-meta-overlay');
    sw.append(meta);bubble.append(sw);
  }else{
    const tn=document.createElement('span');tn.className='bubble-text';tn.innerHTML=formatText(m.text||'');
    if(m.edited){const ed=document.createElement('span');ed.className='msg-edited';ed.textContent=' ред.';tn.appendChild(ed);}
    bubble.appendChild(tn);bubble.appendChild(mkMeta(m,isSent));
  }

  row.appendChild(bubble);
  reRenderReactions(row,m.reactions||{},m.id);
  initSwipeToReply(outer, row, m.id);
  outer.addEventListener('click',e=>{if(selectionMode){e.stopPropagation();toggleSelectMessage(m.id,outer);}});
  bubble.addEventListener('contextmenu',e=>{e.preventDefault();if(!selectionMode)showCtx(m,bubble,e.clientX,e.clientY);});
  let pt=null;
  bubble.addEventListener('touchstart',e=>{
    if(selectionMode||e.touches.length>1)return;
    const tgt=e.target;
    // Для vid-bubble разрешаем long-press (но не instant click)
    if(tgt.closest('button,audio,.file-icon-download,.upload-overlay'))return;
    pt=setTimeout(()=>{pt=null;showCtx(m,bubble,e.touches[0].clientX,e.touches[0].clientY);},500);
  },{passive:true});
  bubble.addEventListener('touchend',()=>{clearTimeout(pt);pt=null;});
  bubble.addEventListener('touchmove',()=>{clearTimeout(pt);pt=null;});
  row.querySelectorAll('.spoiler').forEach(el=>el.addEventListener('click',e=>{e.stopPropagation();el.classList.toggle('revealed');}));
  kcBubble(m,bubble);
  return outer;
}



// ══════════════════════════════════════════════════════
// ── LIGHTBOX + PINCH-TO-ZOOM + PAN ──
// ══════════════════════════════════════════════════════
(function initLightbox(){
  const overlay = $('lightboxOverlay');
  const img     = $('lightboxImg');
  const hint    = $('lightboxZoomHint');

  let scale   = 1;
  let tx = 0, ty = 0;       // текущий translate
  let lastTx = 0, lastTy = 0;

  // Pinch state
  let initDist   = 0;
  let initScale  = 1;
  let pinchMidX  = 0, pinchMidY = 0;

  // Pan state
  let isPanning  = false;
  let panStartX  = 0, panStartY = 0;
  let panStartTx = 0, panStartTy = 0;

  // Double-tap state
  let lastTap = 0;
  let viewerSwipeStartX = 0;

  let hintTimer = null;

  function applyTransform(animated){
    if(animated) img.style.transition = 'transform .25s cubic-bezier(.4,0,.2,1)';
    else img.style.transition = 'transform .05s linear';
    img.style.transform = `translate(${tx}px,${ty}px) scale(${scale})`;
  }

  function clampTranslate(){
    // Не даём уехать за пределы при zoom > 1
    if(scale <= 1){ tx = 0; ty = 0; return; }
    const rect = img.getBoundingClientRect();
    const ow   = img.naturalWidth  || img.offsetWidth;
    const oh   = img.naturalHeight || img.offsetHeight;
    const vw   = window.innerWidth;
    const vh   = window.innerHeight;
    const scaledW = img.offsetWidth  * scale;
    const scaledH = img.offsetHeight * scale;
    const maxTx = Math.max(0, (scaledW - vw)  / 2);
    const maxTy = Math.max(0, (scaledH - vh) / 2);
    tx = Math.max(-maxTx, Math.min(maxTx, tx));
    ty = Math.max(-maxTy, Math.min(maxTy, ty));
  }

  function resetZoom(animated){
    scale = 1; tx = 0; ty = 0;
    applyTransform(animated !== false);
  }

  function getDist(t1, t2){
    const dx = t1.clientX - t2.clientX;
    const dy = t1.clientY - t2.clientY;
    return Math.sqrt(dx*dx + dy*dy);
  }

  function showHint(){
    if(!hint) return;
    hint.classList.remove('hidden');
    clearTimeout(hintTimer);
    hintTimer = setTimeout(()=> hint.classList.add('hidden'), 2500);
  }

  // ── Touch events ──
  overlay.addEventListener('touchstart', e => {
    if(e.touches.length === 2){
      e.preventDefault();
      isPanning = false;
      initDist  = getDist(e.touches[0], e.touches[1]);
      initScale = scale;
      pinchMidX = (e.touches[0].clientX + e.touches[1].clientX) / 2;
      pinchMidY = (e.touches[0].clientY + e.touches[1].clientY) / 2;
    } else if(e.touches.length === 1){
      viewerSwipeStartX=e.touches[0].clientX;
      // Double-tap detection
      const now = Date.now();
      if(now - lastTap < 300){
        e.preventDefault();
        if(scale > 1){ resetZoom(true); }
        else { scale = 2.5; tx = 0; ty = 0; applyTransform(true); }
        lastTap = 0;
        return;
      }
      lastTap = now;
      // Pan start
      if(scale > 1){
        isPanning  = true;
        panStartX  = e.touches[0].clientX;
        panStartY  = e.touches[0].clientY;
        panStartTx = tx;
        panStartTy = ty;
      }
    }
  }, {passive:false});

  overlay.addEventListener('touchmove', e => {
    if(e.touches.length === 2){
      e.preventDefault();
      const newDist = getDist(e.touches[0], e.touches[1]);
      const ratio   = newDist / initDist;
      scale = Math.min(5, Math.max(1, initScale * ratio));
      applyTransform(false);
    } else if(e.touches.length === 1 && isPanning){
      e.preventDefault();
      tx = panStartTx + (e.touches[0].clientX - panStartX);
      ty = panStartTy + (e.touches[0].clientY - panStartY);
      clampTranslate();
      applyTransform(false);
    }
  }, {passive:false});

  overlay.addEventListener('touchend', e => {
    if(e.touches.length < 2 && initDist > 0){
      // Pinch закончен — фиксируем и клэмпим
      clampTranslate();
      if(scale <= 1.05) resetZoom(true);
      else applyTransform(true);
      initDist = 0;
    }
    if(e.touches.length === 0){
      isPanning = false;
      clampTranslate();
      const dx=(e.changedTouches[0]?.clientX||viewerSwipeStartX)-viewerSwipeStartX;
      if(scale<=1.05&&Math.abs(dx)>55&&window._chatPhotoViewer)stepChatPhoto(dx<0?1:-1);
    }
  }, {passive:false});

  // ── Tap на overlay (не на img) — закрыть если scale=1 ──
  overlay.addEventListener('click', e => {
    if(e.target === overlay && scale <= 1) closeLightbox();
  });

  // ── Mouse wheel zoom (десктоп) ──
  overlay.addEventListener('wheel', e => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? 0.85 : 1.15;
    scale = Math.min(5, Math.max(1, scale * delta));
    clampTranslate();
    applyTransform(false);
  }, {passive:false});

  window.openLightbox = (src,keepViewer=false) => {
    img.style.opacity='0';
    img.style.filter='blur(4px)';
    img.src = src;
    img.onload=()=>{img.style.opacity='1';img.style.filter='blur(0)';};
    resetZoom(false);
    if(!keepViewer)window._chatPhotoViewer=null;
    overlay.classList.add('open');
    showHint();
  };

  window.openChatPhotoViewer = async (message,src) => {
    const pid=activePid;let msgs=[];
    try{msgs=await loadMsgs(pid);}catch(e){}
    const photos=msgs.filter(x=>x&&x.media&&(x.media.data||x.media.blobId));
    const list=[];
    for(const p of photos){
      let u=p.media.data||p.media._tempUrl||null;
      if(!u&&p.media.blobId){try{const b=await loadBlob(p.media.blobId);if(b)u=URL.createObjectURL(new Blob([b],{type:p.media.type||'image/jpeg'}));}catch(e){}}
      if(u)list.push({id:p.id,src:u});
    }
    if(!list.length){openLightbox(src);return;}
    const index=Math.max(0,list.findIndex(x=>x.id===message.id));
    window._chatPhotoViewer={list,index};
    openLightbox(list[index].src,true);
    const counter=$('lightboxPhotoCounter');if(counter)counter.textContent=`${index+1} / ${list.length}`;
  };
  window.stepChatPhoto = direction => {
    const v=window._chatPhotoViewer;if(!v||!v.list.length)return;
    v.index=(v.index+direction+v.list.length)%v.list.length;
    openLightbox(v.list[v.index].src,true);
    const counter=$('lightboxPhotoCounter');if(counter)counter.textContent=`${v.index+1} / ${v.list.length}`;
  };

  window.closeLightbox = () => {
    overlay.classList.remove('open');
    window._chatPhotoViewer=null;
    // Небольшая задержка перед сбросом чтобы анимация закрытия прошла
    setTimeout(() => resetZoom(false), 300);
  };
})();

// ── SELECTION ──
let selectionMode=false,selectedMessages=new Set();
function toggleSelectMessage(msgId,outerEl){
  const c=outerEl.querySelector('.msg-check');
  if(selectedMessages.has(msgId)){
    selectedMessages.delete(msgId);
    if(c)c.classList.remove('checked');
    outerEl.classList.remove('row-selected');
  }else{
    selectedMessages.add(msgId);
    if(c)c.classList.add('checked');
    outerEl.classList.add('row-selected');
  }
  updateSelectionBar();
}
function updateSelectionBar(){const count=selectedMessages.size;$('selectionCount').textContent=count+' выбрано';$('selectionBar').classList.toggle('visible',count>0);if(count===0)exitSelectionMode();}
function enterSelectionMode(initialMsgId){
  selectionMode=true;
  selectedMessages.clear();
  if(initialMsgId)selectedMessages.add(initialMsgId);
  document.querySelectorAll('.msg-row-outer').forEach(outer=>{
    const row=outer.querySelector('.msg-row');
    if(!row)return;
    const mid=row.dataset.msgid;
    const isSelected=selectedMessages.has(mid);
    const c=outer.querySelector('.msg-check');
    if(c)c.classList.toggle('checked',isSelected);
    outer.classList.toggle('row-selected',isSelected);
  });
  $('messagesArea').classList.add('selection-mode');
  updateSelectionBar();
}
function exitSelectionMode(){
  selectionMode=false;
  selectedMessages.clear();
  document.querySelectorAll('.msg-row-outer').forEach(outer=>{
    outer.querySelector('.msg-check')?.classList.remove('checked');
    outer.classList.remove('row-selected');
  });
  const area=$('messagesArea');
  area.classList.remove('selection-mode');
  $('selectionBar').classList.remove('visible');
}
async function deleteSelectedMessages(){
  if(!selectedMessages.size)return;
  const pid=activePid,all=await loadMsgs(pid),sel=all.filter(m=>selectedMessages.has(m.id));
  const albums=new Set(sel.map(m=>m.albumId).filter(Boolean));
  const doomed=all.filter(m=>selectedMessages.has(m.id)||albums.has(m.albumId)),ids=doomed.map(m=>m.id);
  if(!ids.length)return;
  _askDelete((doomed.find(m=>m.type!=='sent')||doomed[0]).id,async forAll=>{
    let rest=[];
    await withChatLock(pid,async()=>{
      for(const m of doomed)for(const x of [m.media,m.voice,m.file])if(x?.blobId)deleteBlob(x.blobId);
      rest=(await loadMsgs(pid)).filter(m=>!ids.includes(m.id));await saveMsgs(pid,rest);
    });
    _removeMsgRows(ids,null);exitSelectionMode();
    if(forAll){
      const g=await _groupByPid(pid);
      if(g)await _groupDeleteForAll(g,ids);
      else{const key=keyCache[pid]||await loadPersistedKey(pid);
        if(key)for(const msgId of ids)wsSend({type:'send-msg',target:pid,msgId:uid(),payload:payloadToB64(await encData(ENC.encode(JSON.stringify({type:'delete',msgId,ts:Date.now()})),key)),silentPush:true});}
    }
    const last=rest[rest.length-1];
    await updateChat(pid,{lastMsg:last?.text||(last?.voice?'Голосовое':last?.media?'Фото':last?.file?last.file.name:''),lastMsgTime:last?.time?new Date(last.time).getTime():null});
    renderChatList();
  });
}
window.deleteSelectedMessages=deleteSelectedMessages;window.exitSelectionMode=exitSelectionMode;

// ── HISTORY ──
let _historyOldestTime=null,_historyNoMore=true,_loadingOlder=false;
// ── ЕДИНАЯ МОДЕЛЬ ОТОБРАЖЕНИЯ ──────────────────────────────────────────
// В хранилище каждое фото — отдельное сообщение (id, albumId, albumIndex).
// На экране альбом — ОДИН элемент. Все пути отрисовки (открытие чата,
// догрузка, дозагрузка старых, приход нового фото) работают через эти
// элементы, поэтому альбом не может ни раздвоиться, ни "порваться" границей
// порции истории.
function _buildDisplayItems(msgs){
  const items=[],byAlbum=new Map();
  for(const m of (Array.isArray(msgs)?msgs:[])){
    if(!m)continue;
    if(m.albumId&&(m.media||m.fileAvailable)){
      let it=byAlbum.get(m.albumId);
      if(!it){it={album:true,albumId:m.albumId,msgs:[]};byAlbum.set(m.albumId,it);items.push(it);}
      it.msgs.push(m);
    }else items.push({album:false,msgs:[m]});
  }
  for(const it of items){
    if(it.album){
      const seen=new Set();
      it.msgs=it.msgs.filter(m=>{
        if(!Number.isFinite(m.albumIndex))return true;
        if(seen.has(m.albumIndex))return false;
        seen.add(m.albumIndex);return true;
      }).sort((a,b)=>(Number.isFinite(a.albumIndex)?a.albumIndex:0)-(Number.isFinite(b.albumIndex)?b.albumIndex:0));
      if(it.msgs.length<2)it.album=false;
    }
    const times=it.msgs.map(x=>_messageTimeMs(x));
    it.first=Math.min(...times);it.last=Math.max(...times);
    it.ids=it.msgs.map(x=>x.id);
  }
  return items;
}
function _renderedIdSet(area){
  const set=new Set();
  area.querySelectorAll('.msg-row[data-msgid],.sys-msg[data-msgid]').forEach(r=>{
    set.add(r.dataset.msgid);
    if(r.dataset.msgids)r.dataset.msgids.split(',').forEach(x=>x&&set.add(x));
  });
  return set;
}
function _buildItemNode(it,silent){
  return it.album?buildAlbumRow(it.msgs,silent):buildRow(it.msgs[0],silent);
}
function _removeMsgRows(ids,albumId){
  const idSet=new Set((ids||[]).filter(Boolean));
  document.querySelectorAll('.msg-row[data-msgid],.sys-msg[data-msgid]').forEach(r=>{
    const own=[r.dataset.msgid,...(r.dataset.msgids?r.dataset.msgids.split(','):[])];
    if(own.some(x=>idSet.has(x))||(albumId&&r.dataset.albumId===albumId))(r.closest('.msg-row-outer')||r).remove();
  });
}
function buildMessageBlocks(messages,silent=false){
  const frag=document.createDocumentFragment();
  for(const it of _buildDisplayItems(messages))frag.appendChild(_buildItemNode(it,silent));
  return frag;
}
function buildAlbumRow(messages,silent=false){
  const seenIndexes=new Set();
  const group=[...messages].filter(m=>{
    if(!m||(!m.media&&!m.fileAvailable))return false;
    if(!Number.isFinite(m.albumIndex))return true;
    if(seenIndexes.has(m.albumIndex))return false;
    seenIndexes.add(m.albumIndex);return true;
  }).sort((a,b)=>(a.albumIndex??0)-(b.albumIndex??0));
  const first=group[0];
  const base=buildRow(first,silent);
  const baseRow=base.querySelector('.msg-row');
  const baseBubble=baseRow?.querySelector('.bubble');
  if(!baseBubble)return base;
  const roots=[];
  const takePhotoRoot=(outer,item)=>{
    // Пока фото ещё не скачано, оставляем его download-card внутри общей
    // сетки альбома. После скачивания тот же элемент автоматически заменится
    // на настоящее изображение, не распадаясь на отдельное сообщение.
    if(item?.fileAvailable&&!item.media){
      const pending=buildFileAvailableCard(item);
      pending.classList.add('album-pending-tile');
      pending.style.width='100%';pending.style.minWidth='0';pending.style.maxWidth='none';
      pending.style.height='126px';pending.style.minHeight='0';pending.style.borderRadius='0';
      pending.style.padding='8px';pending.style.boxSizing='border-box';
      return pending;
    }
    const bubble=outer.querySelector('.bubble');
    const root=bubble?.querySelector('.media-bubble,.media-with-caption');
    if(!root)return null;
    const photo=root.firstElementChild;
    if(!photo)return null;
    const meta=photo.querySelector('.media-meta-overlay');
    if(meta)meta.remove();
    return photo;
  };
  const firstRoot=takePhotoRoot(base,first);
  if(firstRoot)roots.push(firstRoot);
  for(const item of group.slice(1)){
    const detached=buildRow(item,silent);
    const photo=takePhotoRoot(detached,item);
    if(photo)roots.push(photo);
  }
  if(roots.length<2)return base;
  // Оставляем у единственного сообщения только одну медиагруппу.
  baseBubble.querySelectorAll('.media-bubble,.media-with-caption,.tg-file-wrap,.file-card,.bubble-text').forEach(el=>el.remove());
  const grid=document.createElement('div');
  grid.className=`album-grid ${first.type==='sent'?'sent':'recv'}`;
  roots.forEach(photo=>grid.appendChild(photo));
  // Время и галочки принадлежат альбому целиком, а не отдельной фотографии.
  const meta=document.createElement('div');
  meta.className='media-meta-overlay album-meta-overlay';
  const time=document.createElement('span');time.className='msg-time-inline';
  time.textContent=new Date(first.time).toLocaleTimeString('ru',{hour:'2-digit',minute:'2-digit'});meta.appendChild(time);
  if(first.type==='sent'){
    const ticks=document.createElement('span');const _anyPend=group.some(x=>x._pending||x.groupPending),_allDel=group.some(x=>x.delivered);
    ticks.className='msg-ticks '+(_anyPend?'pending':(_allDel?'double':'single'));
    ticks.innerHTML=_anyPend?'<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>':(_allDel?'<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 7 17l-5-5"/><path d="m22 10-7.5 7.5L13 16"/></svg>':'<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>');
    meta.appendChild(ticks);
  }
  const shell=document.createElement('div');
  shell.className='album-shell';
  shell.appendChild(grid);
  // Overlay принадлежит общей оболочке альбома и всегда находится
  // строго в её правом нижнем углу, независимо от раскладки плиток.
  shell.appendChild(meta);
  baseBubble.appendChild(shell);
  if(first.caption&&first.caption.trim()){
    const cap=document.createElement('div');cap.className='media-caption-row bubble-text';cap.innerHTML=formatText(first.caption);baseBubble.appendChild(cap);
  }
  for(const failed of group.filter(x=>x.sendState==='failed')){
    const target=activePid;
    if(failed.id!==first.id||!baseBubble.querySelector('.kRetry'))baseBubble.appendChild(kcButton('Повторить отправку фото '+(group.indexOf(failed)+1),()=>kcRetry(target,failed.id),'pm-head-btn kRetry'));
  }
  baseBubble.querySelectorAll('.media-caption-row .spoiler').forEach(el=>el.onclick=e=>{e.preventDefault();e.stopPropagation();el.classList.toggle('revealed');});
  baseRow.dataset.albumId=first.albumId;
  baseRow.dataset.msgids=group.map(x=>x.id).join(',');
  baseRow.dataset.albumState=group.map(x=>(x.media?'m':x.fileAvailable?'f':'?')+(x._pending||x.groupPending?'p':'')+(x.delivered?'d':'')+(x.sendState==='failed'?'x':'')).join('');
  baseRow.dataset.msgtime=String(Math.min(...group.map(x=>_messageTimeMs(x))));
  return base;
}
const _albumRenderTimers=new Map();
function scheduleAlbumRender(pid){
  clearTimeout(_albumRenderTimers.get(pid));
  _albumRenderTimers.set(pid,setTimeout(()=>{
    _albumRenderTimers.delete(pid);
    if(activePid===pid){
      // Не очищаем messagesArea: при отправке альбома это вызывало
      // краткое исчезновение всей истории и гонки с параллельными upsert.
      $('messagesArea')?.querySelector('.empty-chat')?.remove();
      loadChatHistory(pid,false).catch(()=>{});
    }
  },90));
}
async function loadChatHistory(pid,reset=false){
  const started=performance.now(),opening=_openingToken;
  // Групповые сообщения лежат под groupId, а активный чат — 'group:<id>'.
  if(typeof pid==='string'&&pid.startsWith('group:'))pid=pid.slice(6);
  const area=$('messagesArea');let msgs;
  try{msgs=await kcTail(pid);}catch(e){if(opening!==_openingToken)return;storageWarning();if(activePid.replace(/^group:/,'')===pid&&reset){K.transition=false;K.opened='';activePid='';goHome();++_openingToken;}return;}const total=msgs.length;
  if(opening!==_openingToken||activePid.replace(/^group:/,'')!==pid)return;
  if(reset)K.after=null;else if(K.after)return;
  const INITIAL_BATCH=30;
  const items=_buildDisplayItems(msgs);
  if(reset){
    area.innerHTML='';
    renderedCount=0;
    _historyOldestTime=null;_historyNoMore=true;
    if(!items.length){
      const ec=document.createElement('div');ec.className='empty-chat';ec.innerHTML=`<div class="empty-chat-icon"><svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" /> </svg></div><div class="empty-chat-text">Нет сообщений<br><span style="font-size:11px;font-family:'Inter',-apple-system,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif;opacity:.6">Напишите первое сообщение</span></div>`;
      area.appendChild(ec);
    }else{
      // Порция режется по ЭЛЕМЕНТАМ (альбом = один элемент), а не по сообщениям.
      const frag=document.createDocumentFragment();
      let prevTs=null;
      const startIdx=Math.max(0,items.length-INITIAL_BATCH);
      for(let i=startIdx;i<items.length;i++){
        const it=items[i];
        if(prevTs===null||!isSameDay(prevTs,it.first))frag.appendChild(buildDateSeparator(it.first));
        frag.appendChild(_buildItemNode(it,true));
        prevTs=it.last;
      }
      area.appendChild(frag);
      renderedCount=total;
      _historyOldestTime=items[startIdx].first;
      _historyNoMore=!msgs.hasOlder&&startIdx===0;
    }
    area.scrollTop=area.scrollHeight;
    initFloatingDate();
    requestAnimationFrame(()=>{
      if(kcPid(activePid)!==pid)return;
      const t=K.metrics||(K.metrics={sum:0,n:0});
      t.last=Math.round(performance.now()-started);t.sum+=t.last;t.n++;
    });
  }else{
    const wasBot=area.scrollHeight-area.scrollTop-area.clientHeight<80;
    // Набор ВСЕХ отрисованных id — включая вторую, третью… фото альбома.
    const renderedIds=_renderedIdSet(area);
    const renderedRows=[...area.querySelectorAll('.msg-row[data-msgid],.sys-msg[data-msgid]')];
    const newestRenderedTime=renderedRows.reduce((max,row)=>{
      const t=Number(row.dataset.msgtime||0);return t>max?t:max;
    },0);
    const toAppend=[];
    for(const it of items){
      const have=it.ids.filter(id=>renderedIds.has(id));
      if(have.length){
        if(it.album){
          // Находим ВСЕ строки, относящиеся к этим сообщениям: фото могли быть
          // нарисованы как отдельные строки, пока albumId ещё не пришёл.
          const idSet=new Set(it.ids);
          const rows=[...area.querySelectorAll('.msg-row[data-msgid]')].filter(r=>{
            const own=[r.dataset.msgid,...(r.dataset.msgids?r.dataset.msgids.split(','):[])];
            return own.some(x=>idSet.has(x));
          });
          const stateKey=it.msgs.map(x=>(x.media?'m':x.fileAvailable?'f':'?')+(x._pending||x.groupPending?'p':'')+(x.delivered?'d':'')+(x.sendState==='failed'?'x':'')).join('');
          let stale=true;
          if(rows.length===1){
            const row=rows[0];
            const cur=(row.dataset.msgids||'').split(',').filter(Boolean);
            stale=!(row.dataset.albumId===it.albumId&&cur.length===it.ids.length&&cur.every((x,k)=>x===it.ids[k])&&row.dataset.albumState===stateKey);
          }
          if(stale&&rows.length){
            const node=buildAlbumRow(it.msgs,true);
            const nodeOuter=(node.classList&&node.classList.contains('msg-row-outer'))?node:(node.querySelector&&node.querySelector('.msg-row-outer'))||node;
            const firstOuter=rows[0].closest('.msg-row-outer')||rows[0];
            firstOuter.replaceWith(nodeOuter);
            for(let k=1;k<rows.length;k++)(rows[k].closest('.msg-row-outer')||rows[k]).remove();
          }
        }
        continue;
      }
      if(!newestRenderedTime||it.first>=newestRenderedTime)toAppend.push(it);
    }
    if(toAppend.length){
      const frag=document.createDocumentFragment();
      const prevSeps=area.querySelectorAll('.date-separator');
      const lastSep=prevSeps.length?prevSeps[prevSeps.length-1]:null;
      let prevTs=lastSep?parseInt(lastSep.dataset.dateTs):null;
      for(const it of toAppend){
        if(prevTs===null||!isSameDay(prevTs,it.first)){
          const sep=buildDateSeparator(it.first);
          frag.appendChild(sep);
          observeDateSeparator(sep);
        }
        frag.appendChild(_buildItemNode(it,false));
        prevTs=it.last;
      }
      area.appendChild(frag);
      renderedCount=total;
      if(_historyOldestTime===null&&items.length)_historyOldestTime=items[0].first;
      if(wasBot)area.scrollTop=area.scrollHeight;
    }
  }
  updateScrollBtn();syncDeliveredStatuses();
}

// Догрузка более старых сообщений порциями по 30 при скролле к верхнему краю.
async function loadOlderMessages(){
  if(_loadingOlder||_historyNoMore||!activePid||K.transition||K.jump?.token===_openingToken)return;
  const area=$('messagesArea');if(!area)return;
  _loadingOlder=true;
  try{
    const opening=_openingToken;
    const pid=activePid,ix=await kcIndex(pid);
    const first=kcRows()[0]?.dataset.msgid,at=ix.byId.get(first);
    const end=at===undefined?ix.rows.length:at;
    let start=Math.max(0,end-96);
    while(start>0&&ix.rows[start]?.a&&ix.rows[start-1].a===ix.rows[start].a)start--;
    const all=await kcRange(ix,start,end);
    if(opening!==_openingToken||K.jump?.token===opening||kcRows()[0]?.dataset.msgid!==first)return;
    if(_historyOldestTime===null){
      _historyNoMore=true;return;
    }
    const items=_buildDisplayItems(all);
    const renderedIds=_renderedIdSet(area);
    // Только элементы, которых ещё нет на экране и которые начались раньше текущей границы.
    const older=items.filter(it=>it.first<=_historyOldestTime&&!it.ids.some(id=>renderedIds.has(id)));
    if(!older.length){_historyNoMore=true;return;}
    const batch=older.slice(-30);
    const frag=document.createDocumentFragment();
    let prevTs=null;
    for(const it of batch){
      if(prevTs===null||!isSameDay(prevTs,it.first))frag.appendChild(buildDateSeparator(it.first));
      frag.appendChild(_buildItemNode(it,true));
      prevTs=it.last;
    }
    const prevHeight=area.scrollHeight;
    area.insertBefore(frag,area.firstChild);
    // Если день на стыке совпадает — убираем дублирующий разделитель
    const seps=[...area.querySelectorAll('.date-separator')];
    for(let k=0;k<seps.length-1;k++){
      const a=parseInt(seps[k].dataset.dateTs),b=parseInt(seps[k+1].dataset.dateTs);
      if(!isNaN(a)&&!isNaN(b)&&isSameDay(a,b)&&seps[k].nextElementSibling===seps[k+1])seps[k].remove();
    }
    area.scrollTop+=(area.scrollHeight-prevHeight);
    _historyOldestTime=batch[0].first;
    if(!start&&batch.length===older.length)_historyNoMore=true;
    kcLimitRows(true);
    renderedCount=area.querySelectorAll('.msg-row[data-msgid],.sys-msg[data-msgid]').length;
  }catch(e){
    console.warn('[history] loadOlder failed',e);
  }finally{
    _loadingOlder=false;
  }
}
function appendOrReloadMsg(pid,m){
  if(activePid!==pid)return;
  if(K.after&&!kcRow(m.id)){if(m.type==='sent'&&m.sendState!=='failed')kcLatest();else $('scrollDownBtn').classList.add('visible');return;}
  const area=$('messagesArea');
  // Второй и последующие элементы альбома требуют перестройки блока,
  // чтобы уже показанные фотографии объединились без дублей в DOM.
  if(m.albumId&&(m.media||m.fileAvailable)){scheduleAlbumRender(pid);return;}
  const ec=area.querySelector('.empty-chat');if(ec)ec.remove();
  // ── Дедупликация DOM: если строка уже есть — заменяем, не добавляем новую ──
  const existingRow=area.querySelector(`.msg-row[data-msgid="${m.id}"],.sys-msg[data-msgid="${m.id}"]`);
  if(existingRow){
    existingRow.replaceWith(buildRow(m));
    return;
  }
  const wasBot=area.scrollHeight-area.scrollTop-area.clientHeight<80;
  const newTs=_messageTimeMs(m);
  const rows=[...area.querySelectorAll('.msg-row[data-msgid],.sys-msg[data-msgid]')];
  const lastTs=rows.length?Number(rows[rows.length-1].dataset.msgtime||0):0;
  // Асинхронные WS-обработчики могут завершиться не в порядке eventId.
  // Не вставляем более старое сообщение после нового — перестраиваем DOM
  // из уже отсортированной истории IndexedDB.
  if(rows.length&&newTs<lastTs){
    loadChatHistory(pid,true).then(()=>{
      if(activePid===pid&&wasBot)area.scrollTop=area.scrollHeight;
    }).catch(()=>{});
    return;
  }
  // Проверяем нужен ли разделитель дат
  const allRows=area.querySelectorAll('.msg-row[data-msgid],.sys-msg[data-msgid]');
  const lastRow=allRows.length?allRows[allRows.length-1]:null;
  if(lastRow){
    const prevSep=area.querySelectorAll('.date-separator');
    const lastSep=prevSep.length?prevSep[prevSep.length-1]:null;
    const lastSepTs=lastSep?parseInt(lastSep.dataset.dateTs):null;
    const newTs=new Date(m.time).getTime();
    if(lastSepTs===null||!isSameDay(lastSepTs,newTs)){
      const sep=buildDateSeparator(newTs);
      area.appendChild(sep);
      observeDateSeparator(sep);
    }
  }
  area.appendChild(buildRow(m));
  if(wasBot)kcLimitRows(false);
  // Синхронизируем renderedCount чтобы loadChatHistory(false) не дублировал
  renderedCount=area.querySelectorAll('.msg-row[data-msgid],.sys-msg[data-msgid]').length;
  
  // ИСПРАВЛЕНИЕ: Автоскролл вниз если сообщение отправлено мною или если были в конце
  if(m.type==='sent'||(wasBot&&kcVisible(pid)&&!K.stopAnchor)){
    const token=_openingToken;
    kcStopAnchor();area.scrollTop=area.scrollHeight;
    _isScrollingUp=false;_lastScrollPos=area.scrollTop;
    // Уточняем после сворачивания поля ввода, если сам читатель не начал прокрутку.
    const placed=area.scrollTop;
    requestAnimationFrame(()=>{
      if(token!==_openingToken||activePid!==pid||K.transition||K.after||Math.abs(area.scrollTop-placed)>2)return;
      area.scrollTop=area.scrollHeight;_lastScrollPos=area.scrollTop;
    });
  }else{
    // Входящие сообщения: показываем бейдж если пользователь не в конце
    const badge=$('scrollBadge');
    if(badge){
      badge.textContent=(parseInt(badge.textContent)||0)+1;
      $('scrollDownBtn').classList.add('has-badge');
    }
  }
  updateScrollBtn();
}
function updateScrollBtn(){
  const area=$('messagesArea'),btn=$('scrollDownBtn');
  if(!area||!btn)return;
  
  // ИСПРАВЛЕНИЕ: Кнопка видна только если пользователь скроллит вверх или есть новые сообщения
  const d=area.scrollHeight-area.scrollTop-area.clientHeight;
  const badge=$('scrollBadge');
  const hasBadge=badge&&badge.textContent&&badge.textContent.trim()!=='';
  
  // Показываем кнопку если:
  // 1. Пользователь скроллит вверх (далеко от конца)
  // 2. Или есть новые сообщения (бейдж)
  const shouldShow=!!K.after||_isScrollingUp||hasBadge;
  btn.classList.toggle('visible',shouldShow);
  
  if(d<=100&&!hasBadge){
    if(badge)badge.textContent='';
    btn.classList.remove('has-badge');
  }
}
window.scrollToBottom=()=>{
  if(K.after)return kcLatest();
  const area=$('messagesArea');
  // ИСПРАВЛЕНИЕ: Откладываем прокрутку для синхронизации с input-полем
  requestAnimationFrame(()=>{
    setTimeout(()=>{
      area.scrollTo({top:area.scrollHeight,behavior:'smooth'});
      const badge=$('scrollBadge');
      if(badge)badge.textContent='';
      $('scrollDownBtn').classList.remove('has-badge');
      _isScrollingUp=false;
      _lastScrollPos=area.scrollHeight;
      updateScrollBtn();
    },100);
  });
};
_rebuildScrollHandler();
new ResizeObserver(()=>updateScrollBtn()).observe($('messagesArea'));

// ── CONTEXT MENU ──
let _ctx=null,_emo=null,_back=null;
function rmBack(){if(_back){_back.remove();_back=null;}}
function closeCtx(){if(_ctx){_ctx.remove();_ctx=null;}}
function closeEmo(){if(_emo){_emo.remove();_emo=null;}}
function closeAll(){closeCtx();closeEmo();rmBack();}
function mkBack(){rmBack();_back=document.createElement('div');_back.className='popup-backdrop';_back.addEventListener('click',e=>{e.stopPropagation();closeAll();});document.body.appendChild(_back);}
function _positionPopup(el, anchor, preferredW, preferredH){
  // Универсальное позиционирование попапа относительно anchor-элемента
  // Всегда остаётся внутри viewport по всем четырём сторонам
  const r = anchor.getBoundingClientRect();
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  // Math.ceil — защита от дробных пикселей на Retina
  const pw = Math.ceil(el.offsetWidth)  || preferredW || 220;
  const ph = Math.ceil(el.offsetHeight) || preferredH || 54;
  const GAP = 10; // отступ от края экрана

  // Горизонталь: центрируем по bubble, строго не выходим за экран
  let l = r.left + r.width / 2 - pw / 2;
  l = Math.max(GAP, Math.min(l, vw - pw - GAP));

  // Вертикаль: предпочитаем показывать ВЫШЕ anchor
  let t = r.top - ph - GAP;
  if(t < GAP){
    // Не влезает сверху — показываем снизу
    t = r.bottom + GAP;
  }
  // Если и снизу не влезает — прижимаем к нижнему краю
  if(t + ph > vh - GAP){
    t = Math.max(GAP, vh - ph - GAP);
  }

  el.style.left = l + 'px';
  el.style.top  = t + 'px';
}

function showEmo(msgId,anchor){
  closeEmo();
  if(!_back) mkBack();
  const p = document.createElement('div');
  p.className = 'emoji-picker';
  // Рендерим невидимо чтобы получить точный offsetWidth
  p.style.visibility = 'hidden';
  p.style.top = '-9999px';
  p.style.left = '-9999px';
  QUICK_EMOJIS.forEach(em=>{
    const b = document.createElement('div');
    b.className = 'emoji-pick-btn';
    b.textContent = em;
    b.addEventListener('click', e=>{
      e.stopPropagation();
      if(em==='➕'){closeAll(); showExtendedEmojiPicker(msgId,anchor);}
      else{toggleReaction(msgId,em); closeAll();}
    });
    p.appendChild(b);
  });
  document.body.appendChild(p);
  _emo = p;
  // Двойной rAF: первый кадр — браузер рассчитывает layout,
  // второй кадр — мы читаем точный offsetWidth и позиционируем
  requestAnimationFrame(()=>{
    requestAnimationFrame(()=>{
      p.style.visibility = '';
      p.style.top = '';
      p.style.left = '';
      _positionPopup(p, anchor, 310, 45);
    });
  });
}
function showExtendedEmojiPicker(msgId,anchor){
  closeEmo();
  if(!_back) mkBack();
  const panel = document.createElement('div');
  panel.className = 'emoji-picker-extended';
  const hdr = document.createElement('div');
  hdr.className = 'emoji-picker-header';
  const cb = document.createElement('span');
  cb.className = 'emoji-picker-close';
  cb.innerHTML = '<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M18 6 6 18" /> <path d="m6 6 12 12" /> </svg>';
  cb.addEventListener('click', e=>{e.stopPropagation(); closeAll();});
  hdr.appendChild(cb);
  panel.appendChild(hdr);
  const grid = document.createElement('div');
  grid.className = 'emoji-grid';
  EXTENDED_EMOJIS.slice(0,56).forEach(em=>{
    const btn = document.createElement('div');
    btn.className = 'emoji-grid-btn';
    btn.textContent = em;
    btn.addEventListener('click', e=>{e.stopPropagation(); toggleReaction(msgId,em); closeAll();});
    grid.appendChild(btn);
  });
  panel.appendChild(grid);
  document.body.appendChild(panel);
  _emo = panel;
  // Двойной rAF для точного замера высоты (grid может быть разной высоты)
  panel.style.visibility = 'hidden';
  panel.style.top = '-9999px';
  panel.style.left = '-9999px';
  requestAnimationFrame(()=>{
    requestAnimationFrame(()=>{
      panel.style.visibility = '';
      panel.style.top = '';
      panel.style.left = '';
      _positionPopup(panel, anchor, 300, 320);
    });
  });
}
function showCtx(m,anchor,tx,ty){
  if(m.uploading)return;
  _vib('impactMedium'); // тактильный отклик — открыто контекстное меню (long-press)
  closeAll();mkBack();const menu=document.createElement('div');menu.className='ctx-menu';
  const add=(ic,lb,fn,danger=false)=>{const el=document.createElement('div');el.className='ctx-item'+(danger?' danger':'');el.innerHTML=`<span>${ic}</span><span>${lb}</span>`;el.addEventListener('click',e=>{e.stopPropagation();fn();});menu.appendChild(el);};
  add('<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M8 14s1.5 2 4 2 4-2 4-2\" /> <line x1=\"9\" x2=\"9.01\" y1=\"9\" y2=\"9\" /> <line x1=\"15\" x2=\"15.01\" y1=\"9\" y2=\"9\" /> </svg>','Реакция',()=>{closeCtx();showEmo(m.id,anchor);});
  add('<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M20 20v-7a4 4 0 0 0-4-4H4\" /> <path d=\"M9 14 4 9l5-5\" /> </svg>','Ответить',()=>{closeAll();startReply(m.id);});
  // ── ЗАКРЕПИТЬ / ОТКРЕПИТЬ ──
  const pinned=getPinnedMsgs(activePid);
  const isAlreadyPinned=pinned.some(p=>p.id===m.id);
  if(isAlreadyPinned){
    add('<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M12 17v5\" /> <path d=\"M15 9.34V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H7.89\" /> <path d=\"m2 2 20 20\" /> <path d=\"M9 9v1.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h11\" /> </svg>','Открепить',()=>{closeAll();showConfirm({icon:'📍',title:'Открепить сообщение?',text:'Сообщение будет откреплено у всех участников чата.',yesLabel:'📍 Открепить',noLabel:'Отмена',onYes:()=>unpinMessage(m.id)});});
  }else{
    add('<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M12 17v5\" /> <path d=\"M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z\" /> </svg>','Закрепить',()=>{closeAll();pinMessage(m);});
  }
  if(m.voice){
    add('<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z\" /> <path d=\"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7\" /> <path d=\"M7 3v4a1 1 0 0 0 1 1h7\" /> </svg>','Сохранить в файлы',async()=>{
      closeAll();
      const fname='voice_'+Date.now()+'.webm';
      if(m.voice.data){await saveToFiles(m.voice.data,'audio/webm',fname,false);}
      else if(m.voice.blobId){await saveToFiles(m.voice.blobId,'audio/webm',fname,true);}
      else toast('Голосовое недоступно','err');
    });
  }
  if(m.videoNote){
    // Видео-кружок — сохраняем как видео файл (аналогично m.media видео)
    const vnExt=(m.videoMime||'video/webm').split('/')[1]?.split(';')[0]||'webm';
    const vnFname='video_note_'+Date.now()+'.'+vnExt;
    const vnMime=m.videoMime||'video/webm';
    add('<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z\" /> <path d=\"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7\" /> <path d=\"M7 3v4a1 1 0 0 0 1 1h7\" /> </svg>','Сохранить видео',async()=>{
      closeAll();
      if(m.videoBlobId){
        await saveToGallery(m.videoBlobId,vnMime,vnFname,true);
      }else if(m.videoData){
        await saveToGallery(m.videoData,vnMime,vnFname,false);
      }else{
        toast('Видео-кружок недоступен','err');
      }
    });
  }
  if(m.media){
    const isVid=m.media.type&&m.media.type.startsWith('video/');
    const ext=m.media.type?(m.media.type.split('/')[1]||'jpg'):'jpg';
    const fname=(isVid?'video_':'photo_')+Date.now()+'.'+ext;
    add('<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z\" /> <path d=\"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7\" /> <path d=\"M7 3v4a1 1 0 0 0 1 1h7\" /> </svg>',isVid?'Сохранить видео':'Сохранить в галерею',async()=>{
      closeAll();
      if(m.media.data){await saveToGallery(m.media.data,m.media.type||'image/jpeg',fname,false);}
      else if(m.media.blobId){await saveToGallery(m.media.blobId,m.media.type||'image/jpeg',fname,true);}
      else toast('Медиа недоступно','err');
    });
  }
  if(m.file?.data||m.file?.blobId){
    const isAudio=m.file.type?.startsWith('audio/');
    const label=isAudio?'Сохранить аудио':'Сохранить в файлы';
    add('<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z\" /> <path d=\"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7\" /> <path d=\"M7 3v4a1 1 0 0 0 1 1h7\" /> </svg>',label,async()=>{
      closeAll();
      if(m.file.data){await saveToFiles(m.file.data,m.file.type,m.file.name,false);}
      else if(m.file.blobId){await saveToFiles(m.file.blobId,m.file.type,m.file.name,true);}
      else toast('Файл недоступен','err');
    });
  }
  if(m.text)add('<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\" /> <path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\" /> </svg>','Копировать',()=>{closeAll();copyToClipboard(m.text).then(()=>toast('Скопировано ✓'));});
  add('<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M21.801 10A10 10 0 1 1 17 3.335\" /> <path d=\"m9 11 3 3L22 4\" /> </svg>','Выбрать',()=>{closeAll();enterSelectionMode(m.id);});
  if(!m.videoNote&&!/^video/.test(m.media?.type||m.file?.type||''))add('<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" /> </svg>','Переслать',()=>{closeAll();openForward(m.id);});
  if(m.type==='sent'&&!m.sticker&&!m.media&&!m.voice&&!m.file&&!m.fileAvailable)add('<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\" /> <path d=\"m15 5 4 4\" /> </svg>','Редактировать',()=>{closeAll();startEdit(m.id);});
  if(m.type==='sent'||activePid===MY_ID){const d=document.createElement('div');d.className='ctx-divider';menu.appendChild(d);add('<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M10 11v6" /> <path d="M14 11v6" /> <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" /> <path d="M3 6h18" /> <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /> </svg>','Удалить',()=>{closeAll();deleteMsg(m.id);},true);}
  document.body.appendChild(menu);_ctx=menu;
  requestAnimationFrame(()=>{const mw=menu.offsetWidth||180,mh=menu.offsetHeight||130;const vw=window.innerWidth,vh=window.innerHeight;let l=tx,t=ty;if(l+mw>vw-8)l=vw-mw-8;if(t+mh>vh-8)t=vh-mh-8;if(l<8)l=8;if(t<8)t=8;menu.style.left=l+'px';menu.style.top=t+'px';});
}

// ── MSG SEARCH ──
let srchM=[],srchI=0,srchOn=false;
function resetMsgSearch(){srchOn=false;$('msgSearchBar')?.classList.remove('open');$('searchToggleBtn')?.classList.remove('active');const i=$('msgSearchInput');if(i)i.value='';clrSrch();}
window.toggleMsgSearch=()=>{srchOn=!srchOn;$('msgSearchBar').classList.toggle('open',srchOn);$('searchToggleBtn').classList.toggle('active',srchOn);if(srchOn)setTimeout(()=>$('msgSearchInput').focus(),280);else clrSrch();};
window.closeMsgSearch=()=>{srchOn=false;$('msgSearchBar').classList.remove('open');$('searchToggleBtn').classList.remove('active');const i=$('msgSearchInput');if(i)i.value='';clrSrch();};
function clrSrch(){document.querySelectorAll('.bubble.search-match,.bubble.search-current').forEach(el=>el.classList.remove('search-match','search-current'));K.search++;srchM=[];srchI=0;const sc=$('searchCount');if(sc)sc.textContent='';}

window.onMsgSearch=()=>{clearTimeout(K.findTimer);clrSrch();K.findTimer=setTimeout(()=>kcSearch().catch(storageWarning),140);};window.searchNav=d=>kcNavigate(d);



// ── LEAVE / DELETE ──
window.leaveChat=async()=>{
  kcEndStickerPreview();
  const leaving=activePid;kcRemember();kcStopAnchor();K.nativePlace=null;clearTimeout(K.scrollTimer);K.unreadAnchor=null;
  // ИСПРАВЛЕНИЕ: перед выходом из чата — отправляем сигнал остановки typing и activity.
  // Собеседник немедленно уберёт "печатает..." (как в Telegram).
  if (activePid && wsUp) {
    K.opened='';_sendActiveChatState();
    // Сбрасываем таймер typing перед отправкой stop
    clearTimeout(window._tyd);
    window._tyd = null;
    // Отправляем typing=false если есть ключ
    sendTyping(false).catch(()=>{});
    // Отправляем activity=null (стоп всех активностей)
    _sendActivityStop(activePid).catch(()=>{});
  }
  if(activePid!==leaving)return;K.opened='';K.transition=false;++_openingToken;
  activePid='';stopPeerActivity();_stopConnDots();cancelEdit();cancelReply();resetMsgSearch();exitSelectionMode();closeAll();clearMediaPreview();if(isRecording)cancelRecording();_stopPreviewAudio();$('voicePreviewBar').classList.remove('active');
  // Закрываем видеоплеер если открыт
  if(typeof closeVideoLightbox==='function') window.closeVideoLightbox();
  // Мгновенно скрываем панель стикеров (position:fixed — висит поверх всех экранов)
  const sp=$('stickerPanel');
  if(sp){sp.classList.remove('open','frozen');document.removeEventListener('click',_stickerOutsideClick);}
  const ib=$('chatInputBar');if(ib)ib.classList.remove('sticker-mode','attach-mode');
  window._stickerNavLock=false;
  // Мгновенно скрываем панель вложений
  const asheet=$('attachSheet'),abackdrop=$('attachBackdrop');
  if(asheet){
    const agrid=asheet.querySelector('.attach-grid');
    if(agrid)agrid.classList.remove('attach-items-animate');
    asheet.classList.remove('open','dragging');asheet.style.transform='';
    document.removeEventListener('click',_attachOutsideClick);
  }
  if(abackdrop){abackdrop.classList.remove('open');abackdrop.style.opacity='';}
  // Убираем оверлей подсветки строки если остался
  document.querySelectorAll('.msg-row.row-highlighted').forEach(r=>{
    r.style.removeProperty('--hl-top');
    r.style.removeProperty('--hl-height');
    r.classList.remove('row-highlighted');
  });
  const hlOld=document.querySelector('.msg-row-hl');if(hlOld)hlOld.remove();
  // Скрываем панель закреплённого при выходе из чата
  const pb=$('pinnedBar');if(pb)pb.classList.remove('visible');
  goHome();
};

// ── Удаление личного чата: «у меня» или «у всех» (как в мессенджерах) ──
async function _deleteChatLocal(pid,{wipeKey=true}={}){
  await kcForget(pid);
  const wasActive=activePid===pid;
  if(wasActive){activePid='';stopPeerActivity();cancelEdit();cancelReply();resetMsgSearch();exitSelectionMode();closeAll();}
  try{
    const allMsgs=await loadMsgs(pid);
    for(const m of allMsgs){
      for(const id of [m.media?.blobId,m.voice?.blobId,m.file?.blobId,m.videoBlobId])if(id)deleteBlob(id);
    }
  }catch(e){}
  await clearMsgs(pid);
  await deleteChatData(pid);
  if(wipeKey)await forgetKey(pid);
  if(wasActive)goHome();
}
async function _sendChatWipe(pid){
  const key=keyCache[pid]||await loadPersistedKey(pid);
  if(!key||!wsUp)return false;
  const enc=await encData(ENC.encode(JSON.stringify({type:'chat-wipe',ts:Date.now()})),key);
  wsSend({type:'send-msg',target:pid,msgId:uid(),payload:payloadToB64(enc),silentPush:true});
  return true;
}
// Собеседник удалил чат у всех — чистим историю и у нас
async function handleInChatWipe(from){
  try{
    await withChatLock(from,async()=>{
      const allMsgs=await loadMsgs(from);
      for(const m of allMsgs)for(const id of [m.media?.blobId,m.voice?.blobId,m.file?.blobId,m.videoBlobId])if(id)deleteBlob(id);
      await clearMsgs(from);
    });
    const wasOpen=activePid===from;
    if(wasOpen){activePid='';stopPeerActivity();cancelEdit();cancelReply();resetMsgSearch();exitSelectionMode();closeAll();}
    await deleteChatData(from);
    // ключ шифрования оставляем: если собеседник напишет снова, чат откроется заново без повторного обмена
    if(wasOpen)goHome();
    toast(`${_memberProfile(from).name||from} удалил(а) чат у всех`,'warn');
  }catch(e){console.warn('chat-wipe',e);}
}
function _showChatDeleteChoices(pid){
  if(!pid)return;
  if(pid===MY_ID){toast('Чат "Избранное" нельзя удалить','warn');return;}
  const overlay=$('confirmOverlay'),allBtn=$('confirmGroupAllBtn');
  const name=(_memberProfile(pid).name||pid);
  $('confirmIcon').textContent='⚠';$('confirmTitle').textContent='Удалить чат';
  $('confirmText').textContent=`Выберите, где удалить переписку с «${name}».`;
  $('confirmYesBtn').textContent='Удалить у меня';$('confirmNoBtn').textContent='Отмена';
  if(allBtn){allBtn.textContent='Удалить у всех';allBtn.style.display='block';}
  const close=()=>{overlay.classList.remove('open');if(allBtn)allBtn.style.display='none';};
  $('confirmYesBtn').onclick=()=>{close();showConfirm({title:'Удалить чат у себя?',text:'История сообщений и ключ шифрования будут удалены с этого устройства. Собеседник не будет уведомлён.',yesLabel:'Удалить',noLabel:'Отмена',onYes:async()=>{await _deleteChatLocal(pid);toast('Чат удалён');}});};
  $('confirmNoBtn').onclick=()=>close();
  if(allBtn)allBtn.onclick=()=>{close();showConfirm({title:'Удалить чат у всех?',text:`Вся переписка будет безвозвратно удалена и у вас, и у «${name}».`,yesLabel:'Удалить у всех',noLabel:'Отмена',onYes:async()=>{
    if(!wsUp){toast('Нет соединения с сервером — удалить у всех не получится','err');return;}
    const ok=await _sendChatWipe(pid).catch(()=>false);
    if(!ok){toast('Не удалось отправить запрос собеседнику','err');return;}
    await _deleteChatLocal(pid);toast('Чат удалён у всех');}});};
  overlay.onclick=e=>{if(e.target===overlay)close();};
  overlay.classList.add('open');
}
window._showChatDeleteChoices=_showChatDeleteChoices;

window.deleteChat=async()=>{
  if(!activePid)return;
  if(activePid===MY_ID){toast('Чат "Избранное" нельзя удалить','warn');return;}
  if(String(activePid).startsWith('group:')){const g=await _groupByPid(activePid);if(g){_showGroupDeleteChoices(g);return;}}
  _showChatDeleteChoices(activePid);
};

// ══════════════════════════════════════════════════════
// ── БЛОКИРОВКА КОНТАКТА (Telegram-style) ──
// ══════════════════════════════════════════════════════
function kcAccessPacket(){
  const inbox=opt('contactsInbox',false),calls=opt('contactsCalls',false);
  const ids=a=>[...new Set(a.map(x=>String(x).toLowerCase()).filter(x=>x!==MY_ID&&/^[a-z0-9][a-z0-9-]{2,39}$/.test(x)))].sort();
  return {inbox,calls,blocked:ids(lsGet('bc_blocked_contacts',[])),
    contacts:inbox||calls?ids(loadContacts().map(c=>c.id)):[]};
}
function syncAccess(){
  if(!wsUp||!ws?.access802)return;
  const access802=kcAccessPacket(),key=JSON.stringify(access802);
  if(key===ws.lastAccess)return;
  if(wsSend({type:'access-set',access802}))ws.lastAccess=key;
}
function restrictContact(id,call=false){
  return isContactBlocked(id)||(opt(call?'contactsCalls':'contactsInbox',false)&&!loadContacts().some(c=>c.id===id));
}

function isContactBlocked(pid){
  const blocked=lsGet('bc_blocked_contacts',[]);
  return blocked.includes(pid);
}

function setContactBlocked(pid,block){
  let blocked=lsGet('bc_blocked_contacts',[]);
  if(block){
    if(!blocked.includes(pid))blocked.push(pid);
  }else{
    blocked=blocked.filter(id=>id!==pid);
  }
  lsSet('bc_blocked_contacts',blocked);syncAccess();
}


// ── Уведомления отдельных чатов ──
// Список хранится локально и передаётся серверу (set-muted): пуши приходят с сервера,
// поэтому заглушить их можно только там. Для групп ключ — 'group:<id>'.
const MUTED_KEY='bc_muted_chats';
const _BELL_OFF='<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.7 3A6 6 0 0 1 18 8a21.3 21.3 0 0 0 .6 5"/><path d="M17 17H3s3-2 3-9a4.67 4.67 0 0 1 .3-1.7"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/><path d="m2 2 20 20"/></svg>';
const _BELL='<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>';
const _muteKey=pid=>{pid=String(pid||'');return pid.startsWith('group:')?pid:pid.toLowerCase();};
const _mutedSet=()=>{let a=lsGet(MUTED_KEY,[]);return new Set(Array.isArray(a)?a:[]);};
const isChatMuted=pid=>_mutedSet().has(_muteKey(pid));
function kcSilentArchive(pid){
  return pid!==MY_ID&&opt('muteArchive',false)&&!!_chatsCache?.find(c=>c.peerId===pid)?.archived;
}
function kcMutePacket(){
  const packet={ids:[..._mutedSet()].sort()};
  if(_chatsCache){
    packet.archiveMuted=opt('muteArchive',false)
      ?_chatsCache.filter(c=>c.archived&&c.peerId!==MY_ID).map(c=>_muteKey(c.peerId)).sort():[];
  }
  return packet;
}
function _syncMuted(force=true){
  if(!wsUp)return;
  const packet=kcMutePacket(),key=JSON.stringify(packet);
  if(!force&&K.mutePacket===key)return;
  K.mutePacket=key;K.muteRequest=uid();
  wsSend({type:'set-muted',...packet,requestId:K.muteRequest,ephemeral:true});
}
function kcArchiveOptions(p){
  const keep=kcSection(p,'Новые сообщения');
  kcSwitch(keep,'muteArchive',kcBellOff(),'Заглушать уведомления',
    'Чаты останутся в архиве. Уведомления о сообщениях и звонках будут отключены.',()=>{
      sync();_syncMuted();renderChatList();_updateMuteUI(activePid);
      if(!wsUp)toast('Настройки push применятся при подключении');
    },false);
  const all=kcSwitch(keep,'keepArchived','archive','Оставлять в архиве',
    'Новые сообщения не вернут чаты в общий список. Уведомления останутся включёнными.',sync,false);
  const folders=kcSwitch(keep,'keepArchivedFolders','folder','Чаты из папок',
    'Оставлять в архиве чаты, добавленные в ваши папки',null,false);
  const help=kcEl('div','pf-note');p.append(help);
  function sync(){
    const silent=opt('muteArchive',false);
    all.hidden=all.previousElementSibling.hidden=silent;
    folders.hidden=folders.previousElementSibling.hidden=silent||opt('keepArchived',false);
    help.textContent=silent?'После возврата из архива у каждого чата снова действуют его настройки уведомлений.':
      'Чаты с отключёнными уведомлениями всегда остаются в архиве.';
  }
  sync();
}
function kcBellOff(){
  const icon=kcEl('span','settings-tog-icon');icon.innerHTML=_BELL_OFF;icon.setAttribute('aria-hidden','true');return icon;
}

function setChatMuted(pid,on){const s=_mutedSet(),k=_muteKey(pid);on?s.add(k):s.delete(k);lsSet(MUTED_KEY,[...s]);_syncMuted();_updateMuteUI(pid);}
function _updateMuteUI(pid){
  const b=$('muteChatBtn');if(!b||pid!==activePid)return;
  const m=isChatMuted(pid);
  b.style.display=(pid===MY_ID)?'none':'flex';
  if(kcSilentArchive(pid)){b.innerHTML=_BELL_OFF+'<span>Уведомления архива</span>';return;}
  b.innerHTML=(m?_BELL:_BELL_OFF)+'<span>'+(m?'Включить уведомления':'Выключить уведомления')+'</span>';
}
window.toggleMuteChat=function(){
  const pid=activePid;if(!pid||pid===MY_ID)return;
  if(kcSilentArchive(pid))return kcArchiveSettings();
  const m=!isChatMuted(pid);setChatMuted(pid,m);
  toast(m?'Уведомления этого чата выключены':'Уведомления этого чата включены');
  renderChatList();
};

function updateBlockUI(pid){
  const btn=$('blockContactBtn');
  if(!btn)return;
  const blocked=isContactBlocked(pid);
  const inputBar=$('chatInputBar');
  const banner=$('blockedBanner');
  if(blocked){
    // Кнопка становится ❌ (разблокировать)
    btn.innerHTML='<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"m15 9-6 6\" /> <path d=\"m9 9 6 6\" /> </svg>';
    btn.classList.add('block-active');
    btn.title='Разблокировать контакт';
    // Статус в шапке
    setPeerStatus('blocked','Контакт заблокирован');
    // Блокируем ввод
    if(inputBar)inputBar.classList.add('blocked-mode');
    if(banner)banner.classList.add('visible');
    // Отключаем кнопку отправки
    $('sendBtn').disabled=true;
  }else{
    // Кнопка становится 🚫 (заблокировать)
    btn.innerHTML='<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M4.929 4.929 19.07 19.071\" /> </svg>';
    btn.classList.remove('block-active');
    btn.title='Заблокировать контакт';
    // Возвращаем нормальный статус (только если не заблокированы самим собой)
    if(!lsGet(`bc_blocked_by_${pid}`,false)){updateBar();}
    else{setPeerStatus('blocked','Вы заблокированы');}
    // Разблокируем ввод
    if(inputBar)inputBar.classList.remove('blocked-mode');
    if(banner)banner.classList.remove('visible');
    // Восстанавливаем кнопку отправки
    updateSendBtn();
  }
}

async function _sendBlockSignal(pid, isBlocked){
  if(!wsUp||!keyCache[pid])return;
  try{
    const enc=await encData(ENC.encode(JSON.stringify({type:'block-status',blocked:isBlocked,ts:Date.now()})),keyCache[pid]);
    wsSend({type:'send-msg',target:pid,msgId:uid(),payload:payloadToB64(enc),ephemeral:true,silentPush:true});
  }catch(e){}
}

window.toggleBlockContact=function(){
  if(!activePid)return;
  if(activePid===MY_ID)return;
  const blocked=isContactBlocked(activePid);
  if(!blocked){
    // Блокируем
    showConfirm({
      icon:'<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <circle cx="12" cy="12" r="10" /> <path d="M4.929 4.929 19.07 19.071" /> </svg>',
      title:'Заблокировать контакт?',
      text:'Контакт будет заблокирован. Новые сообщения от него перестанут поступать. Вы сможете разблокировать его в любой момент.',
      yesLabel:'<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M4.929 4.929 19.07 19.071\" /> </svg> Заблокировать',
      noLabel:'Отмена',
      onYes:()=>{
        setContactBlocked(activePid,true);
        updateBlockUI(activePid);
        _sendBlockSignal(activePid,true).catch(()=>{});
        toast('Контакт заблокирован');
        renderChatList();
      }
    });
  }else{
    // Разблокируем
    showConfirm({
      icon:'<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <circle cx="12" cy="12" r="10" /> <path d="m15 9-6 6" /> <path d="m9 9 6 6" /> </svg>',
      title:'Разблокировать контакт?',
      text:'Контакт будет разблокирован. Вы снова сможете получать от него сообщения и общаться.',
      yesLabel:'<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"m15 9-6 6\" /> <path d=\"m9 9 6 6\" /> </svg> Разблокировать',
      noLabel:'Отмена',
      onYes:()=>{
        setContactBlocked(activePid,false);
        updateBlockUI(activePid);
        _sendBlockSignal(activePid,false).catch(()=>{});
        toast('Контакт разблокирован');
        renderChatList();
      }
    });
  }
};

document.addEventListener('visibilitychange',()=>{
  if(document.visibilityState==='hidden'){
    wsAudit('app_hidden');
    lastHiddenTime=Date.now();
    if(_nativePickerOpen){
      wsAudit('native_media_picker_hidden');
      return;
    }
    // ИСПРАВЛЕНИЕ: при сворачивании/закрытии приложения — отправляем stop typing/activity.
    // Собеседник немедленно уберёт "печатает..." даже если мы вышли из приложения.
    if (activePid && wsUp) {
      clearTimeout(window._tyd); window._tyd = null;
      sendTyping(false).catch(()=>{});
      _sendActivityStop(activePid).catch(()=>{});
    }
    // Точное серверное время выхода — сразу, не ждём закрытия сокета.
    if(wsUp) wsSend({type:'presence-hide'});
  } else {
    wsAudit('app_visible');
    const wasNativePicker=_nativePickerOpen;
    _nativePickerOpen=false;
    ensureWS();
    if(IS_MEDIAN)setTimeout(_probeMedianWebSocket,350);
    if(wsUp){wsSend({type:'presence-show'});K.sentPeer=null;}
    const hd=Date.now()-lastHiddenTime;
    if(wasNativePicker){ignoreNextVisibilityReturn=false;}
    else if(ignoreNextVisibilityReturn){ignoreNextVisibilityReturn=false;}
    else if(hd>3000){if(activePid)leaveChat();else goHome();}
    else if(activePid&&wsUp)wsSend({type:'query-presence',target:activePid});
  }
});
// Надёжная отправка last-seen и stop-typing при закрытии/сворачивании
window.addEventListener('pagehide', () => {
  if(_nativePickerOpen){wsAudit('native_media_picker_pagehide');return;}
  wsAudit('pagehide');
  // ИСПРАВЛЕНИЕ: отправляем stop-typing/activity при закрытии страницы
  if (activePid && wsUp) {
    clearTimeout(window._tyd); window._tyd = null;
    sendTyping(false).catch(()=>{});
    _sendActivityStop(activePid).catch(()=>{});
  }
  if(wsUp) wsSend({type:'presence-hide'});
});
window.addEventListener('beforeunload', () => {
  if(_nativePickerOpen){wsAudit('native_media_picker_beforeunload');return;}
  wsAudit('beforeunload');
  // ИСПРАВЛЕНИЕ: отправляем stop-typing/activity перед выгрузкой страницы
  if (activePid && wsUp) {
    clearTimeout(window._tyd); window._tyd = null;
    sendTyping(false).catch(()=>{});
    _sendActivityStop(activePid).catch(()=>{});
  }
  if(wsUp) wsSend({type:'presence-hide'});
});

$('contactsSearch')?.addEventListener('input',renderContacts);
$('homeSearch')?.addEventListener('input',()=>renderChatList());

// ── VOICE RECORDING ──
let mediaRecorder=null,audioChunks=[],isRecording=false;
let recStartTime=0,recTimerInterval=null,recAnimFrame=null;
let audioCtx=null,analyser=null,micStream=null;
let previewBlob=null,previewDur=0,previewWaveform=[];
let previewAudio=null,previewPlaying=false,previewRafId=null;
let pvbBarEls=[];
let _recActivityHb=null; // heartbeat для статуса "записывает"
const REC_WAVE_BARS=20;

function initRecWaveform(){const w=$('recWaveformLive');w.innerHTML='';for(let i=0;i<REC_WAVE_BARS;i++){const b=document.createElement('div');b.className='rec-wave-bar';b.style.height='3px';w.appendChild(b);}}
function animateRecWaveform(){if(!isRecording)return;const bars=$('recWaveformLive').children;if(analyser){const data=new Uint8Array(analyser.frequencyBinCount);analyser.getByteFrequencyData(data);const step=Math.floor(data.length/REC_WAVE_BARS);for(let i=0;i<REC_WAVE_BARS;i++){const h=Math.max(3,Math.round((data[i*step]/255)*20));if(bars[i])bars[i].style.height=h+'px';}}else{for(let i=0;i<bars.length;i++)bars[i].style.height=Math.max(3,Math.round(Math.random()*18))+'px';}recAnimFrame=requestAnimationFrame(animateRecWaveform);}
function updateRecTimer(){const el=Date.now()-recStartTime;const s=Math.floor(el/1000);$('recTimer').textContent=fmtDur(s);const pct=(el/(MAX_VOICE_SEC*1000))*100;const bar=$('recLimitBar');bar.style.width=Math.min(pct,100)+'%';bar.className='rec-limit-bar'+(pct>80?' crit':pct>55?' warn':'');if(el>=MAX_VOICE_SEC*1000)stopRecordingForPreview();}

window.toggleRecording=async function(){
  if(processingFiles)return;if(isRecording){stopRecordingForPreview();return;}
  K.recordPid=activePid;
  try{
    // ── СТУДИЙНЫЕ аудио-параметры (Идеально чистый звук Float32 48kHz) ──
    // Отключаем встроенную браузерную обработку, которая может "жевать" звук
    const stream=await navigator.mediaDevices.getUserMedia({audio:{
      channelCount:1,
      sampleRate:48000,
      echoCancellation:false, // Отключаем для максимальной чистоты (если в наушниках) или ставим true только если нужен эхоподав
      noiseSuppression:false, // Отключаем встроенный шумодав браузера (портит тембр)
      autoGainControl:false,  // Отключаем прыжки громкости
      latency:0,
    }});micStream=stream;
    try{
      audioCtx=new(window.AudioContext||window.webkitAudioContext)();
      analyser=audioCtx.createAnalyser();
      analyser.fftSize=64;
      // Применяем аудиофильтры к потоку и обновляем micStream
      micStream = _applyAudioFiltersToStream(stream, audioCtx, analyser);
      // Analyser уже подключен внутри _applyAudioFiltersToStream
    }catch(e){analyser=null;}
    
    const p = _netQuality.getParams();
    const bitrate = p.voiceBr;
    let mime='audio/webm;codecs=opus';
    if(!MediaRecorder.isTypeSupported(mime)){mime='audio/webm';}
    if(!MediaRecorder.isTypeSupported(mime)){mime='audio/ogg;codecs=opus';}
    if(!MediaRecorder.isTypeSupported(mime)){mime='';}
    mediaRecorder=new MediaRecorder(micStream,mime?{mimeType:mime,audioBitsPerSecond:bitrate}:{audioBitsPerSecond:bitrate});
    audioChunks=[];mediaRecorder.ondataavailable=e=>{if(e.data?.size>0)audioChunks.push(e.data);};
    const _recTimeslice = p.vnTs;
    mediaRecorder.start(_recTimeslice);
    isRecording=true;recStartTime=Date.now();initRecWaveform();
    $('voiceRecordOverlay').classList.add('active');$('micBtn').classList.add('recording');$('micBtn').innerHTML='<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" /> </svg>';
    _vib('impactMedium'); // тактильный отклик — началась запись
    recTimerInterval=setInterval(updateRecTimer,200);animateRecWaveform();
    // Сигнал "записывает голосовое" + heartbeat каждые 3с
    _sendActivitySignal(activePid,'recording');
    _recActivityHb=setInterval(()=>{if(activePid&&isRecording)_sendActivitySignal(activePid,'recording');},3000);
  }catch(e){if(e.name==='NotAllowedError')toast('Нет доступа к микрофону','err');else toast('Ошибка микрофона','err');}
};

window.cancelRecording=function(){if(!isRecording)return;clearInterval(_recActivityHb);_recActivityHb=null;_stopRecordingInternal();audioChunks=[];_sendActivityStop(activePid);_vib('notificationWarning');toast('Запись отменена');};

window.stopRecordingForPreview=async function(){
  if(!isRecording)return;const capturedStart=recStartTime,owner=K.recordPid;
  clearInterval(_recActivityHb);_recActivityHb=null;
  const chunks=await _stopRecordingInternal();if(!chunks?.length){toast('Пустая запись','warn');return;}
  const durSec=Math.max(1,Math.round((Date.now()-capturedStart)/1000));
  const blob=new Blob(chunks,{type:chunks[0]?.type||'audio/webm'});
  if(!blob.size){toast('Пустая запись','warn');return;}
  if(!owner||owner!==activePid)return;
  K.previewPid=owner;previewBlob=blob;previewDur=durSec;previewWaveform=generateWaveform();_showPreviewBar();
  _vib('impactLight'); // тактильный отклик — запись остановлена, готов предпросмотр
  _sendActivityStop(owner);
};

function _showPreviewBar(){const wfEl=$('pvbWaveform');wfEl.innerHTML='';pvbBarEls=[];for(let i=0;i<PREV_WF_BARS;i++){const b=document.createElement('div');b.className='pvb-bar';const v=previewWaveform[Math.floor(i*previewWaveform.length/PREV_WF_BARS)]||0.3;b.style.height=Math.max(3,Math.round(v*18))+'px';wfEl.appendChild(b);pvbBarEls.push(b);}$('pvbTimer').textContent=fmtDur(previewDur);$('pvbPlayBtn').innerHTML='<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\" /> </svg>';$('pvbPlayBtn').classList.remove('playing');$('voicePreviewBar').classList.add('active');}
function _stopPreviewAudio(){previewPlaying=false;cancelAnimationFrame(previewRafId);if(previewAudio){try{previewAudio.pause();}catch(e){}previewAudio=null;}const pb=$('pvbPlayBtn');if(pb){pb.innerHTML='<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" /> </svg>';pb.classList.remove('playing');}}
function _updatePreviewProgress(){
  if(!previewAudio||previewAudio.paused)return;
  // Используем previewDur (сохранённая длительность записи) — всегда точная,
  // в отличие от audio.duration который может быть NaN/Infinity для blob URL
  const dur=previewDur>0?previewDur:(()=>{const d=previewAudio.duration;return(d&&isFinite(d)&&d>0)?d:0;})();
  const cur=previewAudio.currentTime||0;
  const pct=dur>0?Math.min(cur/dur,1):0;
  $('pvbTimer').textContent=`${fmtDur(Math.floor(cur))} / ${fmtDur(Math.round(dur))}`;
  const count=Math.round(pct*pvbBarEls.length);
  pvbBarEls.forEach((b,i)=>{
    b.classList.toggle('played',i<count);
    b.classList.toggle('active-pvb',i===count-1&&count>0);
  });
  previewRafId=requestAnimationFrame(_updatePreviewProgress);
}
window.togglePreviewPlay=function(){
  if(!previewBlob)return;
  if(previewPlaying){previewAudio.pause();return;}
  if(!previewAudio){
    const url=URL.createObjectURL(previewBlob);
    previewAudio=new Audio(url);
    previewAudio.onended=()=>{
      previewPlaying=false;
      $('pvbPlayBtn').innerHTML='<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\" /> </svg>';
      $('pvbPlayBtn').classList.remove('playing');
      cancelAnimationFrame(previewRafId);
      $('pvbTimer').textContent=fmtDur(previewDur);
      pvbBarEls.forEach(b=>{b.classList.remove('played');b.classList.remove('active-pvb');});
    };
    previewAudio.onpause=()=>{
      previewPlaying=false;
      $('pvbPlayBtn').innerHTML='<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\" /> </svg>';
      $('pvbPlayBtn').classList.remove('playing');
      cancelAnimationFrame(previewRafId);
    };
    // Когда метаданные загрузятся — обновим прогресс если уже играем
    previewAudio.addEventListener('loadedmetadata',()=>{if(previewPlaying)_updatePreviewProgress();});
  }
  previewAudio.play().then(()=>{
    previewPlaying=true;
    $('pvbPlayBtn').innerHTML='<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <rect x=\"14\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\" /> <rect x=\"5\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\" /> </svg>';
    $('pvbPlayBtn').classList.add('playing');
    // Запускаем сразу — previewDur известен заранее
    cancelAnimationFrame(previewRafId);
    _updatePreviewProgress();
  }).catch(console.error);
};
window.seekPreview=function(e){
  if(!previewAudio)return;
  const dur=previewDur>0?previewDur:(()=>{const d=previewAudio.duration;return(d&&isFinite(d)&&d>0)?d:0;})();
  if(!dur)return;
  const r=$('pvbWaveform').getBoundingClientRect();
  const pct=Math.max(0,Math.min((e.clientX-r.left)/r.width,1));
  previewAudio.currentTime=pct*dur;
  if(!previewPlaying){
    const count=Math.round(pct*pvbBarEls.length);
    pvbBarEls.forEach((b,i)=>{b.classList.toggle('played',i<count);b.classList.toggle('active-pvb',i===count-1&&count>0);});
    $('pvbTimer').textContent=`${fmtDur(Math.floor(previewAudio.currentTime))} / ${fmtDur(Math.round(dur))}`;
  }
};

window.resumeRecording=async function(){
  clearInterval(_recActivityHb);_recActivityHb=null;
  _stopPreviewAudio();$('voicePreviewBar').classList.remove('active');const oldChunks=[...audioChunks];
  try{
    const stream=await navigator.mediaDevices.getUserMedia({audio:{
      channelCount:1,
      sampleRate:48000,
      echoCancellation:false,
      noiseSuppression:false,
      autoGainControl:false,
      latency:0,
    }});micStream=stream;
    try{
      audioCtx=new(window.AudioContext||window.webkitAudioContext)();
      analyser=audioCtx.createAnalyser();analyser.fftSize=64;
      const source=audioCtx.createMediaStreamSource(stream);
      const highPass=audioCtx.createBiquadFilter(); highPass.type='highpass'; highPass.frequency.value=60; highPass.Q.value=0.5;
      const compressor=audioCtx.createDynamicsCompressor(); compressor.threshold.value=-24; compressor.knee.value=30; compressor.ratio.value=3; compressor.attack.value=0.005; compressor.release.value=0.1;
      const gainNode=audioCtx.createGain(); gainNode.gain.value=1.2;
      source.connect(highPass); highPass.connect(compressor); compressor.connect(gainNode); gainNode.connect(analyser);
      const dest=audioCtx.createMediaStreamDestination(); gainNode.connect(dest); micStream=dest.stream;
    }catch(e){analyser=null;}
    const p = _netQuality.getParams();
    const bitrate2 = p.voiceBr;
    let mime='audio/webm;codecs=opus';
    if(!MediaRecorder.isTypeSupported(mime)){mime='audio/webm';}
    if(!MediaRecorder.isTypeSupported(mime)){mime='audio/ogg;codecs=opus';}
    if(!MediaRecorder.isTypeSupported(mime)){mime='';}
    mediaRecorder=new MediaRecorder(micStream,mime?{mimeType:mime,audioBitsPerSecond:bitrate2}:{audioBitsPerSecond:bitrate2});
    const _recTimeslice2 = p.vnTs;
    audioChunks=oldChunks;mediaRecorder.ondataavailable=e=>{if(e.data?.size>0)audioChunks.push(e.data);};mediaRecorder.start(_recTimeslice2);
    isRecording=true;recStartTime=Date.now()-previewDur*1000;initRecWaveform();
    $('voiceRecordOverlay').classList.add('active');$('micBtn').classList.add('recording');$('micBtn').innerHTML='<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" /> </svg>';
    _vib('impactMedium'); // тактильный отклик — запись продолжена
    recTimerInterval=setInterval(updateRecTimer,200);animateRecWaveform();previewBlob=null;previewDur=0;previewWaveform=[];
    _sendActivitySignal(activePid,'recording');
    _recActivityHb=setInterval(()=>{if(activePid&&isRecording)_sendActivitySignal(activePid,'recording');},3000);
  }catch(e){toast('Ошибка микрофона','err');$('voicePreviewBar').classList.add('active');}
};

window.cancelPreview=function(){clearInterval(_recActivityHb);_recActivityHb=null;_stopPreviewAudio();previewBlob=null;previewDur=0;previewWaveform=[];pvbBarEls=[];$('voicePreviewBar').classList.remove('active');_sendActivityStop(activePid);_vib('notificationWarning');toast('Запись удалена');};

window.sendPreviewVoice=async function(){
  if(!previewBlob||K.sendingVoice)return;
  const pid=K.previewPid,quote=replyTo,blob=previewBlob,dur=previewDur,wf=previewWaveform;
  if(!pid||pid!==activePid){toast('Откройте исходный чат для голосового','warn');return;}
  K.sendingVoice=true;
  clearInterval(_recActivityHb);_recActivityHb=null;_stopPreviewAudio();
  $('voicePreviewBar').classList.remove('active');
  try{
    const data=await readFileAsDataURL(blob);
    if(await sendVoiceMessage(data,dur,wf,pid,quote)){
      if(previewBlob===blob){previewBlob=null;previewDur=0;previewWaveform=[];pvbBarEls=[];}
      if(pid===activePid&&quote===replyTo)cancelReply();
      _vib('impactLight');
    }
  }catch(e){storageWarning();}
  finally{
    K.sendingVoice=false;
    if(pid===activePid&&previewBlob===blob)$('voicePreviewBar').classList.add('active');
  }
};

function _applyAudioFiltersToStream(stream, existingAudioCtx = null, existingAnalyser = null) {
  const audioCtx = existingAudioCtx || new (window.AudioContext || window.webkitAudioContext)();
  const source = audioCtx.createMediaStreamSource(stream);

  // 1. High-pass фильтр (убираем только инфразвук)
  const highPass = audioCtx.createBiquadFilter();
  highPass.type = 'highpass';
  highPass.frequency.value = 20;
  highPass.Q.value = 1.0;

  // 2. High Shelf фильтр для подъема высоких частот (кристальность)
  const highShelf = audioCtx.createBiquadFilter();
  highShelf.type = 'highshelf';
  highShelf.frequency.value = 5000;
  highShelf.gain.value = 6;

  // 3. Очень легкая компрессия для плотности без искажений
  const compressor = audioCtx.createDynamicsCompressor();
  compressor.threshold.value = -12;
  compressor.knee.value = 8;
  compressor.ratio.value = 1.2;
  compressor.attack.value = 0.001;
  compressor.release.value = 0.03;

  // 4. Усиление (Gain)
  const gainNode = audioCtx.createGain();
  gainNode.gain.value = 1.0;

  // Подключаем цепочку
  source.connect(highPass);
  highPass.connect(highShelf);
  highShelf.connect(compressor);
  compressor.connect(gainNode);

  // Если есть анализатор, подключаем его
  if (existingAnalyser) {
    gainNode.connect(existingAnalyser);
  }

  // Создаем MediaStreamDestination для передачи обработанного звука
  const dest = audioCtx.createMediaStreamDestination();
  gainNode.connect(dest);

  return dest.stream;
}

function _stopRecordingInternal(){return new Promise(resolve=>{clearInterval(recTimerInterval);cancelAnimationFrame(recAnimFrame);isRecording=false;$('voiceRecordOverlay').classList.remove('active');$('micBtn').classList.remove('recording');$('micBtn').innerHTML='<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 19v3" /> <path d="M19 10v2a7 7 0 0 1-14 0v-2" /> <rect x="9" y="2" width="6" height="13" rx="3" /> </svg>';$('recLimitBar').style.width='0%';$('recLimitBar').className='rec-limit-bar';if(micStream){micStream.getTracks().forEach(t=>t.stop());micStream=null;}if(audioCtx){try{audioCtx.close();}catch(e){}audioCtx=null;analyser=null;}if(mediaRecorder&&mediaRecorder.state!=='inactive'){mediaRecorder.addEventListener('stop',()=>resolve(audioChunks),{once:true});mediaRecorder.stop();}else resolve(audioChunks);});}
function generateWaveform(){const arr=[];for(let i=0;i<WF_BARS;i++)arr.push(Math.max(0.08,Math.min(1,Math.random()*0.9+0.08)));return arr;}

async function sendVoiceMessage(dataURL,duration,waveform,pid=activePid,quote=replyTo){
  if(!pid||isContactBlocked(pid))return null;
  if(pid&&await _groupByPid(pid)){const b=new Blob([base64ToArrayBuffer(dataURL.replace(/^data:[^,]+,/,''))],{type:'audio/webm'});return _sendGroupMessage('',{blob:b,name:'voice.webm',type:'audio/webm',size:b.size,durSec:duration,waveform,isVoice:true},null,pid,quote);}
  if(pid===MY_ID){
    const msgId=uid(),ts=Date.now();
    // Сохраняем голосовое в blobs
    try{const vbuf=base64ToArrayBuffer(dataURL.replace(/^data:[^,]+,/,''));await saveBlob(msgId+'_voice',vbuf);}catch(e){storageWarning();throw e;}
    const m={id:msgId,text:'',type:'sent',time:new Date(ts).toISOString(),reactions:{},edited:false,replyTo:quote||null,delivered:true,forwarded:false,voice:{waveform,blobId:msgId+'_voice',data:dataURL},voiceDuration:duration,voiceListened:true};
    await upsertMsg(MY_ID,m);await updateChat(MY_ID,{lastMsg:'Голосовое',lastMsgTime:ts});appendOrReloadMsg(MY_ID,m);if(activePid===pid&&replyTo===quote)cancelReply();return msgId;
  }
  let key;try{key=await ensureKey(pid);}catch(e){return;}
  const msgId=uid(),ts=Date.now();
  // ГАРАНТИРОВАННАЯ ДОСТАВКА: Сначала сохраняем сообщение в IDB и отображаем в UI
  try{const vbuf=base64ToArrayBuffer(dataURL.replace(/^data:[^,]+,/,''));await saveBlob(msgId+'_voice',vbuf);}catch(e){storageWarning();throw e;}
  const m={id:msgId,text:'',type:'sent',time:new Date(ts).toISOString(),reactions:{},edited:false,replyTo:quote||null,delivered:false,forwarded:false,voice:{waveform,blobId:msgId+'_voice',data:dataURL},voiceDuration:duration,voiceListened:false,_pending:!wsUp};
  await upsertMsg(pid,m);await updateChat(pid,{lastMsg:'Голосовое',lastMsgTime:ts});appendOrReloadMsg(pid,m);if(activePid===pid&&replyTo===quote)cancelReply();
  if(!wsUp)toast('Голосовое будет отправлено при подключении','warn');
  await drainPending(pid,key).catch(()=>{});
  // В очередь — до отправки. Уберётся только после msg-accepted от сервера.
  _outboxPush({msgId,peerId:pid,type:'voice',voiceBlobId:msgId+'_voice',waveform,duration,replyTo:quote||null,ts,nextTry:0,attempts:0});
  await kcQueueSaved();if(!wsUp)_markMsgPending(pid,msgId);
  if(wsUp)_outboxDrainSoon();return msgId;
}


// ══════════════════════════════════════════════════════════════════════
// ── ВИДЕО-КРУЖКИ (Video Notes) — Telegram-style ──
// ══════════════════════════════════════════════════════════════════════

// ── МИК-КНОПКА: РЕЖИМ + LONG-PRESS ──
let _micMode=lsGet('bc_mic_mode','voice'); // 'voice' | 'video'
let _micLongTimer=null;
let _micLongFired=false;
const MAX_VN_SEC=60;
const VN_CIRCUMFERENCE=2*Math.PI*120; // r=120 → ≈753.98

function _applyMicMode(animate){
  const btn=$('micBtn');
  if(!btn)return;
  const isVideo=_micMode==='video';
  if(animate){
    btn.classList.add('switch-anim');
    setTimeout(()=>{
      btn.innerHTML=isVideo?'<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z\" /> <circle cx=\"12\" cy=\"13\" r=\"3\" /> </svg>':'<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M12 19v3\" /> <path d=\"M19 10v2a7 7 0 0 1-14 0v-2\" /> <rect x=\"9\" y=\"2\" width=\"6\" height=\"13\" rx=\"3\" /> </svg>';
      btn.classList.toggle('mode-video',isVideo);
    },120);
    setTimeout(()=>btn.classList.remove('switch-anim'),300);
  }else{
    btn.innerHTML=isVideo?'<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z\" /> <circle cx=\"12\" cy=\"13\" r=\"3\" /> </svg>':'<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M12 19v3\" /> <path d=\"M19 10v2a7 7 0 0 1-14 0v-2\" /> <rect x=\"9\" y=\"2\" width=\"6\" height=\"13\" rx=\"3\" /> </svg>';
    btn.classList.toggle('mode-video',isVideo);
  }
}

function _toggleMicMode(){
  if(isRecording||_vnRecording)return;
  _micMode=(_micMode==='voice')?'video':'voice';
  lsSet('bc_mic_mode',_micMode);
  _applyMicMode(true);
  if(typeof _vib==='function')_vib('tick');
}

function _initMicBtn(){
  const btn=$('micBtn');
  if(!btn)return;
  _applyMicMode(false);

  function onDown(e){
    if(isRecording){return;}
    if(_vnRecording)return;
    if(processingFiles)return;
    e.preventDefault();
    _micLongFired=false;
    _micLongTimer=setTimeout(()=>{
      _micLongFired=true;
      if(_micMode==='video'){
        startVideoNote();
      }else{
        toggleRecording();
      }
    },300);
  }

  function onUp(e){
    if(_micLongTimer){clearTimeout(_micLongTimer);_micLongTimer=null;}
    if(_micLongFired)return;
    if(isRecording){stopRecordingForPreview();return;}
    if(_vnRecording){stopAndSendVideoNote();return;}
    _toggleMicMode();
  }

  btn.addEventListener('pointerdown',onDown,{passive:false});
  btn.addEventListener('pointerup',onUp);
  btn.addEventListener('pointercancel',()=>{if(_micLongTimer){clearTimeout(_micLongTimer);_micLongTimer=null;}});
  btn.addEventListener('contextmenu',e=>e.preventDefault());
}

// ── ЗАПИСЬ ВИДЕО-КРУЖКА ──
let _vnRecording=false;
let _vnStopping=false;
let _vnFlipping=false; // блокировка от закликивания (оставлено для совместимости)
let _vnPaused=false;   // запись на паузе
let _vnStream=null;
let _vnMediaRecorder=null;
let _vnChunks=[];
let _vnStartTime=0;
let _vnTimerIv=null;
let _vnFacingMode='user'; // только для первого старта и сброса
let _vnActivityHb=null;
// Список доступных видеокамер и текущий индекс
let _vnCameraDevices=[];
let _vnCameraIndex=0;
// Текущий mime-тип записи
let _vnMime='';

// Определяем mime один раз
function _vnPickMime(){
  // VP8 первым — на Android WebView он кодируется аппаратно почти всегда.
  // VP9 теоретически лучше по качеству, но программный кодировщик VP9
  // на слабом железе вызывает фризы. VP8 аппаратный = стабильный fps.
  const candidates=[
    'video/webm;codecs=vp8,opus',
    'video/webm;codecs=vp9,opus',
    'video/webm',
    'video/mp4',
    ''
  ];
  for(const m of candidates){if(!m||MediaRecorder.isTypeSupported(m))return m;}
  return '';
}

// Создаём MediaRecorder с адаптивным битрейтом по типу сети
function _vnCreateRecorder(){
  const p = _netQuality.getParams();
  const _vnVideoBr = p.videoBr;
  const _vnAudioBr = Math.min(p.voiceBr, 128000);
  const opts={};
  if(_vnMime)opts.mimeType=_vnMime;
  opts.videoBitsPerSecond=_vnVideoBr;
  opts.audioBitsPerSecond=_vnAudioBr;
  let rec;
  try{rec=new MediaRecorder(_vnStream,opts);}
  catch(first){
    // Некоторые Android WebView отвергают bitrateMode/битрейты даже при
    // поддержанном mime. Повторяем с минимальными стандартными параметрами.
    try{rec=new MediaRecorder(_vnStream,_vnMime?{mimeType:_vnMime}:{ });}
    catch(second){
      // Canvas captureStream бывает нестабилен на старых WebView — пишем
      // исходную камеру, чтобы не получить пустой/чёрный файл.
      if(_vnCamStream&&_vnCamStream!==_vnStream)rec=new MediaRecorder(_vnCamStream,_vnMime?{mimeType:_vnMime}:{ });
      else throw second;
    }
  }
  rec.ondataavailable=e=>{if(e.data&&e.data.size>0)_vnChunks.push(e.data);};
  const _vnTimeslice = p.vnTs;
  rec.start(_vnTimeslice);
  return rec;
}

// Является ли текущая камера фронтальной (для зеркала)
function _isFrontCamera(){
  if(_vnFacingMode==='environment')return false;
  if(_vnFacingMode==='user')return true;
  // По label если facingMode неизвестен
  const dev=_vnCameraDevices[_vnCameraIndex];
  if(!dev)return true;
  const lbl=(dev.label||'').toLowerCase();
  if(lbl.includes('back')||lbl.includes('rear')||lbl.includes('environment')||lbl.includes('задн'))return false;
  return true;
}

// ── КОНВЕЙЕР ВИДЕОКРУЖКА ──────────────────────────────────────────────
// Камера → скрытый <video> → <canvas> (квадрат, по центру) → captureStream →
// MediaRecorder. Запись идёт с canvas-трека, который не меняется никогда, поэтому
// камеру можно переключать прямо во время записи: MediaRecorder этого не замечает
// (раньше removeTrack/addTrack останавливал запись, а на многих Android нельзя
// держать две камеры одновременно).
let _vnCamStream=null,_vnRawAudioTrack=null,_vnSrcVideo=null,_vnCanvas=null,_vnCtx=null,_vnDrawRaf=0,_vnDrawOn=false;
async function _vnAttachStream(camStream){
  const p=_netQuality.getParams();
  _vnCamStream=camStream;
  const camVideo=camStream.getVideoTracks()[0];
  _vnRawAudioTrack=camStream.getAudioTracks()[0]||null;
  let audioTrack=null;
  if(_vnRawAudioTrack){
    const processed=_applyAudioFiltersToStream(new MediaStream([_vnRawAudioTrack]));
    audioTrack=processed.getAudioTracks()[0];
  }
  const settings=(camVideo.getSettings&&camVideo.getSettings())||{};
  if(settings.facingMode==='environment'||settings.facingMode==='user')_vnFacingMode=settings.facingMode;
  const size=Math.max(240,Math.min(p.vnW||480,p.vnH||480));
  const fps=p.vnFps||30;
  _vnCanvas=document.createElement('canvas');_vnCanvas.width=size;_vnCanvas.height=size;
  _vnCtx=_vnCanvas.getContext('2d',{alpha:false});
  _vnCtx.fillStyle='#000';_vnCtx.fillRect(0,0,size,size);
  _vnSrcVideo=document.createElement('video');
  _vnSrcVideo.muted=true;_vnSrcVideo.playsInline=true;_vnSrcVideo.autoplay=true;
  _vnSrcVideo.setAttribute('playsinline','');
  _vnSrcVideo.srcObject=new MediaStream([camVideo]);
  try{await _vnSrcVideo.play();}catch(e){}
  _vnDrawOn=true;
  let last=0;
  const draw=(now)=>{
    if(!_vnDrawOn)return;
    _vnDrawRaf=requestAnimationFrame(draw);
    if(now-last<1000/fps-4)return;
    last=now;
    const v=_vnSrcVideo;
    if(!v||v.readyState<2||!v.videoWidth)return;
    const vw=v.videoWidth,vh=v.videoHeight,side=Math.min(vw,vh);
    try{_vnCtx.drawImage(v,(vw-side)/2,(vh-side)/2,side,side,0,0,size,size);}catch(e){}
  };
  _vnDrawRaf=requestAnimationFrame(draw);
  const canvasStream=_vnCanvas.captureStream(fps);
  _vnStream=new MediaStream();
  _vnStream.addTrack(canvasStream.getVideoTracks()[0]);
  if(audioTrack)_vnStream.addTrack(audioTrack);
  const preview=$('vnPreview');
  preview.srcObject=new MediaStream([camVideo]);
  preview.style.transform=(_vnFacingMode==='user'?'scaleX(-1)':'scaleX(1)');
  try{await preview.play();}catch(e){}
}
function _vnCleanupPipeline(){
  _vnDrawOn=false;cancelAnimationFrame(_vnDrawRaf);_vnDrawRaf=0;
  try{if(_vnCamStream)_vnCamStream.getTracks().forEach(t=>t.stop());}catch(e){}
  try{if(_vnRawAudioTrack)_vnRawAudioTrack.stop();}catch(e){}
  if(_vnSrcVideo){try{_vnSrcVideo.pause();}catch(e){}_vnSrcVideo.srcObject=null;_vnSrcVideo=null;}
  _vnCamStream=null;_vnRawAudioTrack=null;_vnCanvas=null;_vnCtx=null;
}
async function _vnOpenCamera(constraintsList){
  let lastErr=null;
  for(const video of constraintsList){
    try{return await navigator.mediaDevices.getUserMedia({video,audio:false});}
    catch(e){lastErr=e;}
  }
  throw lastErr||new Error('camera unavailable');
}
async function flipCamera(){
  if(!_vnRecording||_vnFlipping||_vnStopping)return;
  _vnFlipping=true;
  const btn=$('vnFlipBtn');
  if(btn)btn.classList.add('flipping');
  const previousMode=_vnFacingMode;
  const targetMode=(previousMode==='user'?'environment':'user');
  const p=_netQuality.getParams();
  const oldTrack=_vnCamStream&&_vnCamStream.getVideoTracks()[0];
  const oldId=(oldTrack&&oldTrack.getSettings&&oldTrack.getSettings().deviceId)||'';
  const dim={width:{ideal:p.vnW},height:{ideal:p.vnH},frameRate:{ideal:p.vnFps}};
  try{
    if(!oldTrack)throw new Error('no video track');
    let devices=[];
    try{devices=(await navigator.mediaDevices.enumerateDevices()).filter(d=>d.kind==='videoinput'&&d.deviceId);}catch(e){}
    const rear=/back|rear|environment|world|задн|основн/i,front=/front|facetime|user|передн|фронт/i;
    const re=targetMode==='environment'?rear:front;
    let target=devices.find(d=>d.deviceId!==oldId&&re.test(d.label||''));
    if(!target&&devices.length>1)target=devices.find(d=>d.deviceId!==oldId);
    const tries=[];
    if(target)tries.push({deviceId:{exact:target.deviceId},...dim});
    tries.push({facingMode:{exact:targetMode},...dim},{facingMode:targetMode,...dim},{facingMode:targetMode});
    // Сначала освобождаем текущую камеру: на большинстве Android две камеры
    // одновременно открыть нельзя.
    oldTrack.stop();
    let newStream=null;
    try{newStream=await _vnOpenCamera(tries);}
    catch(err){
      // Не вышло — возвращаем прежнюю камеру, чтобы запись не осталась без картинки.
      try{newStream=await _vnOpenCamera([{facingMode:{exact:previousMode},...dim},{facingMode:previousMode}]);}catch(e2){}
      if(!newStream)throw err;
      throw Object.assign(new Error('flip-restored'),{restored:newStream});
    }
    _vnApplyCameraTrack(newStream,targetMode);
    if(typeof _vib==='function')_vib('tick');
  }catch(e){
    console.error('[VN] Flip failed:',e);
    if(e&&e.restored)_vnApplyCameraTrack(e.restored,previousMode);
    toast('Не удалось переключить камеру','err');
  }finally{
    setTimeout(()=>{if(btn)btn.classList.remove('flipping');_vnFlipping=false;},400);
  }
}
async function _vnApplyCameraTrack(newStream,wantedMode){
  const track=newStream.getVideoTracks()[0];
  const st=(track.getSettings&&track.getSettings())||{};
  _vnFacingMode=(st.facingMode==='user'||st.facingMode==='environment')?st.facingMode:wantedMode;
  _vnCamStream=newStream;
  const camOnly=new MediaStream([track]);
  if(_vnSrcVideo){_vnSrcVideo.srcObject=camOnly;try{await _vnSrcVideo.play();}catch(e){}}
  const preview=$('vnPreview');
  if(preview){
    preview.srcObject=new MediaStream([track]);
    preview.style.transform=(_vnFacingMode==='user'?'scaleX(-1)':'scaleX(1)');
    try{await preview.play();}catch(e){}
  }
}
window.flipCamera=flipCamera;

async function startVideoNote(){
  if(_vnRecording||isRecording||processingFiles)return;
  K.videoPid=activePid;

  // Всегда начинаем с фронтальной
  _vnFacingMode='user';
  _vnCameraIndex=0;
  _vnCameraDevices=[];

  const ov=$('vnRecordOverlay');
  ov.classList.add('active');

  const p = _netQuality.getParams();
  const _vnW = p.vnW;
  const _vnH = p.vnH;
  const _vnFps = p.vnFps;
  try{
    _vnStream=await navigator.mediaDevices.getUserMedia({
      video:{
        facingMode:'user',
        width: {exact:_vnW},
        height:{exact:_vnH},
        frameRate:{exact:_vnFps},
      },
      audio:{
        channelCount:1,
        sampleRate:48000,
        echoCancellation:false,
        noiseSuppression:false,
        autoGainControl:false,
        latency:0,
      }
    });
    await _vnAttachStream(_vnStream);
  }catch(e){
    // Fallback на 480p если устройство не тянет 720p
    try{
      _vnStream=await navigator.mediaDevices.getUserMedia({
        video:{
          facingMode:'user',
        width: {exact:480},
        height:{exact:480},
        frameRate:{exact:30},
        },
        audio:{
          channelCount:1,
          sampleRate:48000,
          echoCancellation:false,
          noiseSuppression:false,
          autoGainControl:false,
          latency:0,
        }
      });
      await _vnAttachStream(_vnStream);
    }catch(e2){
      if(e2.name==='NotAllowedError'||e2.name==='PermissionDeniedError')toast('Нет доступа к камере/микрофону','err');
      else toast('Ошибка камеры','err');
      return;
    }
  }

  // После получения стрима — перечисляем устройства (теперь deviceId заполнен)
  try{
    const allDevices=await navigator.mediaDevices.enumerateDevices();
    _vnCameraDevices=allDevices.filter(d=>d.kind==='videoinput'&&d.deviceId&&d.deviceId!=='');
  }catch(e){_vnCameraDevices=[];}

  // Инициализируем кнопку паузы в исходное состояние
  const pauseBtnInit=$('vnPauseBtn');
  if(pauseBtnInit){pauseBtnInit.classList.remove('paused');pauseBtnInit.innerHTML='<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <rect x=\"14\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\" /> <rect x=\"5\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\" /> </svg>';pauseBtnInit.title='Пауза';}

  // const preview=$('vnPreview'); // Перемещено выше
  // preview.srcObject=_vnStream; // Перемещено выше
  // preview.style.transform='scaleX(-1)'; // Перемещено выше
  // try{await preview.play();}catch(e){}

  _vnMime=_vnPickMime();
  _vnChunks=[];
  _vnMediaRecorder=_vnCreateRecorder();
  _vnRecording=true;
  _vnFlipping=false;
  _vnStartTime=Date.now();


  const ring=$('vnRingProg');
  ring.style.strokeDashoffset=VN_CIRCUMFERENCE;
  if(typeof _vib==='function')_vib('impactMedium');

  // requestAnimationFrame вместо setInterval — кольцо заполняется плавно 60fps
  // без рывков. Таймер (текст) обновляем только при смене секунды — не каждый кадр.
  let _lastSec=-1;
  function _vnRafTick(){
    if(!_vnRecording||_vnPaused)return; // пауза — не обновляем
    const elapsed=Date.now()-_vnStartTime;
    const sec=Math.floor(elapsed/1000);
    const timeEl=$('vnRecTime');
    if(sec!==_lastSec){
      _lastSec=sec;
      if(timeEl)timeEl.textContent=fmtDur(sec);
      const remainingSec=MAX_VN_SEC-sec;
      const isUrgent=remainingSec<=5&&remainingSec>=0;
      if(ring)ring.classList.toggle('urgent',isUrgent);
      if(timeEl)timeEl.classList.toggle('urgent',isUrgent);
      $('vnCircleWrap').classList.toggle('urgent',isUrgent);
    }
    const pct=Math.min(elapsed/(MAX_VN_SEC*1000),1);
    if(ring)ring.style.strokeDashoffset=(VN_CIRCUMFERENCE*(1-pct)).toFixed(3);
    if(elapsed>=MAX_VN_SEC*1000){stopAndSendVideoNote();return;}
    _vnTimerIv=requestAnimationFrame(_vnRafTick);
  }
  _vnTimerIv=requestAnimationFrame(_vnRafTick);

  if(activePid&&activePid!==MY_ID){
    _sendActivitySignal(activePid,'recording_video');
    _vnActivityHb=setInterval(()=>{if(activePid&&_vnRecording)_sendActivitySignal(activePid,'recording_video');},3000);
  }
}

function _stopVnInternal(){
  return new Promise(resolve=>{
    cancelAnimationFrame(_vnTimerIv);_vnTimerIv=null; // RAF handle
    clearInterval(_vnActivityHb);_vnActivityHb=null;
    _vnRecording=false;
    _vnFlipping=false;
    _vnPaused=false;
    // Сброс: следующая запись всегда начнётся с фронтальной камеры
    _vnFacingMode='user';
    _vnCameraIndex=0;
    _vnCameraDevices=[];
    _vnMime='';
    const ov=$('vnRecordOverlay');
    ov.classList.remove('active');
    $('vnRecTime').textContent='0:00';
    $('vnRecTime').classList.remove('urgent');
    $('vnRingProg').style.strokeDashoffset=VN_CIRCUMFERENCE;
    $('vnRingProg').classList.remove('urgent');
    $('vnCircleWrap').classList.remove('urgent','cancelling');
    const preview=$('vnPreview');
    preview.srcObject=null;
    // Сбрасываем состояние кнопки паузы
    const pauseBtn=$('vnPauseBtn');
    if(pauseBtn){pauseBtn.classList.remove('paused');pauseBtn.innerHTML='<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <rect x=\"14\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\" /> <rect x=\"5\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\" /> </svg>';pauseBtn.title='Пауза';}
    _vnCleanupPipeline();
    if(_vnStream){_vnStream.getTracks().forEach(t=>t.stop());_vnStream=null;}
    if(_vnMediaRecorder&&_vnMediaRecorder.state!=='inactive'){
      _vnMediaRecorder.addEventListener('stop',()=>resolve(_vnChunks),{once:true});
      _vnMediaRecorder.stop();
    }else{resolve(_vnChunks);}
  });
}

window.cancelVideoNote=async function(){
  if(!_vnRecording||_vnStopping)return;
  _vnStopping=true;
  // Если на паузе — возобновляем внутреннее состояние для корректной остановки
  if(_vnPaused){
    try{_vnMediaRecorder&&_vnMediaRecorder.state==='paused'&&_vnMediaRecorder.resume();}catch(e){}
    _vnPaused=false;
  }
  const circleWrap=$('vnCircleWrap');
  const cancelBtn=$('vnCancelBtn'),pauseBtn=$('vnPauseBtn');
  circleWrap.classList.remove('urgent');
  circleWrap.classList.add('cancelling');
  cancelBtn.classList.add('fading-out');
  if(pauseBtn)pauseBtn.classList.add('fading-out');
  if(typeof _vib==='function')_vib('notificationWarning');
  await new Promise(r=>setTimeout(r,220));
  await _stopVnInternal();
  circleWrap.classList.remove('cancelling');
  cancelBtn.classList.remove('fading-out');
  if(pauseBtn)pauseBtn.classList.remove('fading-out');
  _vnChunks=[];
  if(activePid)_sendActivityStop(activePid);
  toast('Запись отменена');
  _vnStopping=false;
};

window.stopAndSendVideoNote=async function(){
  if(!_vnRecording||_vnStopping)return;
  const pid=K.videoPid,quote=replyTo;
  if(!pid||pid!==activePid){toast('Чат изменился, видеокружок не отправлен','warn');return cancelVideoNote();}
  _vnStopping=true;
  const capturedStart=_vnStartTime;
  // Если на паузе — возобновляем перед финальной остановкой (чтобы собрать все чанки)
  if(_vnPaused){
    try{_vnMediaRecorder&&_vnMediaRecorder.state==='paused'&&_vnMediaRecorder.resume();}catch(e){}
    _vnPaused=false;
    await new Promise(r=>setTimeout(r,80));
  }
  const sendBtn=$('vnSendBtn'),cancelBtn=$('vnCancelBtn'),pauseBtn=$('vnPauseBtn');
  sendBtn.classList.add('launching');
  cancelBtn.classList.add('fading-out');
  if(pauseBtn)pauseBtn.classList.add('fading-out');
  if(typeof _vib==='function')_vib('notificationSuccess');
  await new Promise(r=>setTimeout(r,180));
  const chunks=await _stopVnInternal();
  sendBtn.classList.remove('launching');
  cancelBtn.classList.remove('fading-out');
  if(pauseBtn)pauseBtn.classList.remove('fading-out');
  _vnStopping=false;
  const durSec=Math.max(1,Math.round((Date.now()-capturedStart)/1000));
  if(!chunks||!chunks.length){toast('Пустая запись','warn');return;}
  const mimeType=chunks[0]?.type||'video/webm';
  const blob=new Blob(chunks,{type:mimeType});
  if(!blob.size){toast('Пустая запись','warn');return;}
  _sendActivityStop(pid);
  try{
    await sendVideoNoteMessageBuffer(null,durSec,mimeType,blob,pid,quote);
  }catch(e){
    toast('Ошибка подготовки видео-кружка','err');
    console.error('vn send error',e);
  }
};

// ── ПАУЗА / ПРОДОЛЖЕНИЕ ЗАПИСИ ВИДЕО-КРУЖКА ─────────────────────────────────
// Аналог resumeRecording() у голосовых — та же логика паузы MediaRecorder.
// ⏸ → ▶ (пауза) ; ▶ → ⏸ (продолжить запись)
window.togglePauseVideoNote=function(){
  if(!_vnRecording||_vnStopping)return;
  const pauseBtn=$('vnPauseBtn');
  const timeEl=$('vnRecTime');
  const circleWrap=$('vnCircleWrap');
  if(!_vnPaused){
    // ── Ставим на паузу ──
    try{
      if(_vnMediaRecorder&&_vnMediaRecorder.state==='recording'){
        _vnMediaRecorder.pause();
      }
    }catch(e){console.warn('vn pause err',e);}
    // Останавливаем RAF-таймер и activity heartbeat
    cancelAnimationFrame(_vnTimerIv);_vnTimerIv=null;
    // Замораживаем превью — ставим видеотрек на паузу
    const preview=$('vnPreview');
    if(preview&&!preview.paused)preview.pause();
    // Останавливаем activity heartbeat
    clearInterval(_vnActivityHb);_vnActivityHb=null;
    _vnPaused=true;
    // Визуальная обратная связь
    if(pauseBtn){pauseBtn.classList.add('paused');pauseBtn.innerHTML='<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\" /> </svg>';pauseBtn.title='Продолжить запись';}
    if(timeEl)timeEl.classList.add('paused');
    if(circleWrap)circleWrap.classList.add('paused');
    if(typeof _vib==='function')_vib('impactLight');
    if(activePid)_sendActivityStop(activePid);
  }else{
    // ── Продолжаем запись ──
    try{
      if(_vnMediaRecorder&&_vnMediaRecorder.state==='paused'){
        _vnMediaRecorder.resume();
      }
    }catch(e){console.warn('vn resume err',e);}
    // Возобновляем превью
    const preview=$('vnPreview');
    if(preview&&preview.paused)preview.play().catch(()=>{});
    _vnPaused=false;
    // Перезапускаем RAF-таймер от текущей позиции
    // (_vnStartTime остаётся неизменным — отсчёт от начала записи)
    const ring=$('vnRingProg');
    let _resumeLastSec=-1;
    function _vnRafResume(){
      if(!_vnRecording||_vnPaused)return;
      const elapsed=Date.now()-_vnStartTime;
      const sec=Math.floor(elapsed/1000);
      if(sec!==_resumeLastSec){
        _resumeLastSec=sec;
        if(timeEl)timeEl.textContent=fmtDur(sec);
        const remainingSec=MAX_VN_SEC-sec;
        const isUrgent=remainingSec<=5&&remainingSec>=0;
        if(ring)ring.classList.toggle('urgent',isUrgent);
        if(timeEl)timeEl.classList.toggle('urgent',isUrgent);
        if(circleWrap)circleWrap.classList.toggle('urgent',isUrgent);
      }
      const pct=Math.min(elapsed/(MAX_VN_SEC*1000),1);
      if(ring)ring.style.strokeDashoffset=(VN_CIRCUMFERENCE*(1-pct)).toFixed(3);
      if(elapsed>=MAX_VN_SEC*1000){stopAndSendVideoNote();return;}
      _vnTimerIv=requestAnimationFrame(_vnRafResume);
    }
    _vnTimerIv=requestAnimationFrame(_vnRafResume);
    // Возобновляем activity heartbeat
    if(activePid&&activePid!==MY_ID){
      _sendActivitySignal(activePid,'recording_video');
      _vnActivityHb=setInterval(()=>{if(activePid&&_vnRecording&&!_vnPaused)_sendActivitySignal(activePid,'recording_video');},3000);
    }
    // Визуальная обратная связь
    if(pauseBtn){pauseBtn.classList.remove('paused');pauseBtn.innerHTML='<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <rect x=\"14\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\" /> <rect x=\"5\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\" /> </svg>';pauseBtn.title='Пауза';}
    if(timeEl)timeEl.classList.remove('paused');
    if(circleWrap)circleWrap.classList.remove('paused');
    if(typeof _vib==='function')_vib('impactLight');
  }
};

// ── ОТПРАВКА ВИДЕО-КРУЖКА ЧЕРЕЗ ЧАНКОВЫЙ ПРОТОКОЛ ──────────────────────────
// Проблема: base64 видео в одном зашифрованном WS-сообщении → слишком большой
// payload, WebView/сервер молча дропает или получатель видит чёрный кружок.
// Решение: используем тот же store-file-header / store-chunks / file-available
// протокол что и для обычных файлов. Имя файла — «__vnote__<msgId>»,
// по которому получатель распознаёт видео-кружок и рендерит его правильно.
const VN_FILE_PREFIX = '__vnote__';

async function sendVideoNoteMessageBuffer(fileBuffer,durSec,mimeType,blob,pid=activePid,quote=replyTo){
  // Кружок отправляется тем же надёжным файловым путём: очередь → чанки →
  // подтверждение сервера. Никаких отдельных «ручных» загрузок.
  const fileBlob = blob || new Blob([fileBuffer], {type: mimeType||'video/webm'});
  const fileInfo = {
    blob: fileBlob,
    // Имя будет сформировано внутри sendSingleMsg после создания единого ID
    // сообщения. Нельзя передавать заранее созданный ID как existingId:
    // тогда sendSingleMsg считает сообщение уже существующим и пропускает
    // локальный upsert + appendOrReloadMsg, хотя файл всё равно попадает в
    // очередь и доходит до получателя.
    name: 'video-note.webm',
    type: mimeType || 'video/webm',
    size: fileBlob.size,
    isVideoNote: true,
    durSec: durSec || 0,
    replyTo:quote||null
  };
  if(!pid||!await sendSingleMsg('',fileInfo,null,pid,quote))return;
  if(activePid===pid&&quote===replyTo)cancelReply();
}

// Старая функция оставлена как fallback (dataURL → buffer)
async function sendVideoNoteMessage(dataURL, durSec, mimeType) {
  let fileBuffer;
  try {
    const b64 = dataURL.replace(/^data:[^,]+,/, '');
    fileBuffer = base64ToArrayBuffer(b64);
  } catch(e) {
    toast('Ошибка подготовки видео-кружка', 'err');
    return;
  }
  const blob = new Blob([fileBuffer], { type: mimeType });
  await sendVideoNoteMessageBuffer(fileBuffer, durSec, mimeType, blob);
}

// ── ОТОБРАЖЕНИЕ ВИДЕО-КРУЖКА В ЧАТЕ ──
let _currentVnVideo=null;
let _currentVnReset=null;
const VN_SMALL=152;
const VN_BIG=268;

function buildVideoNoteBubble(m,isSent){
  if(!m.voiceDuration&&m.duration)m.voiceDuration=m.duration; // сообщения из групп
  const totalSec=m.voiceDuration||0;
  const dotHidden=!!m.voiceListened;
  const wrap=document.createElement('div');
  wrap.className='vn-bubble-wrap '+(isSent?'sent':'recv');
  const vid=document.createElement('video');
  vid.className='vn-thumb-video';
  vid.playsInline=true;
  vid.preload='metadata';
  vid.loop=false;
  vid.muted=false;
  vid.style.cssText=`position:absolute;top:0;left:0;width:100%;height:100%;object-fit:cover;display:block;transform:scale(1.06);transform-origin:center center;`;

  // ── FIX: загрузка видео с правильным управлением ObjectURL ──
  let _activeObjectURL=null;
  function _revokeObjectURL(){if(_activeObjectURL){URL.revokeObjectURL(_activeObjectURL);_activeObjectURL=null;}}

  // ── FIX чёрного кружка ──────────────────────────────────────────────────
  // На многих Android WebView (включая Median.co) <video> с preload="metadata"
  // не рисует первый кадр пока не начнётся воспроизведение — элемент остаётся
  // полностью чёрным. Решение: после loadeddata принудительно "перематываем"
  // на крошечный таймкод (0.001с) — это форсирует декодирование и отрисовку
  // кадра без видимого воспроизведения. Применяется один раз при первой загрузке.
  let _posterExtracted=false;
  function _extractPosterFrame(){
    if(_posterExtracted)return;
    _posterExtracted=true;
    try{
      if(vid.currentTime===0){
        // Сикаем на крошечный сдвиг — браузер декодирует и отрисует кадр
        vid.currentTime=0.001;
      }
    }catch(e){}
  }
  vid.addEventListener('loadeddata',_extractPosterFrame);
  vid.addEventListener('loadedmetadata',_extractPosterFrame);
  // На случай если события не сработали (некоторые WebView) — фоллбек по таймауту
  vid.addEventListener('canplay',_extractPosterFrame);

  function _setVideoSrc(src, keepObjectURL=false){
    // Не отзывать URL, который прямо сейчас назначается видео: прежняя
    // реализация сначала записывала его в _activeObjectURL, а затем тут же
    // отзывала внутри этой функции, из-за чего локальный кружок оставался
    // пустым после перерисовки сообщения из IndexedDB.
    if(_activeObjectURL && _activeObjectURL!==src) _revokeObjectURL();
    _activeObjectURL=keepObjectURL?src:null;
    _posterExtracted=false;
    vid.src=src;
    vid.load();
  }

  // ── PENDING: видео-кружок ещё не скачан — показываем кнопку скачивания ──
  // (как у файловых миниатюр), вместо автоматической загрузки в фоне.
  const isPending=!!m._vnPending;
  let dlOverlay=null;

  function _buildDownloadOverlay(){
    const ov=document.createElement('div');
    ov.className='vn-dl-wrap';
    const btn=document.createElement('div');
    btn.className='vn-dl-btn';
    btn.innerHTML='<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M12 15V3\" /> <path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" /> <path d=\"m7 10 5 5 5-5\" /> </svg>';
    btn.title='Скачать видео-кружок';
    btn.onclick=e=>{
      e.stopPropagation();
      _startVnoteDownload();
    };
    ov.appendChild(btn);
    return ov;
  }

  function _buildSpinnerOverlay(){
    const ov=document.createElement('div');
    ov.className='vn-dl-wrap';
    const spinner=document.createElement('div');
    spinner.className='vn-dl-spinner';
    spinner.dataset.fileid=m.id;
    spinner.innerHTML=`<svg viewBox="0 0 42 42"><circle class="vn-dl-spinner-track" cx="21" cy="21" r="19"/><circle class="vn-dl-spinner-fill" cx="21" cy="21" r="19" stroke-dasharray="119" stroke-dashoffset="119"/></svg><div class="vn-dl-spinner-icon"><svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 15V3" /> <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /> <path d="m7 10 5 5 5-5" /> </svg></div>`;
    ov.appendChild(spinner);
    return ov;
  }

  function _startVnoteDownload(){
    if(!dlOverlay)return;
    const spinnerOv=_buildSpinnerOverlay();
    dlOverlay.replaceWith(spinnerOv);
    dlOverlay=spinnerOv;
    const videoMime=m.videoMime||'video/webm';
    _downloadVideoNote(m.id,m._vnSenderId||(isSent?activePid:m._vnSenderId)||activePid,videoMime).catch(()=>{
      toast('Ошибка загрузки видео-кружка','err');
      const dlOv=_buildDownloadOverlay();
      dlOverlay.replaceWith(dlOv);
      dlOverlay=dlOv;
    });
  }

  if(isPending){
    dlOverlay=_buildDownloadOverlay();
  } else if(m._videoDataForRender && (m._videoDataForRender.startsWith('data:')||m._videoDataForRender.startsWith('blob:'))){
    // Временное поле для рендера — blob уже сохранён, используем dataURL/objectURL для немедленного показа
    _setVideoSrc(m._videoDataForRender);
  } else if(m.videoData && (m.videoData.startsWith('data:')||m.videoData.startsWith('blob:')||m.videoData.startsWith('http'))){
    // dataURL или ObjectURL доступен напрямую (свежее сообщение отправителя)
    _setVideoSrc(m.videoData);
  } else if(m.videoBlobId){
    // Загружаем из IndexedDB — создаём ObjectURL и держим его живым
    (async()=>{
      try{
        const buf=await loadBlob(m.videoBlobId);
        if(!buf){wsAudit('missing_video_error');return;}
        const mime=m.videoMime||'video/webm';
        const blob=new Blob([buf],{type:mime});
        const objectURL=URL.createObjectURL(blob);
        _setVideoSrc(objectURL,true);
      }catch(e){console.error('vn blob load error',e);}
    })();
  }

  // Освобождаем ObjectURL когда элемент убирается из DOM
  const observer=new MutationObserver(()=>{
    if(!document.contains(wrap)){_revokeObjectURL();observer.disconnect();}
  });
  observer.observe(document.body,{childList:true,subtree:true});

  function makeSvgRing(sz){
    // sz = размер внутреннего кружка (circleWrap).
    // SVG живёт в outer (sz+8) → viewBox и пиксели тоже sz+8.
    // Кольцо: cx=cy=(sz+8)/2, r=(sz+8)/2 - strokeW/2 → чётко по краю outer.
    const outerSz = sz + 8;
    const strokeW = 5;
    const cx = outerSz / 2;
    const cy = outerSz / 2;
    const r  = cx - strokeW / 2;
    const circ = 2 * Math.PI * r;
    const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox', `0 0 ${outerSz} ${outerSz}`);
    svg.style.cssText = `position:absolute;top:0;left:0;width:${outerSz}px;height:${outerSz}px;pointer-events:none;overflow:visible;`;
    svg.classList.add('vn-ring-svg-play');
    svg.style.opacity = '0';
    const track = document.createElementNS('http://www.w3.org/2000/svg','circle');
    track.setAttribute('cx', cx+''); track.setAttribute('cy', cy+''); track.setAttribute('r', r+'');
    track.setAttribute('fill','none');
    track.setAttribute('stroke','rgba(255,255,255,.25)');
    track.setAttribute('stroke-width', strokeW+'');
    const prog = document.createElementNS('http://www.w3.org/2000/svg','circle');
    prog.setAttribute('cx', cx+''); prog.setAttribute('cy', cy+''); prog.setAttribute('r', r+'');
    prog.setAttribute('fill','none');
    prog.setAttribute('stroke','var(--g)');
    prog.setAttribute('stroke-width', strokeW+'');
    prog.setAttribute('stroke-linecap','round');
    prog.style.cssText = `transform:rotate(-90deg);transform-origin:${cx}px ${cy}px;`;
    prog.setAttribute('stroke-dasharray', circ.toFixed(2));
    prog.setAttribute('stroke-dashoffset', circ.toFixed(2));
    svg.appendChild(track); svg.appendChild(prog);
    return {svg, prog, circ, r, cx, cy, sz, outerSz};
  }

  let curSz=VN_SMALL;
  let svgObj=makeSvgRing(curSz);
  // pauseDot как SVG-circle внутри кольцевого SVG — не обрезается
  let pauseDotEl=document.createElementNS('http://www.w3.org/2000/svg','circle');
  pauseDotEl.setAttribute('r','6');
  pauseDotEl.setAttribute('fill','#fff');
  pauseDotEl.setAttribute('stroke','rgba(0,0,0,.25)');
  pauseDotEl.setAttribute('stroke-width','1');
  pauseDotEl.style.cssText='opacity:0;transition:opacity .18s;';
  svgObj.svg.appendChild(pauseDotEl);

  // ── Новая структура DOM: outer → (inner круг с overflow:hidden + SVG кольцо поверх) ──
  // outer — без overflow:hidden, размер задаётся здесь
  const outer=document.createElement('div');
  outer.className='vn-thumb-outer';
  outer.style.cssText=`width:${VN_SMALL+8}px;height:${VN_SMALL+8}px;`;

  // inner — overflow:hidden, вписан внутрь outer с отступом 4px под кольцо
  const circleWrap=document.createElement('div');
  circleWrap.className='vn-thumb-circle';
  // top/left/right/bottom через CSS — абсолютный внутри outer

  circleWrap.appendChild(vid);

  outer.appendChild(circleWrap);
  // SVG кольцо поверх — position:absolute внутри outer, не обрезается
  outer.appendChild(svgObj.svg);

  // Кнопка/спиннер скачивания (если кружок ещё не загружен)
  if(dlOverlay)outer.appendChild(dlOverlay);

  // ФИКС ПРОГРЕССА ОТПРАВКИ: если это отправленный кружок и он ещё загружается — показываем upload-спиннер
  if(isSent && m.uploading !== false && !m.delivered && !isPending){
    // Проверяем есть ли активный upload для этого fileId
    const _vnUploadUI = uploadUIs.get(m.id);
    if(!_vnUploadUI){
      // Создаём upload-спиннер поверх кружка
      const _vnUpOv=document.createElement('div');
      _vnUpOv.className='vn-dl-wrap vn-upload-wrap'; // vn-upload-wrap отключает анимацию пульса
      const _vnUpSpinner=document.createElement('div');
      _vnUpSpinner.className='vn-dl-spinner';
      _vnUpSpinner.dataset.fileid=m.id;
      _vnUpSpinner.innerHTML=`<svg viewBox="0 0 42 42"><circle class="vn-dl-spinner-track" cx="21" cy="21" r="19"/><circle class="vn-dl-spinner-fill" cx="21" cy="21" r="19" stroke-dasharray="119" stroke-dashoffset="119"/></svg><div class="vn-dl-spinner-icon"><svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="m17 8-5-5-5 5"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/></svg></div>`;
      _vnUpOv.appendChild(_vnUpSpinner);
      outer.appendChild(_vnUpOv);
      // Регистрируем в uploadUIs чтобы updateUploadProgress работал
      const _vnFill=_vnUpSpinner.querySelector('.vn-dl-spinner-fill');
      registerUploadUI(m.id,_vnUpSpinner,_vnFill,null);
    }
  }

  // ── Overlay-плашки на кружке (Telegram-стиль, как у обычного видео) ──
  // 1. Длительность + dot непросмотренного — левый нижний угол
  const durPill=document.createElement('div');
  durPill.className='vn-dur-pill';
  const dot=document.createElement('span');
  dot.className='vn-unread-dot'+(dotHidden?' hidden':'');
  const timerEl=document.createElement('span');
  timerEl.textContent=fmtDur(totalSec);
  durPill.appendChild(dot);
  durPill.appendChild(timerEl);

  // 2. Время + галочки — правый нижний угол
  const metaPill=document.createElement('div');
  metaPill.className='vn-meta-pill';
  const timeEl=document.createElement('span');
  timeEl.className='msg-time-inline';
  timeEl.textContent=new Date(m.time).toLocaleTimeString('ru',{hour:'2-digit',minute:'2-digit'});
  metaPill.appendChild(timeEl);
  if(isSent){
    const tk=document.createElement('span');
    // ФИКС ЧАСИКОВ: показываем часики если ожидает отправки
    if(m._pending){
      tk.className='msg-ticks pending';
      tk.innerHTML='<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>';
    } else {
      tk.className='msg-ticks'+(m.delivered?' double':' single');
      tk.innerHTML = m.delivered?'<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M18 6 7 17l-5-5" /> <path d="m22 10-7.5 7.5L13 16" /> </svg>':'<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M20 6 9 17l-5-5" /> </svg>';
    }
    metaPill.appendChild(tk);
  }

  outer.appendChild(durPill);
  outer.appendChild(metaPill);

  wrap.appendChild(outer);

  let expanded=false,playing=false,rafId=null;
  let _ringReady=false; // true когда кольцо разрешено показывать (после завершения разворота)
  function _setPlaying(v){playing=v;wrap.classList.toggle('vn-playing',v);}
  // Обработчик клика вне кружка для сворачивания
  let _outsideClickHandler=null;

  function _removeOutsideClick(){
    if(_outsideClickHandler){
      document.removeEventListener('click',_outsideClickHandler,true);
      _outsideClickHandler=null;
    }
  }

  function _attachOutsideClick(){
    _removeOutsideClick();
    _outsideClickHandler=function(e){
      // Если клик не попал на circleWrap и его потомков — сворачиваем
      if(!outer.contains(e.target)){
        e.stopPropagation();
        _doReset();
        _removeOutsideClick();
      }
    };
    // capture:true чтобы поймать клик раньше других обработчиков
    setTimeout(()=>document.addEventListener('click',_outsideClickHandler,true),50);
  }

  function _getEffDur(){if(totalSec>0)return totalSec;const d=vid.duration;return(d&&isFinite(d)&&d>0)?d:0;}

  function _updateRing(){
    const dur=_getEffDur();
    const cur=vid.currentTime||0;
    const pct=dur>0?Math.min(cur/dur,1):0;
    svgObj.prog.setAttribute('stroke-dashoffset',(svgObj.circ*(1-pct)).toFixed(2));
    timerEl.textContent=dur>0?fmtDur(Math.floor(cur))+' / '+fmtDur(Math.round(dur)):fmtDur(Math.floor(cur));
    // pauseDot: SVG-circle на конце дуги
    if(!playing&&expanded&&cur>0){
      const angle=pct*2*Math.PI-Math.PI/2;
      const px=svgObj.cx+svgObj.r*Math.cos(angle);
      const py=svgObj.cy+svgObj.r*Math.sin(angle);
      pauseDotEl.setAttribute('cx',px.toFixed(2));
      pauseDotEl.setAttribute('cy',py.toFixed(2));
      pauseDotEl.style.opacity='1';
    }else{
      pauseDotEl.style.opacity='0';
    }
  }

  function rafTick(){if(!playing){rafId=null;return;}_updateRing();rafId=requestAnimationFrame(rafTick);}

  function _rebuildRing(sz,keepOpacity){
    const prevOpacity = svgObj.svg.style.opacity || '0';
    if(svgObj.svg.parentNode) svgObj.svg.parentNode.removeChild(svgObj.svg);
    curSz = sz; svgObj = makeSvgRing(sz);
    const dur = _getEffDur(), cur = vid.currentTime||0, pct = dur>0 ? Math.min(cur/dur,1) : 0;
    svgObj.prog.setAttribute('stroke-dashoffset', (svgObj.circ*(1-pct)).toFixed(2));
    svgObj.svg.style.opacity = keepOpacity ? prevOpacity : '0';
    pauseDotEl = document.createElementNS('http://www.w3.org/2000/svg','circle');
    pauseDotEl.setAttribute('r','6');
    pauseDotEl.setAttribute('fill','#fff');
    pauseDotEl.setAttribute('stroke','rgba(0,0,0,.25)');
    pauseDotEl.setAttribute('stroke-width','1');
    pauseDotEl.style.cssText = 'opacity:0;transition:opacity .18s;';
    svgObj.svg.appendChild(pauseDotEl);
    outer.insertBefore(svgObj.svg, dlOverlay||null);
  }

  function _doReset(){
    if(playing)vid.pause();
    _setPlaying(false);
    if(rafId){cancelAnimationFrame(rafId);rafId=null;}
    pauseDotEl.style.opacity='0';
    svgObj.svg.style.opacity='0';
    // Сворачивание по тапу СНАРУЖИ кружка — это не "пауза", а явный выход
    // из просмотра. При следующем открытии видео должно начаться сначала
    // (в отличие от паузы тапом по самому кружку, где позиция сохраняется).
    try{vid.currentTime=0;}catch(e){}
    _updateRing();
    setTimeout(()=>{if(expanded)_collapse();},300);
  }

  function _expand(){
    expanded=true;curSz=VN_BIG;_ringReady=false;
    wrap.classList.add('expanded');
    // Меняем размер outer — inner (circleWrap) тянется через CSS inset
    outer.style.width=(VN_BIG+8)+'px';outer.style.height=(VN_BIG+8)+'px';
    _rebuildRing(VN_BIG,false);
    // Кольцо появляется ТОЛЬКО когда кружок уже полностью развернулся —
    // иначе оно мгновенно отрисовывается в финальном (большом) размере
    // и "плывёт" отдельно от ещё увеличивающегося бабла.
    let _ringRevealed=false;
    const onResized=(e)=>{
      if(e&&e.propertyName!=='width')return;
      if(_ringRevealed)return;
      _ringRevealed=true;
      outer.removeEventListener('transitionend',onResized);
      _ringReady=true;
      svgObj.svg.style.opacity='1';
    };
    outer.addEventListener('transitionend',onResized);
    // Фоллбэк на случай если transitionend не сработает (например, если
    // изменение размера было отменено очень коротким тапом)
    setTimeout(onResized,420);
    _attachOutsideClick();
  }

  function _collapse(){
    expanded=false;curSz=VN_SMALL;_ringReady=false;
    wrap.classList.remove('expanded');
    outer.style.width=(VN_SMALL+8)+'px';outer.style.height=(VN_SMALL+8)+'px';
    _rebuildRing(VN_SMALL,false);
    svgObj.prog.setAttribute('stroke-dashoffset',svgObj.circ+'');
    pauseDotEl.style.opacity='0';
    timerEl.textContent=fmtDur(totalSec);
    _removeOutsideClick();
  }

  function _startPlay(){
    if(_currentVnReset&&_currentVnReset!==_doReset)_currentVnReset();
    _currentVnReset=_doReset;
    if(_currentVnVideo&&_currentVnVideo!==vid&&!_currentVnVideo.paused)_currentVnVideo.pause();
    if(typeof currentAudio!=='undefined'&&currentAudio&&!currentAudio.paused)currentAudio.pause();
    _currentVnVideo=vid;

    // Ждём пока видео готово перед play()
    const doPlay=()=>{
      // Сбрасываем currentTime если он был смещён только для извлечения poster-кадра
      if(vid.currentTime>0&&vid.currentTime<0.05&&!playing){
        try{vid.currentTime=0;}catch(e){}
      }
      vid.play().then(()=>{
        _setPlaying(true);pauseDotEl.style.opacity='0';
        // Кольцо появляется при начале воспроизведения — но только если
        // разворот уже завершён (иначе кольцо покажет onResized из _expand,
        // чтобы не "мигало" в финальном размере посреди анимации разворота)
        if(_ringReady)svgObj.svg.style.opacity='1';
        if(rafId)cancelAnimationFrame(rafId);
        rafTick();
        // ── Помечаем просмотренным (только для получателя) ──
        // Отправитель просматривает своё видео — это НЕ влияет на индикатор
        // "просмотрено получателем", точно как у голосовых сообщений.
        if(!isSent&&!m.voiceListened){
          m.voiceListened=true;
          dot.classList.add('hidden');       // dot в meta-row
          // Получатель: сохраняем в IDB + шлём сигнал отправителю
          const _pid=activePid;
          withChatLock(_pid,async()=>{const msgs=await loadMsgs(_pid);const mm=msgs.find(x=>x.id===m.id);if(mm){mm.voiceListened=true;await saveMsgs(_pid,msgs);}}).catch(()=>{});
          // Сигнал отправителю что видео просмотрено
          {const _t=String(activePid||'').startsWith('group:')?m.senderId:activePid;if(_t&&_t!==MY_ID)sendVnWatched(_t,m.id);}
        }
      }).catch(e=>{
        console.error('vn play error',e);
        // Если src не загружен — пробуем перезагрузить
        if(!vid.src&&m.videoBlobId){
          (async()=>{
            const buf=await loadBlob(m.videoBlobId);
            if(!buf)return;
            _revokeObjectURL();
            const blob=new Blob([buf],{type:m.videoMime||'video/webm'});
            _activeObjectURL=URL.createObjectURL(blob);
            vid.src=_activeObjectURL;
            vid.load();
            vid.addEventListener('canplay',()=>vid.play().catch(()=>{}),{once:true});
          })();
        }
      });
    };

    if(vid.readyState>=2){doPlay();}
    else{vid.addEventListener('canplay',doPlay,{once:true});}
  }

  vid.addEventListener('ended',()=>{
    _setPlaying(false);if(rafId){cancelAnimationFrame(rafId);rafId=null;}
    pauseDotEl.style.opacity='0';
    vid.currentTime=0;
    // Кольцо заполнено до конца — плавно скрываем, потом сворачиваем
    svgObj.prog.setAttribute('stroke-dashoffset','0');
    timerEl.textContent=fmtDur(totalSec);
    _removeOutsideClick();
    setTimeout(()=>{
      svgObj.svg.style.opacity='0';
      setTimeout(()=>{if(!playing)_collapse();},300);
    },600);
    if(_currentVnReset===_doReset)_currentVnReset=null;
    if(_currentVnVideo===vid)_currentVnVideo=null;
  });

  vid.addEventListener('error',e=>{
    // При ошибке загрузки — пробуем перечитать blob
    if(m.videoBlobId&&!_activeObjectURL){
      (async()=>{
        try{
          const buf=await loadBlob(m.videoBlobId);
          if(!buf)return;
          const blob=new Blob([buf],{type:m.videoMime||'video/webm'});
          _activeObjectURL=URL.createObjectURL(blob);
          vid.src=_activeObjectURL;
          vid.load();
        }catch(err){}
      })();
    }
  });

  outer.addEventListener('click',e=>{
    e.stopPropagation();
    if(isPending)return; // ждём скачивания — клик обрабатывает кнопка ⬇ внутри overlay
    if(!expanded){_expand();_startPlay();}
    else if(playing){vid.pause();_setPlaying(false);if(rafId){cancelAnimationFrame(rafId);rafId=null;}_updateRing();}
    else{pauseDotEl.style.opacity='0';if(vid.ended||vid.currentTime===0)vid.currentTime=0;_startPlay();}
  });

  return wrap;
}

// ── ИНИЦИАЛИЗАЦИЯ МИК-КНОПКИ ──
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(_initMicBtn,0));else setTimeout(_initMicBtn,0);

// ── VOICE PLAYBACK ──
let currentAudio=null;
let currentVoiceReset=null; // функция сброса волны текущего голосового плеера

// ══════════════════════════════════════════════════════
// ══════════════════════════════════════════════════════
// ── КАСТОМНЫЙ АУДИО-ПЛЕЕР (Telegram-стиль) ──
// Встроен прямо в bubble без отдельной file-card сверху.
// Структура: [Play] [название / полоса / таймер+мета]
// ══════════════════════════════════════════════════════
function buildAudioPlayer(file, isSent, metaEl){
  const wrap = document.createElement('div');
  wrap.className = 'audio-bubble';

  // ── Кнопка Play/Pause (46×46, круглая — как в Telegram) ──
  const btn = document.createElement('button');
  btn.className = 'audio-play-btn';
  btn.innerHTML = '<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\" /> </svg>';
  btn.setAttribute('aria-label','play');

  // ── Правая колонка ──
  const right = document.createElement('div');
  right.className = 'audio-right';

  // Название файла (без расширения, с эллипсисом)
  const title = document.createElement('div');
  title.className = 'audio-title';
  title.textContent = file.name
    ? file.name.replace(/\.[^/.]+$/, '')
    : 'Аудио';

  // Полоса перемотки
  const seekWrap = document.createElement('div');
  seekWrap.className = 'audio-seek-wrap';
  const track = document.createElement('div');
  track.className = 'audio-seek-track';
  const fill = document.createElement('div');
  fill.className = 'audio-seek-fill';
  const thumb = document.createElement('div');
  thumb.className = 'audio-seek-thumb';
  seekWrap.appendChild(track);
  seekWrap.appendChild(fill);
  seekWrap.appendChild(thumb);

  // Нижняя строка: таймер + мета (время сообщения + галочки)
  const bottomRow = document.createElement('div');
  bottomRow.className = 'audio-bottom';
  const timer = document.createElement('span');
  timer.className = 'audio-timer';
  timer.textContent = '0:00 / 0:00';
  const metaWrap = document.createElement('span');
  metaWrap.className = 'audio-msg-meta';
  if(metaEl) metaWrap.appendChild(metaEl);
  bottomRow.appendChild(timer);
  bottomRow.appendChild(metaWrap);

  right.appendChild(title);
  right.appendChild(seekWrap);
  right.appendChild(bottomRow);
  wrap.appendChild(btn);
  wrap.appendChild(right);

  // ── Аудио-логика ──
  let audio = null;
  let isPlaying = false;
  let rafId = null;
  let duration = 0;

  function fmtT(s){
    s = Math.max(0, Math.floor(s));
    return `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
  }
  function getEffDur(){
    if(duration > 0) return duration;
    const d = audio?.duration;
    return (d && isFinite(d) && d > 0) ? d : 0;
  }
  function updateUI(){
    if(!audio) return;
    const dur = getEffDur();
    const cur = audio.currentTime || 0;
    const pct = dur > 0 ? Math.min(cur / dur, 1) : 0;
    const W   = seekWrap.offsetWidth || 0;
    const R   = 6.5; // радиус шарика (13px / 2)
    const thumbLeft = pct * (W - R * 2); // от 0 до (W - 13)
    fill.style.width = (thumbLeft + R) + 'px'; // до центра шарика
    thumb.style.left = thumbLeft + 'px';
    timer.textContent = `${fmtT(cur)} / ${fmtT(dur)}`;
    if(isPlaying) rafId = requestAnimationFrame(updateUI);
  }
  function _initAudioWithSrc(src){
    if(audio) return;
    audio = new Audio(src);
    audio.addEventListener('loadedmetadata', () => {
      duration = (audio.duration && isFinite(audio.duration)) ? audio.duration : 0;
      timer.textContent = `0:00 / ${fmtT(duration)}`;
    });
    audio.onended = () => {
      isPlaying = false;
      btn.innerHTML = '<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\" /> </svg>';
      btn.classList.remove('playing');
      cancelAnimationFrame(rafId);
      fill.style.width = '0px';
      thumb.style.left = '0px';
      timer.textContent = `0:00 / ${fmtT(getEffDur())}`;
    };
    audio.onpause = () => {
      isPlaying = false;
      btn.innerHTML = '<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\" /> </svg>';
      btn.classList.remove('playing');
      cancelAnimationFrame(rafId);
    };
  }
  async function initAudio(){
    if(audio) return;
    // Обратная совместимость: data URL (старый формат) или blobId
    if(file.data){
      _initAudioWithSrc(file.data);
    } else if(file.blobId){
      const url = await _blobToObjectURL(file.blobId, file.type||'audio/mpeg');
      if(url) _initAudioWithSrc(url);
    }
  }

  btn.addEventListener('click', e => {
    e.stopPropagation();
    if(currentAudio && currentAudio !== audio && !currentAudio.paused)
      currentAudio.pause();
    initAudio();
    if(isPlaying){
      audio.pause();
    } else {
      audio.play().then(() => {
        isPlaying = true;
        btn.innerHTML = '<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <rect x=\"14\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\" /> <rect x=\"5\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\" /> </svg>';
        btn.classList.add('playing');
        currentAudio = audio;
        cancelAnimationFrame(rafId);
        updateUI();
      }).catch(console.error);
    }
  });

  // Seek: клик, drag, touch
  function applySeek(clientX){
    initAudio();
    const r   = seekWrap.getBoundingClientRect();
    const R   = 6.5; // радиус шарика
    const W   = r.width;
    // Кликаем по треку — pct считаем относительно зоны движения шарика
    const pct = Math.max(0, Math.min((clientX - r.left - R) / (W - R * 2), 1));
    const dur = getEffDur();
    if(dur > 0){
      audio.currentTime  = pct * dur;
      const thumbLeft    = pct * (W - R * 2);
      fill.style.width   = (thumbLeft + R) + 'px';
      thumb.style.left   = thumbLeft + 'px';
      timer.textContent  = `${fmtT(audio.currentTime)} / ${fmtT(dur)}`;
    }
  }
  let seekDrag = false;
  seekWrap.addEventListener('click',      e => { e.stopPropagation(); applySeek(e.clientX); });
  seekWrap.addEventListener('touchstart', e => { seekDrag = true; applySeek(e.touches[0].clientX); }, {passive:true});
  seekWrap.addEventListener('touchmove',  e => { if(seekDrag) applySeek(e.touches[0].clientX); }, {passive:true});
  seekWrap.addEventListener('touchend',   ()=> { seekDrag = false; });

  // НЕ инициализируем аудио сразу — только при нажатии Play или попадании во viewport
  // Это критично для производительности при большом количестве аудио-сообщений
  if('IntersectionObserver' in window){
    const _audioIo=new IntersectionObserver(entries=>{
      if(entries[0].isIntersecting){_audioIo.disconnect();initAudio().catch(()=>{});}
    },{threshold:0.1,rootMargin:'200px'});
    _audioIo.observe(wrap);
  }
  // else: initAudio вызовется при первом клике на Play
  return wrap;
}


// ══════════════════════════════════════════════════════
// КАСТОМНЫЙ ВИДЕОПЛЕЕР (Telegram-стиль)
// Превью в чате — динамический размер как у фото.
// Тап → открывается fullscreen lightbox с прогресс-баром.
// ══════════════════════════════════════════════════════
(function initVideoLightbox(){
  const lb      = $('vidLightbox');
  const video   = $('vidLbVideo');
  const fill    = $('vidLbFill');
  const thumb   = $('vidLbThumb');
  const timer   = $('vidLbTimer');
  const seekWrap= $('vidLbSeekWrap');
  const closeBtn= $('vidLbClose');
  const tapIcon = $('vidLbTapIcon');
  if(!lb||!video) return;

  let rafId = null;
  let seekDrag = false;

  function fmtT(s){
    s = Math.max(0, Math.floor(s||0));
    return `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
  }
  function getEffDur(){
    const d = video.duration;
    return (d && isFinite(d) && d > 0) ? d : 0;
  }
  function updateSeek(){
    const dur = getEffDur();
    const cur = video.currentTime || 0;
    const pct = dur > 0 ? Math.min(cur/dur,1)*100 : 0;
    fill.style.width  = pct + '%';
    thumb.style.left  = pct + '%';
    timer.textContent = `${fmtT(cur)} / ${fmtT(dur)}`;
    if(!video.paused && !video.ended) rafId = requestAnimationFrame(updateSeek);
  }
  function startRaf(){ cancelAnimationFrame(rafId); rafId = requestAnimationFrame(updateSeek); }
  function stopRaf() { cancelAnimationFrame(rafId); }

  function applySeek(clientX){
    const r = seekWrap.getBoundingClientRect();
    const pct = Math.max(0, Math.min((clientX - r.left) / r.width, 1));
    const dur = getEffDur();
    if(dur > 0){
      video.currentTime = pct * dur;
      fill.style.width  = (pct*100)+'%';
      thumb.style.left  = (pct*100)+'%';
      timer.textContent = `${fmtT(video.currentTime)} / ${fmtT(dur)}`;
    }
  }

  // Seek events
  seekWrap.addEventListener('click', e=>{e.stopPropagation(); applySeek(e.clientX);});
  seekWrap.addEventListener('touchstart', e=>{seekDrag=true; applySeek(e.touches[0].clientX);},{passive:true});
  seekWrap.addEventListener('touchmove',  e=>{if(seekDrag)applySeek(e.touches[0].clientX);},{passive:true});
  seekWrap.addEventListener('touchend',   ()=>{seekDrag=false;});

  // Тап по видео — пауза/воспроизведение
  let tapIconTimer = null;
  video.addEventListener('click', e=>{
    e.stopPropagation();
    if(video.paused || video.ended){ video.play(); }
    else { video.pause(); }
  });
  video.addEventListener('play',  ()=>{ tapIcon.innerHTML='<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\" /> </svg>'; showTapIcon(); startRaf(); });
  video.addEventListener('pause', ()=>{ tapIcon.innerHTML='<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <rect x=\"14\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\" /> <rect x=\"5\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\" /> </svg>'; showTapIcon(); stopRaf(); });
  video.addEventListener('ended', ()=>{
    stopRaf();
    fill.style.width='0%'; thumb.style.left='0%';
    timer.textContent=`0:00 / ${fmtT(getEffDur())}`;
    tapIcon.innerHTML='<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\" /> </svg>'; showTapIcon();
  });
  video.addEventListener('loadedmetadata',()=>{
    timer.textContent=`0:00 / ${fmtT(getEffDur())}`;
  });
  video.addEventListener('timeupdate',()=>{
    if(!rafId) updateSeek();
  });

  function showTapIcon(){
    clearTimeout(tapIconTimer);
    tapIcon.classList.add('show');
    tapIconTimer = setTimeout(()=>tapIcon.classList.remove('show'), 700);
  }

  // Закрытие
  closeBtn.addEventListener('click', e=>{e.stopPropagation(); window.closeVideoLightbox();});
  lb.addEventListener('click', e=>{if(e.target===lb) window.closeVideoLightbox();});
  document.addEventListener('keydown', e=>{ if(e.key==='Escape' && lb.classList.contains('open')) window.closeVideoLightbox(); });

  window.openVideoLightbox = (src) => {
    video.src = src;
    video.currentTime = 0;
    fill.style.width='0%'; thumb.style.left='0%';
    timer.textContent='0:00 / 0:00';
    lb.classList.add('open');
    // Автовоспроизведение с небольшой задержкой после открытия
    setTimeout(()=>{ video.play().catch(()=>{}); }, 120);
  };

  window.closeVideoLightbox = () => {
    video.pause();
    stopRaf();
    lb.classList.remove('open');
    setTimeout(()=>{ video.src=''; fill.style.width='0%'; thumb.style.left='0%'; }, 300);
  };
})();


function buildVideoPlayer(file, isSent, m){
  // ── Внешняя обёртка (как media-bubble у фото) ──
  const outerWrap = document.createElement('div');
  outerWrap.className = 'vid-bubble';

  const MAX_W = Math.min(260, window.innerWidth * 0.72);
  const MAX_H = 320;
  const MIN_W = 120;

  // Функция которая устанавливает размер обёртки
  function applySizeFromVideo(vw, vh){
    if(!vw||!vh) return;
    const ratio = vw/vh;
    let w, h;
    if(ratio >= 1){
      w = Math.min(vw, MAX_W);
      h = w / ratio;
      if(h > MAX_H){ h = MAX_H; w = h * ratio; }
    } else {
      h = Math.min(vh, MAX_H);
      w = h * ratio;
      if(w > MAX_W){ w = MAX_W; h = w / ratio; }
      if(w < MIN_W){ w = MIN_W; h = w / ratio; }
    }
    w = Math.round(w); h = Math.round(h);
    outerWrap.style.width  = w + 'px';
    outerWrap.style.height = h + 'px';
    thumb.style.width  = w + 'px';
    thumb.style.height = h + 'px';
  }

  // Скрытый video-тег только для получения размеров и постера
  const hiddenVid = document.createElement('video');
  hiddenVid.preload = 'metadata';
  hiddenVid.style.cssText = 'position:absolute;width:0;height:0;opacity:0;pointer-events:none';
  hiddenVid.muted = true;

  // Превью-изображение (canvas-постер из первого кадра)
  const thumb = document.createElement('canvas');
  thumb.className = 'vid-bubble-thumb';
  thumb.style.cssText = `width:${MIN_W}px;height:${Math.round(MIN_W*9/16)}px;display:block;background:#111;border-radius:0`;

  // Если размеры уже известны (сохранены при отправке/после скачивания),
  // задаём их ДО вставки в DOM — никакого «прыжка» размера при перерисовке.
  const _knownW = Number(file.width) || 0;
  const _knownH = Number(file.height) || 0;
  if (_knownW && _knownH) {
    applySizeFromVideo(_knownW, _knownH);
    const _aw = parseInt(outerWrap.style.width) || MIN_W;
    const _ah = parseInt(outerWrap.style.height) || Math.round(MIN_W*9/16);
    thumb.width = _aw; thumb.height = _ah;
    if (file.poster) {
      const _pi = new Image();
      _pi.onload = () => { try { thumb.getContext('2d').drawImage(_pi, 0, 0, _aw, _ah); } catch(e) {} };
      _pi.src = file.poster;
    }
  }

  // Кнопка Play поверх превью
  const playOverlay = document.createElement('div');
  playOverlay.className = 'vid-play-overlay';
  const playBtn = document.createElement('div');
  playBtn.className = 'vid-play-btn';
  playBtn.innerHTML = `<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" /> </svg>`;
  playOverlay.appendChild(playBtn);

  // Значок длительности (левый верхний угол)
  const durBadge = document.createElement('div');
  durBadge.className = 'vid-dur-badge';
  if(file.duration && isFinite(file.duration)){
    const _s=Math.floor(file.duration);
    durBadge.textContent = `${Math.floor(_s/60)}:${String(_s%60).padStart(2,'0')}`;
  } else {
    durBadge.textContent = '0:00';
  }

  // Мета-overlay (время+галочки, правый нижний угол)
  const metaOverlay = document.createElement('div');
  metaOverlay.className = 'vid-meta-overlay';
  const tEl = document.createElement('span');
  tEl.className = 'msg-time-inline';
  tEl.textContent = new Date(m.time).toLocaleTimeString('ru',{hour:'2-digit',minute:'2-digit'});
  metaOverlay.appendChild(tEl);
  if(isSent){
    const tk = document.createElement('span');
    // ФИКС ЧАСИКОВ: показываем часики если ожидает отправки
    if(m._pending){
      tk.className='msg-ticks pending';
      tk.innerHTML='<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>';
    } else {
      tk.className = 'msg-ticks' + (m.delivered?' double':' single');
      tk.innerHTML = m.delivered ? '<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M18 6 7 17l-5-5" /> <path d="m22 10-7.5 7.5L13 16" /> </svg>' : '<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M20 6 9 17l-5-5" /> </svg>';
    }
    metaOverlay.appendChild(tk);
  }

  outerWrap.appendChild(hiddenVid);
  outerWrap.appendChild(thumb);
  outerWrap.appendChild(playOverlay);
  outerWrap.appendChild(durBadge);
  outerWrap.appendChild(metaOverlay);

  // Отправляемое видео: пока идёт загрузка — спиннер с прогрессом,
  // как у файлов. Он абсолютный, размер видео не меняется.
  if(isSent && m && m.uploading && !m.delivered){
    playOverlay.style.display = 'none';
    outerWrap.appendChild(buildMediaUploadSpinner(m.id));
  }

  // Начальные размеры до загрузки
  outerWrap.style.width  = MIN_W + 'px';
  outerWrap.style.height = Math.round(MIN_W*9/16) + 'px';

  // Функция получения постера из первого кадра
  let _probeSaved=false;
  function captureFrame(videoEl){
    try{
      const vw = videoEl.videoWidth, vh = videoEl.videoHeight;
      if(!vw||!vh) return;
      applySizeFromVideo(vw, vh);
      thumb.width  = parseInt(outerWrap.style.width);
      thumb.height = parseInt(outerWrap.style.height);
      const ctx = thumb.getContext('2d');
      ctx.drawImage(videoEl, 0, 0, thumb.width, thumb.height);
      // Сохраняем размеры/постер в сообщение, чтобы следующие перерисовки
      // сразу рисовались в правильном размере (без «прыжка»).
      if(!_knownW && !_probeSaved && m && m.file && activePid){
        _probeSaved=true;
        try{
          m.file.width=vw; m.file.height=vh;
          m.file.duration=isFinite(videoEl.duration)?videoEl.duration:(m.file.duration||0);
          if(!m.file.poster)m.file.poster=thumb.toDataURL('image/jpeg',0.6);
          const _pid=activePid;
          withChatLock(_pid,async()=>{
            const list=await loadMsgs(_pid);
            const idx=list.findIndex(x=>x.id===m.id);
            if(idx!==-1&&list[idx].file){
              list[idx].file.width=vw;list[idx].file.height=vh;
              list[idx].file.duration=m.file.duration;
              if(!list[idx].file.poster)list[idx].file.poster=m.file.poster;
              await saveMsgs(_pid,list);
            }
          }).catch(()=>{});
        }catch(e){}
      }
    }catch(e){}
  }

  // Src загрузка
  let videoSrc = null;
  const _initWithSrc = (src) => {
    videoSrc = src;
    hiddenVid.src = src;
    hiddenVid.currentTime = 0.001; // тригерит первый кадр
    hiddenVid.addEventListener('seeked', function onSeeked(){
      hiddenVid.removeEventListener('seeked', onSeeked);
      captureFrame(hiddenVid);
      const dur = hiddenVid.duration;
      if(dur && isFinite(dur)){
        const s = Math.floor(dur);
        durBadge.textContent = `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
      }
    },{once:true});
    hiddenVid.addEventListener('loadedmetadata', function onMeta(){
      hiddenVid.removeEventListener('loadedmetadata', onMeta);
      const vw=hiddenVid.videoWidth, vh=hiddenVid.videoHeight;
      if(vw&&vh) applySizeFromVideo(vw, vh);
      const dur = hiddenVid.duration;
      if(dur && isFinite(dur)){
        const s = Math.floor(dur);
        durBadge.textContent = `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
      }
    });
  };

  if(file.data){
    _initWithSrc(file.data);
  } else if(file._tempUrl){
    _initWithSrc(file._tempUrl);
  } else if(file.blobId){
    const load = async () => {
      if(file._tempUrl){ _initWithSrc(file._tempUrl); return; }
      const url = await _blobToObjectURL(file.blobId, file.type||'video/mp4');
      if(url) _initWithSrc(url);
    };
    if('IntersectionObserver' in window){
      const io = new IntersectionObserver(en=>{if(en[0].isIntersecting){io.disconnect();load();}},{threshold:0.1});
      io.observe(outerWrap);
    } else { load(); }
  }

  // Тап по превью — открываем fullscreen плеер
  outerWrap.addEventListener('click', e=>{
    e.stopPropagation();
    if(!videoSrc) return;
    window.openVideoLightbox(videoSrc);
  });

  return outerWrap;
}


function buildVoiceBubble(m,isSent){
  if(!m.voiceDuration&&m.duration)m.voiceDuration=m.duration; // сообщения из групп
  // totalSec — сохранённая длительность из метаданных записи.
  // Используем её как основу для прогресс-бара, т.к. audio.duration
  // для data: URL может быть Infinity/NaN пока браузер не декодирует весь файл.
  const totalSec=m.voiceDuration||0;const dotHidden=!!m.voiceListened;
  const wrap=document.createElement('div');wrap.className='voice-bubble';
  const btn=document.createElement('button');btn.className='voice-play-btn';btn.innerHTML='<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\" /> </svg>';
  const right=document.createElement('div');right.className='voice-right';
  const wf=document.createElement('div');wf.className='voice-waveform';
  const waveform=m.voice?.waveform||Array.from({length:WF_BARS},()=>Math.random());
  const barEls=[];
  // Всегда рисуем полоску-волну из баров.
  // В режиме энергосбережения CSS-правила body.power-save отключают анимации
  // (wfPulse, transitions) — бары остаются статичными без доп. нагрузки.
  const DISP=Math.min(waveform.length,WF_BARS);
  for(let i=0;i<DISP;i++){
    const b=document.createElement('div');
    b.className='wf-bar';
    b.style.height=Math.max(3,Math.round((waveform[i]||0.2)*22))+'px';
    wf.appendChild(b);
    barEls.push(b);
  }
  const bot=document.createElement('div');bot.className='voice-bottom';
  const timerEl=document.createElement('span');timerEl.className='voice-timer';timerEl.textContent=fmtDur(totalSec);
  const dot=document.createElement('span');dot.className='voice-unread-dot'+(dotHidden?' hidden':'');
  const metaWrap=document.createElement('span');metaWrap.className='voice-meta-inline';
  const timeEl=document.createElement('span');timeEl.className='msg-time-inline';timeEl.textContent=new Date(m.time).toLocaleTimeString('ru',{hour:'2-digit',minute:'2-digit'});
  metaWrap.appendChild(timeEl);
  if(isSent){
    const tk=document.createElement('span');
    // ФИКС ЧАСИКОВ: показываем часики если ожидает отправки
    if(m._pending){
      tk.className='msg-ticks pending';
      tk.innerHTML='<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>';
    } else {
      tk.className='msg-ticks'+(m.delivered?' double':' single');
      tk.innerHTML = m.delivered?'<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M18 6 7 17l-5-5" /> <path d="m22 10-7.5 7.5L13 16" /> </svg>':'<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M20 6 9 17l-5-5" /> </svg>';
    }
    metaWrap.appendChild(tk);
  }
  bot.appendChild(timerEl);bot.appendChild(dot);bot.appendChild(metaWrap);
  right.appendChild(wf);right.appendChild(bot);wrap.appendChild(btn);wrap.appendChild(right);
  let audio=null,isPlaying=false,rafId=null;

  function updateProgress(pct){
    const count=Math.round(pct*barEls.length);
    barEls.forEach((b,i)=>{
      b.classList.toggle('played',i<count);
      b.classList.toggle('active-bar',i===count-1&&count>0);
    });
  }

  // Полный сброс волны + таймера — используется при переключении на другой плеер
  function resetWave(){
    if(rafId){cancelAnimationFrame(rafId);rafId=null;}
    isPlaying=false;
    btn.innerHTML='<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\" /> </svg>';btn.classList.remove('playing');
    timerEl.textContent=fmtDur(totalSec);
    updateProgress(0);
  }

  function getEffectiveDuration(){
    // Приоритет: сохранённая длительность записи (всегда точная),
    // затем audio.duration если он уже известен и конечен
    if(totalSec>0) return totalSec;
    const d=audio?.duration;
    return(d&&isFinite(d)&&d>0)?d:0;
  }

  function rafTick(){
    if(!audio||audio.paused){rafId=null;return;}
    const dur=getEffectiveDuration();
    const cur=audio.currentTime||0;
    const pct=dur>0?Math.min(cur/dur,1):0;
    timerEl.textContent=`${fmtDur(Math.floor(cur))} / ${fmtDur(Math.round(dur))}`;
    updateProgress(pct);
    rafId=requestAnimationFrame(rafTick);
  }

  function doPlay(){
    // Сбрасываем волну предыдущего голосового плеера (если он отличается от нас)
    if(currentVoiceReset && currentVoiceReset !== resetWave){
      currentVoiceReset();
    }
    currentVoiceReset=resetWave;
    if(currentAudio&&currentAudio!==audio&&!currentAudio.paused)currentAudio.pause();
    if(!audio){
      // Обратная совместимость: data URL или blobId
      const _initWithSrc=src=>{
        if(!src){toast('Голосовое недоступно','err');return;}
        audio=new Audio(src);
        currentAudio=audio;
        audio.onended=()=>{
          isPlaying=false;
          if(rafId){cancelAnimationFrame(rafId);rafId=null;}
          btn.innerHTML='<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\" /> </svg>';btn.classList.remove('playing');
          timerEl.textContent=fmtDur(totalSec);
          // Сбрасываем волну — сообщение уже прослушано, заливка исчезает
          updateProgress(0);
          // По окончании — следующее нажатие Play должно начинать СНАЧАЛА,
          // а не с конца дорожки. Пауза (см. onpause) позицию не трогает.
          try{audio.currentTime=0;}catch(e){}
          if(currentVoiceReset===resetWave) currentVoiceReset=null;
        };
        audio.onpause=()=>{
          isPlaying=false;
          if(rafId){cancelAnimationFrame(rafId);rafId=null;}
          btn.innerHTML='<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\" /> </svg>';btn.classList.remove('playing');
        };
        audio.addEventListener('loadedmetadata',()=>{if(isPlaying)rafTick();});
        _startPlay();
      };
      if(m.voice.data){_initWithSrc(m.voice.data);}
      else if(m.voice.blobId){_blobToObjectURL(m.voice.blobId,'audio/webm').then(_initWithSrc);}
      else{toast('Голосовое недоступно','err');}
      return; // _startPlay вызовется изнутри _initWithSrc
    }
    _startPlay();
  }
  function _startPlay(){
    if(!audio)return;
    // Запускаем rafTick сразу при нажатии Play — до загрузки метаданных
    audio.play().then(async()=>{
      isPlaying=true;
      btn.innerHTML='<svg class=\"lucide-icon lucide\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <rect x=\"14\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\" /> <rect x=\"5\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\" /> </svg>';btn.classList.add('playing');
      currentAudio=audio;
      if(rafId) cancelAnimationFrame(rafId);
      rafTick();
      if(!isSent&&!m.voiceListened){
        m.voiceListened=true;
        const pidForLock=activePid;
        await withChatLock(pidForLock,async()=>{
          const msgs=await loadMsgs(pidForLock);
          const mm=msgs.find(x=>x.id===m.id);
          if(mm){mm.voiceListened=true;await saveMsgs(pidForLock,msgs);}
        });
        dot.classList.add('hidden');
        {const _t=String(activePid||'').startsWith('group:')?m.senderId:activePid;if(_t&&_t!==MY_ID)sendVoiceListened(_t,m.id);}
      }
    }).catch(e=>console.error(e));
  }

  btn.addEventListener('click',e=>{
    e.stopPropagation();
    if(isPlaying)audio.pause();else doPlay();
  });

  wf.addEventListener('click',e=>{
    if(!audio){doPlay();return;}
    const dur=getEffectiveDuration();
    if(dur>0){
      const r=wf.getBoundingClientRect();
      const pct=Math.max(0,Math.min((e.clientX-r.left)/r.width,1));
      audio.currentTime=pct*dur;
      if(!isPlaying){
        // Обновляем визуально без воспроизведения
        timerEl.textContent=`${fmtDur(Math.floor(audio.currentTime))} / ${fmtDur(Math.round(dur))}`;
        updateProgress(pct);
      }
    }
  });

  return wrap;
}

// ══════════════════════════════════════════════════════
// ── СИСТЕМА ЗАКРЕПЛЁННЫХ СООБЩЕНИЙ (Telegram-стиль) ──
// ══════════════════════════════════════════════════════
// Хранилище: localStorage bc_pinned_<peerId> → массив {id, text, ts, pinnedAt}
// Последнее закреплённое отображается вверху; тап на баре циклически листает
// по всем закреплённым (от последнего к первому) и подсвечивает сообщение.

function _pinnedKey(pid){return`bc_pinned_${pid}`;}

function getPinnedMsgs(pid){
  return lsGet(_pinnedKey(pid),[]);
}

function _savePinnedMsgs(pid,arr){
  lsSet(_pinnedKey(pid),arr);
}

// Индекс текущего «показываемого» закреплённого (для цикличного листания)
// -1 = показываем последнее (по умолчанию)
let _pinnedViewIdx = -1;

// Текущий peerId для которого показана панель (чтобы сбрасывать при смене чата)
let _pinnedBarPid = '';

// Закрепить сообщение и оповестить собеседника
async function pinMessage(m){
  if(!activePid)return;
  const pins=getPinnedMsgs(activePid);
  if(pins.find(p=>p.id===m.id)){toast('Уже закреплено');return;}
  // Краткий превью текста
  const preview=_pinPreview(m);
  pins.push({id:m.id,text:preview,ts:m.time,pinnedAt:Date.now()});
  _savePinnedMsgs(activePid,pins);
  _pinnedViewIdx=-1; // сбрасываем на последнее
  renderPinnedBar(activePid);
  _markRowPinned(m.id,true);
  toast('Сообщение закреплено');
  // Синхронизируем с собеседником
  await _sendPinSignal(activePid,'pin',m.id,preview,m.time);
}

// Открепить сообщение (по ID) и оповестить собеседника
async function unpinMessage(msgId){
  if(!activePid)return;
  let pins=getPinnedMsgs(activePid);
  pins=pins.filter(p=>p.id!==msgId);
  _savePinnedMsgs(activePid,pins);
  _pinnedViewIdx=-1;
  renderPinnedBar(activePid);
  _markRowPinned(msgId,false);
  toast('Сообщение откреплено');
  await _sendPinSignal(activePid,'unpin',msgId,null,null);
}

// Краткий превью для закреплённой панели
function _pinPreview(m){
  if(m.voice)return'Голосовое сообщение';
  if(m.media)return'Фотография';
  if(m.file)return`${m.file.name||'Файл'}`;
  if(m.fileAvailable)return`${m.fileAvailable.name||'Файл'}`;
  return kcPreview(m.text).replace(/\n/g,' ')||'Сообщение';
}

// Помечаем/снимаем метку закреплённого у DOM-строки
function _markRowPinned(msgId,isPinned){
  const row=document.querySelector(`.msg-row[data-msgid="${msgId}"]`);
  if(row){row.classList.toggle('pinned-msg',isPinned);
    // Inject/remove pin badge SVG
    const bubble = row.querySelector('.bubble');
    if(bubble){
      let badge = bubble.querySelector('.pinned-pin-badge');
      if(isPinned){
        if(!badge){
          badge = document.createElement('span');
          badge.className = 'pinned-pin-badge';
          badge.innerHTML = `<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 17v5" /> <path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z" /> </svg>`;
          bubble.insertBefore(badge, bubble.firstChild);
        }
      } else {
        if(badge) badge.remove();
      }
    }}
}

// Перерисовать панель закреплённого вверху чата
function renderPinnedBar(pid){
  const bar=$('pinnedBar');
  const previewEl=$('pinnedPreview');
  const labelEl=$('pinnedLabel');
  if(!bar||!previewEl||!labelEl)return;
  const pins=getPinnedMsgs(pid);
  if(!pins.length){
    bar.classList.remove('visible');
    _pinnedBarPid='';
    return;
  }
  _pinnedBarPid=pid;
  // Показываем последнее закреплённое (или то, на котором остановились)
  const idx=_getDisplayPinIdx(pins);
  const pin=pins[idx];
  // Счётчик если закреплено больше одного
  if(pins.length>1){
    labelEl.textContent=`Закреплено · ${idx+1} / ${pins.length}`;
  }else{
    labelEl.textContent='Закреплено';
  }
  previewEl.textContent=pin.text;
  bar.classList.add('visible');
}

// Получить индекс для отображения
// _pinnedViewIdx указывает на то сообщение, к которому ПЕРЕЙДЁМ при следующем тапе
// (оно же сейчас показано на панели)
function _getDisplayPinIdx(pins){
  if(_pinnedViewIdx<0||_pinnedViewIdx>=pins.length)return pins.length-1;
  return _pinnedViewIdx;
}

// Клик по закреплённой панели (Telegram-логика):
//   1. Прокручиваем к тому, что СЕЙЧАС показано на панели
//   2. После этого переключаем панель на следующее сообщение в очереди
window.onPinnedBarClick=async function(){
  if(!activePid)return;
  const pins=getPinnedMsgs(activePid);
  if(!pins.length)return;

  // Шаг 1: какое сообщение сейчас показано → к нему и прокручиваем
  const curIdx=_getDisplayPinIdx(pins);
  const pin=pins[curIdx];

  // Шаг 2: вычисляем СЛЕДУЮЩИЙ индекс (от последнего к первому, по кругу)
  const nextIdx=(curIdx-1+pins.length)%pins.length;
  _pinnedViewIdx=nextIdx;

  // Шаг 3: обновляем панель (теперь показывает следующее)
  renderPinnedBar(activePid);

  // Шаг 4: прокручиваем к тому сообщению на которое нажали
  await _scrollAndHighlightMsg(pin.id);
};

// Закрытие / открепление по кнопке × на панели
window.onPinnedCloseClick=async function(e){
  e.stopPropagation();
  if(!activePid)return;
  const pins=getPinnedMsgs(activePid);
  if(!pins.length)return;
  const idx=_getDisplayPinIdx(pins);
  const pin=pins[idx];
  showConfirm({
    icon:'<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 17v5" /> <path d="M15 9.34V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H7.89" /> <path d="m2 2 20 20" /> <path d="M9 9v1.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h11" /> </svg>',
    title:'Открепить сообщение?',
    text:'Сообщение будет откреплено у всех участников чата.',
    yesLabel:'<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 17v5" /> <path d="M15 9.34V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H7.89" /> <path d="m2 2 20 20" /> <path d="M9 9v1.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h11" /> </svg> Открепить',
    noLabel:'Отмена',
    onYes:()=>unpinMessage(pin.id)
  });
};

// ── Подсветка всей строки на полную ширину чата ──────────────────────────
// Создаём абсолютный div-оверлей в .messages-area, выровненный по позиции
// целевой строки. Работает для любого контента: текст, стикер, голосовое.
function _doMsgRowHighlight(targetRow){
  if(!targetRow)return;
  // Убираем старую подсветку если есть (повторный тап)
  document.querySelectorAll('.msg-row.row-highlighted').forEach(r=>{
    r.style.removeProperty('--hl-top');
    r.style.removeProperty('--hl-height');
    r.classList.remove('row-highlighted');
  });
  // Убираем старый overlay-div если остался от предыдущей версии
  const old=document.querySelector('.msg-row-hl');
  if(old)old.remove();

  // Вычисляем реальные визуальные границы строки включая overflow-контент.
  // Стикеры рендерятся с font-size:72px + overflow:visible — они выходят за
  // пределы .msg-row, поэтому нужно найти самый большой дочерний элемент.
  const rowRect=targetRow.getBoundingClientRect();
  let topMost=rowRect.top;
  let bottomMost=rowRect.bottom;
  targetRow.querySelectorAll('*').forEach(child=>{
    const r=child.getBoundingClientRect();
    if(r.width===0&&r.height===0)return;
    if(r.top<topMost)topMost=r.top;
    if(r.bottom>bottomMost)bottomMost=r.bottom;
  });

  // Смещение top и высота relative к .msg-row (может быть отрицательным сверху)
  const hlTop=topMost-rowRect.top;
  const hlHeight=bottomMost-topMost;

  // Передаём в ::before через CSS-переменные
  targetRow.style.setProperty('--hl-top',`${hlTop}px`);
  targetRow.style.setProperty('--hl-height',`${hlHeight}px`);
  targetRow.classList.add('row-highlighted');

  const cleanup=()=>{
    targetRow.style.removeProperty('--hl-top');
    targetRow.style.removeProperty('--hl-height');
    targetRow.classList.remove('row-highlighted');
  };
  targetRow.addEventListener('animationend',cleanup,{once:true});
  // Страховка: принудительно убираем через 2.7s если animationend не сработал
  setTimeout(cleanup,2700);
}

// Прокрутка + подсветка (используется при тапе на закреплённое и ответ)
async function _scrollAndHighlightMsg(msgId){
  const sp=$('stickerPanel');
  const panelWasOpen=sp&&sp.classList.contains('open');

  if(panelWasOpen){
    // Блокируем открытие панели пока идёт навигация
    window._stickerNavLock=true;
    // Мгновенно замораживаем и скрываем панель без ожидания анимации
    sp.classList.add('frozen');
    sp.classList.remove('open');
    document.removeEventListener('click',_stickerOutsideClick);
    const se=$('stickerSearch');if(se)se.value='';
    stickerSearchQuery='';
    const inputBar=$('chatInputBar');
    if(inputBar)inputBar.classList.remove('sticker-mode');
    // Даём браузеру один frame применить стили до scrollIntoView
    await new Promise(res=>requestAnimationFrame(()=>requestAnimationFrame(res)));
  }

  let targetRow=kcRow(msgId);
  // Если строки нет в DOM (старое сообщение) — пробуем загрузить историю
  if(!targetRow){
    await kcReveal(activePid,msgId);
    targetRow=kcRow(msgId);
  }
  if(!targetRow){
    window._stickerNavLock=false;
    if(sp)sp.classList.remove('frozen');
    return;
  }
  targetRow.scrollIntoView({behavior:'smooth',block:'center'});
  // Подсветка всей строки — с задержкой чтобы smooth scroll успел отработать
  setTimeout(()=>_doMsgRowHighlight(targetRow), 300);
  // Снимаем блокировку через 600ms
  setTimeout(()=>{
    window._stickerNavLock=false;
    if(sp)sp.classList.remove('frozen');
  },600);
}

// Синхронизация закрепления через зашифрованный envelope
async function _sendPinSignal(pid,action,msgId,preview,msgTs){
  if(await _groupCtl(pid,{type:'pin-msg',action,msgId,preview:preview||'',msgTs:msgTs||null,ts:Date.now()}))return;
  if(!wsUp||pid===MY_ID)return;
  const key=keyCache[pid]||await loadPersistedKey(pid);
  if(!key)return;
  try{
    const payload={type:'pin-msg',action,msgId,preview:preview||'',msgTs:msgTs||null,ts:Date.now()};
    const enc=await encData(ENC.encode(JSON.stringify(payload)),key);
    wsSend({type:'send-msg',target:pid,msgId:uid(),payload:payloadToB64(enc),silentPush:true});
  }catch(e){}
}

// Обработка входящего pin-сигнала (в handleEnvelope)
async function handleInPinMsg(from,env){
  if(env.action==='pin'){
    const pins=getPinnedMsgs(from);
    if(!pins.find(p=>p.id===env.msgId)){
      pins.push({id:env.msgId,text:env.preview||'Сообщение',ts:env.msgTs,pinnedAt:env.ts});
      _savePinnedMsgs(from,pins);
    }
  }else if(env.action==='unpin'){
    const pins=getPinnedMsgs(from).filter(p=>p.id!==env.msgId);
    _savePinnedMsgs(from,pins);
  }
  if(currentScreen==='scr-chat'&&activePid===from){
    _pinnedViewIdx=-1;
    renderPinnedBar(from);
    // Обновляем иконки закреплённых в DOM
    if(env.action==='pin')_markRowPinned(env.msgId,true);
    else _markRowPinned(env.msgId,false);
  }
}

// Инициализация панели при открытии чата
function initPinnedBar(pid){
  _pinnedViewIdx=-1;
  _pinnedBarPid='';
  renderPinnedBar(pid);
  // Помечаем все закреплённые сообщения в текущем DOM
  const pins=getPinnedMsgs(pid);
  document.querySelectorAll('.msg-row[data-msgid]').forEach(row=>{
    const mid=row.dataset.msgid;
    row.classList.toggle('pinned-msg',pins.some(p=>p.id===mid));
  });
}

// ══════════════════════════════════════════════════════

// ── INIT ──
// Восстанавливаем pending fileId→peerId после перезагрузки
try{const _sftp=lsGet('_fileSentToPeer',{});Object.entries(_sftp).forEach(([fid,pid])=>_fileSentToPeer.set(fid,pid));}catch(e){}
loadSavedTheme();
init803().then(async()=>{
  await migrateLocalStorageMessages();
  initAvt();goScreen('scr-home');renderChatList();ensureWS();
  const idle=window.requestIdleCallback||((fn)=>setTimeout(fn,450));
  idle(()=>warmAllChatKeys().catch(()=>{}));
}).catch(()=>{K.credentialLocked=true;toast('Не удалось открыть локальные данные. Не очищайте хранилище.','err');});

// ── МИГРАЦИЯ: переносим данные из localStorage в IndexedDB v3 ──
// 1. Сообщения из bc_msgs_* → IDB 'messages' (если IDB пуст)
// 2. Чаты из bc_chats → IDB 'meta' (если IDB 'meta' пуст)
async function migrateLocalStorageMessages(){
  try{
    const d=await openMessagesDB();

    // ── Миграция чатов ──
    try{
      const existingChats=await _metaGet(CHATS_META_KEY);
      if(!existingChats||!existingChats.length){
        const lsChats=lsGet('bc_chats',null);
        if(lsChats&&lsChats.length){
          await _metaPut(CHATS_META_KEY,lsChats);

        }
      }
    }catch(e){ console.warn('[migrate] chats error',e); }

    // ── Миграция сообщений ──
    const keys=Object.keys(localStorage).filter(k=>k.startsWith('bc_msgs_'));
    for(const k of keys){
      const pid=k.replace('bc_msgs_','');
      try{
        const existingMsgs=await _idbGet(pid).catch(()=>null);
        if(existingMsgs===null)continue;   // не удалось прочитать — ничего не затираем
        if(!existingMsgs.length){
          const msgs=JSON.parse(localStorage.getItem(k)||'[]');
          if(msgs.length){
            await saveMsgs(pid,msgs);

          }
        }
      }catch(e){ wsAudit('migration_error'); }
    }
  }catch(e){ console.warn('[migrate] failed',e); }
}

// ══════════════════════════════════════════════════════════════════
// ── СТИКЕРЫ — данные и логика вынесены в stickers-data.js ──
// (STICKER_NAMES, STICKER_PACKS, getRecentStickers, addRecentSticker,
//  ПЕРЕД этим скриптом)
// ══════════════════════════════════════════════════════════════════

let stickerActivePack=1; // 0 = recent, 1 = smileys
let stickerSearchQuery='';

function openStickerPanel(){
  // Только явное действие пользователя (меню «+» → Стикер); не клавиатура и не фокус
  if(!window._stickerUserOpen)return;
  window._stickerUserOpen=false;
  if(!activePid||isContactBlocked(activePid))return;
  // Блокируем открытие если сейчас идёт навигация к сообщению
  if(window._stickerNavLock)return;
  // Закрываем панель вложений если открыта
  const asheet=$('attachSheet');
  if(asheet&&asheet.classList.contains('open'))closeAttachSheet();
  const panel=$('stickerPanel');
  if(!panel)return;
  // Если есть недавние — показываем их, иначе смайлики
  const rec=kcRecent();
  if(rec.length>0){
    kcPacks()[0].stickers=rec;
    stickerActivePack=0;
  }else{
    stickerActivePack=1;
  }
  renderStickerTabs();
  renderStickerGrid(stickerActivePack,'');
  panel.classList.remove('frozen');
  panel.classList.add('open');
  $('messageInput').blur();
  if(!panel._listenersAttached){
    panel._listenersAttached=true;
    const closeBtn=$('stickerPanelCloseBtn');
    if(closeBtn){
      closeBtn.addEventListener('click',(e)=>{e.stopPropagation();closeStickerPanel();});
    }
    const searchInput=$('stickerSearch');
    if(searchInput){
      searchInput.addEventListener('input',()=>{
        const q=(searchInput.value||'').trim();
        stickerSearchQuery=q;
        renderStickerGrid(stickerActivePack,q);
      });
      searchInput.addEventListener('click',(e)=>e.stopPropagation());
      searchInput.addEventListener('focus',(e)=>e.stopPropagation());
    }

    // ── Drag-to-close (свайп вниз за ручку / шапку панели) ──────────────────
    // Аналог attach sheet: тянем вниз → панель следует за пальцем → закрывается
    const dragHandle=panel.querySelector('.sticker-drag-handle');
    const dragHeader=panel.querySelector('.sticker-panel-header');
    // Зона перетаскивания — и ручка и вся шапка с табами
    const dragZones=[dragHandle,dragHeader].filter(Boolean);

    let _spDragStartY=0,_spDragCurrentY=0,_spDragging=false;

    function _spDragStart(clientY){
      _spDragStartY=clientY;
      _spDragCurrentY=clientY;
      _spDragging=true;
      panel.style.transition='none'; // отключаем CSS-анимацию на время drag
    }
    function _spDragMove(clientY){
      if(!_spDragging)return;
      _spDragCurrentY=clientY;
      const dy=Math.max(0,clientY-_spDragStartY); // только вниз
      panel.style.transform=`translateY(${dy}px)`;
    }
    function _spDragEnd(){
      if(!_spDragging)return;
      _spDragging=false;
      panel.style.transition=''; // возвращаем CSS-анимацию
      const dy=Math.max(0,_spDragCurrentY-_spDragStartY);
      const panelH=panel.offsetHeight||360;
      if(dy>panelH*0.28){
        // Достаточно далеко → закрываем
        panel.style.transform=''; // closeStickerPanel сам поставит translateY(100%)
        closeStickerPanel();
      }else{
        // Возвращаем на место
        panel.style.transform='';
      }
    }

    dragZones.forEach(zone=>{
      // Touch
      zone.addEventListener('touchstart',e=>{
        // Не перехватываем если тап на таб (переключение пака)
        if(e.target.closest('.sticker-pack-tab'))return;
        _spDragStart(e.touches[0].clientY);
      },{passive:true});
      zone.addEventListener('touchmove',e=>{
        if(!_spDragging)return;
        e.stopPropagation();
        _spDragMove(e.touches[0].clientY);
      },{passive:true});
      zone.addEventListener('touchend',_spDragEnd,{passive:true});
      // Mouse (desktop)
      zone.addEventListener('mousedown',e=>{
        if(e.target.closest('.sticker-pack-tab,.sticker-panel-close'))return;
        _spDragStart(e.clientY);
        const mm=ev=>_spDragMove(ev.clientY);
        const mu=()=>{_spDragEnd();document.removeEventListener('mousemove',mm);document.removeEventListener('mouseup',mu);};
        document.addEventListener('mousemove',mm);
        document.addEventListener('mouseup',mu);
      });
    });
  }
  // ── Отправляем статус "выбирает стикер..." собеседнику ──
  _startStickerActivity();
  setTimeout(()=>{document.addEventListener('click',_stickerOutsideClick);},80);
}

function _stickerOutsideClick(e){
  const panel=$('stickerPanel');
  if(!panel)return;
  if($('kPanel')||kcStack.length||e.target.closest?.('#settingsModal,#kPanel,#confirmOverlay'))return;
  if(e.target.closest?.('#kcStickerPeek'))return;
  if(!panel.contains(e.target)){
    const ab=document.querySelector('.attach-btn');
    if(ab&&ab.contains(e.target))return;
    const pb=$('pinnedBar');
    if(pb&&pb.contains(e.target))return;
    closeStickerPanel();
  }
}

function closeStickerPanel(){
  kcEndStickerPreview();
  const panel=$('stickerPanel');
  if(!panel)return Promise.resolve();
  if(!panel.classList.contains('open'))return Promise.resolve();
  panel.style.transition=''; // восстанавливаем CSS-переход если был drag
  panel.style.transform='';  // убираем inline transform от drag — CSS возьмёт управление
  panel.classList.remove('open');
  const inputBar=$('chatInputBar');
  if(inputBar)inputBar.classList.remove('sticker-mode');
  document.removeEventListener('click',_stickerOutsideClick);
  const se=$('stickerSearch');if(se)se.value='';
  stickerSearchQuery='';
  // ── Останавливаем статус "выбирает стикер..." ──
  _stopStickerActivity();
  // Возвращаем Promise который резолвится после окончания CSS-анимации (340ms)
  return new Promise(res=>setTimeout(res,360));
}

function filterStickers(){
  const q=($('stickerSearch')?.value||'').trim();
  stickerSearchQuery=q;
  renderStickerGrid(stickerActivePack,q);
}

function renderStickerTabs(){
  const wrap=$('stickerTabScroll');
  if(!wrap)return;
  wrap.innerHTML='';
  const rec=kcRecent();
  const add=kcBind(kcEl('div','sticker-pack-tab'),()=>kcMenu('packs'));
  add.innerHTML=PM_I.plus;add.title='Мои стикерпаки';add.setAttribute('aria-label',add.title);wrap.appendChild(add);
  if(K.stars.length){
    const tab=kcBind(kcEl('div','sticker-pack-tab'+(stickerActivePack===KC_STAR_TAB?' active':'')),()=>{
      stickerActivePack=KC_STAR_TAB;stickerSearchQuery='';
      const se=$('stickerSearch');if(se){se.value='';se.blur();}
      renderStickerTabs();renderStickerGrid(KC_STAR_TAB,'');
      $('stickerGridWrap').scrollTop=0;
    });
    tab.dataset.favorites='1';tab.title='Избранные стикеры';
    tab.setAttribute('aria-label',tab.title);tab.innerHTML=kcIcon('star');wrap.append(tab);
  }
  kcPacks().forEach((pack,idx)=>{
    // Пропускаем "Недавние" если там пусто
    if(pack.id==='recent'&&rec.length===0)return;
    const tab=document.createElement('div');
    tab.className='sticker-pack-tab'+(idx===stickerActivePack?' active':'');
    if(K.packs.includes(pack))kcSticker(tab,pack.stickers[0]);else tab.innerHTML=pack.icon;
    tab.title=pack.name;
    tab.setAttribute('title',pack.name);
    tab.onclick=(e)=>{
      e.stopPropagation();
      stickerActivePack=idx;
      stickerSearchQuery='';
      const se=$('stickerSearch');if(se){se.value='';se.blur();}
      renderStickerTabs();
      renderStickerGrid(idx,'');
    };
    wrap.appendChild(tab);
  });
}

function renderStickerGrid(packIdx,query){
  kcEndStickerPreview();
  const grid=$('stickerGrid');
  const nameEl=$('stickerPackName');
  const gridWrap=$('stickerGridWrap');
  if(!grid||!gridWrap)return;

  // Всегда держим #stickerGrid в DOM — только очищаем содержимое.
  // Убираем старый empty-блок если есть, восстанавливаем grid.
  const oldEmpty=gridWrap.querySelector('.sticker-empty');
  if(oldEmpty)oldEmpty.remove();
  if(!gridWrap.contains(grid))gridWrap.appendChild(grid);
  grid.innerHTML='';

  let stickers=[];
  let title='';
  const q=(query||'').trim().toLowerCase();

  const starred=!q&&packIdx===KC_STAR_TAB&&K.stars.length>0;
  grid.dataset.starred=starred?'1':'0';
  if(starred){
    stickers=K.stars.map(item=>item.pic);title='ИЗБРАННОЕ';
    if(K.stars.some(x=>x.hash))title+=' · С ФОТО ОТПРАВЛЯЕТСЯ ВЕСЬ НАБОР';
  }else if(q){
    stickers=kcStickerSearch(q);
    const count=stickers.length;
    if(!count){
      if(nameEl)nameEl.innerHTML='';
      const empty=document.createElement('div');
      empty.className='sticker-empty';
      empty.innerHTML=`<div class="sticker-empty-icon"><svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m21 21-4.34-4.34" /> <circle cx="11" cy="11" r="8" /> </svg></div><div>Ничего не найдено по запросу<br><strong style="color:var(--g)">"${q}"</strong><br><span style="opacity:.6;font-size:11px">Попробуй: вода, объятия, самолёт, огонь</span></div>`;
      // Вставляем empty ПЕРЕД grid (grid остаётся в DOM, просто пустой)
      gridWrap.insertBefore(empty,grid);
      return;
    }
    title=`РЕЗУЛЬТАТЫ ПОИСКА <span class="sticker-pack-name-count">${count}</span>`;
  }else{
    const packs=kcPacks(),pack=packs[packIdx]||packs[1];
    if(!pack){
      if(nameEl)nameEl.textContent='';
      const empty=kcEl('div','sticker-empty');
      const action=kcEl('button','btn btn-ghost','Мои стикерпаки');
      empty.append(kcBind(action,()=>kcMenu('packs')));gridWrap.insertBefore(empty,grid);
      return;
    }
    if(pack.id==='recent')pack.stickers=kcRecent();
    stickers=pack.stickers;
    title=esc(pack.name.toUpperCase());
    if(K.packs.includes(pack))title+=' · ОТПРАВИТСЯ ВЕСЬ НАБОР';
  }

  if(nameEl)nameEl.innerHTML=title+(stickers.length?' <span style="opacity:.42;font-weight:400">· '+stickers.length+'</span>':'');

  if(!stickers.length){
    const empty=document.createElement('div');
    empty.className='sticker-empty';
    empty.innerHTML=`<div class="sticker-empty-icon">${kcPacks()[packIdx]?.icon||'<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M21 9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z" /> <path d="M15 3v5a1 1 0 0 0 1 1h5" /> <path d="M8 13h.01" /> <path d="M16 13h.01" /> <path d="M10 16s.8 1 2 1c1.3 0 2-1 2-1" /> </svg>'}</div><div>Здесь пусто</div>`;
    gridWrap.insertBefore(empty,grid);
    return;
  }

  const chosenPack=q?null:kcPacks()[packIdx];
  const searchSources=q?K.packs.filter(p=>p.name.toLowerCase().includes(q)).flatMap(p=>p.stickers.map(()=>p)):[];
  if(nameEl&&searchSources.length)nameEl.append(' · Получатель сможет открыть весь набор');
  stickers.forEach((emoji,i)=>{
    const cell=document.createElement('div');
    cell.className='sticker-cell';
    const pack=chosenPack||searchSources[i-(stickers.length-searchSources.length)];
    const source=starred?{star:K.stars[i]}:kcPackSource(emoji,pack);
    kcSticker(cell,emoji,source);
    cell.tabIndex=0;cell.setAttribute('role','button');
    cell.setAttribute('aria-label','Отправить стикер '+(i+1));
    cell.onkeydown=e=>{if(e.key==='Enter'&&!e.repeat){e.preventDefault();cell.click();}};
    const names=typeof STICKER_NAMES==='undefined'?null:STICKER_NAMES[emoji];
    if(names&&names.length) cell.title=names[0];
    if(i<30){
      cell.style.animationDelay=(i*12)+'ms';
      cell.classList.add('new-appear');
    }
    cell.onclick=(e)=>{
      e.stopPropagation();
      cell.classList.add('sending');
      setTimeout(()=>cell.classList.remove('sending'),360);
      sendSticker(emoji,source).catch(storageWarning);
    };
    grid.appendChild(cell);
  });
}

async function sendSticker(emoji,source=kcPackSource(emoji),pid=activePid,quote=replyTo){
  if(!pid)return;
  if(isContactBlocked(pid))return;
  _vib('impactLight'); // тактильный отклик — стикер отправлен
  if(source?.star){
    try{source=await kcStarSource(source.star);}
    catch(e){toast('Не удалось загрузить набор из избранного','err');return;}
  }
  // Снимок делаем в момент выбора, до возможного редактирования и повтора из очереди.
  const snapshot=source?.snapshot||(source?.local?await kcLocalSet(source.local):null);
  const info=snapshot?{setHash:snapshot.id,setSlot:source.slot}:source?.builtin?{builtinPack:source.builtin.id}:{};
  if(snapshot)emoji=snapshot.data.stickers[source.slot];
  if(!emoji)return;
  if(await _groupByPid(pid)){
    kcRecentAdd(emoji);const id=await _sendGroupMessage('',null,emoji,pid,quote,null,info,snapshot);
    if(id&&pid===activePid&&quote===replyTo)cancelReply();return id;
  }
  if(pid===MY_ID){
    const ts=Date.now(),m={id:uid(),type:'sent',sticker:emoji,...info,replyTo:quote,reactions:{},delivered:true,time:new Date(ts).toISOString()};
    await upsertMsg(pid,m,snapshot);await updateChat(pid,{lastMsg:'Стикер',lastMsgTime:ts});appendOrReloadMsg(pid,m);
    if(activePid===pid&&replyTo===quote)cancelReply();return m.id;
  }
  const key=await getKey(pid);
  if(!key){toast('Сначала установите ключ шифрования','warn');return;}
  // Картинки остаются в своём наборе.
  kcRecentAdd(emoji);
  const msgId=uid();
  const now=new Date().toISOString();
  const ts=Date.now();
  const localMsg={id:msgId,sticker:emoji,...info,type:'sent',time:now,reactions:{},edited:false,replyTo:quote||null,delivered:false,forwarded:false,_pending:true};
  if(pid===activePid&&quote===replyTo)cancelReply();
  await upsertMsg(pid,localMsg,snapshot);
  await updateChat(pid,{lastMsg:'Стикер',lastMsgTime:ts});
  appendOrReloadMsg(pid,localMsg);
  renderChatList();
  if(!wsUp)toast('Стикер будет отправлен при подключении','warn');
  _outboxPush({msgId,peerId:pid,type:'sticker',emoji,...info,replyTo:quote||null,ts,nextTry:0,attempts:0});
  await kcQueueSaved();if(!wsUp)_markMsgPending(pid,msgId);
  if(wsUp)_outboxDrainSoon();return msgId;
}
// ── КОНЕЦ СТИКЕРОВ ──


// ══════════════════════════════════════════════════════
// ── БИОМЕТРИЧЕСКАЯ БЛОКИРОВКА (Median.co Callback API) ──
// ══════════════════════════════════════════════════════

var _bioLocked   = false;
var _bioUnlocked = false;
var _bioTimer    = null;

// Показать экран блокировки и запустить запрос биометрии
function bioLock(){
  if(_bioLocked) return;
  _bioLocked   = true;_sendActiveChatState();
  _bioUnlocked = false;
  var scr = document.getElementById('bioLockScreen');
  if(scr) scr.classList.add('visible');
  clearTimeout(_bioTimer);
  _bioTimer = setTimeout(function(){ window.bioPrompt(); }, 400);
}

// Скрыть экран блокировки
function bioUnlock(){
  _bioLocked   = false;_sendActiveChatState();
  _bioUnlocked = true;
  var scr = document.getElementById('bioLockScreen');
  if(scr) scr.classList.remove('visible');
  var errEl = document.getElementById('bioLockErr');
  if(errEl) errEl.textContent = '';
}

// Запрос биометрии — только callback-стиль (работает на iOS + Android)
window.bioPrompt = function(){
  // Не в Median — просто пускаем
  if(typeof median === 'undefined' || !median || !median.auth || !median.auth.get){
    bioUnlock(); return;
  }
  var btn   = document.getElementById('bioLockBtn');
  var errEl = document.getElementById('bioLockErr');
  if(btn)   btn.classList.add('pulse');
  if(errEl) errEl.textContent = '';

  // ВАЖНО: вызов native-биометрии (median.auth.get) переводит WebView
  // в background на время показа системного диалога Touch/Face ID —
  // это вызывает document.visibilitychange ('hidden' → 'visible').
  // Без этого флага обработчик visibilitychange (см. ниже) решал, что
  // приложение было свёрнуто пользователем (>3с), и вызывал
  // goHome()/leaveChat() — что сбрасывало экран выбора чата,
  // открытый через "Поделиться" (median_share_to_app), ДО того как
  // пользователь успевал отправить сообщение. Помечаем этот переход
  // как "ожидаемый", чтобы visibilitychange его проигнорировал.
  ignoreNextVisibilityReturn = true;

  median.auth.get({
    prompt:           'Войти в K-Chat',
    callbackFunction: function(result){
      if(btn) btn.classList.remove('pulse');
      if(result && result.success && result.secret === 'kchat_bio_unlock'){
        bioUnlock();
      } else {
        var code = result && result.error;
        var msg  = 'Ошибка. Нажмите для повтора.';
        if(code === 'userCanceled')        msg = 'Отменено. Нажмите для повтора.';
        if(code === 'authenticationFailed') msg = 'Не распознано. Попробуйте ещё раз.';
        if(code === 'itemNotFound'){
          // Секрет потерян (переустановка?) — сбрасываем настройку
          lsSet('bc_bio_lock', false);
          bioUnlock();
          return;
        }
        if(errEl) errEl.textContent = msg;
        // Повторный показ диалога биометрии (после повторного нажатия)
        // также может вызвать visibilitychange — снова игнорируем его.
        ignoreNextVisibilityReturn = true;
      }
    },
    callbackOnCancel: 1
  });
};

// Инициализация при старте — проверяем нужна ли блокировка
function bioInit(){
  if(!lsGet('bc_bio_lock', false)) return;
  if(typeof median === 'undefined' || !median || !median.auth || !median.auth.status) return;

  // Используем только callback (не Promise) для максимальной совместимости
  median.auth.status({callbackFunction: function(data){
    if(data && data.hasTouchId && data.hasSecret){
      bioLock();
    } else {
      // Биометрия недоступна или секрет удалён — сбрасываем
      if(!data || !data.hasTouchId){
        lsSet('bc_bio_lock', false);
      }
    }
  }});
}

// Блокируем при сворачивании приложения
document.addEventListener('visibilitychange', function(){
  if(!lsGet('bc_bio_lock', false)) return;
  if(document.visibilityState === 'hidden'){
    _bioUnlocked = false;
  } else if(document.visibilityState === 'visible'){
    if(!_bioUnlocked && !_bioLocked) bioLock();
  }
});

// Median callback при сворачивании/закрытии приложения (Android)
window.gonative_app_paused = function(){
  K.nativeBridge=true;kcNativeSave();
  wsAudit('median_paused');K.nativePaused=true;_sendActiveChatState();
  if(_nativePickerOpen){wsAudit('native_media_picker_median_paused');return;}
  if(wsUp) wsSend({type:'presence-hide'});
};
// Median callback при возврате в приложение (Android)
window.gonative_app_resumed = function(){
  K.nativeBridge=true;
  const now=Date.now(),duplicate=!K.nativePaused&&now-(K.nativeResumeAt||0)<150;
  K.nativeResumeAt=now;K.nativePaused=false;kcNativeReturn();
  if(duplicate)return;
  wsAudit('median_resumed');
  const wasNativePicker=_nativePickerOpen;
  _nativePickerOpen=false;
  ensureWS();
  _requestForegroundSync('median-resumed');
  if(IS_MEDIAN)setTimeout(_probeMedianWebSocket,350);
  setTimeout(()=>registerMedianFcmToken().catch(()=>{}),800);
  setTimeout(()=>registerMedianFcmToken().catch(()=>{}),4000);
  if(wsUp){wsSend({type:'presence-show'});K.sentPeer=null;}
  if(activePid && wsUp) wsSend({type:'query-presence', target:activePid});
  if(lsGet('bc_bio_lock', false) && !_bioUnlocked) bioLock();
  _sendActiveChatState();
};

// ── Клавиатура ──────────────────────────────────────────────────────────────
// Раскладкой при клавиатуре занимается сам WebView/браузер (как в первой версии):
// никакого ручного изменения размеров и никаких вызовов Median для статус-бара.
// Единственное, что делаем сами: при открытии клавиатуры закрываем панель стикеров.
(function stabilizeMedianKeyboard(){
  if(!IS_MEDIAN&&!(kcNativeView()&&/Android/i.test(navigator.userAgent)))return;
  const root=document.documentElement;
  root.classList.add('median-android');
  const vv=window.visualViewport;
  let raf=0;
  const sync=()=>{
    cancelAnimationFrame(raf);
    raf=requestAnimationFrame(()=>{
      const h=Math.round(vv&&vv.height?vv.height:window.innerHeight);
      if(h>0)root.style.setProperty('--app-height',h+'px');
      const header=document.querySelector('#scr-chat>.chat-header');
      if(header){
        const headerHeight=Math.ceil(header.getBoundingClientRect().height);
        if(headerHeight>0)root.style.setProperty('--chat-header-height',headerHeight+'px');
      }
      // Android иногда оставляет прокрученным layout viewport после pan.
      // Возвращаем документ в начало, не трогая прокрутку сообщений.
      if(window.scrollY!==0)window.scrollTo(0,0);
    });
  };
  sync();
  if(vv){vv.addEventListener('resize',sync,{passive:true});vv.addEventListener('scroll',sync,{passive:true});}
  window.addEventListener('resize',sync,{passive:true});
  window.addEventListener('orientationchange',()=>setTimeout(sync,120),{passive:true});
})();
document.addEventListener('focusin',e=>{
  try{
    const t=e.target;
    if(!t||!(t.tagName==='TEXTAREA'||t.tagName==='INPUT')) return;
    const sp=document.getElementById('stickerPanel');
    if(sp&&sp.classList.contains('open')&&!sp.contains(t)&&!t.closest('#settingsModal,#kPanel')&&typeof closeStickerPanel==='function') closeStickerPanel();
  }catch(_){}
});

// ── Статус-бар: цвет повторяет верх текущей страницы ───────────────────────
// Берём цвет того, что реально нарисовано под статус-баром (шапка, страница,
// затемнение модалки, просмотр фото), и передаём его в Median.
// overlay всегда false и не переключается — меняются только цвет и значки.
(function initDynamicStatusBar(){
  const FALLBACK=[16,19,25]; // #101319
  let last='',screenSet=false,timer=0,lateTimer=0;

  const parse=str=>{
    let m=/rgba?\(([^)]+)\)/.exec(str||'');
    if(m){const v=m[1].split(/[\s,\/]+/).filter(Boolean).map(parseFloat);return [v[0],v[1],v[2],v.length>3?v[3]:1];}
    m=/color\(srgb ([^)]+)\)/.exec(str||'');
    if(m){const v=m[1].split(/[\s\/]+/).filter(Boolean).map(parseFloat);return [v[0]*255,v[1]*255,v[2]*255,v.length>3?v[3]:1];}
    return null;
  };
  // Фон одного элемента: сначала слои градиента, под ними background-color.
  const layersOf=el=>{
    const cs=getComputedStyle(el),out=[];
    let opacity=1;
    for(let n=el;n&&n.nodeType===1;n=n.parentElement)opacity*=parseFloat(getComputedStyle(n).opacity);
    const img=cs.backgroundImage;
    if(img&&img.startsWith('linear-gradient')){
      const c=parse(img);if(c)out.push(c);
    }
    const bg=parse(cs.backgroundColor);if(bg)out.push(bg);
    return out.map(c=>[c[0],c[1],c[2],c[3]*opacity]).filter(c=>c[3]>0.01);
  };
  const topColor=()=>{
    const layers=[];
    for(const el of document.elementsFromPoint(3,1)){ // сверху вниз
      let solid=false;
      for(const c of layersOf(el)){layers.push(c);if(c[3]>=0.99){solid=true;break;}}
      if(solid)break;
    }
    let rgb=FALLBACK.slice();
    for(let k=layers.length-1;k>=0;k--){
      const [r,g,b,a]=layers[k];
      rgb=[r*a+rgb[0]*(1-a),g*a+rgb[1]*(1-a),b*a+rgb[2]*(1-a)];
    }
    return rgb.map(v=>Math.max(0,Math.min(255,Math.round(v))));
  };
  const apply=()=>{
    const rgb=topColor();
    const hex=rgb.map(v=>v.toString(16).padStart(2,'0')).join('');
    const bar=window.median&&window.median.statusbar;
    const key=hex+(bar&&typeof bar.set==='function'?':native':':web');
    if(key===last)return;
    const meta=document.querySelector('meta[name="theme-color"]');
    if(meta)meta.content='#'+hex;
    try{
      if(!screenSet&&window.median?.android?.screen?.normal){window.median.android.screen.normal();screenSet=true;}
      if(bar&&typeof bar.set==='function'){
        const light=(0.299*rgb[0]+0.587*rgb[1]+0.114*rgb[2])>150;
        // style:'dark' — белые значки, 'light' — чёрные
        bar.set({overlay:false,style:light?'light':'dark',color:'ff'+hex});
      }
      last=key;
    }catch(e){}
  };
  // Не чаще раза в 100 мс + повторная проверка после окончания анимаций.
  const schedule=()=>{
    if(!timer)timer=setTimeout(()=>{timer=0;apply();},100);
    clearTimeout(lateTimer);lateTimer=setTimeout(apply,450);
  };
  const force=()=>{last='';schedule();};

  new MutationObserver(schedule).observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['class','style','hidden']});
  for(const ev of ['transitionend','animationend','scroll'])document.addEventListener(ev,schedule,{capture:true,passive:true});
  window.addEventListener('resize',schedule,{passive:true});
  window.addEventListener('load',()=>setTimeout(force,600),{once:true});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)force();});
  const prevResumed=window.gonative_app_resumed;
  window.gonative_app_resumed=function(){
    try{if(typeof prevResumed==='function')prevResumed.apply(this,arguments);}catch(e){}
    force();
  };
  // В разных сборках моста используются имена Median и GoNative.
  for(const event of ['paused','resumed']){
    const name='median_app_'+event,old=window[name],legacy='gonative_app_'+event;
    window[name]=function(...args){
      try{if(typeof old==='function'&&old!==window[legacy])old.apply(this,args);}
      finally{window[legacy]?.(...args);}
    };
  }
  const prevReady=window.median_library_ready;
  window.median_library_ready=function(){
    try{if(typeof prevReady==='function')prevReady.apply(this,arguments);}catch(e){}
    force();
  };
  let tries=0;
  const iv=setInterval(()=>{if(window.median||++tries>20){clearInterval(iv);force();}},250);
  schedule();
})();

// Запускаем с небольшой задержкой (Median API должен загрузиться)
setTimeout(function(){ bioInit(); }, 600);

// ── Мини-API для UI-тестов (только file:// и localhost, только ?uitest=1) ──
// Нужен, чтобы автотест мог нажимать реальные кнопки и читать реальное
// состояние IndexedDB/DOM, а не проверять протокол «в вакууме».
(function(){
  try{
    const on=/[?&]uitest=1/.test(location.search);
    const local=location.protocol==='file:'||location.hostname==='localhost'||location.hostname==='127.0.0.1';
    if(!on||!local)return;
    window.__uiTypes=[];
    window.__ui={
      active:()=>activePid,
      diag:()=>({url:SIGNAL_URL,wsUp:!!wsUp,ready:ws?ws.readyState:-1,active:activePid,key:!!keyCache[activePid]}),
      wsTypes:()=>(window.__uiTypes||[]).slice(-40),
      fmtLastSeen:(v)=>fmtLastSeen(v),
      saveLastSeen:(pid,ts,serverNow)=>_saveLastSeen(pid,ts,serverNow),
      applyPresence:(pid,on,lastSeen,serverNow)=>setOnline(pid,!!on,true,lastSeen,serverNow),
      allowLastSeen:(pid)=>lsSet(`bc_ls_allowed_${pid}`,true),
      clearLastSeen:(pid)=>{try{localStorage.removeItem(`bc_last_seen_${pid}`);}catch(e){}},
      refreshStatus:()=>{ if(activePid) updateBar(); },
      replyActive:()=>!!replyTo,
      cancelReply:()=>window.cancelReply(),
      screen:()=>currentScreen,
      ws:()=>!!wsUp,
      createChat:(pid,name)=>getOrCreateChat(pid,name,'👤'),
      open:(pid)=>openChatById(pid),
      leave:()=>goScreen('scr-home'),
      keyReady:(pid)=>!!keyCache[pid||activePid],
      reset:async(pid)=>{try{_outboxSave([]);}catch(e){}await clearMsgs(pid);},
      setTestKey:async(pid)=>{        const raw=crypto.getRandomValues(new Uint8Array(32));
        const key=await crypto.subtle.importKey('raw',raw,{name:'AES-GCM'},false,['encrypt','decrypt']);
        keyCache[pid]=key;
        try{await persistKey(pid,key);}catch(e){}
        return true;
      },
      ensureKey:(pid)=>ensureKey(pid||activePid),
      submitKey:()=>window.submitKeyModal(),
      sendText:async(t)=>{const inp=$('messageInput');inp.value=t;await sendMsg();},
      sendMedia:async(dataURL)=>sendSingleMsg('',{isMedia:true,type:'image/png',data:dataURL}),
      sendFile:async(size)=>{
        const f=new File([new Uint8Array(size||200000).fill(7)],'ui-test.bin',{type:'application/octet-stream'});
        return sendSingleMsg('',{blob:f,name:f.name,type:f.type,size:f.size});
      },
      sendBlob:async(blob,name,type)=>sendSingleMsg('',{blob,name:name||'ui-blob.bin',type:type||blob.type,size:blob.size}),
      makeVideo:async()=>{
        const c=document.createElement('canvas');c.width=160;c.height=90;
        const ctx=c.getContext('2d');
        const stream=c.captureStream(15);
        const rec=new MediaRecorder(stream,{mimeType:'video/webm;codecs=vp8'});
        const chunks=[];
        rec.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data);};
        const stopped=new Promise(r=>{rec.onstop=r;});
        rec.start();
        for(let i=0;i<20;i++){
          ctx.fillStyle=`hsl(${i*18},70%,50%)`;ctx.fillRect(0,0,160,90);
          ctx.fillStyle='#fff';ctx.font='20px sans-serif';ctx.fillText(String(i),10,30);
          await new Promise(r=>setTimeout(r,50));
        }
        rec.stop(); await stopped;
        try{stream.getTracks().forEach(t=>t.stop());}catch(e){}
        return new Blob(chunks,{type:'video/webm'});
      },
      state:async(pid)=>{
        const p=pid||activePid;
        const a=await loadMsgs(p);
        const m=a[a.length-1];
        if(!m)return null;
        const row=document.querySelector(`.msg-row[data-msgid="${m.id}"]`);
        const tk=row?row.querySelector('.msg-ticks'):null;
        return {id:m.id,text:m.text||'',media:!!m.media,file:!!m.file,voice:!!m.voice,
          pending:!!m._pending,delivered:!!m.delivered,uploading:!!m.uploading,
          tick:tk?tk.className:null,ticks:row?row.querySelectorAll('.msg-ticks').length:0,
          outbox:_outboxLoad().length,
          lastOutbox:(()=>{const q=_outboxLoad();const x=q[q.length-1];return x?{type:x.type,msgId:x.msgId,nextTry:x.nextTry,attempts:x.attempts}:null;})()};
      }
    };
    if(on){
      const s=document.createElement('script');
      s.src='js/uitest.js?v=1.3.13';
      document.body.appendChild(s);
    }
  }catch(e){}
})();

// Диагностика безопасных отступов: открой ?safedebug=1 и пришли скриншот.
(function(){
  try{
    if(!/[?&]safedebug=1/.test(location.search))return;
    setTimeout(()=>{
      const h=document.querySelector('.home-header');
      const cs=h?getComputedStyle(h):null;
      const el=document.createElement('div');
      el.style.cssText='position:fixed;left:8px;bottom:8px;z-index:99999;background:#000;color:#0f0;font:11px monospace;padding:6px;border:1px solid #0f0;max-width:92vw;white-space:pre-wrap';
      el.textContent='paddingTop='+(cs?cs.paddingTop:'?')+
        ' innerH='+innerHeight+
        ' vvTop='+(window.visualViewport?Math.round(visualViewport.offsetTop):'?')+
        ' cls='+(document.documentElement.className||'-');
      document.body.appendChild(el);
    },1500);
  }catch(e){}
})();


// ═══════════════════════════════════════════════════════════════════════════
// ГРУППЫ v2
//  • Участники и постоянная ссылка-приглашение хранятся на сервере.
//  • Ссылка ОДНА на всю группу (одинаковая у всех участников) и содержит ключ
//    шифрования после «#» — сервер ключа не видит.
//  • Группа и чат сохраняются локально сразу при создании; регистрация на
//    сервере и отправка сообщений повторяются при каждом подключении,
//    пока сервер не подтвердит.
// ═══════════════════════════════════════════════════════════════════════════
const GROUP_META_KEY='bc_groups_v1';
let _groupsCache=null,_groupsSaveChain=Promise.resolve();
let _pendingGroupInvite=null,_pendingJoin=null;
const _groupInflight=new Map();
const _gid=()=>'g-'+[...crypto.getRandomValues(new Uint8Array(16))].map(b=>b.toString(16).padStart(2,'0')).join('');
const _groupPid=id=>'group:'+id;
const _b64u=s=>String(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const _unb64u=s=>{s=String(s).replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';return s;};
async function _groups(){
  if(_groupsCache)return _groupsCache;
  let v=null;try{v=await _metaGet(GROUP_META_KEY);}catch(e){}
  if(!_groupsCache)_groupsCache=Array.isArray(v)?v:[];
  return _groupsCache;
}
function _saveGroups(){
  const snapshot=JSON.parse(JSON.stringify(_groupsCache||[]));
  _groupsSaveChain=_groupsSaveChain.catch(()=>{}).then(()=>_metaPut(GROUP_META_KEY,snapshot));
  return _groupsSaveChain;
}
let _gpOpenId='';
// Профиль группы мог открыться раньше, чем activePid успел/смог сохраниться (возврат из выбора файла, перезагрузка WebView) — держим id отдельно.
const _gpGroup=()=>_groupByPid(_gpOpenId||activePid);
async function _groupByPid(pid){const id=String(pid||'').replace(/^group:/,'');return (await _groups()).find(g=>g.groupId===id)||null;}
function _groupMember(g,id){return Array.isArray(g?.groupMembers)&&g.groupMembers.includes(String(id).toLowerCase());}
function _groupRole(g,id){const key=String(id||'').toLowerCase();if(key===String(g?.groupOwner||'').toLowerCase())return 'owner';const r=g?.groupRoles||{};return String(r[key]||r[id]||'member').toLowerCase();}
function _groupCanAdmin(g,id=MY_ID){const r=_groupRole(g,id);return r==='owner'||r==='admin';}
async function _groupPut(g){
  const all=await _groups();
  const i=all.findIndex(x=>x.groupId===g.groupId);
  if(i<0)all.push(g);else all[i]=Object.assign(all[i],g);
  await _saveGroups();
  return all.find(x=>x.groupId===g.groupId);
}
// Чат группы в общем списке. Одна загрузка + одна запись, чтобы ничего не потерять.
async function _groupEnsureChat(g){
  const pid=_groupPid(g.groupId);
  const chats=await loadChats();
  let c=chats.find(x=>x.peerId===pid);
  if(!c){
    c={peerId:pid,lastMsg:null,lastMsgTime:g.createdAt||Date.now(),unread:0};
    chats.push(c);
  }
  Object.assign(c,{peerName:g.groupName,avatar:g.groupAvatar||g.avatar||'👥',nameSource:'manual',avatarSource:'manual',isGroup:true,groupId:g.groupId,groupOwner:g.groupOwner,groupMembers:g.groupMembers,groupRoles:g.groupRoles||{}});
  await saveChats(chats);
  return c;
}
// The server serializes membership changes. Only the owner generates the new
// random key. Retired keys are kept in the vault for old downloads, never sent.
const g803Pending=new Map(),g803Sent=new Map(),g803Requested=new Map();
function g803Key(g,e){
  if(!g)return '';
  if(!g.secure803)return g.groupKey;
  if(e===g.groupEpoch)return g.groupKey;
  return g.retired803?.[String(e||0)]||'';
}
async function g803Import(k){
  if(typeof k!=='string'||k.length!==44||base64ToArrayBuffer(k).byteLength!==32)throw Error('Missing group key');
  return crypto.subtle.importKey('raw',base64ToArrayBuffer(k),'AES-GCM',false,['encrypt','decrypt']);
}
async function _groupKeyObj(g,e=g.groupEpoch){return g803Import(g803Key(g,e));}
function g803AAD(g,e){return ENC.encode(JSON.stringify(['KChat/803/group-info',g.groupId,e]));}
async function g803ReadMeta(g){
  const info=g.meta803;
  if(!info||!g.groupKey)return;
  const e=g.groupEpoch;
  try{
    const bytes=await decData(base64ToArrayBuffer(info),await _groupKeyObj(g),g803AAD(g,e));
    const v=JSON.parse(DEC.decode(bytes));
    if(e!==g.groupEpoch||info!==g.meta803||!v||typeof v.name!=='string'||!v.name.trim()||v.name.length>200||
      typeof v.about!=='string'||v.about.length>300||typeof v.avatar!=='string'||
      (v.avatar&&!/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(v.avatar)))return;
    g.groupName=v.name;g.groupAbout=v.about;g.avatar=g.groupAvatar=v.avatar;
    g.metaEpoch803=e;
  }catch{/* Old metadata is replaced once by the owner after rotation. */}
}
async function g803Publish(g){
  if(!g.secure803||!g.groupKey||!_groupCanAdmin(g)||!wsUp)return;
  const e=g.groupEpoch;
  const info={name:String(g.groupName||'Группа').slice(0,200),about:String(g.groupAbout||'').slice(0,300),
    avatar:/^data:image\/(jpeg|webp|png);base64,/.test(g.groupAvatar||'')?g.groupAvatar:''};
  const meta803=payloadToB64(await encData(ENC.encode(JSON.stringify(info)),await _groupKeyObj(g),g803AAD(g,e)));
  if(g.groupEpoch!==e)return;
  if(meta803.length>524288){toast('Выберите аватар меньшего размера','warn');return;}
  wsSend({type:'group-update',groupId:g.groupId,epoch:e,meta803});
}
async function g803Send(g,to,force=false){
  if(!wsUp||!g.secure803||!g.groupKey||g.groupOwner!==MY_ID||to===MY_ID||!_groupMember(g,to)||isContactBlocked(to))return;
  const e=g.groupEpoch,k=g.groupKey,tag=[g.groupId,e,to].join('/');
  if(g803Pending.has(tag)||Date.now()-(g803Sent.get(tag)||0)<(force?6000:90000))return;
  g803Pending.set(tag,true);
  try{
    const base=await getKey(to);
    if(!base||!pqSocket||pqSocket!==ws)return;
    await kcCanSend(to,'message',true);
    const id=uid(),env={type:'group-key803',id,groupId:g.groupId,epoch:e,key:k};
    const ct=await pqSend(to,id,env,base,false);
    if(!ct||g.groupEpoch!==e||g.groupOwner!==MY_ID||!_groupMember(g,to))return;
    if(wsSend({type:'group-key-deliver',epoch:e,groupId:g.groupId,target:to,msgId:id,payload:payloadToB64(ct)}))kcTouch(g803Sent,tag,Date.now(),2048);
  }catch{wsAudit('group_key_waiting');}
  finally{g803Pending.delete(tag);}
}
function g803Ask(g){
  if(g.groupKey||g.groupOwner===MY_ID||!_groupMember(g,MY_ID))return;
  const e=g.groupEpoch,tag=g.groupId+'/'+e;
  if(wsUp&&Date.now()-(g803Requested.get(tag)||0)>15000){
    kcTouch(g803Requested,tag,Date.now(),1000);
    wsSend({type:'group-key-request',groupId:g.groupId,epoch:e});
  }
  kcLater('group-key:'+g.groupId,35000,async()=>{
    if((await _groups()).includes(g)&&g.groupEpoch===e&&!g.groupKey)g803Ask(g);
  });
}
async function g803In(msg,from,eventId){
  if(isContactBlocked(from)){_ackEventNow(eventId);return;}
  const g=await _groupByPid(msg.keyFor);
  if(!g||!g.secure803||g.groupOwner!==from||!_groupMember(g,MY_ID))return;
  const base=await getKey(from);if(!base)return;
  const raw=new Uint8Array(await decData(base64ToArrayBuffer(msg.payload),base));
  if(raw[0]!==128){_ackEventNow(eventId);return;}
  const mod=await pqReady();
  await mod.receive(from,msg.msgId,raw,async v=>{
    if(!v||v.type!=='group-key803'||v.groupId!==g.groupId||v.id!==msg.msgId||!Number.isSafeInteger(v.epoch)||v.epoch<1)throw Error('Invalid group envelope');
    if(v.epoch>g.groupEpoch)throw Error('Waiting for group membership');
    await g803Import(v.key);
    if(g.groupOwner!==from||!_groupMember(g,MY_ID))throw Error('Membership changed');
    if(v.epoch<g.groupEpoch){
      g.retired803=g.retired803||{};g.retired803[v.epoch]=g.retired803[v.epoch]||v.key;
    }else{
      if(g.groupKey&&g.groupKey!==v.key)throw Error('Conflicting epoch');
      g.groupKey=v.key;await g803ReadMeta(g);
    }
    await _groupPut(g);
  });
  _ackEventNow(eventId);
  await _groupEnsureChat(g);renderGroupProfileIfOpen();renderChatList().catch(()=>{});
  if(activePid===_groupPid(g.groupId)){updateChatHeaderForGroup(g);updateSendBtn();}
  _groupFlushPending(g.groupId).catch(()=>{});
  wsSend({type:'delta-sync',sinceId:0});
}
async function _groupApplyServer(g,sg,members){
  if(!sg?.secure803||!Number.isSafeInteger(sg.epoch)||sg.epoch<1||sg.groupId!==g.groupId)return;
  if(g.secure803&&(sg.epoch<g.groupEpoch||sg.epoch===g.groupEpoch&&sg.updatedAt<g.updated803))return;
  const rotated=!g.secure803||sg.epoch>g.groupEpoch;
  if(rotated&&g.groupKey){
    g.retired803=g.retired803||{};g.retired803[g.secure803?g.groupEpoch:0]=g.groupKey;
    g.groupKey='';
  }
  g.groupOwner=sg.ownerId;g.secure803=true;g.groupEpoch=sg.epoch;g.groupKeyVersion=sg.epoch;
  g.updated803=sg.updatedAt;g.meta803=sg.meta803||'';
  if(Array.isArray(members)&&members.length){
    g.groupRoles={};g.groupMembers=members.map(m=>{
      const id=String(m.userId||m.id||m).toLowerCase();g.groupRoles[id]=m.role||'member';return id;
    });
  }
  if(!_groupMember(g,MY_ID))return;
  if(g.groupOwner===MY_ID&&!g.groupKey){
    if(g.meta803&&!rotated)throw Error('Missing owner epoch. Restore a group backup first.');
    g.groupKey=payloadToB64(crypto.getRandomValues(new Uint8Array(32)));
  }
  await g803ReadMeta(g);
  // No key distribution until the local encrypted vault commit has succeeded.
  await _groupPut(g);
  if(g.groupOwner===MY_ID){
    if(!g.meta803||g.metaEpoch803!==g.groupEpoch)await g803Publish(g);
    if(rotated)for(const peer of g.groupMembers)void g803Send(g,peer);
  }else if(!g.groupKey)g803Ask(g);
  if(g.groupKey)_groupFlushPending(g.groupId).catch(()=>{});
}
function _groupLink(g){
  if(!g||!g.inviteToken)return '';
  const base=location.href.split('#')[0].split('?')[0];
  // Query-параметр не теряется Android WebView и приложениями-посредниками,
  // в отличие от fragment (#...). Fragment оставляем в качестве совместимого
  // формата для уже выданных ссылок.
  // Ключ больше не кладём в ссылку. Он передаётся новому участнику
  // автоматически по уже существующему личному E2EE-каналу.
  return `${base}?join=${encodeURIComponent(g.inviteToken)}`;
}
function _parseInvite(text){
  let raw=String(text||'').trim();
  {const u=raw.match(/https?:\/\/\S+/i);if(u)raw=u[0];}
  try{if(/^https?:\/\//i.test(raw))raw=new URL(raw).searchParams.get('join')||new URL(raw).hash||raw;}catch(_e){}
  try{raw=decodeURIComponent(raw);}catch(_e){}
  const m=raw.match(/(?:join[\/:=])?([A-Za-z0-9_-]{32,256})(?:[.:]([A-Za-z0-9_-]{40,}))?/i);
  if(!m)return null;
  return {token:m[1],key:m[2]?_unb64u(m[2]):''};
}
function _resizeGroupAvatar(file){return new Promise((resolve,reject)=>{const r=new FileReader();r.onerror=reject;r.onload=()=>{const im=new Image();im.onerror=reject;im.onload=()=>{const max=256,s=Math.min(1,max/im.width,max/im.height),c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.width*s));c.height=Math.max(1,Math.round(im.height*s));c.getContext('2d').drawImage(im,0,0,c.width,c.height);resolve(c.toDataURL('image/jpeg',.78));};im.src=r.result;};r.readAsDataURL(file);});}
async function handleGroupAvatarSelect(e){const f=e.target.files?.[0];e.target.value='';if(!f)return;try{const g=await _gpGroup();if(!g){toast('Группа не найдена, откройте её заново','err');return;}if(!_groupCanAdmin(g)){toast('Нужны права администратора','err');return;}const data=await _resizeGroupAvatar(f);g.groupAvatar=data;g.avatar=data;await _groupPut(g);await _groupEnsureChat(g);renderGroupProfile(g);updateChatHeaderForGroup(g);renderChatList().catch(()=>{});if(wsUp)await g803Publish(g);else toast('Аватар сохранён и будет отправлен при подключении','warn');}catch(err){console.warn('[groups] avatar',err);toast('Не удалось обработать аватар','err');}}

// ── Создание ──
async function createGroupFromModal(){
  const name=($('groupNameInput')?.value||'').trim().slice(0,80);
  if(!name){toast('Введите название','err');return;}
  const g={groupId:_gid(),groupEpoch:1,groupName:name,groupMembers:[MY_ID],groupRoles:{[MY_ID]:'owner'},groupOwner:MY_ID,groupKeyVersion:1,groupAvatar:'',avatar:'👥',
    secure803:true,groupKey:arrayBufferToBase64(crypto.getRandomValues(new Uint8Array(32))),createdAt:Date.now(),serverSynced:false,inviteToken:''};
  await _groupPut(g);
  await _groupEnsureChat(g);
  closeGroupModal();
  await renderChatList();
  await openChatById(_groupPid(g.groupId));
  _groupSyncCreate(g);
}
function _groupSyncCreate(g){
  if(!wsUp||g.groupOwner!==MY_ID)return;
  wsSend({type:'group-create',secure803:true,groupId:g.groupId,title:'Группа',members:[MY_ID]});

}
// Вызывается после каждого успешного подключения к серверу.
async function _groupOnRegistered(){
  try{
    const all=await _groups();
    for(const g of all){
      g.serverMembershipConfirmed=false;
      if(g.serverSynced)g.inviteToken='';
      await _groupPut(g);
      if(g.groupOwner===MY_ID&&!g.serverSynced)_groupSyncCreate(g);
      // Запрос ключа будет отправлен после group-list. До snapshot нельзя
      // делать вывод о членстве: именно эта гонка давала ложный not-member.
    }
    _groupOpsFlush();
    if(wsUp)wsSend({type:'group-list'});
    // Flush вызывается после group-list, а не до него.
    if(_pendingGroupInvite&&!_pendingGroupInvite.previewed&&wsUp){_pendingGroupInvite.previewed=true;wsSend({type:'group-invite-preview',token:_pendingGroupInvite.token});}
  }catch(e){console.warn('[groups] onRegistered',e);}
}

// ── Отправка / приём сообщений ──
async function sendGroupText(text){
  const g=await _groupByPid(activePid);
  if(!g||!_groupMember(g,MY_ID)){toast('Вы не участник группы','err');return null;}
  const id=uid(),ts=Date.now();
  const m={id,text:text||'',type:'sent',time:new Date(ts).toISOString(),senderId:MY_ID,groupId:g.groupId,groupEpoch:g.groupEpoch,reactions:{},edited:false,delivered:false,_pending:true,sendState:'queued',groupPending:true};
  // Сначала сохраняем локально — сообщение не пропадёт даже без связи.
  await upsertMsg(g.groupId,m);
  await updateChat(_groupPid(g.groupId),{lastMsg:kcPreview(m.text),lastMsgTime:ts});
  appendOrReloadMsg(_groupPid(g.groupId),m);
  _groupFlushPending(g.groupId);
  return id;
}
async function _groupFlushPending(onlyGroupId){
  if(!wsUp)return;
  const all=await _groups();
  for(const g of all){
    if(onlyGroupId&&g.groupId!==onlyGroupId)continue;
    if(!g.groupKey){wsAudit('group_pending_waiting_key',{groupId:g.groupId});continue;}
    if(!_groupMember(g,MY_ID)){wsAudit('group_pending_not_member',{groupId:g.groupId});continue;}
    if(g.serverMembershipConfirmed!==true){wsAudit('group_pending_waiting_membership',{groupId:g.groupId});continue;}
    if(g.groupOwner===MY_ID&&!g.serverSynced){_groupSyncCreate(g);continue;}
    const msgs=await kcSelected(g.groupId,x=>x.pending);
    if(msgs.length)kcLater('group:'+g.groupId,15000,()=>_groupFlushPending(g.groupId));
    if(!msgs.length)continue;
    let key;try{key=await _groupKeyObj(g);}catch(e){continue;}
    for(const m of msgs){
      const last=_groupInflight.get(m.id)||0;
      if(_groupUploading.has(m.id)||Date.now()-last<8000)continue;
      try{
        wsAudit('group_send_attempt',{groupId:g.groupId,msgId:m.id,hasKey:true});
        await _groupQueueMessage(g,m,null);
      }catch(e){console.warn('[groups] encrypt failed',e);wsAudit('group_send_failed',{groupId:g.groupId,msgId:m.id,error:String(e)});}
    }
  }
}
async function _groupMarkSent(groupId,msgId,ok){
  _groupInflight.delete(msgId);
  const m=await kcOne(groupId,msgId);
  if(!m||!m.groupPending)return;
  if(ok){
    const updated={...m,groupPending:false,_pending:false,uploading:false,sendState:'accepted'};
    await upsertMsg(groupId,updated);
    // ACK приходит после загрузки чанков, поэтому старая строка всё ещё
    // может показывать upload-spinner. Перестраиваем её сразу из свежей записи.
    if(updated.albumId&&updated.media) scheduleAlbumRender(_groupPid(groupId));
    else{
      const row=document.querySelector(`.msg-row[data-msgid="${msgId}"]`);
      if(row){
        (row.closest('.msg-row-outer')||row).replaceWith(buildRow(updated));
        if(!updated.delivered)_applyTicks(document.querySelector(`.msg-row[data-msgid="${msgId}"]`),'single');
      }
    }
  }
}
async function _groupMarkRejected(groupId,msgId){
  const m=await kcOne(groupId,msgId);
  if(!m||!m.groupPending)return;
  const failed={...m,groupPending:false,_pending:false,uploading:false,sendState:'failed'};
  await upsertMsg(groupId,failed);
  if(activePid===_groupPid(groupId)){
    if(failed.albumId&&failed.media)scheduleAlbumRender(_groupPid(groupId));
    else appendOrReloadMsg(_groupPid(groupId),failed);
  }
}
async function _groupMarkDelivered(groupId,msgId){
  const m=await kcOne(groupId,msgId);
  if(!m||m.delivered)return;
  const updated={...m,delivered:true,_pending:false,groupPending:false};
  await upsertMsg(groupId,updated);
  if(updated.albumId&&updated.media) scheduleAlbumRender(_groupPid(groupId));
  else{
    const row=document.querySelector(`.msg-row[data-msgid="${msgId}"]`);
    if(row)_applyTicks(row,'double');
  }
}
// Карточка скачивания для любого вложения группы (фото, голосовое, кружок, файл).
// Скачивать нужно из «group:<id>»: ключ и хранилище файла принадлежат группе.
function _groupAttachFile(m,gid,info){
  if(m.media||m.file||m.videoBlobId||m.voice?.blobId)return false; // уже скачано
  const senderId=_groupPid(gid),totalChunks=info.totalChunks||m.fileAvailable?.totalChunks||0;
  if(m.kind==='videoNote'||m.videoNote){
    Object.assign(m,{videoNote:true,_vnPending:true,_vnFileId:m.id,_vnSenderId:senderId,_vnSize:info.size||m.size||0,_vnTotalChunks:totalChunks,videoMime:info.mime||m.mime||'video/webm',voiceDuration:m.duration||0,fileAvailable:null,text:''});
    return true;
  }
  if(m.kind==='media')m._photoPending=true;
  if(m.kind==='voice')Object.assign(m,{_voicePending:true,_voiceWaveform:m.waveform||[],voiceDuration:m.duration||0});
  delete m.voice;
  m.fileAvailable={name:info.name||m.name||'Файл',size:info.size||m.size||0,mimeType:info.mime||m.mime||'application/octet-stream',totalChunks,senderId,groupId:gid,chunksReady:totalChunks};
  return true;
}
async function _groupReceive(msg,eventId){
  const g=(await _groups()).find(x=>x.groupId===msg.groupId);
  if(!g||!_groupMember(g,MY_ID))throw Error('Waiting for membership');
  const key=await _groupKeyObj(g,g.secure803?msg.epoch||0:g.groupEpoch);
  const env=JSON.parse(DEC.decode(await decData(base64ToArrayBuffer(msg.payload),key)));
  const from=String(msg.from||'').toLowerCase()||String(env.senderId||'').toLowerCase();
  if(msg.epoch&&(env.groupId!==g.groupId||env.senderId!==from||env.id!==msg.msgId||env.groupEpoch!==msg.epoch))throw Error('Group binding');
  const id=msg.msgId||env.id||env.msgId;
  if(!id||from===MY_ID)return;
  if(!_envIdsSafe(env)||!_SAFE_ID.test(String(id))||!_SAFE_ID.test(from)){wsAudit('envelope_rejected',{from,reason:'unsafe-id'});return;}
  await kcProfileIn(from,g,env,false);if(env.profile)_refreshGroupNames(from);
  // Квитанция «доставлено» отправителю — по ней у него появится вторая галочка.
  if(wsUp)wsSend({type:'group-delivered',groupId:g.groupId,msgId:id,to:from});
  _setGroupActivity(g.groupId,from,null);
  if(env.kind==='ctl'){
    const c=env.ctl||{},gid=g.groupId,gp=_groupPid(gid);
    if(c.type==='fwd')_markFwd(c.ids);
    else if(c.type==='reaction')await handleInReaction(gid,c.msgId,c.emoji,from,c.on);
    else if(c.type==='edit'){if((await kcOne(gid,c.msgId))?.senderId===from)await handleInEdit(gid,c.msgId,c.newText,c.ts);}
    else if(c.type==='pin-msg')await handleInPinMsg(gp,c);
    else if(c.type==='autodel-set'&&_groupCanAdmin(g,from))await handleInAutoDelSet(gp,{...c,setBy:from});
    return;
  }
  if(env.kind==='delete'){
    const list=await loadMsgs(g.groupId),ids=(env.deleteIds||[]).filter(x=>list.some(m=>m.id===x&&(m.senderId===from||_groupCanAdmin(g,from))));
    for(const x of ids){await handleInDelete(g.groupId,x);if(activePid===_groupPid(g.groupId))_removeMsgRows([x],null);}
    return;
  }
  const existing=await kcOne(g.groupId,id);
  if(existing&&env.replyTo)existing.replyTo=env.replyTo;
  if(existing&&!existing._counted&&existing.type!=='sent'){
    existing._counted=true;await upsertMsg(g.groupId,existing);
    const gp=_groupPid(g.groupId),c=(await loadChats()).find(x=>x.peerId===gp),seen=kcVisible(gp)&&kcBottom();
    const label={voice:'Голосовое',media:'Фото',videoNote:'Видеосообщение'}[env.kind]||env.name||env.text||'Файл';
    await updateChat(gp,{lastMsg:String(label).slice(0,28),lastMsgTime:Date.now(),unread:seen?0:((c&&c.unread)||0)+1});renderChatList();
  }
  if(existing){
    // file-available может быть раньше group-msg. Не выбрасываем env:
    // дополняем placeholder всеми E2EE-метаданными, включая album-поля.
    let changed=false;
    const fields={senderId:from,groupId:g.groupId,groupEpoch:env.groupEpoch,kind:env.kind||existing.kind||'text',caption:env.caption||existing.caption||'',name:env.name||existing.name||'',mime:env.mime||existing.mime||'',size:env.size||existing.size||0,duration:env.duration||existing.duration||0,voiceDuration:env.duration||existing.voiceDuration||0,waveform:env.waveform||existing.waveform||[],albumId:env.albumId||existing.albumId||null,albumIndex:Number.isFinite(env.albumIndex)?env.albumIndex:existing.albumIndex,albumTotal:Number.isFinite(env.albumTotal)?env.albumTotal:existing.albumTotal};
    for(const [k,v] of Object.entries(fields)){if(existing[k]!==v){existing[k]=v;changed=true;}}
    if(env.text!==undefined&&existing.text!==env.text){existing.text=String(env.text||'');changed=true;}
    if(env.fileId){existing.groupFileId=env.fileId;_groupAttachFile(existing,g.groupId,{name:existing.name,size:existing.size,mime:existing.mime,totalChunks:env.totalChunks});changed=true;}
    if(changed){await upsertMsg(g.groupId,existing);if(activePid===_groupPid(g.groupId)&&currentScreen==='scr-chat')appendOrReloadMsg(_groupPid(g.groupId),existing);}
    if(env.fileId)_autoDownloadIncoming(existing,`group:${g.groupId}`,env.kind,env.mime);
    return;
  }
  const ts=Number(env.ts)||Date.now();
  const m={id,_counted:true,text:String(env.text||env.caption||''),type:'recv',time:new Date(ts).toISOString(),senderId:from,groupId:g.groupId,groupEpoch:env.groupEpoch,reactions:{},edited:false,replyTo:env.replyTo||null,delivered:true,sticker:kcValidSticker(env.sticker),kind:env.kind||'text',caption:env.caption||'',name:env.name||'',mime:env.mime||'',size:env.size||0,duration:env.duration||0,voiceDuration:env.duration||0,waveform:env.waveform||[],albumId:env.albumId||null,albumIndex:Number.isFinite(env.albumIndex)?env.albumIndex:null,albumTotal:Number.isFinite(env.albumTotal)?env.albumTotal:null};
  if(env.kind==='media'&&!env.fileId&&env.media)m.media=env.media;
  if(env.fileId){m.groupFileId=env.fileId;_groupAttachFile(m,g.groupId,{name:m.name,size:m.size,mime:m.mime,totalChunks:env.totalChunks});}
  const snapshot=m.sticker?await kcResolveSet(env,m,from,g):null;
  await upsertMsg(g.groupId,m,snapshot);if(m.sticker)kcSavedSet(m,from,g);
  const pid=_groupPid(g.groupId);
  const visible=kcVisible(pid)&&kcBottom();
  if(activePid===pid&&currentScreen==='scr-chat')appendOrReloadMsg(pid,m);
  if(env.fileId)_autoDownloadIncoming(m,`group:${g.groupId}`,env.kind,env.mime);
  const c=(await loadChats()).find(x=>x.peerId===pid);
  await updateChat(pid,{lastMsg:m.sticker?'Стикер':kcPreview(m.text),lastMsgTime:Date.now(),unread:visible?0:((c&&c.unread)||0)+1});
}

// ── Сообщения сервера про группы ──
async function _onGroupServerMsg(msg,eventId){
  try{
    const all=await _groups();
    const gOf=id=>all.find(x=>x.groupId===id);
    switch(msg.type){
      case 'group-key-request':{
        const g=gOf(msg.groupId);
        if(g&&g.groupEpoch===msg.epoch)void g803Send(g,msg.userId,true);
        break;
      }
      case 'group-created':{
        const g=gOf(msg.group?.groupId);
        if(g){g.serverSynced=true;g.serverMembershipConfirmed=true;if(msg.inviteToken)g.inviteToken=msg.inviteToken;await _groupApplyServer(g,msg.group,msg.members);await _groupPut(g);await _groupEnsureChat(g);renderGroupProfileIfOpen();_groupFlushPending(g.groupId);
          // Сразу показываем ссылку-приглашение только что созданной группы.
          if(g.inviteToken&&!g.linkShown&&activePid===_groupPid(g.groupId)){g.linkShown=true;await _groupPut(g);openActiveGroupProfile();}}
        break;}
      case 'group-joined':{
        const sg=msg.group||{};const id=msg.groupId||sg.groupId;
        let g=gOf(id);
        const pj=_pendingJoin&&_pendingJoin.token?_pendingJoin:null;
        if(!g){
          g={groupId:id,groupEpoch:1,groupName:sg.title||'Группа',groupMembers:[MY_ID],groupOwner:sg.ownerId||'',groupKeyVersion:1,groupKey:'',createdAt:Date.now(),serverSynced:true,inviteToken:pj?.token||''};
        }
        g.serverSynced=true;
        g.serverMembershipConfirmed=true;
        await _groupApplyServer(g,sg,msg.members);
        await _groupPut(g);await _groupEnsureChat(g);
        _pendingJoin=null;closeGroupJoin();
        await renderChatList();
        await openChatById(_groupPid(g.groupId));
        toast(msg.already?'Вы уже в этой группе':'Вы вступили в группу ✓');
        _groupFlushPending(g.groupId);
        break;}
      case 'group-members':{
        const g=gOf(msg.groupId);
        if(g){g.serverMembershipConfirmed=true;await _groupApplyServer(g,msg.group,msg.members);await _groupPut(g);await _groupEnsureChat(g);renderGroupProfileIfOpen();if(activePid===_groupPid(g.groupId)){const pn=$('peerName');if(pn)pn.textContent=g.groupName;updateBar();}renderChatList().catch(()=>{});}
        break;}
      case 'group-updated':{
        const g=gOf(msg.groupId);if(g){await _groupApplyServer(g,msg.group,msg.members);if(msg.avatar||msg.groupAvatar){g.groupAvatar=msg.avatar||msg.groupAvatar;g.avatar=g.groupAvatar;}await _groupPut(g);await _groupEnsureChat(g);renderGroupProfileIfOpen();updateChatHeaderForGroup(g);renderChatList().catch(()=>{});}break;}
      case 'group-list':{
    {const known=new Set((msg.groups||[]).map(x=>x.group?.groupId));
    for(const g of await _groups())if(g.serverSynced&&!known.has(g.groupId)){g.serverMembershipConfirmed=false;await _groupPut(g);}}
        for(const it of (msg.groups||[])){
          let g=gOf(it.group?.groupId);
          if(!g&&it.group?.secure803&&it.group.ownerId!==MY_ID){
            g={groupId:it.group.groupId,groupName:'Группа',groupMembers:[],createdAt:it.group.createdAt};
          }
          if(!g)continue;
          g.serverSynced=true;g.serverMembershipConfirmed=true;await _groupApplyServer(g,it.group,it.members);
          await _groupPut(g);await _groupEnsureChat(g);
        }
        renderChatList().catch(()=>{});
        _groupFlushPending().catch(()=>{});
        break;}
      case 'group-link':{
        const g=gOf(msg.groupId);
        if(g){g.inviteToken=msg.token;await _groupPut(g);renderGroupProfileIfOpen();if(msg.reset)toast('Создана новая ссылка. Старая больше не работает');}
        break;}
      case 'group-member-removed':
      case 'group-left':{
        const g=gOf(msg.groupId);
        if(g&&(msg.type==='group-left'||String(msg.userId||'').toLowerCase()===MY_ID)){
          toast(msg.type==='group-left'?'Вы покинули группу':`Вас удалили из группы «${g.groupName}»`);
          await _groupCleanupLocal(g.groupId);
        }
        break;}
      case 'group-deleted':{
        const g=gOf(msg.groupId);
        if(g){toast('Группа удалена администратором','warn');await _groupCleanupLocal(g.groupId);}
        break;}
      case 'group-invite-preview':{
        const sg=msg.group||{};
        if(_pendingGroupInvite&&_pendingGroupInvite.token===msg.token){
          _pendingGroupInvite.groupName=sg.title||'Группа';_pendingGroupInvite.groupId=sg.groupId;_pendingGroupInvite.ok=true;
          $('groupJoinPreview').innerHTML=`<b>${esc(sg.title||'Группа')}</b><br>Название и аватар станут доступны после вступления`;
        }
        break;}
      case 'group-error':{
        const map={'update-required':'Обновите приложение для работы с группами','invite-required':'Добавляйте участников по приглашению','group-limit':'Достигнут лимит групп','join-unavailable':'Вступление недоступно','invalid-or-expired-invite':'Ссылка недействительна или была заменена','not-group-member':'Вы не участник этой группы','not-group-admin':'Нужны права администратора','cannot-remove-member':'Нельзя удалить этого участника','cannot-leave-group':'Владелец не может покинуть группу','group-id-in-use':'Идентификатор группы уже занят','invalid-group-metadata':'Некорректное название группы'};
        if(msg.reason==='not-group-member'){
          if(msg.groupId){const gx=gOf(msg.groupId);if(gx){gx.serverMembershipConfirmed=false;await _groupPut(gx);}}
          if(wsUp)wsSend({type:'group-list'});
          toast('Проверяем состав группы…','warn');
        }else toast(map[msg.reason]||('Ошибка группы: '+msg.reason),'err');
        if(msg.reason==='invalid-or-expired-invite'&&_pendingGroupInvite){$('groupJoinPreview').textContent='Ссылка недействительна или была заменена';_pendingGroupInvite.ok=false;}
        _pendingJoin=null;
        break;}
      case 'msg-accepted-group':{
        await _groupMarkSent(msg.groupId,msg.msgId,true);
        break;}
      case 'group-msg-rejected':{
        _groupInflight.delete(msg.msgId);
        const g=gOf(msg.groupId);
        if(msg.reason==='epoch'){wsSend({type:'group-list'});break;}
        if(msg.reason==='group-budget'){
          await _groupMarkRejected(msg.groupId,msg.msgId);toast('Лимит рассылки. Повторите через минуту или отправьте вложение файлом.','warn');break;
        }
        if(msg.reason==='queue-full'){
          await _groupMarkRejected(msg.groupId,msg.msgId);toast('Очередь участника заполнена. Повторите позже','warn');break;
        }
        if(msg.reason==='no-active-recipients'){
          // Сервер не нашёл ни одного активного участника кроме отправителя.
          // Оставлять локальную запись в groupPending нельзя: это создаёт
          // вечные часы и бесконечные повторы после следующего входа.
          await _groupMarkRejected(msg.groupId,msg.msgId);
          if(wsUp)wsSend({type:'group-members',groupId:msg.groupId});
          toast('Сообщение не отправлено: в группе нет активных участников','err');
          break;
        }
        // Сервер не знает группу (например, был перезапущен) — владелец создаёт её заново.
        if(msg.reason==='not-group-member'){
          await _groupMarkRejected(msg.groupId,msg.msgId);
          if(g){g.serverMembershipConfirmed=false;await _groupPut(g);}
          if(wsUp)wsSend({type:'group-list'});
          toast('Проверяем состав группы…','warn');
        }else if(g&&msg.reason!=='no-active-recipients'){
          await _groupMarkRejected(msg.groupId,msg.msgId);
          toast(`Сообщение группы не отправлено: ${msg.reason||'ошибка'}`,'err');
        }
        break;}
      case 'incoming-group-msg':{
        await _groupReceive(msg,eventId);
        break;}
      case 'group-msg-delivered':{
        await _groupMarkDelivered(msg.groupId,msg.msgId);
        break;}
    }
  }catch(e){console.warn('[groups] server msg failed',msg&&msg.type,e);return;}
  if(eventId)_ackEventNow(eventId);
}
function updateChatHeaderForGroup(g){const n=$('peerName');if(n)n.textContent=g.groupName;}
function handleGroupEnvelope(){return;} // старый протокол рассылки через личные чаты больше не используется

// ── Профиль группы и ссылка ──
function renderGroupProfileIfOpen(){
  _renderGroupStatus();
  if($('groupProfileModal')?.classList.contains('open'))_gpGroup().then(g=>g&&renderGroupProfile(g));
}
const _UPI=(d)=>`<svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const UP_ICO={
  write:_UPI('<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z"/>'),
  call:_UPI('<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>'),
  copy:_UPI('<rect x="8" y="8" width="14" height="14" rx="2"/><path d="M4 16a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2"/>'),
  edit:_UPI('<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>'),
  music:_UPI('<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>')
};
function openUserProfile(id){
  id=String(id||'').toLowerCase();if(!id)return;
  let m=$('userProfileModal');
  if(!m){m=document.createElement('div');m.id='userProfileModal';m.className='modal-overlay page';m.onclick=e=>{if(e.target===m)m.classList.remove('open');};}
  // каждый раз поднимаем наверх, чтобы страница открывалась поверх настроек/группы
  document.body.appendChild(m);
  const p=_memberProfile(id),me=id===MY_ID,on=me||!!online[id],known=p.name&&p.name!==id;
  const act=(a,ic,t)=>`<button class="up-act" data-act="${a}">${ic}<span>${t}</span></button>`;
  const actions=me
    ?act('edit',UP_ICO.edit,'Изменить')+act('music',UP_ICO.music,'Музыка')+act('copy',UP_ICO.copy,'Копировать ID')
    :act('write',UP_ICO.write,'Написать')+act('call',UP_ICO.call,'Позвонить')+act('copy',UP_ICO.copy,'Копировать ID');
  m.innerHTML=`<div class="modal up-sheet"><div class="profile-topbar"><button class="back-btn" data-act="close">‹</button><div class="bar-title">${me?'Мой профиль':'Профиль'}</div></div>
    <div class="up-hero"><div class="up-av">${avatarMarkup(p.avatar||'👤')}</div><div class="up-name">${esc(known||me?(p.name||id):id)}</div><div class="gm-sub${on?' on':''}">${on?'В сети':'Был(а) недавно'}</div></div>
    <div class="up-actions">${actions}</div>
    <div id="pmProfileMusic" class="gm-card pm-card" hidden></div>
    <div class="gm-card up-info"><div class="up-field"><div class="up-about${p.about?'':' empty'}">${p.about?esc(p.about):'Не указано'}</div><span>Описание</span></div><div class="up-field" data-act="copy"><code>@${esc(id)}</code><span>ID · нажмите, чтобы скопировать</span></div>${me?'':'<div class="up-field" data-act="safety" hidden><code>Проверить шифрование</code><span>Код безопасности</span></div>'}</div>${me?'':'<div id="upShared"></div>'}</div>`;
  m.dataset.peer=id;kcProfileLive();
  if(!me)_sharedMedia(id).catch(e=>console.warn('shared media',e));
  m.querySelectorAll('[data-act]').forEach(b=>b.onclick=()=>{
    const a=b.dataset.act;
    if(a==='copy'){copyToClipboard('@'+id).then(()=>toast('ID скопирован'));return;}
    if(a==='edit'){openProfileModal();return;}
    if(a==='safety'){openSafetyCode(id);return;}
    if(a==='music'){pmOpenEditor();return;}
    if(a==='call'){m.classList.remove('open');closeGroupProfile();startChatWithContact(id).then(()=>startCall());return;}
    m.classList.remove('open');
    if(a==='write'){closeGroupProfile();startChatWithContact(id);}
  });
  m.classList.add('open');
  try{pmMountProfile(id);}catch(e){}
  if(!me&&wsUp)_sendPresenceSubscriptions([id]);
}
window.openUserProfile=openUserProfile;
document.addEventListener('click',e=>{const u=e.target.closest?.('.uid-link');if(!u)return;e.preventDefault();e.stopPropagation();openUserProfile(u.dataset.uid);},true);
async function saveGroupInfo(){
  const g=await _gpGroup();if(!g||!_groupCanAdmin(g))return;
  const title=$('groupEditName').value.trim(),about=$('groupEditAbout').value.trim();
  if(!title){toast('Введите название','err');return;}
  if(!wsUp){toast('Нет связи с сервером','err');return;}
  g.groupName=title;g.groupAbout=about;await _groupPut(g);await _groupEnsureChat(g);
  await g803Publish(g);
  $('groupEditBox').hidden=true;renderGroupProfile(g);updateChatHeaderForGroup(g);renderChatList();
}
window.saveGroupInfo=saveGroupInfo;
async function openActiveGroupProfile(){
  const g=await _groupByPid(activePid);if(!g){if(activePid&&activePid!==MY_ID)openUserProfile(activePid);return;}
  $('groupEditBox').hidden=true;
  renderGroupProfile(g);_sendPresenceSubscriptions();
  $('groupProfileModal').classList.add('open');
  if(wsUp&&!g.inviteToken&&_groupMember(g,MY_ID))wsSend({type:'group-link-get',groupId:g.groupId});
}
function closeGroupProfile(){$('groupProfileModal')?.classList.remove('open');_gpOpenId='';}
function closeGroupProfileOverlay(e){if(e.target.id==='groupProfileModal')closeGroupProfile();}
function renderGroupProfile(g){
  _gpOpenId=g.groupId;
  $('groupProfileTitle').textContent=g.groupName;
  $('groupCount').textContent='участников: '+(g.groupMembers||[]).length;
  $('groupDeleteBtn').hidden=!_groupCanAdmin(g);
  const owner=String(g.groupOwner).toLowerCase()===MY_ID,canAdmin=_groupCanAdmin(g);
  const isMember=_groupMember(g,MY_ID);
  const av=$('groupAvatarPreview');if(av)av.innerHTML=avatarMarkup(g.groupAvatar||g.avatar||'👥');
  $('groupAbout').textContent=g.groupAbout||'';$('groupAbout').hidden=!g.groupAbout;
  $('groupEditBtn').hidden=!canAdmin;
  if($('groupEditBox').hidden){$('groupEditName').value=g.groupName;$('groupEditAbout').value=g.groupAbout||'';}
  const picker=document.querySelector('.group-avatar-picker');if(picker){picker.style.display='flex';picker.style.pointerEvents=canAdmin?'':'none';const t=picker.querySelector('small');if(t)t.hidden=!canAdmin;}
  const link=_groupLink(g);
  const inp=$('groupLinkInput');
  if(inp)inp.value=link||(g.serverSynced===false?'Группа ещё регистрируется на сервере…':'Получаем ссылку…');
  const box=$('groupInviteControls');if(box)box.style.display=isMember?'block':'none';
  const rb=$('groupLinkResetBtn');if(rb)rb.style.display=owner?'block':'none';
  const lb=$('groupLeaveBtn');if(lb)lb.style.display=(isMember&&!owner)?'block':'none';
  const row=id=>{const p=_memberProfile(id),role=_groupRole(g,id),on=id===MY_ID||!!online[id];
    return `<div class="group-member-row" data-member-id="${esc(id)}"><div class="gm-av">${avatarMarkup(p.avatar)}</div><div class="member-main"><div class="gm-name">${esc(p.name||id)}${id===MY_ID?' (вы)':''}</div><div class="gm-sub${on?' on':''}">${on?'В сети':'Был(а) недавно'}</div></div>${role!=='member'?'<span class="member-owner">админ</span>':''}${canAdmin&&role!=='owner'&&id!==MY_ID?`<button class="group-member-remove">Удалить</button>`:''}</div>`;};
  const all=g.groupMembers||[],on=all.filter(id=>id===MY_ID||online[id]),off=all.filter(id=>!on.includes(id));
  const sec=(t,l)=>l.length?`<div class="gm-card"><div class="section-label">${t} — ${l.length}</div>${l.map(row).join('')}</div>`:'';
  $('groupMembersList').innerHTML=sec('В сети',on)+sec('Был(а) недавно',off)||'<div class="group-modal-hint">Участников пока нет</div>';
  for(const node of $('groupMembersList').querySelectorAll('[data-member-id]')){
    node.onclick=e=>{if(!e.target.closest('button'))openUserProfile(node.dataset.memberId);};
    const del=node.querySelector('.group-member-remove');if(del)del.onclick=()=>removeGroupMember(node.dataset.memberId);
  }
}
// Текст приглашения: подпись + ссылка одним сообщением (как в мессенджерах). Сама ссылка подписи не содержит.
function _groupInviteText(g,link){return `Приглашение в группу K-Chat «${g.groupName}»:\n${link}`;}
async function copyGroupLink(){
  const g=await _gpGroup();const link=_groupLink(g);
  if(!link){toast('Ссылка ещё не готова','warn');if(wsUp&&g)wsSend({type:'group-link-get',groupId:g.groupId});return;}
  const text=_groupInviteText(g,link);
  if(navigator.share){try{await navigator.share({title:g.groupName,text});return;}catch(e){if(e&&e.name==='AbortError')return;}}
  await copyToClipboard(text);toast('Приглашение скопировано');
}
async function resetGroupLink(){
  const g=await _gpGroup();if(!g||g.groupOwner!==MY_ID)return;
  if(!confirm('Создать новую ссылку? Старая перестанет работать.'))return;
  if(!wsUp){toast('Нет соединения с сервером','err');return;}
  wsSend({type:'group-link-reset',groupId:g.groupId});
}
async function removeGroupMember(id){
  const g=await _gpGroup();
  if(!g||!_groupCanAdmin(g)||_groupRole(g,id)==='owner'||!_groupMember(g,id))return;
  if(!wsUp){toast('Нет соединения с сервером','err');return;}
  wsSend({type:'group-member-remove',groupId:g.groupId,userId:id});
}

// Выход/удаление группы выполняется локально сразу, а команда серверу
// отправляется при первой возможности (очередь переживает перезапуск).
function _groupOp(op){
  const q=lsGet('bc_group_ops',[]);
  if(!q.some(x=>x.type===op.type&&x.groupId===op.groupId))q.push(op);
  lsSet('bc_group_ops',q);
  _groupOpsFlush();
}
function _groupOpsFlush(){
  if(!wsUp)return;
  const q=lsGet('bc_group_ops',[]);
  if(!q.length)return;
  for(const op of q)wsSend(op);
  lsSet('bc_group_ops',[]);
}
async function _groupCleanupLocal(groupId){
  const pid=_groupPid(groupId);await kcForget(pid);
  // История группы хранится под groupId (а не 'group:<id>') — раньше чистился
  // несуществующий ключ, и сообщения/файлы удалённой группы оставались.
  try{const msgs=await loadMsgs(groupId);for(const m of msgs){for(const id of [m.media?.blobId,m.voice?.blobId,m.file?.blobId,m.videoBlobId])if(id)deleteBlob(id);_groupInflight.delete(m.id);if(typeof _groupUploading!=='undefined')_groupUploading.delete(m.id);}}catch(_e){}
  try{for(const [fid,ft] of fileTransfers)if(ft&&ft.groupId===groupId)fileTransfers.delete(fid);}catch(_e){}
  await clearMsgs(groupId);await clearMsgs(pid);await deleteChatData(pid);
  _groupsCache=(await _groups()).filter(x=>x.groupId!==groupId);await _saveGroups();
  await forgetKey(pid).catch(()=>{});closeGroupProfile();activePid='';goHome();
}
function _groupDeleteConfirm(g,all){showConfirm({title:all?'Удалить группу у всех?':'Удалить группу у себя?',text:all?'Группа, история и связанные данные будут безвозвратно удалены у всех участников. Это действие нельзя отменить.':'Вы выйдете из группы, а её история, ключ и файлы будут удалены с этого устройства.',yesLabel:all?'Удалить у всех':'Удалить у меня',noLabel:'Отмена',onYes:async()=>{if(all&&!wsUp){toast('Для удаления у всех нужно соединение с сервером','err');return;}if(all){_groupSyncCreate(g);wsSend({type:'group-delete-for-all',groupId:g.groupId});closeGroupProfile();return;}
    _groupOp({type:'group-leave',groupId:g.groupId});await _groupCleanupLocal(g.groupId);}});}
function _showGroupDeleteChoices(g){const overlay=$('confirmOverlay'),allBtn=$('confirmGroupAllBtn');$('confirmIcon').textContent='⚠';$('confirmTitle').textContent='Удалить группу';$('confirmText').textContent='Выберите, где удалить группу и её историю.';$('confirmYesBtn').textContent='Удалить у меня';$('confirmNoBtn').textContent='Отмена';if(allBtn){allBtn.textContent='Удалить у всех';allBtn.style.display=_groupCanAdmin(g)?'block':'none';}const close=()=>{overlay.classList.remove('open');if(allBtn)allBtn.style.display='none';};$('confirmYesBtn').onclick=()=>{close();_groupDeleteConfirm(g,false);};$('confirmNoBtn').onclick=()=>close();if(allBtn)allBtn.onclick=()=>{close();_groupDeleteConfirm(g,true);};overlay.onclick=e=>{if(e.target===overlay)close();};overlay.classList.add('open');}
async function leaveGroup(){
  const g=await _gpGroup();if(!g)return;
  if(!confirm('Покинуть группу «'+g.groupName+'»?'))return;
  _groupOp({type:'group-leave',groupId:g.groupId});await _groupCleanupLocal(g.groupId);
}

// ── Вступление по ссылке ──
function showGroupInvite(raw){
  const inv=typeof raw==='string'?_parseInvite(raw)||_parseInvite('join/'+raw):raw;
  if(!inv||!inv.token){toast('Ссылка не распознана','err');return;}
  _pendingGroupInvite={token:inv.token,key:inv.key,previewed:false};
  $('groupJoinPreview').textContent='Проверяем приглашение…';
  $('groupJoinModal').classList.add('open');
  if(wsUp){_pendingGroupInvite.previewed=true;wsSend({type:'group-invite-preview',token:inv.token});}
}
function closeGroupJoin(){$('groupJoinModal')?.classList.remove('open');_pendingGroupInvite=null;}
function closeGroupJoinOverlay(e){if(e.target.id==='groupJoinModal')closeGroupJoin();}
async function joinGroupFromInvite(){
  const x=_pendingGroupInvite;
  if(!x||!x.token){toast('Приглашение не проверено','err');return;}
  if(!wsUp){toast('Нет соединения с сервером','err');return;}
  _pendingJoin={token:x.token,key:x.key};
  wsSend({type:'group-join',secure803:true,token:x.token});
}
async function joinGroupByPastedLink(){
  const inp=$('groupJoinLinkInput');const v=(inp?.value||'').trim();
  if(!v){toast('Вставьте ссылку','err');return;}
  closeGroupModal();inp.value='';
  showGroupInvite(v);
}
(function initGroupLinks(){
  const check=()=>{
    try{
      const h=location.hash||'',q=new URLSearchParams(location.search).get('join');
      const raw=/join[\/:=]/i.test(h)?h:(q?('join/'+q):'');
      if(raw){history.replaceState(null,'',location.pathname+location.search.replace(/[?&]join=[^&]*/,''));showGroupInvite(raw);}
    }catch(e){}
  };
  setTimeout(check,600);
  window.addEventListener('hashchange',check);
  document.addEventListener('click',e=>{
    const a=e.target.closest?.('a');
    const href=a?.href||'';
    if(/(?:[?#&]join=|#join[\/:=]|\/join[\/:=])/i.test(href)){
      e.preventDefault();showGroupInvite(href);
    }
  });
})();
function onNewGroup(){closeFab();$('groupNameInput').value='';const j=$('groupJoinLinkInput');if(j)j.value='';$('groupCreateModal').classList.add('open');setTimeout(()=>$('groupNameInput').focus(),150);}
function closeGroupModal(){$('groupCreateModal')?.classList.remove('open');}
function closeGroupModalOverlay(e){if(e.target.id==='groupCreateModal')closeGroupModal();}

// ══════════════════════════════════════════════════════════════════════
// ── МУЗЫКА В ПРОФИЛЕ (как в Telegram) ──
// Владелец загружает треки в «Мой профиль → Музыка». Оригинал лежит у него
// на устройстве, а сервер хранит публичную копию — чтобы любой, кто откроет
// профиль, мог послушать трек, даже когда владельца нет в сети. Если сервер
// потерял копию (перезапуск), клиент владельца сам догружает её при подключении.
// ══════════════════════════════════════════════════════════════════════
const PM_MAX_TRACKS=10,PM_MAX_BYTES=15*1024*1024,PM_CHUNK=192*1024;
const PM_OWN_KEY='bc_pm_own_v1',PM_SEEN_KEY='bc_pm_seen_v1',PM_DEL_KEY='bc_pm_del_v1',PM_CACHE_KEY='bc_pm_cache_v1';
const PM_I={
  play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14Z"/></svg>',
  pause:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4.5" height="16" rx="1.2"/><rect x="13.5" y="4" width="4.5" height="16" rx="1.2"/></svg>',
  prev:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h2v14H6zM20 5.5v13a1 1 0 0 1-1.6.8l-8.7-6.5a1 1 0 0 1 0-1.6l8.7-6.5a1 1 0 0 1 1.6.8Z"/></svg>',
  next:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 5h2v14h-2zM4 5.5v13a1 1 0 0 0 1.6.8l8.7-6.5a1 1 0 0 0 0-1.6L5.6 4.7A1 1 0 0 0 4 5.5Z"/></svg>',
  note:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
  x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
  trash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',
  up:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 15 6-6 6 6"/></svg>',
  down:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
  plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  edit:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>',
  spin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" class="pm-spin"><path d="M21 12a9 9 0 1 1-6.2-8.55"/></svg>'
};
const PM_ERR={'too-large':'Файл больше 15 МБ','too-many':'Можно не более 10 треков','quota':'Лимит музыки в профиле — 60 МБ','server-full':'Сервер временно не принимает музыку','bad-mime':'Этот формат не поддерживается','bad-id':'Ошибка идентификатора трека'};
const _pmWait=new Map(),_pmProg={},_pmDl=new Map();
let _pmSyncing=false,_pmResync=false;
const _pmSleep=ms=>new Promise(r=>setTimeout(r,ms));
const pmKey=(owner,id)=>`pm_${owner}_${id}`;
const _pmOwn=()=>lsGet(PM_OWN_KEY,[]);
const _pmSaveOwn=a=>lsSet(PM_OWN_KEY,a);
const _pmFmt=s=>{s=Math.max(0,Math.floor(s||0));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');};
const _pmB64=u8=>{let s='';for(let i=0;i<u8.length;i+=0x8000)s+=String.fromCharCode.apply(null,u8.subarray(i,i+0x8000));return btoa(s);};
const _pmUnB64=b=>{const s=atob(b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u;};
function _pmHash(str){let h=0;for(const c of String(str))h=(h*31+c.charCodeAt(0))>>>0;return h;}
function _pmArt(seed){const h=_pmHash(seed)%360;return `background:linear-gradient(135deg,hsl(${h} 70% 48%),hsl(${(h+55)%360} 75% 38%))`;}
function _pmSend(obj){if(!wsUp)throw new Error('offline');return _wsRaw(encodeMessage(obj),3);}
function _pmReq(key,obj,timeout=12000){
  return new Promise((resolve,reject)=>{
    const old=_pmWait.get(key);if(old){clearTimeout(old.t);old.reject(new Error('replaced'));}
    const t=setTimeout(()=>{_pmWait.delete(key);reject(new Error('timeout'));},timeout);
    _pmWait.set(key,{resolve,reject,t});
    if(obj){try{_pmSend(obj);}catch(e){clearTimeout(t);_pmWait.delete(key);reject(e);}}
  });
}
function _pmResolve(key,val){const w=_pmWait.get(key);if(!w)return;clearTimeout(w.t);_pmWait.delete(key);w.resolve(val);}
function _pmOnServer(msg){
  switch(msg.type){
    case 'pmusic-list':{
      const uid_=String(msg.userId||'').toLowerCase(),tr=Array.isArray(msg.tracks)?msg.tracks:[];
      if(uid_!==MY_ID){const seen=lsGet(PM_SEEN_KEY,{});seen[uid_]=tr;lsSet(PM_SEEN_KEY,seen);}
      _pmResolve('list:'+uid_,tr);break;}
    case 'pmusic-chunks':_pmResolve(`get:${msg.userId}:${msg.trackId}:${msg.from}`,msg);break;
    case 'pmusic-links':_pmResolve('links:'+msg.userId,msg);break;
    case 'pmusic-put-ready':_pmResolve('ready:'+msg.trackId,true);break;
    case 'pmusic-put-done':_pmResolve('done:'+msg.trackId,true);break;
    case 'pmusic-error':{
      const e=new Error(msg.reason||'error');e.reason=msg.reason;
      for(const [k,w] of [..._pmWait]){if(msg.trackId&&k.includes(':'+msg.trackId)){clearTimeout(w.t);_pmWait.delete(k);w.reject(e);}}
      break;}
  }
}
// ── ID3 (название/исполнитель из mp3) ──
function _pmParseId3(buf){
  const out={};try{
    const u=new Uint8Array(buf);if(u[0]!==0x49||u[1]!==0x44||u[2]!==0x33)return out;
    const ver=u[3],size=((u[6]&127)<<21)|((u[7]&127)<<14)|((u[8]&127)<<7)|(u[9]&127);
    let p=10;const end=Math.min(10+size,u.length);
    const dec=(a,enc)=>{try{return new TextDecoder(enc===1?'utf-16':enc===2?'utf-16be':enc===3?'utf-8':'windows-1251').decode(a).replace(/\0/g,'').trim();}catch(e){return '';}};
    while(p+10<end){
      const id=String.fromCharCode(u[p],u[p+1],u[p+2],u[p+3]);if(!/^[A-Z0-9]{4}$/.test(id))break;
      const fs=ver===4?((u[p+4]&127)<<21)|((u[p+5]&127)<<14)|((u[p+6]&127)<<7)|(u[p+7]&127):((u[p+4]<<24)|(u[p+5]<<16)|(u[p+6]<<8)|u[p+7])>>>0;
      if(!fs||p+10+fs>u.length)break;
      if(id==='TIT2'||id==='TPE1'){const t=dec(u.subarray(p+11,p+10+fs),u[p+10]);if(t)out[id==='TIT2'?'title':'artist']=t.slice(0,120);}
      p+=10+fs;
    }
  }catch(e){}
  return out;
}
function _pmDuration(blob){
  return new Promise(res=>{
    const a=new Audio(),url=URL.createObjectURL(blob);let done=false;
    const fin=v=>{if(done)return;done=true;URL.revokeObjectURL(url);res(v);};
    a.preload='metadata';a.onloadedmetadata=()=>fin(isFinite(a.duration)?a.duration:0);a.onerror=()=>fin(-1);
    setTimeout(()=>fin(0),6000);a.src=url;
  });
}
function _pmMime(file){
  if(/^audio\//.test(file.type))return file.type;
  const ext=(file.name.split('.').pop()||'').toLowerCase();
  return ({mp3:'audio/mpeg',m4a:'audio/mp4',aac:'audio/aac',ogg:'audio/ogg',oga:'audio/ogg',opus:'audio/ogg',wav:'audio/wav',flac:'audio/flac',webm:'audio/webm'})[ext]||'';
}
// ── Добавление / правка / удаление своих треков ──
async function pmAddFiles(files){
  files=[...files];let added=0;
  for(const f of files){
    const own=_pmOwn();
    if(own.length>=PM_MAX_TRACKS){toast(`Можно не более ${PM_MAX_TRACKS} треков`,'warn');break;}
    const mime=_pmMime(f);
    if(!mime){toast(`«${f.name}» — это не аудиофайл`,'err');continue;}
    if(f.size>PM_MAX_BYTES){toast(`«${f.name}» больше 15 МБ`,'err');continue;}
    try{
      const buf=await f.arrayBuffer();
      const dur=await _pmDuration(new Blob([buf],{type:mime}));
      if(dur<0){toast(`Не удалось прочитать «${f.name}»`,'err');continue;}
      const tags=_pmParseId3(buf.slice(0,262144));
      const id='t'+Date.now().toString(36)+Math.random().toString(36).slice(2,8);
      await saveBlob(pmKey(MY_ID,id),buf);
      own.push({id,title:tags.title||f.name.replace(/\.[^.]+$/,'').slice(0,120),artist:tags.artist||'',duration:dur,size:f.size,mime,ts:Date.now()});
      _pmSaveOwn(own);added++;pmRefreshUI(true);
    }catch(e){toast(`Не удалось добавить «${f.name}»`,'err');}
  }
  if(added){toast(added>1?`Добавлено треков: ${added}`:'Трек добавлен ♪');_pmSyncOwn();}
}
async function pmDeleteOwn(id){
  const own=_pmOwn().filter(t=>t.id!==id);_pmSaveOwn(own);
  if(PM.owner===MY_ID&&PM.tracks[PM.idx]?.id===id)pmStop();
  await deleteBlob(pmKey(MY_ID,id));
  if(wsUp){try{_pmSend({type:'pmusic-delete',trackId:id});}catch(e){}}
  else lsSet(PM_DEL_KEY,[...new Set([...lsGet(PM_DEL_KEY,[]),id])]);
  pmRefreshUI(true);
}
function pmMoveOwn(id,dir){
  const own=_pmOwn(),i=own.findIndex(t=>t.id===id),j=i+dir;
  if(i<0||j<0||j>=own.length)return;
  [own[i],own[j]]=[own[j],own[i]];_pmSaveOwn(own);pmRefreshUI(true);
  if(wsUp)try{_pmSend({type:'pmusic-order',order:own.map(t=>t.id)});}catch(e){}
}
function pmEditOwn(id){
  const own=_pmOwn(),t=own.find(x=>x.id===id);if(!t)return;
  let m=$('pmEditModal');if(m)m.remove();
  m=document.createElement('div');m.id='pmEditModal';m.className='modal-overlay open';
  m.innerHTML=`<div class="modal"><div class="modal-handle"></div><div class="modal-title">Трек</div>
    <div class="section-label">Название</div><input class="input" id="pmEditTitle" maxlength="120" autocomplete="off">
    <div class="section-label" style="margin-top:12px">Исполнитель</div><input class="input" id="pmEditArtist" maxlength="120" autocomplete="off" placeholder="Необязательно">
    <button class="btn" id="pmEditSave">Сохранить</button><button class="btn btn-ghost" id="pmEditCancel">Отмена</button></div>`;
  document.body.appendChild(m);
  $('pmEditTitle').value=t.title||'';$('pmEditArtist').value=t.artist||'';
  const close=()=>m.remove();
  m.onclick=e=>{if(e.target===m)close();};$('pmEditCancel').onclick=close;
  $('pmEditSave').onclick=()=>{
    const title=$('pmEditTitle').value.trim();if(!title){toast('Введите название','err');return;}
    t.title=title.slice(0,120);t.artist=$('pmEditArtist').value.trim().slice(0,120);t.dirty=true;
    _pmSaveOwn(own);close();pmRefreshUI(true);
    if(wsUp){try{_pmSend({type:'pmusic-meta',trackId:id,title:t.title,artist:t.artist});t.dirty=false;_pmSaveOwn(own);}catch(e){}}
  };
}
// ── Синхронизация своих треков с сервером ──
async function _pmUpload(t){
  const buf=await loadBlob(pmKey(MY_ID,t.id));if(!buf)return false;
  const u8=new Uint8Array(buf),chunks=Math.max(1,Math.ceil(u8.length/PM_CHUNK));
  _pmProg[t.id]=0;pmRefreshUI(true);
  const pos=_pmOwn().findIndex(x=>x.id===t.id);
  await _pmReq('ready:'+t.id,{type:'pmusic-put-begin',trackId:t.id,title:t.title,artist:t.artist||'',duration:t.duration||0,size:u8.length,mime:t.mime,chunks,pos:Math.max(0,pos)},12000);
  const done=_pmReq('done:'+t.id,null,60000);done.catch(()=>{});
  for(let i=0;i<chunks;i++){
    while(ws&&ws.bufferedAmount>1.5*1024*1024)await _pmSleep(60);
    _pmSend({type:'pmusic-put-chunk',trackId:t.id,idx:i,data:_pmB64(u8.subarray(i*PM_CHUNK,(i+1)*PM_CHUNK))});
    _pmProg[t.id]=(i+1)/chunks;if(i%4===0||i===chunks-1)pmRefreshUI(false);
    if(i%6===5)await _pmSleep(30);
  }
  await done;delete _pmProg[t.id];return true;
}
async function _pmSyncOwn(){
  if(!wsUp)return;
  if(_pmSyncing){_pmResync=true;return;}
  _pmSyncing=true;
  try{
    const del=lsGet(PM_DEL_KEY,[]);
    if(del.length){for(const id of del)try{_pmSend({type:'pmusic-delete',trackId:id});}catch(e){}lsSet(PM_DEL_KEY,[]);}
    const srv=await _pmReq('list:'+MY_ID,{type:'pmusic-list',userId:MY_ID},12000);
    let own=_pmOwn();
    if(!own.length&&srv.length){ // переустановка: подхватываем то, что хранится на сервере
      own=srv.map(t=>({id:t.id,title:t.title,artist:t.artist,duration:t.duration,size:t.size,mime:t.mime,ts:Date.now()}));_pmSaveOwn(own);
    }
    const onSrv=new Set(srv.map(t=>t.id));
    for(const t of own){
      if(t.dirty&&onSrv.has(t.id)){try{_pmSend({type:'pmusic-meta',trackId:t.id,title:t.title,artist:t.artist||''});t.dirty=false;}catch(e){}}
      if(onSrv.has(t.id)||t.err)continue;
      try{await _pmUpload(t);}
      catch(e){delete _pmProg[t.id];if(e&&e.reason){t.err=e.reason;_pmSaveOwn(_pmOwn().map(x=>x.id===t.id?{...x,err:e.reason}:x));toast(PM_ERR[e.reason]||'Не удалось загрузить трек','err');}else break;}
    }
    _pmSaveOwn(_pmOwn().map(x=>{const y=own.find(o=>o.id===x.id);return y?{...x,dirty:y.dirty}:x;}));
    const ids=_pmOwn().map(t=>t.id);
    if(ids.length)try{_pmSend({type:'pmusic-order',order:ids});}catch(e){}
  }catch(e){}
  _pmSyncing=false;pmRefreshUI(true);
  if(_pmResync){_pmResync=false;setTimeout(_pmSyncOwn,200);}
}
function pmRetryOwn(id){_pmSaveOwn(_pmOwn().map(t=>t.id===id?(delete t.err,t):t));_pmSyncOwn();pmRefreshUI(true);}
// ── Получение чужих треков ──
async function pmFetchList(owner){
  if(owner===MY_ID)return _pmOwn();
  const seen=lsGet(PM_SEEN_KEY,{})[owner]||[];
  if(!wsUp)return seen;
  try{return await _pmReq('list:'+owner,{type:'pmusic-list',userId:owner},9000);}catch(e){return seen;}
}
async function pmEnsureBlob(owner,t,onProg){
  const key=pmKey(owner,t.id);
  const have=await loadBlob(key);if(have){_pmTouchCache(key,owner,have.byteLength||have.size);return have;}
  if(_pmDl.has(key))return _pmDl.get(key);
  const job=(async()=>{
    if(!wsUp)throw new Error('offline');
    const parts=[];let from=0,total=Infinity;
    while(from<total){
      const r=await _pmReq(`get:${owner}:${t.id}:${from}`,{type:'pmusic-get',userId:owner,trackId:t.id,from,count:4},20000);
      total=r.total;if(!r.chunks||!r.chunks.length)throw new Error('empty');
      for(const c of r.chunks)parts.push(_pmUnB64(c));
      from+=r.chunks.length;if(onProg)onProg(Math.min(1,from/total));
    }
    const buf=await new Blob(parts).arrayBuffer();
    await saveBlob(key,buf);_pmTouchCache(key,owner,buf.byteLength);
    return buf;
  })();
  _pmDl.set(key,job);
  try{return await job;}finally{_pmDl.delete(key);}
}
// ── ПЛЕЕР ──
const PM={audio:new Audio(),owner:null,tracks:[],idx:-1,loading:false,prog:0,url:null,token:0,err:false};
PM.audio.preload='auto';
const _pmOrigPlay=HTMLMediaElement.prototype.play;
// Голосовое, кружок или видео запускаются — музыка уступает.
HTMLMediaElement.prototype.play=function(){
  if(!this.muted){
    if(this!==PM.audio&&!PM.audio.paused&&(!CALL||this!==CALL.out||opt('pauseMusic')))PM.audio.pause();
    if(GP.a&&GP.a!==this&&!GP.a.paused)GP.a.pause();
    if(this===PM.audio){GP.a=null;GP.key=null;}
    else if(this.tagName==='AUDIO'&&(this._gp||GP.pending)){
      this._gp=this._gp||GP.pending;GP.pending=null;GP.a=this;GP.key=this._gp.key;this.playbackRate=GP.rate;
      try{
        const ms=navigator.mediaSession,a=this;
        ms.metadata=new MediaMetadata({title:a._gp.title||'Голосовое',album:'K-Chat'});
        ms.setActionHandler('play',()=>a.play());ms.setActionHandler('pause',()=>a.pause());
        ms.setActionHandler('previoustrack',null);ms.setActionHandler('nexttrack',null);
      }catch(e){}
      if(!this._gpBound){this._gpBound=true;this.addEventListener('ended',()=>_gpAutoNext(this));for(const ev of ['play','pause','ended','timeupdate'])this.addEventListener(ev,()=>gpUpdate());}
    }
  }
  return _pmOrigPlay.apply(this,arguments);
};
PM.audio.addEventListener('play',()=>pmRefreshUI(true));
PM.audio.addEventListener('play',()=>{if(CALL&&opt('pauseMusic'))PM.audio.pause();});
PM.audio.addEventListener('pause',()=>pmRefreshUI(true));
PM.audio.addEventListener('timeupdate',()=>pmTick());
PM.audio.addEventListener('ended',()=>{if(PM.idx<PM.tracks.length-1)pmNext();else{PM.audio.currentTime=0;pmRefreshUI(true);}});
PM.audio.addEventListener('error',()=>{if(PM.idx>=0&&!PM.loading){PM.err=true;toast('Не удалось воспроизвести трек','err');pmRefreshUI(true);}});
const pmCur=()=>PM.tracks[PM.idx]||null;
const pmPlaying=()=>!PM.audio.paused&&!PM.loading;
async function pmPlay(owner,tracks,idx){
  const same=PM.owner===owner&&PM.tracks[PM.idx]&&tracks[idx]&&PM.tracks[PM.idx].id===tracks[idx].id;
  if(same&&!PM.err){if(PM.loading)return;if(PM.audio.paused)PM.audio.play().catch(()=>{});else PM.audio.pause();return;}
  PM.owner=owner;PM.tracks=tracks.slice();PM.idx=idx;PM.err=false;PM.loading=true;PM.prog=0;
  const my=++PM.token,t=pmCur();
  PM.audio.pause();pmRefreshUI(true);
  try{
    const buf=await pmEnsureBlob(owner,t,p=>{if(PM.token===my){PM.prog=p;pmRefreshUI(false);}});
    if(PM.token!==my)return;
    if(PM.url)URL.revokeObjectURL(PM.url);
    PM.url=URL.createObjectURL(new Blob([buf],{type:t.mime||'audio/mpeg'}));
    PM.audio.src=PM.url;PM.loading=false;
    await PM.audio.play();
    _pmMediaSession();
    _bgPrepare(owner);
  }catch(e){
    if(PM.token!==my)return;
    PM.loading=false;PM.err=true;
    toast(e&&e.message==='offline'?'Нет соединения — трек ещё не скачан':e&&e.reason==='not-found'?'Трек недоступен: владелец удалил его или ещё не загрузил':'Не удалось загрузить трек','err');
  }
  pmRefreshUI(true);
}
// ── Нативный плеер Median: шторка и экран блокировки ──
// Пока приложение открыто, играет веб-плеер. При сворачивании очередь передаётся
// нативному плееру, при возврате забираем у него трек и позицию.
const _bgLinks={};let _bgHand=null;
const _bgApi=()=>window.median?.backgroundMedia;
async function _bgPrepare(owner){
  if(!IS_MEDIAN||!_bgApi())return;
  try{
    const r=await _pmReq('links:'+owner,{type:'pmusic-links',userId:owner},8000),base=SIGNAL_URL.replace(/^ws/,'http');
    for(const [id,path] of Object.entries(r.links||{}))_bgLinks[owner+':'+id]=new URL(path,base).href;
  }catch(e){console.warn('bg links',e);}
}
const _bgStatus=()=>Promise.race([_bgApi().getPlayerStatus(),new Promise(r=>setTimeout(r,1500,null))]).catch(()=>null);
async function _bgHandOff(){
  if(CALL&&opt('pauseMusic'))return;
  if(_bgHand||!_bgApi()||!pmPlaying())return;
  const list=PM.tracks.map((t,i)=>({t,i,url:_bgLinks[PM.owner+':'+t.id]})).filter(x=>x.url),at=list.findIndex(x=>x.i===PM.idx);
  if(at<0)return; // ссылки нет — остаётся веб-плеер
  const time=PM.audio.currentTime,h=_bgHand={list,ready:false};
  const meta=x=>({url:x.url,title:x.t.title||'Трек',artist:x.t.artist||_pmOwnerName(PM.owner),album:'K-Chat'});
  PM.audio.pause();
  try{
    const r=await _bgApi().streamPlaylist({currentTrackNumber:at,tracks:list.map(meta)});
    if(r&&r.success===false)throw new Error('refused');
    if(_bgHand!==h){_bgApi().stop();return;} // уже вернулись в приложение
    await _bgSeek(h,{...meta(list[at]),time},time);
  }catch(e){console.warn('bg player',e);if(_bgHand===h){_bgHand=null;PM.audio.play().catch(()=>{});}}
}
// Очередь в плагине всегда стартует с нуля, поэтому отдельно перематываем и проверяем результат.
async function _bgSeek(h,track,time){
  if(time<2){h.ready=true;return;}
  _bgApi().playTrack(time);
  for(let n=0;n<6;n++){
    await new Promise(r=>setTimeout(r,500));if(_bgHand!==h)return;
    const st=await _bgStatus();if(_bgHand!==h)return;
    if(st&&st.currentTime/1000>=time-2){h.ready=true;return;}
    _bgApi().playTrack(time);
  }
  // перемотка не сработала: запускаем один трек сразу с нужной секунды (без «вперёд/назад», зато с того же места)
  await _bgApi().playTrack(track);if(_bgHand===h)h.ready=true;
}
async function _bgReturn(){
  const h=_bgHand;if(!h)return;_bgHand=null;
  const st=await _bgStatus();
  try{_bgApi().stop();}catch(e){}
  if(PM.idx<0)return;
  // позиция не успела передаться — продолжаем с того места, где остановились сами
  if(!st||!h.ready){PM.audio.play().catch(()=>{});return;}
  const x=h.list.find(x=>x.url===st.url)||h.list.find(x=>(x.t.title||'Трек')===st.title);
  if(x&&x.i!==PM.idx)await pmPlay(PM.owner,PM.tracks,x.i);
  if(st.currentTime>0)PM.audio.currentTime=st.currentTime/1000;
  if(st.isPaused)PM.audio.pause();else PM.audio.play().catch(()=>{});
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)_bgHandOff();else _bgReturn();});
function pmNext(){if(PM.idx<PM.tracks.length-1)pmPlay(PM.owner,PM.tracks,PM.idx+1);}
function pmPrev(){if(PM.audio.currentTime>3){PM.audio.currentTime=0;return;}if(PM.idx>0)pmPlay(PM.owner,PM.tracks,PM.idx-1);}
function pmToggle(){if(PM.idx<0)return;if(PM.err||!PM.audio.src){pmPlay(PM.owner,PM.tracks,PM.idx);return;}if(PM.audio.paused)PM.audio.play().catch(()=>{});else PM.audio.pause();}
function pmStop(){
  PM.token++;PM.audio.pause();PM.audio.removeAttribute('src');PM.audio.load();
  if(PM.url){URL.revokeObjectURL(PM.url);PM.url=null;}
  PM.owner=null;PM.tracks=[];PM.idx=-1;PM.loading=false;PM.err=false;
  try{if('mediaSession' in navigator)navigator.mediaSession.metadata=null;}catch(e){}
  pmRefreshUI(true);
}
function _pmMediaSession(){
  try{
    if(!('mediaSession' in navigator)||!window.MediaMetadata)return;
    const t=pmCur();if(!t)return;
    navigator.mediaSession.metadata=new MediaMetadata({title:t.title||'Трек',artist:t.artist||_pmOwnerName(PM.owner),album:'K-Chat'});
    const ms=navigator.mediaSession;
    ms.setActionHandler('play',()=>PM.audio.play());ms.setActionHandler('pause',()=>PM.audio.pause());
    ms.setActionHandler('previoustrack',pmPrev);ms.setActionHandler('nexttrack',pmNext);
    ms.setActionHandler('seekto',e=>{if(e.seekTime!=null)PM.audio.currentTime=e.seekTime;});
  }catch(e){}
}
function _pmOwnerName(id){try{const p=id===MY_ID?getMyProfile():_memberProfile(id);return (p&&p.name)||id;}catch(e){return id;}}
// ── UI: общие куски ──
const _pmEq='<span class="pm-eq"><i></i><i></i><i></i></span>';
function _pmRowHtml(owner,t,i,edit){
  const cur=PM.owner===owner&&PM.tracks[PM.idx]&&PM.tracks[PM.idx].id===t.id;
  const playing=cur&&pmPlaying(),loading=cur&&PM.loading;
  const btn=loading?PM_I.spin:playing?PM_I.pause:PM_I.play;
  let sub=esc(t.artist||'')||'&nbsp;';
  if(loading)sub=PM.prog>0?`Загрузка ${Math.round(PM.prog*100)}%`:'Загрузка…';
  if(edit){
    const pr=_pmProg[t.id];
    if(t.err)sub=`<span class="pm-bad">${esc(PM_ERR[t.err]||'Ошибка загрузки')} · нажмите, чтобы повторить</span>`;
    else if(pr!=null)sub=`Отправка ${Math.round(pr*100)}%`;
  }
  return `<div class="pm-row${cur?' cur':''}${playing?' playing':''}" data-id="${esc(t.id)}" data-i="${i}">
    <button class="pm-play" data-act="play" aria-label="Играть">${playing?_pmEq:btn}</button>
    <div class="pm-info"><div class="pm-title">${esc(t.title||'Без названия')}</div><div class="pm-sub" ${edit&&t.err?'data-act="retry"':''}>${sub}</div></div>
    <div class="pm-dur">${_pmFmt(t.duration)}</div>
    ${edit?`<div class="pm-tools"><button data-act="up" aria-label="Выше">${PM_I.up}</button><button data-act="down" aria-label="Ниже">${PM_I.down}</button><button data-act="edit" aria-label="Изменить">${PM_I.edit}</button><button data-act="del" class="danger" aria-label="Удалить">${PM_I.trash}</button></div>`:''}
  </div>`;
}
function _pmNowHtml(){
  const t=pmCur();if(!t)return '';
  const d=PM.audio.duration;const dur=isFinite(d)&&d>0?d:(t.duration||0);
  return `<div class="pm-now"><div class="pm-art" style="${_pmArt(t.title+t.id)}">${PM_I.note}</div>
    <div class="pm-now-main"><div class="pm-title">${esc(t.title||'')}</div><div class="pm-sub">${esc(t.artist||_pmOwnerName(PM.owner))}</div>
    <input class="pm-seek" type="range" min="0" max="1000" value="${dur?Math.round(PM.audio.currentTime/dur*1000):0}" aria-label="Перемотка">
    <div class="pm-times"><span class="pm-t-cur">${_pmFmt(PM.audio.currentTime)}</span><span class="pm-t-dur">${_pmFmt(dur)}</span></div></div>
    <div class="pm-ctrls"><button data-act="prev" ${PM.idx<=0?'disabled':''}>${PM_I.prev}</button><button data-act="toggle" class="main">${PM.loading?PM_I.spin:pmPlaying()?PM_I.pause:PM_I.play}</button><button data-act="next" ${PM.idx>=PM.tracks.length-1?'disabled':''}>${PM_I.next}</button></div></div>`;
}
function _pmBindSeek(root){
  const s=root.querySelector('.pm-seek');if(!s)return;
  s.oninput=()=>{const d=PM.audio.duration;if(isFinite(d)&&d>0)PM.audio.currentTime=s.value/1000*d;};
  s.onpointerdown=()=>{PM.seeking=true;};s.onpointerup=s.onpointercancel=()=>{PM.seeking=false;};
}
function _pmBindNow(root){
  root.querySelectorAll('.pm-now [data-act]').forEach(b=>b.onclick=()=>{const a=b.dataset.act;if(a==='prev')pmPrev();else if(a==='next')pmNext();else pmToggle();});
  _pmBindSeek(root);
}
// ── UI: музыка на странице профиля ──
let _pmMounted=null; // {owner,tracks}
async function pmMountProfile(owner){
  const box=$('pmProfileMusic');if(!box)return;
  const own=owner===MY_ID;
  _pmMounted={owner,tracks:own?_pmOwn():(lsGet(PM_SEEN_KEY,{})[owner]||[]),loaded:false};
  _pmRenderProfile();
  const list=await pmFetchList(owner);
  if(!_pmMounted||_pmMounted.owner!==owner||!$('pmProfileMusic'))return;
  _pmMounted.tracks=list;_pmMounted.loaded=true;_pmRenderProfile();
}
function _pmTracksOf(owner){return owner===MY_ID?_pmOwn():((_pmMounted&&_pmMounted.owner===owner)?_pmMounted.tracks:(lsGet(PM_SEEN_KEY,{})[owner]||[]));}
// В профиле — одна строка: трек, который играет сейчас, иначе последний добавленный. Все треки — по нажатию на строку.
function _pmRenderProfile(){
  const box=$('pmProfileMusic');if(!box||!_pmMounted)return;
  const {owner}=_pmMounted,own=owner===MY_ID;
  const tracks=own?_pmOwn():_pmMounted.tracks;
  if(!tracks.length&&!own){box.hidden=true;box.innerHTML='';return;}
  box.hidden=false;
  if(!tracks.length){
    box.innerHTML=`<div class="pm-mini empty" data-act="manage"><span class="pm-mini-art">${PM_I.note}</span><div class="pm-info"><div class="pm-title">Добавить музыку</div><div class="pm-sub">Её услышат, кто откроет ваш профиль</div></div><span class="pm-mini-go">›</span></div>`;
    box.querySelector('[data-act="manage"]').onclick=()=>pmOpenEditor();
    return;
  }
  const curT=PM.owner===owner&&PM.idx>=0?PM.tracks[PM.idx]:null;
  let i=curT?tracks.findIndex(t=>t.id===curT.id):-1;if(i<0)i=tracks.length-1;
  const t=tracks[i];
  const cur=!!curT&&curT.id===t.id,playing=cur&&pmPlaying(),loading=cur&&PM.loading;
  const btn=loading?PM_I.spin:playing?_pmEq:PM_I.play;
  let sub=esc(t.artist||'')||'Музыка в профиле';
  if(loading)sub=PM.prog>0?`Загрузка ${Math.round(PM.prog*100)}%`:'Загрузка…';
  box.innerHTML=`<div class="pm-mini${cur?' cur':''}${playing?' playing':''}"><button class="pm-mini-play" data-act="mplay" aria-label="Играть">${btn}</button>
    <div class="pm-info" data-act="all"><div class="pm-title">${esc(t.title||'Без названия')}</div><div class="pm-sub">${sub}</div></div>
    <button class="pm-mini-all" data-act="all"><span>${tracks.length>1?tracks.length+' '+(tracks.length<5?'трека':'треков'):'Музыка'}</span><i>›</i></button></div>`;
  box.querySelector('[data-act="mplay"]').onclick=e=>{e.stopPropagation();if(cur)pmToggle();else pmPlay(owner,tracks,i);};
  box.querySelectorAll('[data-act="all"]').forEach(x=>x.onclick=()=>pmOpenPlaylist(owner));
}
// ── Список всех треков профиля (лист, как в Telegram) ──
let _pmPlOwner=null;
function pmOpenPlaylist(owner){
  _pmPlOwner=owner;
  let m=$('pmListModal');
  if(!m){
    m=document.createElement('div');m.id='pmListModal';m.className='modal-overlay page';
    m.innerHTML=`<div class="modal"><div class="profile-topbar"><button class="back-btn" id="pmPlBack">‹</button><div class="bar-title" id="pmPlTitle">Музыка</div></div><div class="pm-list pm-pl-list" id="pmPlList"></div></div>`;
    document.body.appendChild(m);
    $('pmPlBack').onclick=()=>{m.classList.remove('open');_pmPlOwner=null;};
  }
  document.body.appendChild(m);
  m.classList.add('open');_pmRenderPlaylist();
}
function _pmRenderPlaylist(){
  const m=$('pmListModal');if(!m||!m.classList.contains('open')||!_pmPlOwner)return;
  const owner=_pmPlOwner,tracks=_pmTracksOf(owner);
  $('pmPlTitle').textContent=owner===MY_ID?'Моя музыка':'Музыка · '+(_pmOwnerName(owner)||'');
  const list=$('pmPlList');
  list.innerHTML=tracks.length?tracks.map((t,i)=>_pmRowHtml(owner,t,i,false)).join(''):`<div class="pm-empty">${PM_I.note}<span>Нет треков</span></div>`;
  list.querySelectorAll('.pm-sub').forEach(e=>{if(!e.textContent.replace(/\s/g,''))e.style.display='none';});
  list.querySelectorAll('.pm-row').forEach(r=>{
    const i=+r.dataset.i;
    r.onclick=()=>{const t=tracks[i];if(PM.owner===owner&&PM.tracks[PM.idx]&&PM.tracks[PM.idx].id===t.id)pmToggle();else pmPlay(owner,tracks,i);};
  });
}
// ── UI: редактор «Моя музыка» ──
function pmOpenEditor(){
  let m=$('pmEditorModal');
  if(!m){
    m=document.createElement('div');m.id='pmEditorModal';m.className='modal-overlay page';
    m.innerHTML=`<div class="modal"><div class="profile-topbar"><button class="back-btn" id="pmEdBack">‹</button><div class="bar-title">Моя музыка</div></div>
            <div class="pm-hint">Добавьте до ${PM_MAX_TRACKS} треков (до 15 МБ каждый). Их услышат те, кто откроет ваш профиль.</div>
      <div id="pmEdNow"></div>
      <div class="pm-list pm-edit-list" id="pmEdList"></div>
      <button class="btn pm-add-btn" id="pmEdAdd">${PM_I.plus}<span>Добавить музыку</span></button>
      <input type="file" id="pmEdFile" accept="audio/*,.mp3,.m4a,.aac,.ogg,.opus,.wav,.flac" multiple hidden>
      <div class="pm-hint small" id="pmEdCount"></div></div>`;
    document.body.appendChild(m);
    $('pmEdBack').onclick=()=>m.classList.remove('open');
    $('pmEdAdd').onclick=()=>$('pmEdFile').click();
    $('pmEdFile').onchange=e=>{const f=[...e.target.files];e.target.value='';pmAddFiles(f);};
  }
  _pmRenderEditor();m.classList.add('open');_pmSyncOwn();
}
function _pmRenderEditor(){
  const m=$('pmEditorModal');if(!m||!m.classList.contains('open'))return;
  const own=_pmOwn(),list=$('pmEdList');
  list.innerHTML=own.length?own.map((t,i)=>_pmRowHtml(MY_ID,t,i,true)).join(''):`<div class="pm-empty">${PM_I.note}<span>Пока нет треков</span></div>`;
  $('pmEdCount').textContent=`${own.length} из ${PM_MAX_TRACKS}`;
  $('pmEdAdd').style.display=own.length>=PM_MAX_TRACKS?'none':'';
  const now=$('pmEdNow');now.innerHTML=PM.owner===MY_ID&&PM.idx>=0?_pmNowHtml():'';_pmBindNow(now);
  list.querySelectorAll('.pm-row').forEach(r=>{
    const id=r.dataset.id,i=+r.dataset.i;
    r.querySelectorAll('[data-act]').forEach(b=>b.onclick=e=>{
      e.stopPropagation();const a=b.dataset.act;
      if(a==='play')pmPlay(MY_ID,own,i);
      else if(a==='up')pmMoveOwn(id,-1);else if(a==='down')pmMoveOwn(id,1);
      else if(a==='edit')pmEditOwn(id);
      else if(a==='retry')pmRetryOwn(id);
      else if(a==='del')showConfirm({title:'Удалить трек?',text:'Он пропадёт из вашего профиля.',yesLabel:'Удалить',noLabel:'Отмена',onYes:()=>pmDeleteOwn(id)});
    });
    r.onclick=()=>pmPlay(MY_ID,own,i);
  });
}
// ── UI: плавающая плашка «сейчас играет» ──
// ── ЕДИНЫЙ ПЛЕЕР: строка под шапкой (голосовые, музыка из чатов и профиля) ──
var GP={a:null,key:null,pending:null,rate:1};
const _gpNodes=new Map();
function _gpScrub(f){
  let id=null,timer=0,x0=0,y0=0,on=false,skip=false;
  const media=()=>GP.a||(PM.idx>=0&&!PM.loading?PM.audio:null);
  const seek=x=>{
    const m=media(),d=m?_gpDur(m):0;if(!d)return;
    const r=f.getBoundingClientRect(),p=Math.max(0,Math.min(1,(x-r.left-14)/(r.width-28)));
    m.currentTime=Math.min(p*d,d-.2);
    f.querySelector('.gp-line').style.width=p*100+'%';
    f.querySelector('.gp-sub').textContent=`${_pmFmt(p*d)} / ${_pmFmt(d)}`;
  };
  const start=x=>{on=true;f.classList.add('scrub');try{f.setPointerCapture(id);}catch(e){}seek(x);};
  const stop=()=>{clearTimeout(timer);id=null;if(!on)return;on=false;skip=true;setTimeout(()=>{skip=false;},300);f.classList.remove('scrub');gpUpdate();};
  f.addEventListener('pointerdown',e=>{
    if(e.target.closest('button')||!media())return;
    id=e.pointerId;x0=e.clientX;y0=e.clientY;timer=setTimeout(()=>start(x0),250);
  });
  f.addEventListener('pointermove',e=>{
    if(e.pointerId!==id)return;if(on){seek(e.clientX);return;}
    const dx=Math.abs(e.clientX-x0),dy=Math.abs(e.clientY-y0);
    if(dx>10&&dx>dy){clearTimeout(timer);start(e.clientX);}else if(dy>10){clearTimeout(timer);id=null;}
  });
  f.addEventListener('pointerup',stop);f.addEventListener('pointercancel',stop);
  f.addEventListener('click',e=>{if(skip){skip=false;e.stopImmediatePropagation();}},true);
  f.addEventListener('contextmenu',e=>e.preventDefault());
  for(const ev of ['touchstart','touchmove'])f.addEventListener(ev,e=>e.stopPropagation(),{passive:true});
}
// У голосовых длительность бывает неизвестна (Infinity) — берём загруженный отрезок.
function _gpDur(m){return isFinite(m.duration)&&m.duration?m.duration:m.buffered.length?m.buffered.end(m.buffered.length-1):0;}
function _gpBars(){
  let bars=[...document.querySelectorAll('.gp-bar')];
  if(bars.length)return bars;
  return ['chatList','messagesArea'].map(id=>{
    const h=$(id);if(!h)return null;
    const f=document.createElement('div');f.className='gp-bar';f.hidden=true;
    f.innerHTML=`<button data-act="prev" aria-label="Назад">${PM_I.prev}</button><button data-act="toggle" aria-label="Пауза или продолжить"></button><button data-act="next" aria-label="Вперёд">${PM_I.next}</button><div class="gp-info" data-act="open"><div class="gp-title"></div><div class="gp-sub"></div></div><button data-act="rate" class="gp-rate"></button><button data-act="stop" aria-label="Закрыть">✕</button><i class="gp-line"></i>`;
    f.onclick=e=>gpAct(e.target.closest('[data-act]')?.dataset.act);
    h.parentNode.insertBefore(f,h);_gpScrub(f);return f;
  }).filter(Boolean);
}
function gpAct(act){
  const a=GP.a;
  if(!a){
    if(act==='toggle')pmToggle();else if(act==='prev')pmPrev();else if(act==='next')pmNext();else if(act==='stop')pmStop();
    else if(act==='open'&&PM.owner)openUserProfile(PM.owner);
    return;
  }
  if(act==='toggle'){if(a.paused)a.play().catch(()=>{});else a.pause();}
  else if(act==='prev')a.currentTime=Math.max(0,a.currentTime-10);
  else if(act==='next'){if(isFinite(a.duration))a.currentTime=Math.min(a.duration,a.currentTime+10);}
  else if(act==='rate'){GP.rate=GP.rate===1?1.5:GP.rate===1.5?2:1;a.playbackRate=GP.rate;}
  else if(act==='stop'){a.pause();GP.a=null;GP.key=null;}
  else if(act==='open'&&a._gp.pid)openChatById(a._gp.pid);
  gpUpdate();
}
function gpUpdate(){
  const a=GP.a,t=a?null:pmCur();
  for(const f of _gpBars()){
    f.hidden=!a&&!t;if(f.hidden||f.classList.contains('scrub'))continue;
    const media=a||PM.audio,playing=a?!a.paused:pmPlaying();
    f.querySelector('[data-act="toggle"]').innerHTML=!a&&PM.loading?PM_I.spin:playing?PM_I.pause:PM_I.play;
    f.querySelector('.gp-title').textContent=a?a._gp.title:(t.title||'Трек');
    f.querySelector('.gp-sub').textContent=a?`${_pmFmt(a.currentTime)}${isFinite(a.duration)?' / '+_pmFmt(a.duration):''}`:(t.artist||_pmOwnerName(PM.owner));
    const rt=f.querySelector('.gp-rate');rt.hidden=!a;rt.textContent=GP.rate+'×';
    f.querySelector('.gp-line').style.width=(_gpDur(media)?media.currentTime/_gpDur(media)*100:0)+'%';
  }
}
function _pmFloatUpdate(){gpUpdate();}
async function _gpAutoNext(a){
  if(GP.a!==a)return;
  const {pid,key}=a._gp,list=await kcSelected(pid,m=>m.audio);
  const keyOf=m=>m.voice?m.id:(m.file&&/^audio\/|\.(mp3|m4a|aac|ogg|opus|wav|flac)$/i.test((m.file.type||'')+'|'+m.file.name)||/^audio\//.test(m.file?.type||''))?(m.file.blobId||m.file.name):null;
  const i=list.findIndex(m=>keyOf(m)===key);if(i<0)return;
  const n=list.slice(i+1).find(m=>keyOf(m)&&(m.voice?(m.voice.blobId||m.voice.data):(m.file.blobId||m.file.data)));if(!n)return;
  const k=keyOf(n);let el=_gpNodes.get(k);
  if(!el){
    GP.nextPid=pid;const sent=n.type==='sent';
    el=n.voice?buildVoiceBubble(activePid===pid?n:{...n,voiceListened:true},sent):buildAudioPlayer(n.file,sent,document.createElement('span'));
    GP.nextPid=null;
  }
  const btn=el.querySelector('button');if(!btn)return;
  btn.click();
  setTimeout(()=>{if(GP.key!==k)btn.click();},600);
}
// Пузырь играющего сообщения переиспользуется после перерисовки чата.
function _gpNode(key,title,build){
  if(GP.a&&GP.key===key&&_gpNodes.has(key))return _gpNodes.get(key);
  const el=build(),pid=GP.nextPid||activePid;
  el.addEventListener('click',()=>{GP.pending={key,pid,title:title()};setTimeout(()=>{GP.pending=null;},4000);},true);
  _gpNodes.set(key,el);return el;
}
buildVoiceBubble=(orig=>(m,isSent)=>_gpNode(m.id,()=>'Голосовое · '+(isSent?'Вы':m.senderId?_senderName(m.senderId):($('peerName')?.textContent||'')),()=>orig(m,isSent)))(buildVoiceBubble);
buildAudioPlayer=(orig=>(file,isSent,meta)=>_gpNode(file.blobId||file.name,()=>file.name||'Музыка',()=>orig(file,isSent,meta)))(buildAudioPlayer);
function pmTick(){
  if(PM.seeking)return;
  const d=PM.audio.duration,c=PM.audio.currentTime;
  document.querySelectorAll('.pm-now').forEach(n=>{
    const s=n.querySelector('.pm-seek');if(s&&isFinite(d)&&d>0)s.value=Math.round(c/d*1000);
    const a=n.querySelector('.pm-t-cur');if(a)a.textContent=_pmFmt(c);
    const b=n.querySelector('.pm-t-dur');if(b&&isFinite(d))b.textContent=_pmFmt(d);
  });
}
let _pmRaf=0;
function pmRefreshUI(full){
  if(!full&&_pmRaf)return;
  const run=()=>{_pmRaf=0;
    if($('pmProfileMusic')&&_pmMounted)_pmRenderProfile();
    _pmRenderPlaylist();
  
    _pmRenderEditor();_pmFloatUpdate();
  };
  if(full){cancelAnimationFrame(_pmRaf);_pmRaf=0;run();}else _pmRaf=requestAnimationFrame(run);
}
PM.audio.addEventListener('timeupdate',()=>gpUpdate());
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&PM.idx>=0)pmRefreshUI(true);});


// ═══════════════════════════════════════════════════════════════
// ── БЕЗОПАСНОСТЬ: блокировка, пароль приложения, код безопасности ──
// ═══════════════════════════════════════════════════════════════
const VAULT_FAIL_KEY='bc_vault_fail',VAULT_AUTOLOCK_KEY='bc_vault_autolock';
function _vaultWipeEverything(){
  try{localStorage.clear();}catch(e){}
  try{db&&db.close();}catch(e){}
  try{indexedDB.deleteDatabase(DB_NAME);}catch(e){}
  try{caches&&caches.keys().then(ks=>ks.forEach(k=>caches.delete(k)));}catch(e){}
  setTimeout(()=>location.reload(),300);
}
// Экран разблокировки (режим «пароль приложения»): возвращает сырой DEK после верного пароля.
function _vaultUnlockUI(rec){
  return new Promise(resolve=>{
    const box=document.createElement('div');box.id='vaultLock';
    box.innerHTML=`<div class="vl-box"><div class="vl-ico"><svg class="lucide-icon lucide" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></div>
      <div class="vl-title">K-Chat заблокирован</div><div class="vl-sub">Введите пароль приложения</div>
      <input class="input vl-input" id="vlPin" type="password" autocomplete="current-password" placeholder="Пароль" autocapitalize="off" spellcheck="false">
      <div class="vl-err" id="vlErr"></div>
      <button class="btn" id="vlGo">Разблокировать</button>
      <button class="vl-reset" id="vlReset">Забыли пароль? Стереть данные</button></div>`;
    document.body.appendChild(box);
    const inp=box.querySelector('#vlPin'),err=box.querySelector('#vlErr'),go=box.querySelector('#vlGo');
    let busy=false;
    const fail=()=>JSON.parse(localStorage.getItem(VAULT_FAIL_KEY)||'{"n":0,"until":0}');
    const tick=()=>{const f=fail(),left=Math.ceil((f.until-Date.now())/1000);if(left>0){err.textContent=`Слишком много попыток. Подождите ${left} с.`;go.disabled=true;setTimeout(tick,500);}else{go.disabled=false;if(err.textContent.startsWith('Слишком'))err.textContent='';}};
    const submit=async()=>{
      if(busy)return;const f=fail();if(f.until>Date.now()){tick();return;}
      const pin=inp.value;if(!pin)return;
      busy=true;go.disabled=true;err.textContent='';go.textContent='Проверка…';
      try{
        const kek=await _vPinKek(pin,rec.salt,rec.iter||VAULT_PBKDF2_ITER);
        const dek=await _vUnwrap(kek,rec);
        localStorage.removeItem(VAULT_FAIL_KEY);
        box.remove();resolve(dek);return;
      }catch(e){
        const n=(f.n||0)+1,wait=n>=3?Math.min(Math.pow(2,n-3)*1000,300000):0;
        localStorage.setItem(VAULT_FAIL_KEY,JSON.stringify({n,until:Date.now()+wait}));
        err.textContent='Неверный пароль';inp.value='';
      }
      busy=false;go.textContent='Разблокировать';go.disabled=false;tick();inp.focus();
    };
    go.onclick=submit;inp.onkeydown=e=>{if(e.key==='Enter')submit();};
    box.querySelector('#vlReset').onclick=()=>{if(confirm('Все чаты, файлы и ключи на этом устройстве будут удалены без возможности восстановления. Продолжить?'))_vaultWipeEverything();};
    tick();setTimeout(()=>inp.focus(),150);
  });
}
// Автоблокировка: после ухода в фон на заданное время страница перезагружается и снова просит пароль.
(function(){
  let hiddenAt=0;
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){hiddenAt=Date.now();return;}
    if(!hiddenAt||_vaultMeta?.mode!=='pin')return;
    const sec=Number(localStorage.getItem(VAULT_AUTOLOCK_KEY)??60);
    if(sec<0)return;                                    // «никогда»
    if(Date.now()-hiddenAt>=sec*1000){
      Promise.allSettled([..._slsChain.values()]).then(()=>location.reload());
    }
    hiddenAt=0;
  });
})();
// Смена режима: пароль приложения включается/меняется/выключается без перешифровки данных (меняется только «обёртка» ключа).
async function vaultSetPin(newPin,oldPin){
  const rec=await _vaultRawGet('master');if(!rec)throw new Error('no-vault');
  const raw=await _vaultRawDek(oldPin);
  try{
    const salt=crypto.getRandomValues(new Uint8Array(16));
    const kek=await _vPinKek(newPin,salt,VAULT_PBKDF2_ITER);
    const w=await _vWrap(kek,raw);
    const next={ver:1,mode:'pin',salt,iter:VAULT_PBKDF2_ITER,iv:w.iv,wrapped:w.wrapped,migrated:rec.migrated,created:rec.created};
    await _vaultRawPut('master',next);_vaultMeta=next;
  }finally{raw.fill(0);}
}
async function vaultDisablePin(pin){
  const rec=await _vaultRawGet('master');
  const raw=await _vaultRawDek(pin);
  try{
    const kek=await crypto.subtle.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt']);
    const w=await _vWrap(kek,raw);
    const next={ver:1,mode:'device',kek,iv:w.iv,wrapped:w.wrapped,migrated:rec.migrated,created:rec.created};
    await _vaultRawPut('master',next);_vaultMeta=next;
  }finally{raw.fill(0);}
}
// Небольшое модальное окно с полями ввода. Возвращает объект значений или null при отмене.
function _secPrompt({title,text='',fields=[],ok='ОК',danger=false,extra=''}){
  return new Promise(resolve=>{
    const o=document.createElement('div');o.className='modal-overlay open';o.style.zIndex=10050;
    o.innerHTML=`<div class="modal"><div class="modal-handle"></div><div class="modal-title">${esc(title)}</div>${text?`<div class="sec-dlg-text">${esc(text)}</div>`:''}${extra}
      ${fields.map(f=>`<div><div class="section-label">${esc(f.label)}</div><input class="input" data-f="${esc(f.id)}" type="${f.type||'password'}" autocomplete="off" ${f.mode?`inputmode="${f.mode}"`:''}></div>`).join('')}
      <button class="btn${danger?' sec-danger':''}" data-ok>${esc(ok)}</button><button class="btn btn-ghost" data-no>Отмена</button></div>`;
    document.body.appendChild(o);
    const done=v=>{o.remove();resolve(v);};
    o.querySelector('[data-no]').onclick=()=>done(null);
    o.onclick=e=>{if(e.target===o)done(null);};
    const submit=()=>{const v={};o.querySelectorAll('[data-f]').forEach(i=>v[i.dataset.f]=i.value);done(v);};
    o.querySelector('[data-alt]')&&(o.querySelector('[data-alt]').onclick=()=>done({alt:true}));
    o.querySelector('[data-ok]').onclick=submit;
    o.querySelectorAll('input').forEach(i=>i.onkeydown=e=>{if(e.key==='Enter')submit();});
    setTimeout(()=>o.querySelector('input')?.focus(),120);
  });
}
const _AUTOLOCK_OPTS=[[0,'Сразу'],[60,'Через 1 минуту'],[300,'Через 5 минут'],[1800,'Через 30 минут'],[-1,'Никогда']];
function _secRefresh(){
  const pin=_vaultMeta?.mode==='pin';
  const ht=$('secHeroTitle'),hi=$('secHeroIc'),v=$('secPinVal'),f=$('secPinFoot'),al=$('secAutoLockRow'),av=$('secAutoLockVal'),ln=$('secLockNow');
  if(ht)ht.textContent=_vaultFailOpen?'Шифрование недоступно':(pin?'Данные защищены паролем':'Данные зашифрованы');
  if(hi)hi.classList.toggle('bad',!!_vaultFailOpen);
  if(v){v.textContent=pin?'Включён':'Выключен';v.classList.toggle('on',pin);}
  if(f)f.textContent=pin?'Без пароля данные не открыть. Если забудете пароль, восстановить их будет невозможно.':'Без пароля ключ шифрования хранится в браузере устройства. Включите пароль, чтобы защитить данные, если телефон попадёт в чужие руки.';
  if(al)al.style.display=pin?'':'none';
  if(ln)ln.style.display=pin?'':'none';
  if(av){const sec=Number(localStorage.getItem(VAULT_AUTOLOCK_KEY)??60);av.textContent=(_AUTOLOCK_OPTS.find(o=>o[0]===sec)||_AUTOLOCK_OPTS[1])[1];}
}
async function _secPinFlow(){
  if(_vaultFailOpen){toast('Безопасное хранилище недоступно в этом браузере','err');return;}
  const pin=_vaultMeta?.mode==='pin';
  const checkNew=v=>{
    if((v.p1||'').length<6){toast('Пароль — минимум 6 символов','err');return false;}
    if(v.p1!==v.p2){toast('Пароли не совпадают','err');return false;}
    return true;
  };
  const warn='Если вы забудете пароль, восстановить данные будет невозможно. Чем длиннее пароль, тем надёжнее защита.';
  if(!pin){
    const v=await _secPrompt({title:'Пароль приложения',text:warn,fields:[{id:'p1',label:'Новый пароль (от 6 символов)'},{id:'p2',label:'Повторите пароль'}],ok:'Включить'});
    if(!v||!checkNew(v))return;
    try{toast('Включаем защиту…');await vaultSetPin(v.p1,null);toast('Пароль приложения включён ✓');}catch(e){console.warn(e);toast('Не удалось включить пароль','err');}
    _secRefresh();return;
  }
  const choice=await _secPrompt({title:'Пароль приложения',text:'Введите текущий пароль и выберите действие.',fields:[{id:'old',label:'Текущий пароль'}],ok:'Продолжить'});
  if(!choice)return;
  try{await _vaultRawDek(choice.old);}catch(e){toast('Неверный пароль','err');return;}
  const act=await _secPrompt({title:'Что сделать?',text:'Оставьте поля пустыми и нажмите «Отключить пароль» либо введите новый пароль.',fields:[{id:'p1',label:'Новый пароль (от 6 символов)'},{id:'p2',label:'Повторите новый пароль'}],ok:'Сменить пароль',extra:'<button class="btn btn-ghost sec-danger-ghost" data-alt>Отключить пароль</button>'});
  if(!act)return;
  if(act.alt||!(act.p1||act.p2)){
    try{await vaultDisablePin(choice.old);toast('Пароль отключён');}catch(e){toast('Не удалось отключить пароль','err');}
  }else if(act.p1||act.p2){
    if(!checkNew(act))return;
    try{await vaultSetPin(act.p1,choice.old);toast('Пароль изменён ✓');}catch(e){toast('Не удалось изменить пароль','err');}
  }
  _secRefresh();
}
async function _secAutoLockFlow(){
  const cur=Number(localStorage.getItem(VAULT_AUTOLOCK_KEY)??60);
  const idx=_AUTOLOCK_OPTS.findIndex(o=>o[0]===cur);
  const next=_AUTOLOCK_OPTS[(idx+1)%_AUTOLOCK_OPTS.length];
  localStorage.setItem(VAULT_AUTOLOCK_KEY,String(next[0]));_secRefresh();
  toast('Автоблокировка: '+next[1].toLowerCase());
}
function _secBindSettings(){
  _secRefresh();
  const a=$('secPinRow');if(a)a.onclick=_secPinFlow;
  const b=$('secAutoLockRow');if(b)b.onclick=_secAutoLockFlow;
  const v=$('secVerify');if(v)v.onclick=()=>vaultVerifyUI();
  const c=$('secLockNow');if(c)c.onclick=()=>{if(_vaultMeta?.mode==='pin'){Promise.allSettled([..._slsChain.values()]).then(()=>location.reload());}else toast('Включите пароль приложения, чтобы блокировать вручную','warn');};
}


// ── Проверка целостности хранилища ──
// Читает «сырые» записи IndexedDB и пробует расшифровать каждую. Ничего не изменяет.
async function _vaultVerify(){
  await _vaultReady;
  const rep={master:false,mode:_vaultMeta?.mode||null,chats:0,msgs:0,badChats:[],plain:0,metaBad:0,blobs:0,blobBad:0,blobSkipped:0,lsBad:0,failOpen:!!_vaultFailOpen};
  rep.master=!!await _vaultRawGet('master').catch(()=>null);
  const d=await openMessagesDB();
  const keysOf=st=>new Promise((res,rej)=>{const r=d.transaction(st,'readonly').objectStore(st).getAllKeys();r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error);});
  const getRaw=(st,k)=>new Promise((res,rej)=>{const r=d.transaction(st,'readonly').objectStore(st).get(k);r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error);});
  const idle=()=>new Promise(r=>setTimeout(r,0));
  for(const k of await keysOf(STORE_NAME)){
    const rec=await getRaw(STORE_NAME,k);if(!rec)continue;
    if(_vIsEnc(rec)){
      try{const a=await _vOpenJson(rec,'m:'+k);if(!Array.isArray(a))throw 0;if(!Array.isArray(k))rep.chats++;rep.msgs+=a.length;}
      catch(e){rep.badChats.push(String(k));}
    }else if(Array.isArray(rec.messages)){rep.chats++;rep.msgs+=rec.messages.length;rep.plain++;}
    await idle();
  }
  for(const k of await keysOf('meta')){
    const rec=await getRaw('meta',k);if(rec==null)continue;
    if(_vIsEnc(rec)){try{await _vOpenJson(rec,'meta:'+k);}catch(e){rep.metaBad++;}}else rep.plain++;
    await idle();
  }
  for(const k of await keysOf('blobs')){
    const rec=await getRaw('blobs',k);if(rec==null)continue;
    if(_vIsEnc(rec)){
      try{await _vOpen(rec,'b:'+k);rep.blobs++;}catch(e){rep.blobBad++;}
    }else{rep.blobs++;rep.plain++;}
    await idle();
  }
  for(let i=0;i<localStorage.length;i++){
    const k=localStorage.key(i);
    if(_slsIs(k)&&String(localStorage.getItem(k)||'').startsWith('enc1:')&&!_slsMem.has(k))rep.lsBad++;
  }
  return rep;
}
async function vaultVerifyUI(){
  toast('Проверяю данные…');
  let r;
  try{r=await _vaultVerify();}catch(e){console.error(e);toast('Не удалось выполнить проверку','err');return;}
  const nm=id=>{const c=(_chatsCache||[]).find(x=>x.peerId===id||x.peerId==='group:'+id);return (c&&c.peerName&&c.peerName!==id)?c.peerName:id;};
  const bad=r.badChats.length+r.metaBad+r.blobBad+r.lsBad;
  const L=[];
  L.push(`Чатов проверено: ${r.chats}, сообщений: ${r.msgs}`);
  L.push(`Файлов и медиа: ${r.blobs}`);
  L.push(r.failOpen?'Шифрование: НЕДОСТУПНО в этом браузере':(r.master?`Шифрование: включено (${r.mode==='pin'?'с паролем':'ключ устройства'})`:'Ключ шифрования: НЕ НАЙДЕН'));
  if(r.plain)L.push(`Не зашифровано (старые данные): ${r.plain}`);
  if(bad){
    L.push('');L.push('Не удалось прочитать:');
    if(r.badChats.length)L.push(`• чаты: ${r.badChats.slice(0,8).map(nm).join(', ')}${r.badChats.length>8?' и ещё '+(r.badChats.length-8):''}`);
    if(r.metaBad)L.push(`• служебные записи: ${r.metaBad}`);
    if(r.blobBad)L.push(`• файлы и медиа: ${r.blobBad}`);
    if(r.lsBad)L.push(`• очередь и закрепы: ${r.lsBad}`);
    L.push('');L.push('Это бывает, если данные сайта были частично очищены. Восстановить такие записи можно только из резервной копии.');
  }else if(!r.plain&&r.master&&!r.failOpen)L.push('','Всё в порядке: все данные читаются.');
  const fixable=r.plain>0&&!r.failOpen;
  const ans=await _secPrompt({title:bad?'Найдены проблемы':'Проверка данных',text:L.join('\n'),ok:fixable?'Зашифровать сейчас':'Готово'});
  if(ans&&fixable){
    toast('Шифрую старые данные…');
    try{await _vaultMigrate();toast('Готово: данные зашифрованы');}catch(e){console.error(e);toast('Не удалось завершить шифрование','err');}
  }
}
window.vaultVerifyUI=vaultVerifyUI;

// ── Экспорт текущего чата в текстовый файл ──
async function exportChat(){
  const pid=activePid;if(!pid){return;}
  const ans=await _secPrompt({title:'Экспорт чата',text:'Переписка будет сохранена в обычный текстовый файл. Файл НЕ зашифрован: любой, кто его получит, сможет прочитать чат. Фото и файлы в экспорт не входят — только их названия.',ok:'Экспортировать'});
  if(!ans)return;
  try{
    const name=($('peerName')?.textContent||pid).trim()||pid;
    const group=String(pid).startsWith('group:')||!!document.getElementById('hdrMenu')?.classList.contains('is-group');
    const msgs=await loadMsgs(pid);
    if(!msgs.length){toast('В чате нет сообщений','warn');return;}
    const fmt=ms=>{const d=new Date(ms);const p=n=>String(n).padStart(2,'0');return `${p(d.getDate())}.${p(d.getMonth()+1)}.${d.getFullYear()} ${p(d.getHours())}:${p(d.getMinutes())}`;};
    const dur=x=>{x=Math.round(Number(x)||0);return x?` ${Math.floor(x/60)}:${String(x%60).padStart(2,'0')}`:'';};
    const out=[`Чат K-Chat: ${name}`,`Экспортировано: ${fmt(Date.now())}`,`Сообщений: ${msgs.length}`,''];
    for(const m of msgs){
      const who=m.type==='sent'?'Вы':(group&&m.senderId?_senderName(m.senderId):name);
      const parts=[];
      if(m.videoNote)parts.push('[Видеокружок'+dur(m.voiceDuration||m.duration)+']');
      else if(m.voice)parts.push('[Голосовое'+dur(m.voiceDuration||m.duration)+']');
      if(m.sticker)parts.push('[Стикер '+(kcPicture(m.sticker)?'изображение':m.sticker)+']');
      if(m.media)parts.push('[Фото]');
      const f=m.file||m.fileAvailable;if(f)parts.push('[Файл: '+(f.name||'без названия')+']');
      const t=(m.text||'')+(m.caption&&m.media?(m.text?'\n':'')+m.caption:'');
      if(t)parts.push(t);
      if(!parts.length)parts.push('[Сообщение]');
      const body=parts.join(' ').split('\n').join('\n    ');
      out.push(`[${fmt(_messageTimeMs(m))}] ${who}: ${m.forwarded?'(пересланное) ':''}${body}${m.edited?' (изменено)':''}`);
    }
    const blob=new Blob(['﻿'+out.join('\n')+'\n'],{type:'text/plain;charset=utf-8'});
    const url=URL.createObjectURL(blob);
    const a=document.createElement('a');
    const safe=name.replace(/[\\/:*?"<>|\s]+/g,'_').slice(0,40)||'chat';
    a.href=url;a.download=`kchat-${safe}-${new Date().toISOString().slice(0,10)}.txt`;
    document.body.appendChild(a);a.click();document.body.removeChild(a);
    setTimeout(()=>URL.revokeObjectURL(url),4000);
    toast('Чат экспортирован. Файл не зашифрован — храните его аккуратно','warn');
  }catch(e){console.error(e);toast('Не удалось экспортировать чат','err');}
}
window.exportChat=exportChat;

// ── Код безопасности: сверка ключей собеседника вне сервера ──
async function _safetyCode(pubA,pubB){
  const [a,b]=[pubA,pubB].sort();
  const data=ENC.encode(a+'|'+b);
  const parts=[];
  for(const salt of [1,2]){
    const h=new Uint8Array(await crypto.subtle.digest('SHA-256',new Uint8Array([salt,...data])));
    for(let i=0;i<30;i+=5){let n=0;for(let j=0;j<5;j++)n=(n*256+h[i+j])%100000;parts.push(String(n).padStart(5,'0'));}
  }
  return parts;
}
const _peerPubKey=pid=>'bc_peerpub_'+pid;
async function openSafetyCode(pid){
  pid=String(pid||'').toLowerCase();
  try{
    const identity=await _ensureIdentity();
    const pinned=await kcPin(pid);
    const live=wsUp?(await _requestPublicKey(pid))?.publicKey:null;
    const pub=live||pinned?.pub;
    if((!live||!pqSocket||ws!==pqSocket)&&(pinned?.pq||await pqHasPeer(pid))){toast('Для сверки ключей K-Chat 8 нужно подключение','warn');return;}
    if(!pub){toast('Не удалось получить ключ собеседника','err');return;}
    await kcPeerPublic(pub);
    if(!pinned&&(keyCache[pid]||await loadPersistedKey(pid))){
      toast('У чата свой пароль. Код устройства не подтверждает пароль.','warn');return;
    }
    let pqPeer=null,pqActive=false,previousPQ=null;
    if(live&&pqSocket&&ws===pqSocket){
      const mod=await pqReady();
      pqPeer=(await pqRPC('lookup',{target:pid})).identity;
      const st=await mod.status(pid);pqActive=st.active;previousPQ=st.id;
      if((pinned?.pq||st.id)&&!pqPeer)throw Error('PQ directory unavailable');
    }
    const changed=!!pinned&&(pub!==pinned.pub||!!(pqPeer&&(pinned.pq||previousPQ)&&(pinned.pq||previousPQ)!==pqPeer));
    if(live&&pinned)await kcObservePin(pid,pinned,live);
    const checked=await kcPin(pid);
    if(checked?.pub!==pinned?.pub)throw Error('key changed during display');
    const verified=!changed&&pinned?.verified===identity.publicKey&&(!pqPeer||pinned?.pq===pqPeer);
    const code=pqPeer?await _safetyCode(identity.publicKey+'.'+pqLocal,pub+'.'+pqPeer):await _safetyCode(identity.publicKey,pub);
    const grid=code.map(x=>`<span>${x}</span>`).join('');
    const tx=await kcDirect.load(pid,'tx');
    const info=pqPeer?(pqActive?'Сеанс K-Chat 8 активен.':'Оба устройства поддерживают K-Chat 8. Сеанс начнётся при отправке.')+(tx.c?.files?' Для файлов используются отдельные ключи.':''):checked?.paused?'Отправка приостановлена. Проверьте ключ при подключении.':
      tx.c?'Для новых личных сообщений ключ меняется при каждой отправке.'+(tx.c.files?' Для каждого файла создаётся отдельный ключ.':''):
      checked?.strict?'Отправка ждёт защищённого сеанса. Откройте чат на обоих устройствах.':'Совместимый режим. Откройте чат на обоих обновлённых устройствах.';
    const strict=!!checked?.strict;
    const mode=verified&&live?('<button type="button" class="btn btn-ghost" data-alt>'+ (strict?'Отключить строгий режим':'Включить строгий режим')+'</button>'):'';
    const name=_memberProfile(pid).name||pid;
    const text=changed?'Ключ изменился. Ниже новый код. До подтверждения сохранён прежний ключ.':(!live?'Нет ответа сервера. Показан сохранённый код.':verified?'Вы уже сверили этот код.':'Сравните все цифры.');
    const v=await _secPrompt({title:'Код безопасности',text:text+' Сверьте код с «'+name+'» лично или по другому доверенному каналу.',
      extra:`<div class="safety-grid${changed?' changed':''}">${grid}</div><div class="sec-dlg-text">${changed?'После смены ключа начнётся новый сеанс.':info}${strict?' Строгий режим включён.':''}</div>${mode}`,
      fields:[],ok:!live||verified?'Готово':changed?'Код совпадает, принять ключ':'Код совпадает',danger:changed});
    if(v?.alt&&live&&verified){
      const agreed=await _secPrompt({title:strict?'Отключить строгий режим?':'Строгий режим',
        text:strict?'Снова разрешить совместимый режим для отправки и звонков?':'Для исходящих сообщений и файлов нужен защищённый сеанс. Если оба устройства ещё не подключились, отправка подождёт. Для звонков обязательны отдельные ключи. Старые входящие сообщения останутся доступными. Включите режим отдельно на каждом устройстве.',
        ok:strict?'Отключить':'Включить',danger:strict});
      if(!agreed)return;
      await kcWritePin(pid,checked,{...checked,strict:!strict});
      kcResumeQueue(pid);
      if(!strict)kcDirect.start(pid,!tx.c?.files).catch(()=>{});
      toast(strict?'Строгий режим отключён':'Строгий режим включён');return;
    }
    if(v&&live&&!verified){
      const latest=await _requestPublicKey(pid);
      if(latest?.publicKey!==pub){toast('Ключ не подтверждён. Откройте код безопасности снова.','warn');return;}
      const now=await kcPin(pid);
      if(now?.pub!==pinned?.pub)throw Error('key changed during confirmation');
      if(!pinned&&(keyCache[pid]||await loadPersistedKey(pid))){
        toast('У чата свой пароль. Код устройства не подтверждает пароль.','warn');return;
      }
      if(pqPeer){
        if((await pqRPC('lookup',{target:pid})).identity!==pqPeer)throw Error('key changed');
        const mod=await pqOpen(),st=await mod.status(pid);
        if(st.id&&st.id!==pqPeer)await mod.reset(pid,true);
      }
      await kcInstallPeer(pid,identity,pub,true,checked,pqPeer);
      kcDirect.start(pid).catch(()=>{});kcResumeQueue(pid);updateSendBtn();_outboxDrainSoon();
      toast('Код безопасности подтверждён');
    }
  }catch(e){console.warn('safety code',e);toast('Не удалось получить код','err');}
}
window.openSafetyCode=openSafetyCode;

// HTML использует inline onclick — выставляем точки входа явно.
Object.assign(window,{
  onNewGroup,createGroupFromModal,closeGroupModal,closeGroupModalOverlay,
  openActiveGroupProfile,openUserProfile,closeGroupProfile,closeGroupProfileOverlay,
  copyGroupLink,resetGroupLink,removeGroupMember,leaveGroup,handleGroupAvatarSelect,
  joinGroupFromInvite,joinGroupByPastedLink,closeGroupJoin,closeGroupJoinOverlay,
  pmOpenEditor,pmPlay,pmStop,pmToggle
});

// K-Chat 7 · Чтение и навигация
function kcPreview(t){return String(t||'').replace(/\|\|[\s\S]*?(?:\|\||$)/g,'••••').slice(0,55);}
function kcVisible(pid){
  return !!pid&&pid===activePid&&K.opened===pid&&!K.transition&&!document.hidden&&!_bioLocked&&
    currentScreen==='scr-chat'&&(!CALL||CALL.mini)&&!$('kPanel')&&!document.querySelector('.modal-overlay.open,.lightbox.open,#stickerPanel.open');
}
function kcRows(){return [...$('messagesArea').querySelectorAll('.msg-row[data-msgid],.sys-msg[data-msgid]')];}
function kcRow(id){return kcRows().find(r=>r.dataset.msgid===id||r.dataset.msgids?.split(',').includes(id));}
function kcBottom(){if(K.after)return false;const a=$('messagesArea');return a.scrollHeight-a.scrollTop-a.clientHeight<70;}
function kcVisibleIds(){
  const ids=new Set(),a=$('messagesArea').getBoundingClientRect();
  for(const el of kcRows()){
    const b=el.getBoundingClientRect();
    if(b.height&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>=Math.min(24,b.height*.5)){
      ids.add(el.dataset.msgid);
      if(el.dataset.msgids)el.dataset.msgids.split(',').forEach(id=>ids.add(id));
    }
  }
  return ids;
}
function kcDraft(pid){
  if(!pid||pid!==activePid||editId||K.draftPid!==pid)return;
  const text=$('messageInput').value,key='k7.draft.'+pid;
  if(text&&opt('drafts'))lsSet(key,text);else lsDel(key);
}
function kcRestoreDraft(pid){
  K.draftPid=pid;
  const i=$('messageInput');i.value=opt('drafts')?lsGet('k7.draft.'+pid,''):'';
  requestAnimationFrame(()=>{if(pid===activePid){i.style.height='auto';if(i.value)i.style.height=Math.min(120,i.scrollHeight)+'px';}});
}
// При сворачивании Android может изменить высоту WebView и сбросить scrollTop.
// Снимок относится к текущему открытию чата, а не к следующему диалогу.
function kcNativeView(){
  return IS_MEDIAN||K.nativeBridge||!!window.median||!!window.gonative||/\bwv\b/i.test(navigator.userAgent);
}
function kcNativeSave(){
  if(!kcNativeView()||!activePid||currentScreen!=='scr-chat'||K.opened!==activePid||K.transition||!opt('position'))return;
  if(K.nativePlace?.token===_openingToken)return;
  kcRemember();
  K.nativePlace={pid:activePid,token:_openingToken,pos:lsGet('k7.position.'+activePid,null)};
}
function kcNativeReturn(){
  const snap=K.nativePlace;
  if(!snap||document.hidden)return;
  K.nativePlace=null;
  if(snap.token!==_openingToken||snap.pid!==activePid||K.transition||!opt('position'))return;
  const id=snap.pos?.id;
  if(!id)return;
  const row=kcRow(id);
  if(row)kcAlign(snap.pid,row,snap.pos.offset||0,snap.token);
  else kcRestore(snap.pid,{}).catch(storageWarning);
}

function kcRemember(){
  const pid=activePid;if(!pid||K.opened!==pid||K.transition)return;
  kcDraft(pid);
  if(!opt('position')||K.jump?.token===_openingToken||K.nativePlace?.token===_openingToken)return;
  if(K.fixPlace?.token===_openingToken&&K.fixPlace.saved)return;
  const area=$('messagesArea'),key='k7.position.'+pid;
  if(!area.clientHeight||!area.clientWidth||!area.isConnected)return;
  if(!K.after&&area.scrollHeight-area.scrollTop-area.clientHeight<=8){
    if(lsGet(key,null))lsDel(key);
    return;
  }
  const frame=area.getBoundingClientRect(),rows=kcRows();
  // Запоминаем и частично видимую строку, включая альбомы и длинный текст.
  const i=rows.findIndex(r=>{const b=r.getBoundingClientRect();return b.height&&b.bottom>frame.top+1&&b.top<frame.bottom;});
  if(i<0)return;
  const row=rows[i],offset=row.getBoundingClientRect().top-frame.top;
  const pos={id:row.dataset.msgid,offset,time:Number(row.dataset.msgtime)||0,next:rows[i+1]?.dataset.msgid,prev:rows[i-1]?.dataset.msgid};
  const old=lsGet(key,null);
  if(old?.id!==pos.id||Math.abs(old.offset-offset)>.5||old.next!==pos.next||old.prev!==pos.prev)lsSet(key,pos);
}
function kcStopAnchor(){K.stopAnchor?.();K.stopAnchor=null;}
function kcAlign(pid,row,offset,token){
  kcStopAnchor();
  const area=$('messagesArea');
  const native=kcNativeView(),id=row.dataset.msgid,until=performance.now()+1100;
  let stopped=false,observer,timer,expected=area.scrollTop;
  const checks=[];
  if(native)K.fixPlace={token,saved:!!lsGet('k7.position.'+pid,null)};
  const events=['wheel','pointerdown','touchstart','keydown'];
  function stop(){
    stopped=true;clearTimeout(timer);observer?.disconnect();
    checks.forEach(clearTimeout);
    if(K.stopAnchor===stop)K.fixPlace=null;
    events.forEach(name=>area.removeEventListener(name,stop,true));
    area.removeEventListener('scroll',onScroll);
    if(K.stopAnchor===stop)K.stopAnchor=null;
  }
  function onScroll(){
    if(Math.abs(area.scrollTop-expected)<=2)return;
    if(native&&performance.now()<until){align();return;}
    stop();
  }
  function align(){
    if(stopped||activePid!==pid||token!==_openingToken)return stop();
    if(!row.isConnected){
      const next=kcRow(id);if(!next)return stop();
      row=next;observer?.observe(row);
    }
    const b=row.getBoundingClientRect(),frame=area.getBoundingClientRect();
    if(!frame.height||!b.height)return;
    const top=Math.max(1-b.height,Math.min(offset,frame.height-8));
    const diff=b.top-frame.top-top;
    if(Math.abs(diff)>.5)area.scrollTop+=diff;
    expected=area.scrollTop;
  }
  K.stopAnchor=stop;align();
  if(stopped)return;
  events.forEach(name=>area.addEventListener(name,stop,{capture:true,passive:true}));
  area.addEventListener('scroll',onScroll,{passive:true});
  if(window.ResizeObserver){
    observer=new ResizeObserver(align);observer.observe(area);
    for(const child of area.children){observer.observe(child);if(child===row||child.contains(row))break;}
  }
  if(native){
    // Повторяем измерение после анимации перехода и применения размеров WebView.
    for(const delay of [60,180,390,750,1080])checks.push(setTimeout(align,delay));
    checks.push(setTimeout(()=>{if(K.stopAnchor===stop)K.fixPlace=null;},1100));
  }
  requestAnimationFrame(align);timer=setTimeout(stop,4000);
}

function kcScroll(){
  if(!activePid||K.transition||K.nativePlace?.token===_openingToken)return;
  clearTimeout(K.scrollTimer);
  K.scrollTimer=setTimeout(()=>{if(kcVisible(activePid)){kcRemember();kcRead().catch(storageWarning);}},220);
}
async function kcRead(){
  const pid=activePid;
  if(!kcVisible(pid)||K.reading.has(pid))return;
  K.reading.add(pid);
  try{
    if(kcBottom()){
      const c=(await loadChats()).find(x=>x.peerId===pid);
      if(kcVisible(pid)&&kcBottom()&&(c?.unread||c?.marked)){K.unreadAnchor=null;await updateChat(pid,{unread:0,marked:false});}
    }
    if(wsUp&&kcVisible(pid)){_flushPendingAcks(pid);await _sendChatReadReceipt(pid);}
  }finally{K.reading.delete(pid);}
}
function kcResumeView(){
  clearTimeout(K.viewTimer);
  K.viewTimer=setTimeout(async()=>{
    const pid=activePid;if(!kcVisible(pid))return;
    await loadChatHistory(pid,false);if(pid===activePid)kcRead().catch(storageWarning);
  },180);
}
async function kcReveal(pid,id){
  if(activePid===pid)kcStopAnchor();
  const area=$('messagesArea'),token=_openingToken;
  if(pid!==activePid||!id)return null;
  let row=kcRow(id);if(row)return row;
  const ix=await kcIndex(pid),pos=ix.byId.get(id);if(pos===undefined)return null;
  const {items,earlier,later}=await kcAround(ix,pos,48,96);
  if(pid!==activePid||token!==_openingToken)return null;
  const idx=items.findIndex(i=>i.ids.includes(id));
  if(idx<0)return null;
  const start=Math.max(0,idx-10),end=Math.min(items.length,idx+31);
  kcWindow(items,start,end,earlier,later);
  return kcRow(id);
}
function kcWindow(items,start,end,earlier=false,later=false){
  kcStopAnchor();
  const area=$('messagesArea'),frag=document.createDocumentFragment();let prev=null;
  for(let n=start;n<end;n++){
    const it=items[n];
    if(prev===null||!isSameDay(prev,it.first))frag.appendChild(buildDateSeparator(it.first));
    frag.appendChild(_buildItemNode(it,true));prev=it.last;
  }
  area.innerHTML='';area.appendChild(frag);_historyOldestTime=items[start]?.first??null;_historyNoMore=!earlier&&start===0;
  K.after=later||end<items.length?items[end-1].ids[0]:null;renderedCount=end-start;initFloatingDate();
  if(K.after)kcMoreControls(area);
  if(K.unreadAnchor?.pid===activePid){const mark=kcRow(K.unreadAnchor.first);if(mark)kcDivider(mark);}
}
// Ограничиваем число строк, но оставляем привязку по ID при смене направления.
function kcLimitRows(older){
  const area=$('messagesArea'),rows=kcRows();
  if(rows.length<=150||document.querySelector('.msg-row.selected')||_ctx)return;
  const keep=older?rows.slice(0,108):rows.slice(-108);
  const start=keep[0],end=keep[keep.length-1];
  const anchor=older?start:end,top=anchor.getBoundingClientRect().top;
  for(const row of older?rows.slice(108):rows.slice(0,-108)){
    (row.closest('.msg-row-outer')||row).remove();
  }
  for(const sep of area.querySelectorAll('.date-separator')){
    if(!sep.nextElementSibling||sep.nextElementSibling.matches('.date-separator,.kMore'))sep.remove();
  }
  if(older){
    K.after=end.dataset.msgid;
    if(!$('kMore'))kcMoreControls(area);
  }else{
    _historyOldestTime=Number(start.dataset.msgtime)||0;_historyNoMore=false;
    const el=start.closest('.msg-row-outer')||start;
    if(!el.previousElementSibling&&_historyOldestTime)area.insertBefore(buildDateSeparator(_historyOldestTime),el);
  }
  area.scrollTop+=anchor.getBoundingClientRect().top-top;
}
function kcMoreControls(area){
  const more=kcButton('Следующие сообщения ↓',kcNext,'sys-msg-pill kMore');more.id='kMore';area.appendChild(more);
  const latest=kcButton('К последним',kcLatest,'sys-msg-pill kMore');latest.id='kLatest';area.appendChild(latest);
}
async function kcAround(ix,i,before,after){
  let start=Math.max(0,i-before),end=Math.min(ix.rows.length,i+after);
  while(start>0&&ix.rows[start]?.a&&ix.rows[start-1].a===ix.rows[start].a)start--;
  while(end<ix.rows.length&&ix.rows[end]?.a&&ix.rows[end-1].a===ix.rows[end].a)end++;
  const items=_buildDisplayItems(await kcRange(ix,start,end));
  return {items,earlier:start>0,later:end<ix.rows.length};
}
async function kcNext(auto=false){
  const pid=activePid,token=_openingToken,mark=K.after;if(!mark||K.advancing||K.transition)return;
  K.advancing=true;
  try{
    const ix=await kcIndex(pid),i=ix.byId.get(mark);
    if(token!==_openingToken||pid!==activePid||K.after!==mark)return;
    if(i===undefined)return kcLatest();
    const {items,earlier,later}=await kcAround(ix,i,75,96);
    if(token!==_openingToken||pid!==activePid||K.after!==mark)return;
    const idx=items.findIndex(it=>it.ids.includes(mark));if(idx<0)return kcLatest();
    const top=kcRow(mark)?.getBoundingClientRect().top;
    const end=Math.min(items.length,idx+31);
    kcWindow(items,Math.max(0,idx-(auto===true?60:10)),end,earlier,later);
    if(auto===true&&Number.isFinite(top)&&kcRow(mark))$('messagesArea').scrollTop+=kcRow(mark).getBoundingClientRect().top-top;
    else kcRow(mark)?.scrollIntoView({block:'start'});
    kcScroll();
  }finally{K.advancing=false;}
}

async function kcLatest(){
  kcStopAnchor();
  const pid=activePid,jump={token:_openingToken};
  if(!pid)return;
  // Не запоминаем предыдущий экран, если чат закрыли до окончания чтения из IndexedDB.
  K.jump=jump;K.after=null;
  if(opt('position')&&lsGet('k7.position.'+pid,null))lsDel('k7.position.'+pid);
  try{
    await loadChatHistory(pid,true);
    if(activePid!==pid||jump.token!==_openingToken||K.jump!==jump)return;
    $('scrollBadge').textContent='';_isScrollingUp=false;updateScrollBtn();kcScroll();
  }finally{if(K.jump===jump)K.jump=null;}
}
function kcDivider(row){
  $('kUnread')?.remove();const el=document.createElement('div');el.id='kUnread';el.className='sys-msg';el.append(kcEl('span','sys-msg-pill','Непрочитанные сообщения'));
  const base=row.closest('.msg-row-outer')||row;base.parentNode.insertBefore(el,base);
}
async function kcRestore(pid,chat){
  const token=_openingToken;
  if(!_slsLoaded)await _vaultReady;
  if(pid!==activePid||token!==_openingToken)return;
  const pos=opt('position')&&lsGet('k7.position.'+pid,null);
  const unread=Math.max(0,Number(chat.unread)||0);
  let first,row,offset=0;
  if(pos?.id||unread){
    const ix=await kcIndex(pid);
    if(pid!==activePid||token!==_openingToken)return;
    if(unread)first=ix.rows.filter(m=>m.r||m.call).slice(-unread)[0]?.id;
    if(pos?.id&&ix.rows.length){
      let target=[pos.id,pos.next,pos.prev].find(id=>id&&ix.byId.has(id));
      if(!target&&pos.time){
        let l=0,r=ix.rows.length;
        while(l<r){const mid=(l+r)>>1;if(ix.rows[mid].t<pos.time)l=mid+1;else r=mid;}
        target=ix.rows[Math.min(l,ix.rows.length-1)].id;
      }
      if(target){
        const at=ix.byId.get(target);
        const shown=kcRow(target);
        if(!shown||kcRows().indexOf(shown)<6){
          const part=await kcAround(ix,at,35,64);
          if(pid!==activePid||token!==_openingToken)return;
          kcWindow(part.items,0,part.items.length,part.earlier,part.later);
        }
        row=kcRow(target);
        if(target===pos.id&&Number.isFinite(pos.offset))offset=pos.offset;
      }
    }
  }
  if(!row&&first){row=await kcReveal(pid,first);offset=40;}
  if(pid!==activePid||token!==_openingToken)return;
  K.unreadAnchor=first?{pid,first}:null;
  if(first&&kcRow(first))kcDivider(kcRow(first));
  if(row)kcAlign(pid,row,offset,token);
  if(K.after)$('scrollDownBtn').classList.add('visible');
}

async function kcSearch(){
  clrSrch();const q=$('msgSearchInput').value.trim().toLowerCase(),pid=activePid,token=K.search;
  if(!q||!pid)return;
  const ix=await kcIndex(pid);if(pid!==activePid||token!==K.search)return;
  const hits=[];
  for(let i=ix.rows.length-1;i>=0;i--){
    const m=ix.rows[i];if(m.fields.some(f=>f.includes(q)))hits.push(m.id);
    if(i%2048===0&&i){await _sleep(0);if(pid!==activePid||token!==K.search)return;}
  }
  srchM=hits;
  if(!srchM.length){$('searchCount').textContent='Нет';return;}
  srchI=0;await kcNavigate(0);
}
async function kcNavigate(step){
  if(!srchM.length)return;
  const token=++K.search;
  srchI=(srchI+step+srchM.length)%srchM.length;
  const row=await kcReveal(activePid,srchM[srchI]);if(token!==K.search)return;
  document.querySelectorAll('.search-current').forEach(e=>e.classList.remove('search-current'));
  $('searchCount').textContent=(srchI+1)+' / '+srchM.length;
  if(row){(row.querySelector('.bubble')||row).classList.add('search-current');row.scrollIntoView({block:'center'});}
}
async function kcByDate(date){
  const pid=activePid,from=new Date(date+'T00:00:00'),to=new Date(from);to.setDate(to.getDate()+1);
  const {rows}=await kcIndex(pid);let l=0,h=rows.length;
  while(l<h){const mid=(l+h)>>1;if(rows[mid].t<+from)l=mid+1;else h=mid;}
  const msg=rows[l]?.t<+to?rows[l]:null;
  if(!msg)return toast('В этот день нет сообщений');
  kcClose();const row=await kcReveal(pid,msg.id);row?.scrollIntoView({block:'center'});if(row)_doMsgRowHighlight(row);
}

// Состояния отправки. Повтор использует исходный ID.
async function kcQueueSaved(){let wait;do{wait=_slsChain.get(OUTBOX_KEY);await wait;}while(wait!==_slsChain.get(OUTBOX_KEY));if(K.failedStore||K.queueLocked)throw Error('queue write failed');}
async function kcFail(item,reason){
  try{
    const pid=item.peerId;
    await withChatLock(pid,async()=>{
      const m=await kcOne(pid,item.msgId);
      if(!m||m.delivered||m.sendState==='accepted')return;
      Object.assign(m,{sendState:'failed',sendError:reason,_pending:false,uploading:false});
      await kcChange(pid,[m.id],v=>{Object.assign(v,m);return true;});appendOrReloadMsg(pid,m);
    });
  }catch(e){storageWarning();}
}
async function kcRetry(pid,id){
  if(!pid||isContactBlocked(pid))return;
  const m=await kcOne(pid,id);if(!m||m.sendState!=='failed')return;
  const group=pid.startsWith('group:');
  if(!group){
    if(!_outboxLoad().some(x=>x.msgId===id)){
      if(m.file||m.media||m.videoNote||m.voice||m.sticker)return toast('Прикрепите файл повторно','warn');
      _outboxPush({peerId:pid,type:'msg',msgId:id,text:m.text,replyTo:m.replyTo,ts:_messageTimeMs(m)});
    }
    _outboxPatch(id,{blocked:null,attempts:0,nextTry:0});await kcQueueSaved();
  }else _groupInflight.delete(id);
  Object.assign(m,{_pending:true,groupPending:group,sendState:'queued',sendError:null});
  await upsertMsg(pid,m);appendOrReloadMsg(pid,m);
  if(group)await _groupFlushPending(pid.slice(6));else _outboxDrainSoon();
}
function kcBubble(m,b){
  const pid=activePid;
  if(m.sendState==='failed'){
    const btn=kcButton('Не отправлено · Повторить',()=>kcRetry(pid,m.id),'pm-head-btn kRetry');
    b.appendChild(btn);
  }
  if(m.type==='system')return;
  let last=0,start=null;
  const tap=e=>{
    if(selectionMode||e.target.closest('button,a,video,audio,.sticker-bubble-wrap,.spoiler,.reactions,.reaction,.msg-reply,.uid-link')||!opt('quick'))return;
    if(pid!==activePid)return;
    const now=performance.now();
    if(last&&now-last<310){last=0;toggleReaction(m.id,opt('emoji','❤️')).catch(storageWarning);}
    else last=now;
  };
  b.addEventListener('pointerdown',e=>{start=[e.clientX,e.clientY,performance.now()];});
  b.addEventListener('pointerup',e=>{
    if(!start||e.button!==0||Math.hypot(start[0]-e.clientX,start[1]-e.clientY)>10||performance.now()-start[2]>300)return;
    tap(e);start=null;
  });
  b.addEventListener('pointercancel',()=>{last=0;start=null;});
  b.querySelectorAll('.spoiler').forEach(el=>{
    el.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();el.click();}};
    el.addEventListener('click',e=>{if(el.classList.contains('revealed'))e.preventDefault();});
  });
}

// Общая нижняя панель
function kcEl(tag,cls='',text=''){
  const e=document.createElement(tag);e.className=cls;e.textContent=text;return e;
}
// Элементы K-Chat. Иконки совпадают с элементами меню и панели вложений.
const kcIcons={
  video:_UPI('<path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/>'),
  x:_UPI('<path d="M18 6 6 18"/><path d="m6 6 12 12"/>'),
  archive:_UPI('<rect x="3" y="3" width="18" height="5" rx="1"/><path d="M5 8v11a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8M10 12h4"/>'),
  restore:_UPI('<path d="M5 10v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-9M8 6H3v4h5m8 0h5V6h-5m-4 8V2m-4 4 4-4 4 4"/>'),
  'eye-off':_UPI('<path d="m2 2 20 20M9.9 4.2A10 10 0 0 1 12 4c7 0 10 8 10 8a16 16 0 0 1-2.2 3.6M6.6 6.6A17 17 0 0 0 2 12s3 8 10 8a10 10 0 0 0 5.4-1.5M10 10a3 3 0 0 0 4 4"/>'),
  "alert-triangle": "<svg class=\"lucide-icon lucide lucide-alert-triangle\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\"/><path d=\"M12 9v4\"/><path d=\"M12 17h.01\"/></svg>",
  "user-round": "<svg class=\"lucide-icon lucide lucide-user-round\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"8\" r=\"5\"/><path d=\"M20 21a8 8 0 0 0-16 0\"/></svg>",
  "pencil": "<svg class=\"lucide-icon lucide lucide-pencil\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z\"/><path d=\"m15 5 4 4\"/></svg>",
  "sticker": "<svg class=\"lucide-icon lucide lucide-sticker\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M15.5 3H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2V8.5L15.5 3Z\"/><path d=\"M15 3v6h6\"/><path d=\"M10 16s.8 1 2 1c1.3 0 2-1 2-1\"/><path d=\"M8 13h0\"/><path d=\"M16 13h0\"/></svg>",
  "message-circle": "<svg class=\"lucide-icon lucide lucide-message-circle\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M7.9 20A9 9 0 1 0 4 16.1L2 22Z\"/></svg>",
  "pin": "<svg class=\"lucide-icon lucide lucide-pin\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 17v5\"/><path d=\"M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z\"/></svg>",
  "mic": "<svg class=\"lucide-icon lucide lucide-mic\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z\"/><path d=\"M19 10v2a7 7 0 0 1-14 0v-2\"/><line x1=\"12\" x2=\"12\" y1=\"19\" y2=\"22\"/></svg>",
  "phone": "<svg class=\"lucide-icon lucide lucide-phone\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z\"/></svg>",
  "star": '<svg class="lucide-icon lucide lucide-star" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 2 3.1 6.3 6.9 1-5 4.85 1.18 6.85L12 17.75 5.82 21 7 14.15 2 9.3l6.9-1Z"/></svg>',
  "send-horizontal": "<svg class=\"lucide-icon lucide lucide-send-horizontal\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m3 3 3 9-3 9 19-9Z\"/><path d=\"M6 12h16\"/></svg>",
  "image": "<svg class=\"lucide-icon lucide lucide-image\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" ry=\"2\"/><circle cx=\"9\" cy=\"9\" r=\"2\"/><path d=\"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21\"/></svg>",
  "timer": "<svg class=\"lucide-icon lucide lucide-timer\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"10\" x2=\"14\" y1=\"2\" y2=\"2\"/><line x1=\"12\" x2=\"15\" y1=\"14\" y2=\"11\"/><circle cx=\"12\" cy=\"14\" r=\"8\"/></svg>",
  "trash-2": "<svg class=\"lucide-icon lucide lucide-trash-2\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 6h18\"/><path d=\"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6\"/><path d=\"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2\"/><line x1=\"10\" x2=\"10\" y1=\"11\" y2=\"17\"/><line x1=\"14\" x2=\"14\" y1=\"11\" y2=\"17\"/></svg>",
  "folder": "<svg class=\"lucide-icon lucide lucide-folder\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z\"/></svg>",
  "refresh-cw": "<svg class=\"lucide-icon lucide lucide-refresh-cw\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8\"/><path d=\"M21 3v5h-5\"/><path d=\"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16\"/><path d=\"M3 21v-5h5\"/></svg>",
  "settings": "<svg class=\"lucide-icon lucide lucide-settings\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/></svg>",
  "play": "<svg class=\"lucide-icon lucide lucide-play\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polygon points=\"6 3 20 12 6 21 6 3\"/></svg>",
  "pause": "<svg class=\"lucide-icon lucide lucide-pause\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"14\" y=\"4\" width=\"4\" height=\"16\" rx=\"1\"/><rect x=\"6\" y=\"4\" width=\"4\" height=\"16\" rx=\"1\"/></svg>",
  "lock-keyhole": "<svg class=\"lucide-icon lucide lucide-lock-keyhole\" xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"16\" r=\"1\"/><rect x=\"3\" y=\"10\" width=\"18\" height=\"12\" rx=\"2\"/><path d=\"M7 10V7a5 5 0 0 1 10 0v3\"/></svg>"
};
function kcIcon(name){
  if(name==='clock')return AUTODEL_QUICK_OPTIONS[1].icon;
  if(name==='calendar')return AUTODEL_QUICK_OPTIONS[2].icon;
  return kcIcons[name]||kcIcons['message-circle'];
}
function kcBind(el,fn,role='button'){
  if(el.tagName!=='BUTTON'){
    el.setAttribute('role',role);el.tabIndex=0;
    el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();el.click();}};
  }
  el.onclick=async e=>{
    e.stopPropagation();
    if(el.dataset.busy||el.disabled)return;
    el.dataset.busy='1';
    try{return await fn(e);}
    catch(err){console.warn('K-Chat',err);toast('Не удалось выполнить действие. Попробуйте ещё раз.','err');}
    finally{delete el.dataset.busy;}
  };
  return el;
}
function kcButton(text,fn,cls='btn'){
  const b=kcEl('button',cls,text);b.type='button';return kcBind(b,fn);
}
function kcInput(type,value='',hint=''){
  const i=kcEl(type==='textarea'?'textarea':'input','input');
  if(type!=='textarea')i.type=type;
  i.value=value;i.placeholder=hint;i.autocomplete='off';
  i.setAttribute('aria-label',hint||type);return i;
}
function kcField(title,field){
  const label=kcEl('label');label.append(kcEl('div','section-label',title),field);return label;
}
function kcSection(page,label='',cls='settings-card'){
  const sec=kcEl('div','settings-sec');
  if(label)sec.append(kcEl('div','settings-sec-label',label));
  const card=kcEl('div',cls);sec.append(card);page.append(sec);return card;
}
function kcRowIcon(name,cls='settings-tog-icon'){
  const span=kcEl('span',cls);span.innerHTML=kcIcon(name);span.setAttribute('aria-hidden','true');return span;
}
function kcHomeRow(id,icon,title,desc){
  return '<div class="settings-tog-row sp-nav" role="button" tabindex="0" data-go="'+id+'"><span class="settings-tog-icon">'+kcIcon(icon)+'</span><div class="settings-tog-info"><div class="settings-tog-title">'+title+'</div><div class="settings-tog-desc">'+desc+'</div></div><span class="settings-profile-chevron">›</span></div>';
}
function kcSeparate(card){
  if(!card.childElementCount)return;
  const line=kcEl('div');line.style.cssText='height:1px;background:rgba(255,255,255,.06);margin:0 2px';card.append(line);
}
function kcOption(card,icon,title,desc,action,tail){
  kcSeparate(card);
  const row=kcEl('div','settings-tog-row'+(action&&!tail?' sp-nav':''));
  const info=kcEl('div','settings-tog-info');
  info.append(kcEl('div','settings-tog-title',title));
  if(desc)info.append(kcEl('div','settings-tog-desc',desc));
  row.append(typeof icon==='string'?kcRowIcon(icon):icon,info);
  if(tail)row.append(tail);
  else if(action)row.append(kcEl('span','settings-profile-chevron','›'));
  if(action)kcBind(row,action);else row.style.cursor='default';
  card.append(row);return row;
}
function kcSwitch(card,key,icon,title,desc,change,def=true){
  const sw=kcEl('div','settings-tog-sw');sw.append(kcEl('div','settings-tog-knob'));
  const row=kcOption(card,icon,title,desc,()=>{
    const on=!opt(key,def);lsSet('k7.opt.'+key,on);draw();_vib('tick');change?.(on);
  },sw);
  row.dataset.option=key;row.setAttribute('role','switch');
  function draw(){sw.classList.toggle('on',opt(key,def));row.setAttribute('aria-checked',String(opt(key,def)));}
  draw();return row;
}
function kcDanger(page,title,desc,fn){
  const box=kcSection(page,'','settings-danger-card');
  const row=kcEl('div','settings-danger-row'),info=kcEl('div','settings-danger-info');
  info.append(kcEl('div','settings-danger-title',title),kcEl('div','settings-danger-desc',desc));
  row.append(kcRowIcon('trash-2','settings-danger-icon'),info,kcEl('span','settings-danger-chevron','›'));
  box.append(kcBind(row,fn));return row;
}
function kcConfirm(title,text,yesLabel,fn){
  showConfirm({icon:kcIcon('trash-2'),title,text,yesLabel,onYes:()=>Promise.resolve().then(fn).catch(storageWarning)});
}
function kcAvatar(c){
  const av=kcEl('div','contact-avatar');
  av.innerHTML=avatarMarkup(c.avatar||'👤');return av;
}
function kcPeople(card,people,ids){
  if(!people.length)return kcOption(card,'user-round','Список пуст','Здесь появятся ваши чаты');
  for(const c of people){
    const row=kcEl('div','share-target-item'),info=kcEl('div','settings-tog-info');
    info.append(kcEl('div','settings-tog-title',c.peerName||c.peerId));
    row.append(kcAvatar(c),info,kcEl('div','share-target-check'));
    function mark(){
      const yes=ids.has(c.peerId);
      row.classList.toggle('selected',yes);row.setAttribute('aria-checked',String(yes));
    }
    kcBind(row,()=>{if(ids.has(c.peerId))ids.delete(c.peerId);else ids.add(c.peerId);mark();_vib('tick');},'checkbox');
    row.dataset.peer=c.peerId;mark();card.append(row);
  }
}

// Вложенные страницы используют общий заголовок и нижнюю кнопку настроек.
const kcStack=[];
let kcOrigin=null;
function kcResetPages(){
  kcEndStickerPreview();
  kcStack.length=0;kcOrigin=null;
  const page=$('kcPage');if(page)page.textContent='';
  $('kcSave')?.remove();
  const close=$('settingsModal')?.querySelector('.settings-footer .btn-ghost');if(close)close.hidden=false;
}
function kcSaveButton(page,title,fn){
  if(!page.isConnected)return;
  const footer=$('settingsModal').querySelector('.settings-footer');
  footer.querySelector('.btn-ghost').hidden=true;$('kcSave')?.remove();
  const button=kcButton(title,fn);button.id='kcSave';footer.append(button);
  return button;
}
async function kcRenderPage(){
  kcEndStickerPreview();
  const view=kcStack[kcStack.length-1];if(!view)return;
  const page=kcEl('div','sp-page');page.id='kcPage';page.dataset.sp='extra';
  $('kcPage').replaceWith(page);
  $('kcSave')?.remove();$('settingsModal').querySelector('.settings-footer .btn-ghost').hidden=false;
  _SP_TITLES.extra=view.title;_spShow('extra');
  const sheet=page.closest('.settings-sheet');
  await view.draw(page);
  if(page.isConnected)sheet.scrollTop=view.scroll||0;
}
function kcPage(title,draw){
  kcDismiss();
  if(!kcStack.length){
    const direct=!$('settingsModal')?.classList.contains('open');
    if(direct)openSettingsModal();
    kcOrigin={direct,name:_spCur,scroll:$('settingsModal').querySelector('.settings-sheet').scrollTop};
  }else kcStack[kcStack.length-1].scroll=$('settingsModal').querySelector('.settings-sheet').scrollTop;
  kcStack.push({title,draw});return kcRenderPage();
}
function kcPop(){
  if(!kcStack.length)return;
  kcStack.pop();if(kcStack.length)return kcRenderPage();
  const origin=kcOrigin;kcResetPages();
  if(origin?.direct){closeSettingsModal();return;}
  _spShow(origin?.name||'');
  $('settingsModal').querySelector('.settings-sheet').scrollTop=origin?.scroll||0;
}
function kcDismiss(){
  kcEndStickerPreview();
  const panel=$('kPanel');if(!panel)return;
  panel.remove();panel.onDismiss?.();kcResumeView();
}
function kcClose(){
  if($('kPanel'))kcDismiss();
  else if(kcStack.length)closeSettingsModal();
}
function kcLayer(title,form=false){
  kcDismiss();
  if(document.activeElement===$('messageInput'))$('messageInput').blur();
  const cover=kcEl('div',form?'modal-overlay':'autodel-sheet');
  cover.id='kPanel';cover.setAttribute('role','dialog');cover.setAttribute('aria-modal','true');
  cover.setAttribute('aria-label',title);
  const box=kcEl('div',form?'modal':'autodel-panel');
  if(!form){
    const shade=kcEl('div','autodel-backdrop');shade.onclick=kcDismiss;cover.append(shade);
  }
  box.append(kcEl('div',form?'modal-handle':'autodel-drag'),kcEl('div',form?'modal-title':'autodel-title',title));
  const body=form?box:kcEl('div','autodel-options');
  if(!form)box.append(body);
  cover.append(box);cover.onclick=e=>{if(e.target===cover)kcDismiss();};
  document.body.append(cover);
  void cover.offsetHeight;cover.classList.add('open');
  return body;
}
function kcAction(box,icon,title,fn,selected=false){
  const row=kcEl('div','autodel-opt'+(selected?' selected':''));
  row.append(typeof icon==='string'?kcRowIcon(icon,'autodel-opt-icon'):icon,kcEl('span','autodel-opt-label',title));
  if(selected)row.append(kcEl('span','autodel-opt-check','✓'));
  box.append(kcBind(row,fn));return row;
}
function kcMenu(name){
  const routes={storage:kcStorage,chats:kcPrefs,phones:kcPhones,status:kcStatus,chat:kcTools,packs:kcManagePacks,folders:kcManageFolders,scheduled:kcScheduled,calls:kcCalls,walllist:kcWallList};
  if(routes[name])return Promise.resolve(routes[name]()).catch(storageWarning);
}
window.kcMenu=kcMenu;

function kcPrefs(){
  return kcPage('Чаты',p=>{
    const read=kcSection(p,'Переписка');
    kcSwitch(read,'drafts','pencil','Сохранять черновики','Отдельный текст для каждого чата',()=>renderChatList());
    kcSwitch(read,'position','pin','Запоминать место чтения','Возвращаться к последнему открытому сообщению');
    kcOption(read,'clock','Отложенные сообщения','Просмотр и изменение времени отправки',()=>kcScheduled());
    kcOption(read,'archive','Архив','Отображение и новые сообщения',kcArchiveSettings);
    const quick=kcSection(p,'Быстрые реакции');
    kcSwitch(quick,'quick','message-circle','Реакция двойным нажатием','Дважды коснитесь сообщения',on=>{grid.hidden=!on;});
    const grid=kcEl('div','settings-accent-grid emoji-options');
    function paint(){
      grid.textContent='';
      for(const emoji of ['❤️','👍','🔥','😁','🥰','👏','😢','🐸']){
        const current=opt('emoji','❤️')===emoji;
        const item=kcEl('div','settings-accent-opt'+(current?' active':''));
        const cell=kcEl('div','settings-accent-sw emoji-pick-btn'+(current?' active':''),emoji);
        item.append(cell);item.setAttribute('aria-pressed',String(current));
        grid.append(kcBind(item,()=>{lsSet('k7.opt.emoji',emoji);paint();_vib('tick');}));
      }
    }
    grid.hidden=!opt('quick');paint();quick.append(grid);
    const stickers=kcSection(p,'Стикеры');
    kcOption(stickers,'sticker','Мои стикерпаки','Создание и редактирование наборов',kcManagePacks);
  });
}
function kcPhones(){
  return kcPage('Звонки',p=>{
    kcOption(kcSection(p),'phone','История звонков','Входящие, исходящие и пропущенные',kcCalls);
    const sound=kcSection(p,'Музыка');
    kcSwitch(sound,'pauseMusic','pause','Пауза при звонке','Приостановить плеер K-Chat',on=>{resume.hidden=resume.previousElementSibling.hidden=!on;});
    const resume=kcSwitch(sound,'resumeMusic','play','Продолжить после звонка','Возобновить воспроизведение трека');
    resume.hidden=resume.previousElementSibling.hidden=!opt('pauseMusic');
    const info=kcSection(p,'Во время разговора');
    kcSwitch(info,'muteNotice','mic','Выключенный микрофон','Уведомлять, когда собеседник отключает микрофон');
  });
}
function kcTools(){
  const pid=activePid;if(!pid)return;
  const box=kcLayer('Инструменты чата');
  kcAction(box,'calendar','Перейти к дате',kcCalendar);
  kcAction(box,'clock','Отложенные сообщения',()=>kcScheduled(pid));
  box.append(kcEl('div','autodel-divider'));
  kcAction(box,'image','Обои этого чата',()=>kcWall(pid));
  kcAction(box,'sticker','Мои стикерпаки',kcManagePacks);
}
function kcLocalDate(d){return new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,16);}
function kcCalendar(){
  const pid=activePid;if(!pid)return;
  const body=kcLayer('Перейти к дате',true),i=kcInput('date',kcLocalDate(new Date()).slice(0,10),'Дата');
  i.max=kcLocalDate(new Date()).slice(0,10);
  body.append(kcField('Дата',i),kcButton('Перейти',()=>{
    if(!i.value)return i.focus();
    if(pid===activePid)return kcByDate(i.value);
  }),kcButton('Отмена',kcDismiss,'btn btn-ghost'));
}

// На главном экране используются штатные вкладки и счётчики непрочитанного.
// Статус архива хранится в той же зашифрованной записи, что и закрепление чата.
function kcKeepArchived(pid){
  return opt('muteArchive',false)||isChatMuted(pid)||opt('keepArchived',false)||
    (opt('keepArchivedFolders',false)&&kcFolders().some(f=>f.ids.includes(pid)));
}
async function kcArchiveMove(pid,value){
  if(pid===MY_ID)return;
  const chat=(await loadChats()).find(c=>c.peerId===pid);
  if(!chat||!!chat.archived===value)return;
  await updateChat(pid,{archived:value});
  _vib('tick');
  toast(value?(opt('hideArchive')?(K.folder?'Архив доступен во вкладке «Все»':'Чат в архиве. Потяните список вниз'):'Чат в архиве'):'Чат возвращён из архива');
}
function kcArchiveSettings(){
  return kcPage('Архив',p=>{
    const main=kcSection(p);
    kcOption(main,'archive','Открыть архив','Посмотреть все чаты в архиве',async()=>{
      closeSettingsModal();
      if(activePid)await window.leaveChat();
      if(currentScreen!=='scr-home')goHome();
      return kcArchiveView(true);
    });
    kcSwitch(main,'hideArchive','eye-off','Скрывать архив','Чтобы увидеть архив, потяните список чатов вниз',()=>{
      K.revealArchive=false;renderChatList();
    });
    kcArchiveOptions(p);
  });
}
function kcArchiveView(on){
  if(on&&!K.inArchive)K.archiveOrigin={folder:K.folder,query:$('homeSearch').value,top:$('homeBody').scrollTop};
  K.inArchive=on;K.revealArchive=false;
  const origin=on?null:K.archiveOrigin;
  K.folder=origin?.folder||'';currentTab='chats';
  $('homeSearch').value=origin?.query||'';
  $('homeSearch').placeholder=on?'Поиск в архиве…':'Поиск чатов…';
  $('scr-home').classList.toggle('in-archive',on);
  $('homeHeaderTitle').textContent=on?'Архив':'K-Chat';
  $('archiveBack').hidden=$('archiveSettings').hidden=!on;
  if(!on)K.archiveOrigin=null;
  return renderChatList().then(()=>{$('homeBody').scrollTop=origin?.top||0;});
}
function kcArchiveSummary(chats,query){
  const row=$('archiveEntry'),archived=chats.filter(c=>c.archived&&c.peerId!==MY_ID);
  if(!archived.length||query||K.folder||K.inArchive)K.revealArchive=false;
  row.hidden=!archived.length||!!query||!!K.folder||K.inArchive||(!K.revealArchive&&opt('hideArchive'));
  if(row.hidden)return;
  row.querySelector('.chat-last-msg').textContent=archived.slice(0,4).map(c=>c.peerName||c.peerId).join(', ');
  const badge=row.querySelector('.chat-badge'),count=archived.filter(c=>c.marked||c.unread>0).length;
  badge.hidden=!count;badge.textContent=count>99?'99+':String(count);
}
function kcArchiveInit(){
  const home=$('scr-home'),body=$('homeBody'),hint=$('archiveHint'),row=$('archiveEntry');
  const back=kcButton('‹',()=>kcArchiveView(false),'back-btn');
  back.id='archiveBack';back.hidden=true;back.setAttribute('aria-label','Назад к чатам');
  home.querySelector('.home-title-wrap').prepend(back);
  const settings=kcButton('',kcArchiveSettings,'home-hdr-btn');
  settings.id='archiveSettings';settings.hidden=true;settings.innerHTML=kcIcon('settings');
  settings.setAttribute('aria-label','Настройки архива');
  home.querySelector('.home-header-actions').append(settings);
  row.querySelector('.chat-avatar').innerHTML=kcIcon('archive');
  kcBindListRow(row,kcArchiveMenu,()=>kcArchiveView(true));
  function canPull(){
    return !K.inArchive&&!K.folder&&!$('homeSearch').value.trim()&&row.hidden&&
      body.scrollTop<=0&&(_chatsCache||[]).some(c=>c.archived&&c.peerId!==MY_ID);
  }
  const reveal=()=>{K.revealArchive=true;body.scrollTop=0;renderChatList();_vib('tick');};
  const hide=()=>{K.revealArchive=false;row.hidden=true;};
  let drag=null,blockUntil=0;
  function begin(e,pt){
    if(drag)end(false);
    if(!pt||_ctx)return;
    blockUntil=0;
    const item=e.target.closest('.chat-item');
    const swipe=item&&(item===row?opt('hideArchive'):item.dataset.chat&&item.dataset.chat!==MY_ID);
    if(!swipe&&!canPull())return;
    drag={item,swipe,pull:canPull(),x:pt.clientX,y:pt.clientY,mode:'',ready:false};
  }
  function move(e,pt){
    const g=drag;if(!g||!pt)return;
    const x=g.x-pt.clientX,y=pt.clientY-g.y;
    if(_ctx)return end(false);
    if(!g.mode){
      if(Math.max(Math.abs(x),Math.abs(y))<=7)return;
      if(g.pull&&y>Math.abs(x)*1.3&&canPull())g.mode='pull';
      else if(g.swipe&&Math.abs(x)>Math.abs(y)*1.5&&g.item.isConnected&&(x>0||g.item!==row))
        g.mode=x>0?'swipe':'pin';
      else return end(false);
    }
    if(e.cancelable)e.preventDefault();
    if(g.mode==='pull'){
      g.ready=y>=72;
      hint.textContent=g.ready?'Отпустите, чтобы показать архив':'Потяните для вывода архива';
      hint.style.height=Math.max(0,Math.min(66,y*.68))+'px';
    }else{
      const pin=g.mode==='pin',distance=pin?-x:x;
      g.ready=distance>=80&&distance>Math.abs(y);
      g.item.dataset.swipe=pin?(g.item.classList.contains('pinned-chat')?'Открепить':'Закрепить'):
        g.item===row?'Скрыть':g.item.dataset.archived?'Вернуть':'В архив';
      g.item.classList.toggle('swipe-pin',pin);
      g.item.classList.toggle('archive-ready',g.ready);
      g.item.style.transform='translateX('+(pin?1:-1)*Math.max(0,Math.min(96,distance))+'px)';
    }
  }
  function end(apply,e){
    const g=drag;drag=null;if(!g||!g.mode)return;
    if(e?.cancelable)e.preventDefault();
    blockUntil=performance.now()+340;
    if(g.mode==='pull'){
      hint.style.height='';hint.textContent='';
      if(apply&&g.ready&&canPull())reveal();
    }else{
      const item=g.item;
      item.style.transform='';delete item.dataset.swipe;item.classList.remove('archive-ready','swipe-pin');
      if(!apply||!g.ready||!item.isConnected)return;
      if(g.mode==='pin'){
        const toggle=item.classList.contains('pinned-chat')?unpinChat:pinChat;
        _vib('tick');toggle(item.dataset.chat).catch(storageWarning);
      }else if(item===row)hide();
      else kcArchiveMove(item.dataset.chat,!item.dataset.archived).catch(storageWarning);
    }
  }
  body.addEventListener('click',e=>{
    if(performance.now()<blockUntil&&e.isTrusted){e.stopImmediatePropagation();e.preventDefault();}
  },true);
  body.addEventListener('touchstart',e=>begin(e,e.touches.length===1?e.touches[0]:null),{passive:true});
  body.addEventListener('touchmove',e=>e.touches.length===1?move(e,e.touches[0]):end(false),{passive:false});
  body.addEventListener('touchend',e=>end(true,e),{passive:false});
  body.addEventListener('touchcancel',()=>end(false),{passive:true});
  body.addEventListener('mousedown',e=>{if(e.button===0&&!e.sourceCapabilities?.firesTouchEvents)begin(e,e);});
  window.addEventListener('mousemove',e=>{if(drag&&e.buttons===1)move(e,e);});
  window.addEventListener('mouseup',e=>{if(e.button===0)end(true,e);});
  window.addEventListener('blur',()=>end(false));
  body.addEventListener('wheel',e=>{if(e.deltaY<0&&!e.ctrlKey&&canPull())reveal();},{passive:true});
  body.addEventListener('scroll',()=>{
    if(K.revealArchive&&!row.hidden&&body.scrollTop>=row.offsetHeight){
      const offset=body.scrollTop-row.offsetHeight;hide();body.scrollTop=offset;
    }
  },{passive:true});
  document.addEventListener('keydown',e=>{
    if(e.key!=='Escape'||currentScreen!=='scr-home'||document.querySelector('.modal-overlay.open,.autodel-sheet.open'))return;
    if(_ctx){closeAll();return;}
    if(K.inArchive)kcArchiveView(false);else if(K.revealArchive)hide();
  });
}

function kcFolders(){return lsGet('k7.folders',[]);}
function kcTabs(chats=_chatsCache||[]){
  const bar=$('kFolders');if(!bar)return;
  const folders=kcFolders();
  if(!folders.some(f=>f.id===K.folder))K.folder='';
  bar.hidden=K.inArchive||!folders.length;
  if(bar.hidden){bar.textContent='';bar.removeAttribute('data-tabs');return;}
  const key=JSON.stringify(folders.map(f=>[f.id,f.name]));
  if(bar.dataset.tabs!==key){
    const strip=kcEl('div','home-tabs');strip.setAttribute('role','tablist');
    for(const {id,name} of [{id:'',name:'Все'},...folders]){
      const tab=kcEl('div','home-tab');tab.dataset.folder=id;
      tab.append(kcEl('span','fw-name',name));tab.title=name;
      kcBind(tab,()=>{K.folder=id;kcTabs();return renderChatList();},'tab');
      tab.addEventListener('keydown',e=>{
        const step=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;
        if(!step)return;
        e.preventDefault();
        const options=[...strip.children];
        const next=options[(options.indexOf(tab)+step+options.length)%options.length];
        next.focus();next.click();
      });
      strip.append(tab);
    }
    bar.textContent='';bar.append(strip);bar.dataset.tabs=key;
  }
  const strip=bar.firstChild;
  [...strip.children].forEach((tab,n)=>{
    const f=folders[n-1],active=tab.dataset.folder===K.folder;
    const was=tab.classList.contains('active');
    tab.classList.toggle('active',active);tab.tabIndex=active?0:-1;tab.setAttribute('aria-selected',String(active));
    const ids=f&&new Set(f.ids);
    const count=chats.reduce((sum,c)=>sum+((!c.archived&&(!ids||ids.has(c.peerId)))?(Number(c.unread)||Number(!!c.marked)):0),0);
    let badge=tab.querySelector('.tab-badge');
    if(count){
      if(!badge){badge=kcEl('span','tab-badge');tab.append(badge);}
      badge.textContent=count>99?'99+':String(count);
    }else badge?.remove();
    if(active&&!was)requestAnimationFrame(()=>{
      if(!tab.isConnected||!tab.classList.contains('active'))return;
      const r=tab.getBoundingClientRect(),v=strip.getBoundingClientRect();
      if(r.left<v.left||r.right>v.right)strip.scrollLeft+=r.left-v.left-(v.width-r.width)/2;
    });
  });
}
function kcManageFolders(){
  return kcPage('Папки чатов',async p=>{
    const chats=await loadChats();if(!p.isConnected)return;
    const folders=kcFolders();
    kcOption(kcSection(p),'folder','Создать папку','Объедините выбранные чаты в одну вкладку',()=>kcFolder({id:uid(),name:'',ids:[]})).classList.add('sec-accent');
    if(!folders.length)return;
    const list=kcSection(p,'Мои папки');
    for(const f of folders){
      const names=chats.filter(c=>f.ids.includes(c.peerId)).map(c=>c.peerName||c.peerId);
      kcOption(list,'folder',f.name,names.length?names.slice(0,3).join(', ')+(names.length>3?' и ещё '+(names.length-3):''):'Нет чатов',()=>kcFolder(f));
    }
  });
}
function kcFolder(f){
  return kcPage(f.name?'Изменить папку':'Новая папка',async p=>{
    const name=kcInput('text',f.name,'Название папки');name.maxLength=28;
    kcSection(p,'Название','settings-card pf-card').append(name);
    const chats=await loadChats();if(!p.isConnected)return;
    const ids=new Set(f.ids.filter(id=>chats.some(c=>c.peerId===id)));
    kcPeople(kcSection(p,'Чаты'),chats,ids);
    async function save(remove){
      if(!p.isConnected)return;
      const list=kcFolders(),index=list.findIndex(x=>x.id===f.id);
      if(remove){if(index>=0)list.splice(index,1);}
      else{
        const label=name.value.trim();
        if(!label){toast('Введите название папки');return name.focus();}
        if(list.some(x=>x.id!==f.id&&x.name.toLowerCase()===label.toLowerCase()))return toast('Такая папка уже есть');
        const value={id:f.id,name:label,ids:[...ids]};
        if(index<0)list.push(value);else list[index]=value;
      }
      lsSet('k7.folders',list);
      if(remove&&K.folder===f.id)K.folder='';
      if(!remove&&index<0)K.folder=f.id;
      kcTabs();await renderChatList();if(p.isConnected)await kcPop();
    }
    if(f.name)kcDanger(p,'Удалить папку','Чаты останутся в общем списке',()=>kcConfirm('Удалить папку?','Переписка сохранится.','Удалить',()=>save(true)));
    kcSaveButton(p,f.name?'Сохранить':'Создать папку',()=>save(false));
  });
}
function kcCompose(){
  const pid=activePid,i=$('messageInput');if(!pid)return;
  const a=i.selectionStart,b=i.selectionEnd,original=i.value,part=original.slice(a,b);
  const box=kcLayer('Форматирование');
  const choices=[['Жирный','*','b','B'],['Курсив','_','i','I'],['Зачёркнутый','~','s','S'],['Код','`','code','‹›'],['Спойлер','||']];
  for(const [label,mark,tag,symbol] of choices){
    const n=mark.length;
    const inner=part.length>=n*2&&part.startsWith(mark)&&part.endsWith(mark);
    const outer=a>=n&&original.slice(a-n,a)===mark&&original.slice(b,b+n)===mark;
    const icon=kcEl('span','autodel-opt-icon');if(tag)icon.append(kcEl(tag,'',symbol));else icon.innerHTML=kcIcon('lock-keyhole');
    const item=kcAction(box,icon,label,()=>{
      kcDismiss();
      if(activePid!==pid||i.value!==original)return;
      const left=outer&&!inner?a-n:a,right=outer&&!inner?b+n:b;
      const next=inner?part.slice(n,-n):outer?part:mark+part+mark;
      i.setRangeText(next,left,right,'end');
      const pad=inner||outer?0:n;
      i.focus();i.setSelectionRange(left+pad,left+next.length-pad);i.dispatchEvent(new Event('input',{bubbles:true}));
    },inner||outer);
    item.dataset.mark=mark;item.setAttribute('aria-pressed',String(inner||outer));
  }
  if(!editId){
    box.append(kcEl('div','autodel-divider'));
    if(!pendingFiles.length)kcAction(box,'clock','Отправить позже',()=>kcScheduleForm(pid));
    kcAction(box,'calendar','Отложенные сообщения',()=>kcScheduled(pid));
  }
}
function kcSerialize(fn){
  const work=(K.scheduleTail||Promise.resolve()).then(fn);
  K.scheduleTail=work.catch(()=>{});return work;
}
async function kcSetSchedule(next){
  await _metaPut('k7.schedule',next);K.scheduled=next;kcArm();
}
function kcArm(){
  clearTimeout(K.alarm);
  const next=K.scheduled.filter(j=>!j.error).sort((a,b)=>a.at-b.at)[0];
  if(next)K.alarm=setTimeout(kcDue,Math.min(3600000,Math.max(500,next.at-Date.now())));
}
function kcScheduleForm(pid,job){
  if(!job&&(pid!==activePid||pendingFiles.length||editId))return toast('Можно запланировать только текст','warn');
  const panel=kcLayer(job?'Изменить сообщение':'Отправить позже',true);
  const original=$('messageInput').value,quote=job?job.quote:replyTo;
  const body=kcInput('textarea',job?job.text:original,'Сообщение');body.rows=3;
  const at=new Date(job?.at||Date.now()+3600000);
  const date=kcInput('date',kcLocalDate(at).slice(0,10),'Дата'),time=kcInput('time',kcLocalDate(at).slice(11),'Время');
  date.min=kcLocalDate(new Date()).slice(0,10);
  const fields=kcEl('div','gl-row');fields.append(kcField('Дата',date),kcField('Время',time));
  const name=(_chatsCache||[]).find(c=>c.peerId===pid)?.peerName||pid;
  panel.append(kcField(name,body),fields,kcEl('div','group-modal-hint','По местному времени. Если K-Chat закрыт, сообщение отправится при следующем запуске. Без сети оно останется в очереди.'));
  panel.append(kcButton(job?'Сохранить':'Запланировать',async()=>{
    const at=+new Date(date.value+'T'+time.value),text=body.value.trim();
    if(!text){body.focus();return toast('Введите сообщение');}
    if(!(at>Date.now()))return toast('Укажите будущее время','warn');
    if(!job&&activePid!==pid)return kcDismiss();
    await kcSerialize(async()=>{
      if(job&&!K.scheduled.some(x=>x.id===job.id))throw Error('already sent');
      await kcSetSchedule([...K.scheduled.filter(j=>j.id!==job?.id),{id:job?.id||uid(),pid,at,text,quote}]);
    });
    if(!job&&pid===activePid&&$('messageInput').value===original){
      $('messageInput').value='';$('messageInput').style.height='';kcDraft(pid);if(replyTo===quote)cancelReply();
    }
    if(panel.isConnected)kcDismiss();kcRefreshJobs();toast('Сообщение запланировано');
  }),kcButton('Отмена',kcDismiss,'btn btn-ghost'));
}
function kcRefreshJobs(){
  if($('kcPage')?.dataset.jobs==='1'&&_spCur==='extra')return kcRenderPage().catch(storageWarning);
}
function kcScheduled(filter){
  if(typeof filter!=='string')filter=null;
  return kcPage('Отложенные сообщения',async p=>{
    p.dataset.jobs='1';
    const chats=await loadChats();if(!p.isConnected)return;
    const list=K.scheduled.filter(j=>!filter||j.pid===filter).sort((a,b)=>a.at-b.at);
    if(filter)kcOption(kcSection(p),'pencil','Новое сообщение',chats.find(c=>c.peerId===filter)?.peerName||filter,()=>kcScheduleForm(filter)).classList.add('sec-accent');
    if(!list.length)kcOption(kcSection(p),'clock','Нет отложенных сообщений','В чате нажмите Aa или удерживайте кнопку отправки');
    let date,card;
    for(const j of list){
      const d=new Date(j.at),day=d.toLocaleDateString('ru',{day:'numeric',month:'long',year:'numeric'});
      if(day!==date){date=day;card=kcSection(p,date);}
      const who=chats.find(c=>c.peerId===j.pid)?.peerName||j.pid;
      const title=who+' · '+d.toLocaleTimeString('ru',{hour:'2-digit',minute:'2-digit'});
      const row=kcOption(card,j.error?'alert-triangle':'clock',title,(j.error?'Не отправлено · ':'')+kcPreview(j.text),()=>{
        const box=kcLayer(title);
        kcAction(box,'send-horizontal','Отправить сейчас',async()=>{await kcDue(j.id);kcDismiss();await kcRefreshJobs();});
        kcAction(box,'pencil','Изменить',()=>kcScheduleForm(j.pid,j));
        box.append(kcEl('div','autodel-divider'));
        kcAction(box,'trash-2','Отменить отправку',()=>kcConfirm('Отменить отправку?','Сообщение будет удалено из расписания.','Удалить',async()=>{
          await kcSerialize(()=>kcSetSchedule(K.scheduled.filter(x=>x.id!==j.id)));
          kcDismiss();await kcRefreshJobs();
        })).classList.add('danger');
      });
      row.dataset.job=j.id;
    }
  });
}
function kcDue(force){
  if(!K.ready||(!force&&!K.scheduled.length)||K.queueLocked||_wsReplaced)return;
  return kcSerialize(async()=>{
    for(const job of K.scheduled.slice()){
      if(force?job.id!==force:job.at>Date.now()||job.error)continue;
      try{
        const {pid,text,quote,id}=job;
        if(!(await loadChats()).some(c=>c.peerId===pid)||isContactBlocked(pid))throw Error('chat unavailable');
        const prev=await kcOne(pid,id);
        if(!prev||(!pid.startsWith('group:')&&pid!==MY_ID&&prev._pending&&!_outboxLoad().some(x=>x.msgId===id))){
          if(!pid.startsWith('group:')&&pid!==MY_ID&&!await getKey(pid))throw Error('key unavailable');
          if(!await sendSingleMsg(text,null,null,pid,quote,id))throw Error('not queued');
        }
        await kcSetSchedule(K.scheduled.filter(x=>x.id!==id));
      }catch(e){
        await kcSetSchedule(K.scheduled.map(x=>x.id===job.id?{...x,error:true}:x));
        toast('Проверьте отложенные сообщения','warn');
      }
    }
    kcArm();kcRefreshJobs();
  }).catch(storageWarning);
}
async function kcForget(pid){
  lsDel('k7.draft.'+pid);lsDel('k7.position.'+pid);
  if(K.draftPid===pid)K.draftPid='';
  await kcSerialize(()=>kcSetSchedule(K.scheduled.filter(j=>j.pid!==pid)));
  await _metaPut('k7.wall.'+pid,null);
}

// Настройки изображений. Растровые файлы приводятся к единому размеру.
function kcPicture(v){
  return typeof v==='string'&&v.length<=900000&&/^data:image\/(?:png|webp|jpeg);base64,[A-Za-z0-9+/]+=*$/.test(v);
}
function kcValidSticker(v){return kcPicture(v)?v:typeof v==='string'?v.slice(0,40):'';}
async function kcResize(file,max,transparent){
  if(!file||!/^image\/(png|jpeg|webp|gif)$/i.test(file.type)||file.size>20*1024*1024)throw Error('image type or size');
  const img=new Image(),url=URL.createObjectURL(file);
  try{
    await new Promise((ok,no)=>{img.onload=ok;img.onerror=no;img.src=url;});
    const scale=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight));
    const canvas=kcEl('canvas');canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));
    canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);
    return canvas.toDataURL(transparent?'image/webp':'image/jpeg',.84);
  }finally{URL.revokeObjectURL(url);}
}
function kcFiles(multiple,fn){
  const i=kcInput('file');i.accept='image/png,image/webp,image/jpeg,image/gif';i.multiple=multiple;i.hidden=true;
  i.onchange=async()=>{
    if(!i.files.length)return;i.disabled=true;
    try{await fn([...i.files]);}catch(e){toast('Проверьте формат, размер изображения и свободное место','err');}
    finally{i.disabled=false;i.value='';}
  };return i;
}
const kcColors=['linear-gradient(135deg,#102d28,#10171d)','linear-gradient(150deg,#372445,#101322)','linear-gradient(125deg,#18334d,#0c1323)','linear-gradient(45deg,#472424,#191419)','linear-gradient(160deg,#332c19,#151a16)'];
function kcWallCss(v){
  if(typeof v==='string'&&v.startsWith('theme:')){
    const t=THEMES.find(x=>x.id===v.slice(6));
    return t?'linear-gradient(135deg,'+hexToRgba(t.g,.45)+','+hexToRgba(t.g,.28)+')':'';
  }
  if(typeof v==='number')return kcColors[v]||'';
  if(typeof v==='string'&&/^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(v))return 'linear-gradient(#0005,#0005),url("'+v+'")';
  return '';
}
async function kcWallpaper(pid){
  const token=++K.wallToken,a=$('messagesArea');a.style.backgroundImage='';
  const v=await _metaGet('k7.wall.'+pid).catch(()=>null);
  if(activePid===pid&&token===K.wallToken)a.style.backgroundImage=kcWallCss(v);
}
function kcWallList(){
  return kcPage('Обои чатов',async p=>{
    const chats=await loadChats();if(!p.isConnected)return;
    const card=kcSection(p,'Выберите чат');
    if(!chats.length)kcOption(card,'message-circle','Нет чатов','Здесь можно будет выбрать обои для каждого чата');
    for(const c of chats)kcOption(card,kcAvatar(c),c.peerName||c.peerId,'',()=>kcWall(c.peerId));
  });
}
// Фон рисуется в пределах области сообщений, без шапки и строки ввода.
function kcWallRatio(){
  const area=$('messagesArea');
  const w=area.clientWidth||$('scr-chat').clientWidth||innerWidth;
  const h=area.clientHeight||Math.max(1,innerHeight-$('chatInputBar').offsetHeight-$('scr-chat').querySelector('.chat-header').offsetHeight);
  return w/h;
}
function kcWall(pid){
  return kcPage('Обои чата',async p=>{
    let v=await _metaGet('k7.wall.'+pid),loading=false,source=null,frame=null;
    if(!p.isConnected)return;
    const name=(_chatsCache||[]).find(c=>c.peerId===pid)?.peerName||pid;
    const preview=kcSection(p,name);preview.classList.add('wall-preview');
    for(const [type,text] of [['recv','Привет!'],['sent','Как дела?']]){
      const row=kcEl('div','msg-row '+type),bubble=kcEl('div','bubble '+type);
      bubble.append(kcEl('div','bubble-text',text));row.append(bubble);preview.append(row);
    }
    const grid=kcEl('div','settings-accent-grid');
    function draw(value){
      v=value;preview.style.backgroundImage=kcWallCss(v);
      const photo=typeof v==='string'&&v.startsWith('data:image/jpeg;')&&!!preview.style.backgroundImage;
      preview.classList.toggle('kc-wall-photo',photo);
      preview.style.setProperty('--wall-ratio',String(kcWallRatio()));
      edit.hidden=!photo;
      edit.previousElementSibling.hidden=!photo;
      if(!photo){source=null;frame=null;}
      [...grid.children].forEach((item,n)=>{
        const active=v==='theme:'+THEMES[n].id;
        item.classList.toggle('active',active);item.firstChild.classList.toggle('active',active);
        item.setAttribute('aria-pressed',String(active));
        item.firstChild.textContent='';
        if(active)item.firstChild.append(kcEl('span','settings-accent-sw-check','✓'));
      });
    }
    for(const theme of THEMES){
      const item=kcEl('div','settings-accent-opt'),sw=kcEl('div','settings-accent-sw');
      sw.style.background=theme.grad;item.append(sw,kcEl('span','settings-accent-lbl',theme.label));
      grid.append(kcBind(item,()=>draw('theme:'+theme.id)));
    }
    const card=kcSection(p);
    kcSection(p,'Цвет').append(grid);
    async function crop(input,state){
      if(loading||!p.isConnected)return;
      loading=true;
      try{
        const result=await kcCrop(input,p,0,1,{state});
        if(result&&p.isConnected){
          // До применения можно уточнить кадр по исходному фото без повторного сжатия.
          source=input;frame=result.state;draw(result.jpeg);
          const sheet=p.closest('.settings-sheet');if(sheet)sheet.scrollTop=0;
        }
      }finally{loading=false;}
    }
    const picker=kcFiles(false,files=>crop(files[0],null));
    p.append(picker);
    kcOption(card,'image','Выбрать фото','Обои видны только вам',()=>picker.click());
    const edit=kcOption(card,'pencil','Изменить кадр','',()=>crop(source||v,frame));
    kcOption(card,'refresh-cw','Вернуть стандартные обои','',()=>draw(null));
    draw(v);
    kcSaveButton(p,'Применить',async()=>{
      if(loading)return toast('Дождитесь загрузки фото');
      await _metaPut('k7.wall.'+pid,v);
      if(pid===activePid)await kcWallpaper(pid);
      if(p.isConnected)await kcPop();
    });
  });
}
const kcFallback=[{id:'recent',name:'Недавние',icon:'◷',stickers:[]},{id:'base',name:'Эмоции',icon:'😊',stickers:['😀','😊','🥰','🥲','🙃','🐸','😎','💚','👏','🤝','🤗','✨']}];
// Оригинальный каталог нужен для открытия сообщений и повторного добавления наборов.
function kcCatalog(){return typeof STICKER_PACKS!=='undefined'?STICKER_PACKS:kcFallback;}
function kcVisibleBuiltins(){
  return kcCatalog().filter(p=>p.id==='recent'||!K.hiddenPacks.has(p.id));
}
function kcAvailableStickers(items){
  if(!K.hiddenPacks.size)return items;
  const visible=new Set(kcVisibleBuiltins().filter(p=>p.id!=='recent').flatMap(p=>p.stickers));
  return items.filter(v=>visible.has(v));
}
function kcRecent(){return kcAvailableStickers(typeof getRecentStickers==='function'?getRecentStickers():[]);}
function kcRecentAdd(v){if(!kcPicture(v)&&typeof addRecentSticker==='function')addRecentSticker(v);}
function kcPacks(){return [...kcVisibleBuiltins(),...K.packs];}
function kcStickerSearch(q){
  const base=typeof searchStickers==='function'?kcAvailableStickers(searchStickers(q)):[];
  return base.concat(K.packs.filter(p=>p.name.toLowerCase().includes(q)).flatMap(p=>p.stickers));
}
// У избранных стикеров собственная вкладка. История чатов от неё не зависит.
const KC_STAR_TAB=-1,KC_STARS='k7.stickerFavorites';
const kcStarSetKey=id=>'k7.starSet.'+id;
function kcSameStar(a,b){
  return a.hash||b.hash?a.hash===b.hash&&a.slot===b.slot:a.pic===b.pic&&a.builtin===b.builtin;
}
async function kcStarChoice(pic,source){
  if(source?.star)return {entry:source.star};
  const snapshot=source?.snapshot||(source?.local?await kcLocalSet(source.local):null);
  if(!snapshot)return {entry:{pic,builtin:source?.builtin?.id}};
  const slot=source.slot;
  return {entry:{pic:snapshot.data.stickers[slot],hash:snapshot.id,slot},snapshot};
}
async function kcReadStars(){
  const items=await _metaGet(KC_STARS);
  return Array.isArray(items)?items:[];
}
async function kcStarSource(entry){
  if(!entry.hash)return {builtin:kcBuiltin(entry.pic,entry.builtin)};
  const data=await _metaGet(kcStarSetKey(entry.hash));
  if(!data||data.stickers[entry.slot]!==entry.pic)throw Error('sticker set missing');
  return {snapshot:{id:entry.hash,data},slot:entry.slot};
}
// Одну копию каждой версии набора разделяют все её избранные стикеры.
// Индекс и набор записываются вместе. При ошибке остаётся прежняя версия.
async function kcSaveStars(entries,add,drop){
  const index=await _vSealJson(entries,'meta:'+KC_STARS);
  const key=add&&kcStarSetKey(add.id);
  const pack=add&&await _vSealJson(add.data,'meta:'+key);
  if(!index||(add&&!pack))throw Error('vault unavailable');
  const db=await openMessagesDB();
  await new Promise((ok,no)=>{
    const tx=db.transaction('meta','readwrite'),store=tx.objectStore('meta');
    tx.oncomplete=()=>ok();
    tx.onabort=()=>no(tx.error||Error('star transaction aborted'));
    try{
      store.put(index,KC_STARS);
      if(add)store.put(pack,key);
      if(drop)store.delete(kcStarSetKey(drop));
    }catch(err){tx.abort();no(err);}
  });
}
function kcSetStar(choice,remove){
  return withChatLock(KC_STARS,async()=>{
    const {entry,snapshot}=choice;
    const before=await kcReadStars(),has=before.some(x=>kcSameStar(entry,x));
    if(has!==remove){K.stars=before;return;}
    const next=remove?before.filter(x=>!kcSameStar(entry,x)):[entry,...before];
    const add=!remove&&entry.hash&&!before.some(x=>x.hash===entry.hash);
    const drop=remove&&entry.hash&&!next.some(x=>x.hash===entry.hash);
    if(add&&!snapshot)throw Error('sticker changed');
    await kcSaveStars(next,add?snapshot:null,drop?entry.hash:null);
    K.stars=next;
  });
}
function kcRefreshStars(){
  if(stickerActivePack===KC_STAR_TAB&&!K.stars.length)stickerActivePack=kcRecent().length?0:1;
  const grid=$('stickerGrid'),showStars=grid.dataset.starred==='1';
  renderStickerTabs();
  if(showStars)renderStickerGrid(stickerActivePack,'');
  const tab=$('stickerTabScroll')?.querySelector('[data-favorites]');
  if(tab&&$('stickerPanel').classList.contains('open'))tab.scrollIntoView({block:'nearest',inline:'nearest'});
}

// Пока палец на сетке, его можно перемещать между стикерами.
// После отпускания меню принимает только новое нажатие.
const kcCellValues=new WeakMap(),kcCellSources=new WeakMap();
let kcHold=null,kcIgnoreClickUntil=0;
function kcEndStickerPreview(cancel=false){
  const h=kcHold;if(!h)return;
  kcHold=null;clearTimeout(h.timer);
  h.scroll?.removeEventListener('scroll',kcCancelStickerHold);
  if(h.layer||cancel)kcIgnoreClickUntil=performance.now()+550;
  h.cell.classList.remove('kc-peek-active');
  h.layer?.remove();
  if(h.keyboard&&h.cell.isConnected&&!document.hidden)h.cell.focus({preventScroll:true});
}
function kcCancelStickerHold(){kcEndStickerPreview(true);}
function kcFitStickerPreview(){
  const h=kcHold;if(!h?.layer)return;
  const view=window.visualViewport;
  const w=view?.width||innerWidth,vh=view?.height||innerHeight;
  const side=vh<460&&w>490;
  const size=side?Math.min(260,vh*.72,w*.4):Math.min(292,w*.68,vh*.46,Math.max(64,vh-150));
  h.layer.style.setProperty('--peek-size',size+'px');
  h.layer.style.setProperty('--peek-h',vh+'px');
  h.layer.style.setProperty('--peek-top',(view?.offsetTop||0)+'px');
  h.layer.classList.toggle('kc-peek-side',side);
}
function kcPeekButton(icon,label,action){
  const b=kcButton('',action,'ctx-item');
  const i=kcEl('span');i.innerHTML=kcIcon(icon);i.setAttribute('aria-hidden','true');
  b.append(i,kcEl('span','',label));return b;
}
async function kcPeekFavorite(h){
  if(kcHold!==h||h.kind!=='menu'||h.busy||!h.choice)return;
  h.busy=true;h.send.disabled=h.favorite.disabled=true;
  const remove=h.remove;
  try{
    await kcSetStar(h.choice,remove);
    if(kcHold===h)kcEndStickerPreview();
    kcRefreshStars();toast(remove?'Стикер убран из избранного':'Стикер добавлен в избранное');
  }catch(err){
    h.busy=false;h.send.disabled=h.favorite.disabled=false;storageWarning();
  }
}
async function kcPeekSend(h){
  if(kcHold!==h||h.kind!=='menu'||h.busy)return;
  const source=kcCellSources.get(h.cell),pic=kcCellValues.get(h.cell);
  if(!h.target)return kcChooseStickerChat(h,pic,source);
  if(h.target!==activePid||currentScreen!=='scr-chat')return kcEndStickerPreview();
  if(isContactBlocked(h.target))return toast('Контакт заблокирован','warn');
  h.busy=true;
  const inSet=h.grid.closest('.kc-set');
  kcEndStickerPreview();
  if(inSet&&inSet.isConnected)kcDismiss();
  await sendSticker(pic,source,h.target);
}
// Настройки могут быть открыты с главного экрана. Для отправки из редактора
// чат выбирается явно, черновик набора при этом остаётся на месте.
async function kcChooseStickerChat(h,pic,source){
  if(h.chooser)return;
  const chats=(await loadChats()).filter(c=>!isContactBlocked(c.peerId));
  if(kcHold!==h||h.busy)return;
  if(!chats.length)return toast('Нет доступных чатов');
  const page=kcEl('div','modal-overlay page open'),box=kcEl('div','modal');
  h.chooser=page;
  const top=kcEl('div','profile-topbar');
  const back=kcButton('‹',()=>kcPeekBack(h),'back-btn');
  top.append(back,kcEl('div','bar-title','Отправить стикер'));box.append(top);
  const set=source?.local||source?.snapshot?.data;
  if(set)box.append(kcEl('div','group-modal-hint',set.stickers.length>1?'Вместе со стикером отправится набор «'+set.name+'».':'Отправится только этот стикер.'));
  let selected=null;
  const send=kcButton('Отправить',async()=>{
    if(kcHold!==h||h.busy||!selected)return;
    h.busy=true;
    const target=selected.dataset.pid;
    kcEndStickerPreview();
    const sent=await sendSticker(pic,source,target,null);
    if(sent&&(wsUp||target===MY_ID))toast('Стикер добавлен в чат');
  },'btn fw-send');
  send.hidden=true;
  for(const c of chats){
    const row=kcButton('',()=>{
      selected?.classList.remove('sel');selected=row;row.classList.add('sel');send.hidden=false;
    },'fw-row');
    row.dataset.pid=c.peerId;
    const av=kcEl('span','gm-av');av.innerHTML=avatarMarkup(c.avatar||'👤');
    row.append(av,kcEl('span','fw-name',c.peerName||c.peerId),kcEl('i'));box.append(row);
  }
  box.append(send);page.append(box);h.layer.append(page);if(h.keyboard)back.focus({preventScroll:true});
}
function kcPeekBack(h){
  if(h.chooser){h.chooser.remove();h.chooser=null;if(h.keyboard)h.send.focus({preventScroll:true});}
  else kcCancelStickerHold();
}
function kcShowStickerPreview(h,cell){
  if(kcHold!==h)return;
  h.near=[];
  for(const next of [cell.previousElementSibling,cell.nextElementSibling]){
    const src=kcCellValues.get(next);
    if(src&&kcPicture(src)){const img=new Image();img.src=src;img.decode?.().catch(()=>{});h.near.push(img);}
  }
  if(!cell.isConnected||!cell.getClientRects().length)return kcCancelStickerHold();
  if(!h.layer){
    h.layer=kcEl('div','autodel-backdrop');h.layer.id='kcStickerPeek';
    h.layer.setAttribute('role','dialog');h.layer.setAttribute('aria-modal','true');
    h.layer.setAttribute('aria-label','Предпросмотр стикера');
    h.stage=kcEl('div','kc-peek-stage');
    h.menu=kcEl('div','ctx-menu');
    h.send=kcPeekButton('send-horizontal','Отправить',()=>kcPeekSend(h));
    h.favorite=kcPeekButton('star','В избранное',()=>kcPeekFavorite(h));
    h.menu.append(h.send,h.favorite);h.layer.append(h.stage,h.menu);
    h.layer.oncontextmenu=e=>e.preventDefault();
    h.layer.onclick=e=>{
      e.stopPropagation();
      if(h.kind==='menu'&&e.target===h.layer)kcPeekBack(h);
    };
    document.body.append(h.layer);kcFitStickerPreview();_vib('tick');
  }
  h.cell.classList.remove('kc-peek-active');
  h.cell=cell;cell.classList.add('kc-peek-active');
  const pic=kcCellValues.get(cell),source=kcCellSources.get(cell);
  h.stage.textContent='';
  const art=kcEl('div','kc-sticker-art');h.stage.append(art);kcSticker(art,pic);
  const img=art.querySelector('img');if(img)img.loading='eager';
  const ticket=++h.revision;
  h.choice=null;h.favorite.disabled=true;
  h.favorite.lastChild.textContent='В избранное';
  kcStarChoice(pic,source).then(choice=>{
    if(kcHold!==h||h.revision!==ticket)return;
    h.choice=choice;h.remove=K.stars.some(x=>kcSameStar(x,choice.entry));
    h.favorite.lastChild.textContent=h.remove?'Убрать из избранного':'В избранное';
    h.favorite.classList.toggle('kc-favorited',h.remove);
    h.favorite.disabled=h.busy;
  }).catch(()=>{if(kcHold===h&&h.revision===ticket)toast('Не удалось открыть стикер','err');});
}
function kcReleaseStickerHold(){
  const h=kcHold;if(!h||h.kind==='menu')return;
  if(!h.layer)return kcEndStickerPreview();
  h.scroll?.removeEventListener('scroll',kcCancelStickerHold);
  h.kind='menu';h.layer.classList.add('kc-peek-open');
  if(document.activeElement===$('stickerSearch'))$('stickerSearch').blur();
  if(h.keyboard)h.send.focus({preventScroll:true});
}
function kcBeginStickerHold(cell,point,kind,id){
  if(kcHold?.kind==='menu')return;
  kcCancelStickerHold();kcIgnoreClickUntil=0;
  const grid=cell.closest('.sticker-grid');if(!grid)return;
  const chat=currentScreen==='scr-chat'&&activePid&&!grid.closest('#kcPage')&&!kcStack.length;
  const h=kcHold={cell,grid,kind,id,x:point.clientX,y:point.clientY,scroll:grid.closest('.sticker-grid-wrap'),
    keyboard:kind==='key',target:chat?activePid:null,revision:0,busy:false};
  h.scroll?.addEventListener('scroll',kcCancelStickerHold,{passive:true});
  h.timer=setTimeout(()=>kcShowStickerPreview(h,cell),300);
}
function kcMoveStickerHold(point){
  const h=kcHold;if(!h||h.kind==='menu')return;
  const {clientX:x,clientY:y}=point;
  if(!h.layer){
    if(Math.hypot(x-h.x,y-h.y)>9)kcCancelStickerHold();
    return;
  }
  const cell=document.elementFromPoint(x,y)?.closest('.sticker-cell');
  if(cell&&cell!==h.cell&&kcCellValues.has(cell)&&cell.closest('.sticker-grid')===h.grid)kcShowStickerPreview(h,cell);
}
function kcTouchSticker(e){
  if(e.type==='touchstart'){
    if(e.touches.length!==1)return kcCancelStickerHold();
    const t=e.touches[0];kcBeginStickerHold(e.currentTarget,t,'touch',t.identifier);return;
  }
  if(kcHold?.kind!=='touch')return;
  if(e.type==='touchcancel')return kcCancelStickerHold();
  if(kcHold.layer&&e.cancelable)e.preventDefault();
  if(e.type==='touchend')return kcReleaseStickerHold();
  const t=e.touches[0];
  if(e.touches.length!==1||t.identifier!==kcHold.id)return kcCancelStickerHold();
  kcMoveStickerHold(t);
}
function kcPreviewCell(cell,v,source){
  kcCellValues.set(cell,v);kcCellSources.set(cell,source);
  cell.tabIndex=0;
  cell.oncontextmenu=e=>{
    e.preventDefault();
    if(kcHold||e.button!==2)return;
    kcBeginStickerHold(cell,e,'pointer',e.pointerId);
    const h=kcHold;if(h){clearTimeout(h.timer);kcShowStickerPreview(h,cell);kcReleaseStickerHold();}
  };
  cell.ondragstart=e=>e.preventDefault();
  cell.addEventListener('touchstart',kcTouchSticker,{passive:true});
  cell.addEventListener('touchmove',kcTouchSticker,{passive:false});
  cell.addEventListener('touchend',kcTouchSticker,{passive:false});
  cell.addEventListener('touchcancel',kcTouchSticker,{passive:true});
}
function kcInitStickerPreview(){
  const current=e=>kcHold?.kind==='pointer'&&kcHold.id===e.pointerId;
  document.addEventListener('pointerdown',e=>{
    if(kcHold?.kind==='menu'){
      kcHold.pressed=kcHold.layer.contains(e.target)?e.target:null;
      return;
    }
    if(e.isPrimary===false&&e.pointerType==='touch'&&kcHold){kcCancelStickerHold();return;}
    kcCancelStickerHold();kcIgnoreClickUntil=0;
    const cell=e.target.closest?.('.sticker-cell');
    if(e.button===0&&cell&&kcCellValues.has(cell))kcBeginStickerHold(cell,e,'pointer',e.pointerId);
  },true);
  document.addEventListener('pointermove',e=>{if(current(e))kcMoveStickerHold(e);},true);
  document.addEventListener('pointerup',e=>{if(current(e))kcReleaseStickerHold();},true);
  document.addEventListener('pointercancel',e=>{if(current(e))kcCancelStickerHold();},true);
  document.addEventListener('click',e=>{
    const h=kcHold;
    // После удержания некоторые браузеры посылают click уже по кнопке под пальцем.
    const stray=h?.layer?.contains(e.target)&&(e.detail>0||e.pointerType==='touch'||e.sourceCapabilities?.firesTouchEvents)&&!h.pressed;
    if(stray||((h?.layer||performance.now()<kcIgnoreClickUntil)&&e.target.closest?.('.sticker-grid'))){
      e.preventDefault();e.stopImmediatePropagation();
    }
    if(h)h.pressed=null;
  },true);
  document.addEventListener('keydown',e=>{
    const h=kcHold;
    if(h&&e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();kcPeekBack(h);return;}
    if(h?.kind==='menu'){
      if(e.key==='Tab'){
        const list=[...(h.chooser||h.menu).querySelectorAll('button:not([disabled]):not([hidden])')];
        const i=list.indexOf(document.activeElement);
        e.preventDefault();list[(i+(e.shiftKey?-1:1)+list.length)%list.length]?.focus();
      }else if(!h.layer.contains(e.target)&&(e.key==='Enter'||e.key===' ')){
        e.preventDefault();e.stopImmediatePropagation();
      }
      return;
    }
    const cell=e.target.closest?.('.sticker-cell');if(!cell||!kcCellValues.has(cell))return;
    kcIgnoreClickUntil=0;
    if(e.key!==' ')return;
    e.preventDefault();e.stopImmediatePropagation();
    if(!e.repeat){kcBeginStickerHold(cell,e,'key',0);if(kcHold){clearTimeout(kcHold.timer);kcShowStickerPreview(kcHold,cell);}}
  },true);
  document.addEventListener('keyup',e=>{if(kcHold?.kind==='key'&&e.key===' '){e.preventDefault();kcReleaseStickerHold();}},true);
  document.addEventListener('focusout',e=>{if(kcHold?.kind==='key'&&e.target===kcHold.cell)kcCancelStickerHold();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)kcCancelStickerHold();});
  window.addEventListener('blur',kcCancelStickerHold);
  window.addEventListener('pagehide',kcCancelStickerHold);
  window.addEventListener('resize',kcFitStickerPreview);
  window.visualViewport?.addEventListener('resize',kcFitStickerPreview);
  window.visualViewport?.addEventListener('scroll',kcFitStickerPreview);
}

function kcSticker(el,v,source,full=false){
  if(el.classList.contains('sticker-cell'))kcPreviewCell(el,v,source);
  if(kcPicture(v)){
    const img=kcEl('img','sticker-fallback-img kSticker');img.alt='Стикер';img.decoding='async';el.append(img);
    if(full||!el.classList.contains('sticker-cell'))img.src=v;
    else kcObserve(img,async()=>{
      try{
        const hash=await kcSetHash({name:'mini',stickers:[v]});
        const blob=await kcMini('sticker:'+hash,'','sticker',()=>v);
        if(blob)return kcMiniImg(img,blob);
      }catch(_){}
      img.src=v;
    });
  }else if(typeof renderStickerVisual==='function')renderStickerVisual(el,v);else el.textContent=v;
}
// Редактор статического стикера. Координаты жестов задаются в пикселях результата.
const KC_SIDE=384,KC_PIC_LIMIT=64000;
function kcSquare(ctx,n){
  const r=n/16;
  ctx.beginPath();ctx.moveTo(r,0);
  ctx.arcTo(n,0,n,n,r);ctx.arcTo(n,n,0,n,r);
  ctx.arcTo(0,n,0,0,r);ctx.arcTo(0,0,n,0,r);ctx.closePath();ctx.clip();
}
function kcEncodeSquare(source){
  // Даже набор из 60 снимков должен помещаться в одно сообщение с запасом на шифрование.
  for(const side of [384,320,256,192,144,96]){
    const out=kcEl('canvas');out.width=out.height=side;
    const ctx=out.getContext('2d');ctx.imageSmoothingQuality='high';kcSquare(ctx,side);
    ctx.drawImage(source,0,0,side,side);
    for(const quality of [.87,.77,.65,.52]){
      const data=out.toDataURL('image/webp',quality);
      if(kcPicture(data)&&data.length<=KC_PIC_LIMIT)return data;
      if(!data.startsWith('data:image/webp;'))break;
    }
  }
  throw Error('sticker encoding');
}
async function kcLoadPhoto(src){
  const img=new Image();
  await new Promise((ok,no)=>{img.onload=ok;img.onerror=()=>no(Error('image'));img.src=src;});
  if(!img.naturalWidth||!img.naturalHeight)throw Error('image size');
  return img;
}
async function kcCrop(...args){const crop=await kcFeature('crop');return crop({$,kcLayer,kcLoadPhoto,kcDismiss,kcEl,kcInput,kcButton,kcWallRatio,kcAvatarJpeg,kcEncodeSquare,KC_SIDE},...args);}
// Снимок набора относится к сообщению. Ключ и содержимое вычисляются на этом устройстве.
// В архиве чата хранится одна зашифрованная копия каждой версии, даже при повторах.
const kcSetCache=new WeakMap();
const kcSetKey=(pid,id)=>'stickerSet7:'+encodeURIComponent(String(pid).replace(/^group:/,''))+':'+id;
const kcSetRange=pid=>IDBKeyRange.bound(kcSetKey(pid,''),kcSetKey(pid,'g'));
async function kcSetHash(set){
  const bytes=await crypto.subtle.digest('SHA-256',ENC.encode(JSON.stringify([set.name,set.stickers])));
  return Array.from(new Uint8Array(bytes),v=>v.toString(16).padStart(2,'0')).join('');
}
function kcSetImage(src){
  if(typeof src!=='string'||src.length>KC_PIC_LIMIT||!kcPicture(src))return false;
  const start=src.indexOf(',')+1;
  if((src.length-start)%4)return false;
  let h;
  try{h=atob(src.slice(start,start+48));}catch(_){return false;}
  const b=i=>h.charCodeAt(i),le=i=>b(i)+256*b(i+1),le24=i=>le(i)+65536*b(i+2);
  const be=i=>b(i)*16777216+b(i+1)*65536+b(i+2)*256+b(i+3);
  let w=0,t=0;
  if(src.startsWith('data:image/png;')&&h.slice(0,8)==='\x89PNG\r\n\x1a\n'&&h.slice(12,16)==='IHDR'){
    w=be(16);t=be(20);
  }else if(src.startsWith('data:image/webp;')&&h.slice(0,4)==='RIFF'&&h.slice(8,12)==='WEBP'){
    const mode=h.slice(12,16);
    if(mode==='VP8X'&&!(b(20)&2)){w=le24(24)+1;t=le24(27)+1;}
    else if(mode==='VP8 '){w=le(26)&16383;t=le(28)&16383;}
    else if(mode==='VP8L'&&b(20)===47){w=(le(21)&16383)+1;t=((le24(22)>>6)&16383)+1;}
  }
  return w===t&&w>0&&w<=KC_SIDE;
}
async function kcLocalSet(pack){
  if(kcSetCache.has(pack))return kcSetCache.get(pack);
  const task=(async()=>{
    const stickers=[];
    for(const pic of pack.stickers){
      if(pack.square===1&&kcSetImage(pic)){stickers.push(pic);continue;}
      // Старые прямоугольные фото нормализуются только в передаваемой копии.
      if(!kcPicture(pic))throw Error('invalid sticker');
      const img=await kcLoadPhoto(pic),canvas=kcEl('canvas');
      canvas.width=canvas.height=KC_SIDE;
      const side=Math.min(img.naturalWidth,img.naturalHeight);
      canvas.getContext('2d').drawImage(img,(img.naturalWidth-side)/2,(img.naturalHeight-side)/2,side,side,0,0,KC_SIDE,KC_SIDE);
      stickers.push(kcEncodeSquare(canvas));
    }
    const data={name:pack.name,stickers};
    return {id:await kcSetHash(data),data};
  })();
  kcSetCache.set(pack,task);
  try{return await task;}catch(err){kcSetCache.delete(pack);throw err;}
}
function kcBuiltin(sticker,id){
  const builtins=kcCatalog().filter(p=>p.id!=='recent');
  return builtins.find(p=>p.id===id&&p.stickers.includes(sticker))||builtins.find(p=>p.stickers.includes(sticker));
}
async function kcReceiveSet(env,m){
  const pack=env.stickerPack;
  if(!m.sticker||!pack||pack.v!==1)return;
  if(!kcPicture(m.sticker)){
    const b=kcBuiltin(m.sticker,pack.builtin);if(b)m.builtinPack=b.id;return;
  }
  const {name,stickers,index}=pack;
  if(typeof name!=='string'||!name.trim()||name.length>35||!Array.isArray(stickers)||
     !stickers.length||stickers.length>60||!Number.isInteger(index)||index<0||index>=stickers.length||
     stickers[index]!==m.sticker||!stickers.every(kcSetImage))return;
  const data={name,stickers},id=await kcSetHash(data);
  m.setHash=id;m.setSlot=index;
  return {id,data};
}
async function kcAttachSet(env,item,pid,g){
  if(item.setHash){
    if(kcKnown(pid,'s'+item.setHash,g)){env.setRef={id:item.setHash,index:item.setSlot};return;}
    const data=await _metaGet(kcSetKey(pid,item.setHash));
    if(!data||data.stickers[item.setSlot]!==env.sticker)throw Error('sticker set missing');
    env.stickerPack={v:1,name:data.name,stickers:data.stickers,index:item.setSlot};
  }else if(item.builtinPack!=null)env.stickerPack={v:1,builtin:item.builtinPack};
}
async function kcPackOf(pid,m){
  if(!kcPicture(m.sticker))return {builtin:kcBuiltin(m.sticker,m.builtinPack)};
  if(!m.setHash)return null;
  const data=await _metaGet(kcSetKey(pid,m.setHash));
  if(!data||data.stickers[m.setSlot]!==m.sticker)throw Error('sticker set missing');
  return {snapshot:{id:m.setHash,data},slot:m.setSlot};
}
function kcPackSource(pic,pack){
  if(!kcPicture(pic)){
    const available=kcVisibleBuiltins().filter(p=>p.id!=='recent');
    return {builtin:available.find(p=>p===pack&&p.stickers.includes(pic))||available.find(p=>p.stickers.includes(pic))};
  }
  const local=pack&&K.packs.includes(pack)&&pack.stickers.includes(pic)?pack:K.packs.find(p=>p.stickers.includes(pic));
  return local?{local,slot:local.stickers.indexOf(pic)}:null;
}
async function kcInstalled(snapshot){
  for(const p of K.packs){
    if(p.name!==snapshot.data.name||p.stickers.length!==snapshot.data.stickers.length)continue;
    if((await kcLocalSet(p)).id===snapshot.id)return p;
  }
  return null;
}
let kcPackWrites=Promise.resolve();
function kcWritePacks(change){
  const task=kcPackWrites.then(async()=>{
    const result=await change(K.packs.slice());if(!result)return false;
    const {next,id,hidden}=result;
    if(hidden){
      await _metaPut('k7.hiddenPacks',[...hidden]);K.hiddenPacks=hidden;
    }else{
      await _metaPut('k7.packs',next);K.packs=next;
    }
    stickerActivePack=id==null?1:Math.max(0,kcPacks().findIndex(x=>x.id===id));
    stickerSearchQuery='';$('stickerSearch').value='';
    renderStickerTabs();renderStickerGrid(stickerActivePack,'');
    const tab=$('stickerTabScroll')?.querySelector('.active');
    if(tab&&$('stickerPanel')?.classList.contains('open'))tab.scrollIntoView({block:'nearest',inline:'nearest'});
    return true;
  });
  kcPackWrites=task.catch(()=>{});return task;
}
function kcBuiltinChange(pack,remove){
  if(K.hiddenPacks.has(pack.id)===remove)return;
  const hidden=new Set(K.hiddenPacks);
  if(remove)hidden.add(pack.id);else hidden.delete(pack.id);
  return {hidden,id:remove?null:pack.id};
}
async function kcOpenSet(pid,m){
  const box=kcLayer('Стикерпак',true);
  box.classList.add('kc-set');
  if(m.missingSet){
    m=await kcOne(pid,m.id)||m;
    if(!box.isConnected)return;
    if(m.missingSet){
      const known=await _metaGet(kcSetKey(pid,m.missingSet));
      if(!box.isConnected)return;
      if(known?.stickers?.[m.setSlot]===m.sticker){
        m.setHash=m.missingSet;m.missingSet=null;
        await upsertMsg(pid,m);
        if(!box.isConnected)return;
      }
    }
  }
  K.missingSet=m.missingSet?m.id:null;
  if(m.missingSet){
    const g=m.groupId?(await _groups()).find(x=>x.groupId===m.groupId):null;
    const retry=()=>kcNote(m.setFrom,g,{key:'s'+m.missingSet,msgId:m.id,op:'need'});
    box.append(kcEl('div','group-modal-hint','Набор ещё не загружен. Он доступен, когда отправитель в сети.'),kcButton('Запросить снова',retry,'btn btn-ghost'));
    await retry();return;
  }
  const title=box.querySelector('.modal-title');
  const busy=kcEl('div','group-modal-hint','Загрузка…');box.append(busy);
  try{
    const src=await kcPackOf(pid,m);
    if(!box.isConnected)return;
    const builtin=src?.builtin;
    let snap=src?.snapshot;
    const single=!builtin&&!snap;
    if(single&&kcPicture(m.sticker)){
      snap=await kcLocalSet({name:'Отдельный стикер',stickers:[m.sticker]});
    }
    const set=builtin||snap?.data||{name:'Стикер',stickers:[m.sticker]};
    const exists=builtin?!K.hiddenPacks.has(builtin.id):(snap&&await kcInstalled(snap));
    if(!box.isConnected)return;
    busy.remove();title.textContent=set.name;
    const detail=kcEl('div','group-modal-hint',single?'У этого сообщения нет данных о наборе.':'Стикеров · '+set.stickers.length);
    const wrap=kcEl('div','sticker-grid-wrap'),grid=kcEl('div','sticker-grid');
    const selected=src?.slot??set.stickers.indexOf(m.sticker);
    for(const [i,pic] of set.stickers.entries()){
      const cell=kcEl('div','sticker-cell');
      kcSticker(cell,pic,builtin?{builtin}:snap?{snapshot:snap,slot:i}:null,i===selected);
      cell.setAttribute('aria-label','Предпросмотр стикера '+(i+1));
      if(i===selected)cell.classList.add('active');
      grid.append(cell);
    }
    wrap.append(grid);box.append(detail,wrap);
    const done=async text=>{
      if(!box.isConnected)return;
      kcDismiss();toast(text);
      if($('kcPage')?.classList.contains('kc-packs')&&kcStack.length)await kcRenderPage();
    };
    if(exists){
      const remove=kcButton('Удалить',()=>kcConfirm('Удалить стикерпак?',
        'Набор «'+set.name+'» исчезнет из ваших стикеров. Его можно добавить снова из сообщения.',
        'Удалить',async()=>{
          if(!box.isConnected||remove.disabled)return;
          remove.disabled=true;
          try{
            const changed=await kcWritePacks(async next=>{
              if(!box.isConnected)return;
              if(builtin)return kcBuiltinChange(builtin,true);
              // Сверяем сохранённую версию. Новая редакция и одноимённые наборы остаются.
              const current=await kcInstalled(snap);
              if(!current||current.id!==exists.id||!box.isConnected)return;
              return {next:next.filter(p=>p.id!==current.id)};
            });
            await done(changed?'Набор удалён':'Список наборов изменился');
          }finally{remove.disabled=false;}
        }),'btn btn-ghost sec-danger');
      box.append(remove,kcButton('Закрыть',kcDismiss,'btn btn-ghost'));
    }else if(!builtin&&!snap){
      box.append(kcButton('Закрыть',kcDismiss,'btn btn-ghost'));
    }else{
      const add=kcButton(single?'Добавить стикер':'Добавить',async()=>{
        const label=add.textContent;
        add.disabled=true;add.textContent='Добавляем…';
        try{
          const added=await kcWritePacks(async next=>{
            if(!box.isConnected)return;
            if(builtin)return kcBuiltinChange(builtin,false);
            if(await kcInstalled(snap))return;
            for(const pic of snap.data.stickers){
              if(!box.isConnected)return;
              const img=await kcLoadPhoto(pic);
              if(img.naturalWidth!==img.naturalHeight||img.naturalWidth>KC_SIDE)throw Error('invalid sticker');
            }
            if(!box.isConnected)return;
            const id='local-'+uid();
            next.push({id,name:snap.data.name,stickers:snap.data.stickers,icon:'✦',square:1});
            return {next,id};
          });
          await done(added?'Стикеры добавлены':'Набор уже в списке');
        }finally{add.textContent=label;add.disabled=false;}
      });
      box.append(add,kcButton('Закрыть',kcDismiss,'btn btn-ghost'));
    }
  }catch(e){
    if(box.isConnected){busy.textContent='Не удалось открыть набор';box.append(kcButton('Закрыть',kcDismiss,'btn btn-ghost'));}
  }
}
function kcLinkSticker(el,pid,m){
  el.setAttribute('aria-label','Открыть стикерпак');el.setAttribute('role','button');el.tabIndex=0;
  let suppress=0,pending;
  el.oncontextmenu=()=>{clearTimeout(pending);pending=null;suppress=Date.now()+750;};
  const open=()=>{
    pending=null;
    if(!el.isConnected||selectionMode||Date.now()<suppress||activePid!==pid||$('kPanel')||document.querySelector('.popup-backdrop,.modal-overlay.open'))return;
    kcOpenSet(pid,m).catch(storageWarning);
  };
  el.onclick=e=>{
    if(selectionMode)return;
    e.stopPropagation();
    if(Date.now()<suppress||activePid!==pid)return;
    if(!e.detail||!opt('quick'))return open();
    if(pending){
      clearTimeout(pending);pending=null;
      toggleReaction(m.id,opt('emoji','❤️')).catch(storageWarning);
    }else pending=setTimeout(open,300);
  };
  el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();el.click();}};
}
function kcManagePacks(){
  return kcPage('Мои стикерпаки',p=>{
    kcOption(kcSection(p),'sticker','Создать набор','Из изображений на этом устройстве',()=>kcEditPack({id:'local-'+uid(),name:'',stickers:[]})).classList.add('sec-accent');
    p.classList.add('kc-packs');
    const hidden=kcCatalog().filter(x=>x.id!=='recent'&&K.hiddenPacks.has(x.id)&&x.stickers.length);
    if(hidden.length){
      const section=kcSection(p,'Вернуть встроенные наборы');
      for(const pack of hidden){
        const thumb=kcEl('span','sticker-pack-tab');kcSticker(thumb,pack.stickers[0]);
        kcOption(section,thumb,pack.name,'Открыть и добавить',()=>kcOpenSet(null,{sticker:pack.stickers[0],builtinPack:pack.id}));
      }
    }
    if(!K.packs.length)return;
    const card=kcSection(p,'Наборы на устройстве');
    for(const pack of K.packs){
      const thumb=kcEl('span','sticker-pack-tab');kcSticker(thumb,pack.stickers[0]);
      kcOption(card,thumb,pack.name,'Стикеров · '+pack.stickers.length,()=>kcEditPack(pack));
    }
  });
}
function kcEditPack(pack){
  return kcPage(pack.name?'Изменить набор':'Новый стикерпак',p=>{
    const name=kcInput('text',pack.name,'Название набора');name.maxLength=35;
    kcSection(p,'Название','settings-card pf-card').append(name);
    const items=pack.stickers.slice(),grid=kcEl('div','sticker-grid');
    p.append(kcEl('div','pf-note','Набор публичный. При отправке любого стикера получатель сможет открыть и сохранить весь набор.'));
    const card=kcSection(p,'Стикеры');
    let loading=false;
    const picker=kcFiles(true,async files=>{
      loading=true;
      try{
        for(const [index,file] of files.entries()){
          if(!p.isConnected)return;
          if(items.length>=60){toast('В наборе уже 60 стикеров');break;}
          let img;
          try{img=await kcCrop(file,p,index,files.length);}
          catch(e){toast('Не удалось открыть фото. Проверьте формат и размер файла.','err');continue;}
          if(img===null||!p.isConnected)break;
          if(img===false)continue;
          if(items.includes(img)){toast('Такой стикер уже есть в наборе');continue;}
          items.push(img);refresh();
        }
      }finally{loading=false;}
    });
    p.append(picker);
    const add=kcOption(card,'image','Добавить изображения','PNG, WebP, JPG или GIF до 20 МБ',()=>picker.click());
    const gallery=kcSection(p,'Предпросмотр');
    const wrap=kcEl('div','sticker-grid-wrap');wrap.append(grid);gallery.append(wrap);
    const note=kcEl('div','pf-note');p.append(note);
    function refresh(){
      gallery.parentNode.hidden=!items.length;grid.textContent='';
      note.textContent=items.length?items.length+' из 60 · Нажмите на стикер, чтобы убрать его из набора.':'До 60 статичных стикеров. Для прозрачного фона выберите PNG или WebP.';
      items.forEach((pic,n)=>{
        const cell=kcEl('div','sticker-cell');
        // Не публикуем остальные несохранённые фотографии редактора.
        const saved=items.length===pack.stickers.length&&items.every((v,i)=>v===pack.stickers[i]);
        const slot=saved?n:-1;
        const local=slot>=0?pack:{name:'Отдельный стикер',stickers:[pic],square:1};
        kcSticker(cell,pic,{local,slot:Math.max(0,slot)},true);
        cell.setAttribute('aria-label','Убрать стикер '+(n+1));
        grid.append(kcBind(cell,()=>{items.splice(n,1);refresh();}));
      });
    }
    refresh();
    async function save(remove){
      if(!p.isConnected)return;
      if(loading)return toast('Дождитесь загрузки изображений');
      const saved=await kcWritePacks(async next=>{
        const i=next.findIndex(x=>x.id===pack.id);
        if(remove){if(i<0)return;next.splice(i,1);}
        else{
          if(!name.value.trim()){toast('Введите название набора');name.focus();return;}
          if(!items.length){toast('Добавьте хотя бы один стикер');add.focus();return;}
          const normalized=await kcLocalSet({name:name.value.trim(),stickers:items.slice(),square:pack.square||(!pack.name?1:0)});
          if(!p.isConnected)return;
          const value={id:pack.id,...normalized.data,icon:'✦',square:1};
          if(i<0)next.push(value);else next[i]=value;
        }
        return {next,id:remove?null:pack.id};
      });
      if(!saved)return;
      if(p.isConnected)await kcPop();toast(remove?'Набор удалён':'Набор сохранён');
    }
    if(pack.name)kcDanger(p,'Удалить набор','Отправленные стикеры останутся в чатах',()=>kcConfirm('Удалить набор?','Набор будет удалён с этого устройства.','Удалить',()=>save(true)));
    kcSaveButton(p,pack.name?'Сохранить':'Создать набор',()=>save(false));
  });
}
function kcPeerStatus(pid){
  const v=lsGet('k7.status.'+pid,null);return v?.until>Date.now()?v.text:'';
}
function kcReceiveStatus(from,env){
  const prev=lsGet('k7.status.'+from,null);
  if(!Number.isFinite(env.ts)||env.ts<=(prev?.ts||0)||typeof env.text!=='string')return;
  lsSet('k7.status.'+from,{text:env.text.slice(0,64),ts:env.ts,until:Math.min(Number(env.until)||0,Date.now()+86400000*7)});
  renderChatList();if(activePid===from)updateBar();
  if($('userProfileModal')?.dataset.peer===from)kcProfileLive();
}
function kcStatus(){
  return kcPage('Мой статус',async p=>{
    const v=K.status||{},current=v.until>Date.now();
    const text=kcInput('text',current?v.text:'','Как вы сейчас?');text.maxLength=64;
    kcSection(p,'Статус','settings-card pf-card').append(text);
    const list=kcSection(p);
    const templates=['💬 Хочу пообщаться','🎮 Играю','🎧 Слушаю музыку','😔 Немного грустно','💤 Отдыхаю','🐸 На связи'];
    kcOption(list,'message-circle','Выбрать готовый статус','',()=>{
      const menu=kcLayer('Мой статус');
      templates.forEach(t=>kcAction(menu,kcEl('span','autodel-opt-icon',t.split(' ')[0]),t.slice(t.indexOf(' ')+1),()=>{text.value=t;kcDismiss();},text.value===t));
    });
    const periods=[[1,'На час'],[4,'На 4 часа'],[24,'На сутки'],[168,'На неделю']];
    let duration=periods.find(x=>current&&v.until-v.ts===x[0]*3600000)||periods[2];
    const when=kcOption(list,'clock','Время действия',duration[1],()=>{
      const menu=kcLayer('Время действия');
      for(const entry of periods)kcAction(menu,entry[0]<24?'clock':'calendar',entry[1],()=>{
        duration=entry;when.querySelector('.settings-tog-desc').textContent=entry[1];kcDismiss();
      },entry===duration);
    });
    const peers=new Map();
    for(const c of loadContacts())peers.set(c.id,{peerId:c.id,peerName:c.name,avatar:c.avatar});
    for(const c of await loadChats())if(!c.isGroup)peers.set(c.peerId,c);
    if(!p.isConnected)return;
    const contacts=[...peers.values()].filter(c=>c.peerId&&c.peerId!==MY_ID&&!c.peerId.startsWith('group:')&&!isContactBlocked(c.peerId));
    const recipients=new Set(contacts.filter(c=>v.ids?.includes(c.peerId)).map(c=>c.peerId));
    kcPeople(kcSection(p,'Кто увидит'),contacts,recipients);
    async function save(clear){
      if(!p.isConnected)return;
      if(!clear&&!text.value.trim()){toast('Введите статус');return text.focus();}
      if(!clear&&!recipients.size)return toast('Выберите получателей');
      const ids=clear?[]:[...recipients],ts=Date.now();
      const next={ids,ts,until:clear?0:ts+duration[0]*3600000,text:clear?'':text.value.trim(),
        pending:[...new Set([...(v.pending||[]),...(v.ids||[]),...ids])]};
      await _metaPut('k7.status',next);K.status=next;kcStatusTitle();
      _outboxSave(_outboxLoad().filter(x=>x.type!=='live'));await kcSyncStatus();
      if(p.isConnected)await kcPop();toast(clear?'Статус снят':'Статус сохранён');
    }
    if(current)kcDanger(p,'Снять статус','Статус исчезнет у выбранных контактов',()=>save(true));
    kcSaveButton(p,current?'Сохранить':'Поделиться',()=>save(false));
  });
}
function kcStatusTitle(){
  const info=document.querySelector('#settingsModal [data-go="status"] .settings-tog-desc');
  if(info)info.textContent=K.status?.until>Date.now()?K.status.text:'Текст, срок и получатели';
}
async function kcSyncStatus(){
  const v=K.status;if(!K.ready||!v?.pending?.length)return;
  for(const pid of v.pending){
    const show=v.ids.includes(pid)&&v.until>Date.now()&&!isContactBlocked(pid);
    const msgId='live-'+v.ts+'-'+pid;
    if(!_outboxLoad().some(i=>i.msgId===msgId))_outboxPush({type:'live',msgId,peerId:pid,ts:v.ts,text:show?v.text:'',until:show?v.until:0});
  }
  await kcQueueSaved();if(K.status!==v)return;
  v.pending=[];await _metaPut('k7.status',v);_outboxDrainSoon();
}

// Звонки
function kcCallControls(o,c,ringing){
  o.classList.toggle('kMini',!!c.mini);o.classList.toggle('peer-muted',!!c.farMuted);
  const mic=o.querySelector('[data-a="mute"]');
  if(mic){mic.setAttribute('aria-pressed',String(!!c.muted));mic.setAttribute('aria-label',c.muted?'Включить микрофон':'Выключить микрофон');}
  const btn=kcEl('button','back-btn kMin');btn.innerHTML=c.mini?PM_I.up:PM_I.down;btn.dataset.a=c.mini?'expand':'mini';
  btn.setAttribute('aria-label',c.mini?'Развернуть звонок':'Свернуть звонок');
  if(!ringing)o.append(btn);
  if(!c.mini){o.style.removeProperty('--mini-y');return;}
  if(c.y!=null)o.style.setProperty('--mini-y',c.y+'px');
  const mid=o.querySelector('.call-mid');
  o.querySelector('[data-a="spk"]')?.closest('.call-act')?.remove();
  const avatar=o.querySelector('.call-av');
  if(avatar){avatar.className='chat-header-avatar';o.insertBefore(avatar,mid);avatar.onclick=()=>btn.click();}
  mid.tabIndex=0;mid.setAttribute('role','button');mid.setAttribute('aria-label','Развернуть звонок');
  let drag=null;
  mid.onpointerdown=e=>{drag={y:e.clientY,top:o.getBoundingClientRect().top,moved:false};mid.setPointerCapture?.(e.pointerId);};
  mid.onpointermove=e=>{
    if(!drag||Math.abs(e.clientY-drag.y)<6)return;
    drag.moved=true;c.y=Math.max(8,Math.min(innerHeight-o.offsetHeight-12,drag.top+e.clientY-drag.y));
    o.style.setProperty('--mini-y',c.y+'px');
  };
  mid.onclick=()=>{if(!drag?.moved)btn.click();drag=null;};mid.onkeydown=e=>{if(e.key==='Enter')btn.click();};
}
function kcPauseMusic(c){
  if(!opt('pauseMusic'))return;
  if(!PM.audio.paused||_bgHand){
    c.resumeTrack=PM.tracks[PM.idx];PM.audio.pause();
    if(_bgHand){_bgHand=null;try{_bgApi()?.stop();}catch(e){}}
  }
}
function kcResumeMusic(c){
  if(c.resumeTrack&&opt('resumeMusic')&&c.resumeTrack===PM.tracks[PM.idx])PM.audio.play().catch(()=>{});
}
function kcRegistered(){
  kcSyncStatus().catch(storageWarning);kcDue();
}
function kcNetwork(){
  const c=CALL;if(!c?.relay)return;
  if(Date.now()-(c.networkAt||0)<800)return;c.networkAt=Date.now();
  if(!wsUp||ws?.readyState!==WebSocket.OPEN){ensureWS();return;}
  if(Date.now()-c.last>(c.farMuted?4000:1100)){_callProbe();_callResume(c,'network');}
  if(c.actx?.state!=='running')c.actx?.resume().catch(()=>{});
}
function kcCalls(){
  return kcPage('История звонков',async p=>{
    const rows=[],busy=kcEl('div','pf-note','Загрузка…');p.append(busy);
    for(const chat of await loadChats()){
      if(!p.isConnected)return;
      if(chat.isGroup||chat.peerId===MY_ID)continue;
      for(const row of (await kcIndex(chat.peerId)).rows)if(row.call)rows.push({m:{id:row.id,time:row.t,text:row.call},chat});
    }
    if(!p.isConnected)return;
    busy.remove();
    if(!rows.length)return kcOption(kcSection(p),'phone','Звонков пока нет','Здесь появятся входящие, исходящие и пропущенные');
    let offset=0,day,card;
    function show(){
      for(const {m,chat} of rows.slice(offset,offset+30)){
        const time=new Date(_messageTimeMs(m)),date=time.toLocaleDateString('ru',{day:'numeric',month:'long',year:'numeric'});
        if(date!==day){card=kcSection(p,date);day=date;}
        const title=chat.peerName||chat.peerId;
        kcOption(card,kcAvatar(chat),title,time.toLocaleTimeString('ru',{hour:'2-digit',minute:'2-digit'})+' · '+String(m.text||'Звонок').replace('📞 ',''),()=>{
          const box=kcLayer(title);
          async function open(call){
            kcDismiss();closeSettingsModal();await window.openChatById(chat.peerId);
            if(activePid!==chat.peerId)return;
            if(call){if(!CALL)await startCall();}else await _scrollAndHighlightMsg(m.id);
          }
          if(!CALL)kcAction(box,'phone','Позвонить',()=>open(true));
          kcAction(box,'message-circle','Открыть в чате',()=>open(false));
        },kcRowIcon('phone'));
      }
      offset+=30;
      if(offset<rows.length){
        const more=kcEl('div','kc-call-more');
        more.append(kcButton('Показать ещё',()=>{more.remove();show();},'btn btn-ghost'));
        p.append(more);
      }
    }
    rows.sort((a,b)=>_messageTimeMs(b.m)-_messageTimeMs(a.m));show();
  });
}

function kcInit(){
  kcArchiveInit();kcWatchChatCover();
  if(typeof ResizeObserver!=='undefined')new ResizeObserver(kcFitPresence).observe($('peerStatus'));
  else window.addEventListener('resize',kcFitPresence);
  document.fonts?.ready.then(kcFitPresence);
  kcInitStickerPreview();
  window.addEventListener('resize',()=>{
    const preview=document.querySelector('#kcPage .kc-wall-photo');
    if(preview)preview.style.setProperty('--wall-ratio',String(kcWallRatio()));
  });
  K.wallToken=0;
  $('kCompose').onclick=kcCompose;
  $('kCompose').onmousedown=e=>e.preventDefault();
  $('kDate').innerHTML=kcIcon('calendar');$('kDate').onclick=kcCalendar;
  document.addEventListener('keydown',e=>{
    if(e.key!=='Escape'||$('confirmOverlay')?.classList.contains('open'))return;
    if(!$('kPanel')&&!kcStack.length)return;
    e.preventDefault();e.stopImmediatePropagation();
    if($('kPanel'))kcDismiss();else kcPop();
  },true);
  const send=$('sendBtn');
  send.onpointerdown=e=>{
    if(e.button!==0||editId||pendingFiles.length)return;
    clearTimeout(K.hold);K.held=false;K.noSendUntil=0;
    const pid=activePid;
    K.hold=setTimeout(()=>{
      if(pid!==activePid||!pid||editId||pendingFiles.length)return;
      K.held=true;kcScheduleForm(pid);
    },510);
  };
  for(const ev of ['pointerup','pointercancel','pointerleave'])send.addEventListener(ev,()=>{
    clearTimeout(K.hold);
    if(K.held){K.held=false;K.noSendUntil=performance.now()+450;}
  });
  send.oncontextmenu=e=>e.preventDefault();

  window.addEventListener('pagehide',()=>{kcNativeSave();kcRemember();});
  window.addEventListener('pageshow',kcNativeReturn);
  window.addEventListener('beforeunload',kcRemember);
  document.addEventListener('freeze',kcNativeSave);
  document.addEventListener('resume',kcNativeReturn);
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){kcNativeSave();kcRemember();_sendActiveChatState();return;}
    kcNativeReturn();
    _sendActiveChatState();kcDue();kcResumeView();if(CALL?.relay)kcNetwork();
  });
  window.addEventListener('online',kcNetwork);navigator.connection?.addEventListener?.('change',kcNetwork);
  _vaultReady.then(async()=>{
    kcTabs();
    const [packs,jobs,status,hidden,stars]=await Promise.all([...['k7.packs','k7.schedule','k7.status','k7.hiddenPacks'].map(_metaGet),kcReadStars().catch(()=>{storageWarning();return [];})]);
    K.stars=stars;
    K.hiddenPacks=new Set(Array.isArray(hidden)?hidden:[]);
    K.packs=packs||[];K.scheduled=jobs||[];K.status=status||{};K.ready=true;
    kcArm();await kcSyncStatus();renderChatList();
  }).catch(storageWarning);
  function refreshStatus(){
    if(document.hidden)return kcLater('statusTick');
    kcLater('statusTick',60000,()=>{
      kcStatusTitle();
      if($('userProfileModal')?.classList.contains('open'))kcProfileLive();
      if(currentScreen==='scr-home')renderChatList();
      else if(activePid&&kcPeerStatus(activePid)===''&&lsGet('k7.status.'+activePid,null))updateBar();
      kcSweep();refreshStatus();
    });
  }
  refreshStatus();document.addEventListener('visibilitychange',refreshStatus);
}
kcInit();

})();
