'use strict';
(()=>{
  const byId=id=>document.getElementById(id);
  const status=byId('status'),receive=byId('receive'),picker=byId('picker'),download=byId('download'),verify=byId('verify'),file=byId('file');
  const fragment=location.hash.slice(1);
  history.replaceState(null,'',location.pathname);
  const match=/^([a-f0-9]{64})\.([a-f0-9]{64})\.(\d{1,10})\.(partial|archive)$/.exec(fragment);
  if(!match||!crypto.subtle||Number(match[3])<28||Number(match[3])>2146435072){
    status.textContent='Ссылка неполная или браузер не поддерживает получение копии. Откройте ссылку из Median ещё раз.';return;
  }
  const [,token,secret,amount,kind]=match,size=Number(amount),step=512*1024;
  const name='kchat-backup-'+(kind==='partial'?'partial-':'')+Date.now()+'.kchat';
  const enc=new TextEncoder();
  let body=null;
  function getArchive(key){
    return new Promise((ok,no)=>{
      const socket=new WebSocket('wss://5.230.179.99','kchat-backup-826');
      socket.binaryType='arraybuffer';
      const chunks=[];let offset=0,ended=false,busy=false,timer;
      function fail(){
        if(ended)return;
        ended=true;clearTimeout(timer);socket.close();no(Error('transfer'));
      }
      function arm(){clearTimeout(timer);timer=setTimeout(fail,45000);}
      arm();
      socket.onerror=socket.onclose=fail;
      socket.onopen=()=>socket.send(token);
      socket.onmessage=async e=>{
        if(ended||busy)return fail();
        busy=true;
        try{
          if(!(e.data instanceof ArrayBuffer)||e.data.byteLength!==Math.min(step,size-offset)+28)throw Error();
          const additionalData=enc.encode('KChat/export/826/'+token+'/'+size+'/'+offset);
          const bytes=await crypto.subtle.decrypt({name:'AES-GCM',iv:e.data.slice(0,12),additionalData},key,e.data.slice(12));
          if(ended)return;
          if(!offset&&new TextDecoder().decode(bytes.slice(0,8))!=='KCHAT005')throw Error();
          chunks.push(new Blob([bytes]));offset+=bytes.byteLength;
          status.textContent='Получение копии · '+Math.floor(100*offset/size)+' %';
          if(offset===size){
            const result=new Blob(chunks,{type:'application/octet-stream'});
            if(result.size!==size)throw Error();
            ended=true;clearTimeout(timer);ok(result);
            socket.send('next');socket.close();return;
          }
          busy=false;arm();socket.send('next');
        }catch{fail();}
      };
    });
  }
  status.textContent=(kind==='partial'?'Неполная копия':'Копия из Median')+' · '+(size/1048576).toFixed(2)+' МиБ. Пароль для скачивания не нужен. Не закрывайте страницу до сохранения.';
  receive.disabled=false;
  receive.onclick=async()=>{
    receive.disabled=true;status.textContent='Подключение к K-Chat…';
    try{
      const raw=Uint8Array.from(secret.match(/../g),s=>parseInt(s,16));
      const key=await crypto.subtle.importKey('raw',raw,'AES-GCM',false,['decrypt']);raw.fill(0);
      body=await getArchive(key);
      receive.hidden=true;download.hidden=verify.hidden=false;
      picker.hidden=typeof window.showSaveFilePicker!=='function';
      if(picker.hidden)download.className='btn';
      status.textContent='Копия получена. Сохраните '+name+' на устройстве.';
    }catch{
      status.textContent='Передача не завершена. Повторите попытку. Если ссылка уже использована или прошло 10 минут, создайте новую в Median.';
      receive.disabled=false;
    }
  };
  async function check(other){
    status.textContent='Проверяем записанный файл…';
    if(other.size!==size)throw Error();
    for(let i=0;i<size;i+=step){
      const [a,b]=await Promise.all([body,other].map(async data=>new Uint8Array(await data.slice(i,i+step).arrayBuffer())));
      if(a.length!==Math.min(step,size-i)||a.length!==b.length||a.some((v,n)=>v!==b[n]))throw Error();
    }
    status.textContent='Файл сохранён и проверен. Теперь страницу можно закрыть.';
  }
  function block(on){picker.disabled=download.disabled=verify.disabled=on;}
  picker.onclick=async()=>{
    block(true);
    try{
      const handle=await window.showSaveFilePicker({suggestedName:name});
      const stream=await handle.createWritable();
      try{await stream.write(body);await stream.close();}catch(e){try{await stream.abort();}catch{}throw e;}
      await check(await handle.getFile());
    }catch(e){status.textContent=e.name==='AbortError'?'Выбор отменён. Попробуйте ещё раз.':'Запись не подтверждена. Проверьте файл или нажмите «Скачать файл».';}
    finally{block(false);}
  };
  download.onclick=()=>{
    const a=document.createElement('a');a.download=name;a.href=URL.createObjectURL(body);
    document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),120000);
    status.textContent='Найдите '+name+' в загрузках браузера и выберите его для проверки.';
  };
  verify.onclick=()=>file.click();
  file.onchange=async()=>{
    const selected=file.files[0];file.value='';if(!selected)return;
    block(true);
    try{await check(selected);}catch{status.textContent='Файл не совпадает с копией или недоступен. Повторите скачивание.';}
    finally{block(false);}
  };
})();
