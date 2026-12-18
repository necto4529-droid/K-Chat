'use strict';
window.kc73_storage=function({kcPage,kcSection,kcOption,kcSwitch,kcEl,kcPop,kcDanger,kcConfirm,kcRenderPage,kcPower,kcMode,kcDownloadNet,kcDlDefault,kcDlLimit,kcCopies,kcClean,KC_MB,K,lsSet,opt,openMessagesDB,STORE_NAME,loadChats,toast,kcSweep,kcLogs,kcIndex,MY_ID}){
  const labels={photo:'Фото',video:'Видео',voice:'Голосовые сообщения',circle:'Видеокружки',file:'Файлы',music:'Музыка',sticker:'Стикеры',other:'Сообщения и другие данные'};
  const icons={photo:'image',video:'play',circle:'play',file:'folder',music:'play',sticker:'sticker',voice:'mic',other:'message-circle'};
  const modes={auto:'Автоматически',smooth:'Максимальная плавность',economy:'Энергосбережение'};
  const desc={auto:'Учитывать возможности устройства, экономию трафика и настройку уменьшения движения',smooth:'Сохранять все эффекты и анимации интерфейса',economy:'Сократить анимации и отключить эффекты фона'};
  const size=n=>n<KC_MB?n<1024?n+' Б':Math.ceil(n/1024)+' КБ':(n/KC_MB).toLocaleString('ru',{maximumFractionDigits:1})+' МБ';
  const sum=items=>items.reduce((v,x)=>v+(x.bytes||0),0);
  function select(title,values,read,set,format,description){
    return ()=>kcPage(title,p=>{
      const card=kcSection(p);
      for(const val of values)kcOption(card,'settings',format(val),description?.[val]||'',async()=>{
        await set(val);kcPop();
      },kcEl('span','sec-state',read()===val?'✓':''));
    });
  }
  function limits(card,title,key,def,values,format){
    const get=()=>opt(key,def);
    kcOption(card,'clock',title,format(get()),select(title,values,get,value=>{
      lsSet('k7.opt.'+key,value);kcSweep();
    },format));
  }
  function network(net,title){
    return ()=>kcPage(title,p=>{
      const box=kcSection(p,'Загружать автоматически');
      for(const kind of ['photo','video','file','voice','circle'])
        kcSwitch(box,'dl.'+net+'.'+kind,icons[kind],labels[kind],'',null,kcDlDefault(net,kind));
      limits(kcSection(p,'Ограничение'),'Максимальный размер','limit.'+net,kcDlLimit(net),[1,2,5,10,25,50,100,250,500],v=>v+' МБ');
      p.append(kcEl('div','pf-note','Для входящих вложений в личных чатах и группах. Нажмите на файл, чтобы загрузить его вручную независимо от лимита.'));
    });
  }
  function clear(title,test){
    const items=kcCopies().filter(test);
    if(!items.length)return toast('Кэш уже пуст');
    kcConfirm(title,'Освободится около '+size(sum(items))+'. Сообщения, исходные файлы и ваши треки останутся на устройстве.','Очистить',async()=>{
      const count=await kcClean(test);toast(count?'Кэш очищен':'Файлы используются');await kcRenderPage();
    });
  }
  async function copies(p){
    const data=kcCopies(),chats=await loadChats();if(!p.isConnected)return;
    const card=kcSection(p,'Можно освободить до '+size(sum(data)));
    if(!data.length){kcOption(card,'folder','Кэш пуст','');return;}
    for(const kind of ['photo','video','sticker','music']){
      const test=x=>x.kind===kind,items=data.filter(test);
      if(items.length)kcOption(card,icons[kind],kind==='music'?'Копии музыки':'Миниатюры · '+labels[kind],size(sum(items)),()=>clear('Очистить эту категорию?',test));
    }
    const owners=Array.from(new Set(data.map(x=>x.owner))).filter(Boolean);
    if(owners.length){
      const byChat=kcSection(p,'По чатам');
      for(const id of owners){
        const test=x=>x.owner===id;
        const label=chats.find(c=>c.peerId===id)?.peerName||(id===MY_ID?'Избранное':id);
        kcOption(byChat,'message-circle',label,size(sum(data.filter(test))),()=>clear('Очистить кэш чата?',test));
      }
    }
    kcDanger(p,'Очистить весь кэш','Убрать миниатюры и копии музыки из других профилей',()=>clear('Очистить весь кэш?',()=>true));
  }
  async function scan(p){
    const totals={photo:0,video:0,file:0,voice:0,music:0,sticker:0,other:0},db=await openMessagesDB();
    const cached=new Set(kcCopies().map(x=>x.k)),kinds=new Map();
    for(const c of await loadChats()){
      if(!p.isConnected)return;
      const ix=await kcIndex(c.peerId);
      for(const m of ix.rows)if(m.blob)kinds.set(m.blob,m.kind);
    }
    for(const name of [STORE_NAME,'meta','blobs']){
      if(!p.isConnected)return;
      await new Promise((ok,no)=>{
        const req=db.transaction(name).objectStore(name).openCursor();
        req.onerror=()=>no(req.error);req.onsuccess=()=>{
          const r=req.result;if(!r||!p.isConnected)return ok();
          const obj=r.value||{},v=obj.data||obj;
          let key=Array.isArray(r.key)?r.key[1]:r.key,kind='other';
          if(name==='blobs'){
            if(cached.has(key))kind='cache';
            else if(kinds.has(key))kind=kinds.get(key);
            else if(/^pm_/.test(key))kind='music';
            else if(/^image\//.test(v.type))kind='photo';
            else if(/^video\//.test(v.type))kind='video';
            else if(/^audio\//.test(v.type))kind='voice';
            else kind='file';
          }else if(name==='meta'&&/sticker|packs|favorite/i.test(key))kind='sticker';
          const bytes=v.ct?.byteLength||v.ct?.length||v.byteLength||0;
          totals[kind]=(totals[kind]||0)+bytes;r.continue();
        };
      });
    }
    return totals;
  }
  async function usage(p){
    const card=kcSection(p,'Хранилище на этом устройстве');
    kcOption(card,'folder','Идёт подсчёт…','');
    try{
      const totals=await scan(p);if(!totals||!p.isConnected)return;
      card.textContent='';
      kcOption(card,'folder','Всего',size(Object.values(totals).reduce((a,b)=>a+b,0)));
      for(const [key,n] of Object.entries(totals))if(key!=='cache')kcOption(card,icons[key],labels[key],size(n));
      kcOption(card,'archive','Временный кэш',size(totals.cache||0),()=>kcPage('Очистка кэша',copies));
      p.append(kcEl('div','pf-note','Примерный объём зашифрованных данных K-Chat. Служебные данные браузера в расчёт не входят.'));
    }catch(e){card.textContent='';kcOption(card,'folder','Не удалось подсчитать размер','Повторить',kcRenderPage);}
  }
  return kcPage('Данные и память',p=>{
    const cache=kcSection(p,'Память устройства');
    kcOption(cache,'folder','Использование памяти','Размер данных по категориям',()=>kcPage('Использование памяти',usage));
    kcOption(cache,'archive','Очистка кэша',size(sum(kcCopies()))+' · По категориям и чатам',()=>kcPage('Очистка кэша',copies));
    limits(cache,'Срок хранения кэша','keep',30,[1,3,7,30,90,0],n=>n===1?'1 день':n===3?'3 дня':n?n+' дней':'Бессрочно');
    limits(cache,'Размер кэша','cacheSize',256,[32,64,128,256,512,1024],n=>size(n*KC_MB));
    const dl=kcSection(p,'Автозагрузка медиа');
    for(const [net,title] of [['mobile','Мобильная сеть'],['wifi','Wi-Fi']])
      kcOption(dl,'folder',title,'До '+kcDlLimit(net)+' МБ'+(kcDownloadNet()===net?' · Сейчас':''),network(net,title));
    p.append(kcEl('div','pf-note','Если браузер не определяет тип сети, применяются настройки мобильной сети.'));
    const perf=kcSection(p,'Производительность');
    kcOption(perf,'settings','Режим работы',modes[kcMode()],select('Режим работы',Object.keys(modes),kcMode,kcPower,x=>modes[x],desc));
    kcSwitch(perf,'trace','clock','Подробная диагностика','Сохранять расширенный журнал соединения на этом устройстве',v=>K.detailed=v,false);
    if(K.metrics?.n)kcOption(perf,'timer','Открытие чата','Последнее · '+K.metrics.last+' мс, среднее · '+Math.round(K.metrics.sum/K.metrics.n)+' мс');
  });
};

