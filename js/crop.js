'use strict';
window.kc73_crop=async function kcCrop({$,kcLayer,kcLoadPhoto,kcDismiss,kcEl,kcInput,kcButton,kcWallRatio,kcAvatarJpeg,kcEncodeSquare,KC_SIDE},file,editor,index,count,wall=null,avatar=null){
  const existing=wall&&typeof file==='string'&&file.startsWith('data:image/jpeg;base64,');
  if(!existing&&(!file||!/^image\/(png|jpeg|webp|gif)$/i.test(file.type)||file.size>20*1024*1024))throw Error('photo');
  const url=existing?file:URL.createObjectURL(file);
  try{
    const img=await kcLoadPhoto(url);
    if(!editor.isConnected)return null;
    if(avatar?editor._photoSession!==avatar||!editor.classList.contains('open'):!$('settingsModal')?.classList.contains('open'))return null;
    // Берём один кадр даже у GIF. Изменение масштаба не меняет момент анимации.
    const photo=kcEl('canvas'),s=Math.min(1,3072/Math.max(img.naturalWidth,img.naturalHeight));
    photo.width=Math.max(1,Math.round(img.naturalWidth*s));photo.height=Math.max(1,Math.round(img.naturalHeight*s));
    photo.getContext('2d').drawImage(img,0,0,photo.width,photo.height);
    return await new Promise(resolve=>{
      const title=avatar?'Фото профиля':wall?'Обои чата':count>1?'Кадрирование · '+(index+1)+' из '+count:'Кадрирование';
      const panel=kcLayer(title,true),layer=$('kPanel');
      panel.classList.add('kc-crop');
      if(avatar)layer.classList.add('kc-avatar-layer');
      if(wall)panel.classList.add('kc-wall-crop');
      const image=kcEl('canvas','kc-frame');
      image.tabIndex=0;
      image.setAttribute('aria-label',(avatar?'Круглая рамка фото профиля':wall?'Кадр обоев':'Кадр стикера')+'. Перемещайте фото пальцем или стрелками.');
      const slider=kcInput('range','','Масштаб');
      slider.className='pm-seek';slider.min=1;slider.max=5;slider.step=.01;slider.value=1;
      const tools=kcEl('div','gl-row'),zoom=kcEl('div','pm-times');
      const value=kcEl('span');
      zoom.append(kcEl('span','','Масштаб'),slider,value);
      const points=new Map(),clamp=(a,b)=>Math.max(-b,Math.min(b,a));
      let angle=wall?.state?.angle||0,z=wall?.state?.z||1,x=0,y=0;
      // Фокус хранится относительно размеров фотографии, а не размера окна.
      function cover(){
        const w=angle%2?photo.height:photo.width,h=angle%2?photo.width:photo.height;
        return Math.max(image.width/w,image.height/h)*z;
      }
      function frame(state){
        const ratio=wall?kcWallRatio():1,side=avatar?480:wall?720:KC_SIDE;
        const w=Math.max(1,Math.round(side*Math.min(1,ratio))),h=Math.max(1,Math.round(side/Math.max(1,ratio)));
        if(wall)image.style.setProperty('--wall-ratio',String(w/h));
        image.width=w;image.height=h;points.clear();
        x=(state?.x||0)*cover();y=(state?.y||0)*cover();paint();
      }
      function focus(){return {angle,z,x:x/cover(),y:y/cover()};}
      function render(canvas){
        const w=canvas.width,h=canvas.height;
        const scale=cover()*Math.max(w/image.width,h/image.height);
        const ctx=canvas.getContext('2d');
        ctx.clearRect(0,0,w,h);ctx.save();
        if(avatar){
          ctx.beginPath();ctx.arc(w/2,h/2,w/2,0,2*Math.PI);ctx.clip();
          ctx.fillStyle='#000';ctx.fillRect(0,0,w,h);
        }
        ctx.translate(w/2+x*w/image.width,h/2+y*h/image.height);ctx.rotate(angle*Math.PI/2);
        const pw=photo.width*scale,ph=photo.height*scale;
        if(canvas!==image)ctx.imageSmoothingQuality='high';
        ctx.drawImage(photo,-pw/2,-ph/2,pw,ph);ctx.restore();
      }
      function paint(){
        const w=photo.width*cover(),h=photo.height*cover();
        x=clamp(x,Math.max(0,((angle%2?h:w)-image.width)/2));
        y=clamp(y,Math.max(0,((angle%2?w:h)-image.height)/2));
        render(image);
        slider.value=String(z);value.textContent=Math.round(z*100)+'%';
      }
      function at(e){
        const r=image.getBoundingClientRect();
        return [((e.clientX-r.left)/r.width-.5)*image.width,((e.clientY-r.top)/r.height-.5)*image.height];
      }
      const center=()=>{
        const [a,b]=[...points.values()];
        return b?[(a[0]+b[0])/2,(a[1]+b[1])/2,Math.max(1,Math.hypot(b[0]-a[0],b[1]-a[1]))]:[a[0],a[1],1];
      };
      function scale(next,old=[0,0],now=old){
        const k=Math.max(1,Math.min(5,next)),factor=k/z;
        x=now[0]+(x-old[0])*factor;y=now[1]+(y-old[1])*factor;z=k;paint();
      }
      image.onpointerdown=e=>{
        if(e.button!==0||points.size>=2)return;
        e.preventDefault();points.set(e.pointerId,at(e));
        try{image.setPointerCapture(e.pointerId);}catch(_){}
      };
      image.onpointermove=e=>{
        if(!points.has(e.pointerId))return;
        const old=center();points.set(e.pointerId,at(e));const now=center();
        scale(z*now[2]/old[2],old,now);
      };
      image.onpointerup=image.onpointercancel=image.onlostpointercapture=e=>points.delete(e.pointerId);
      image.addEventListener('wheel',e=>{e.preventDefault();scale(z*Math.exp(-e.deltaY*.0015),at(e));},{passive:false});
      image.onkeydown=e=>{
        const dir={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
        if(dir){e.preventDefault();x+=dir[0]*8;y+=dir[1]*8;paint();}
      };
      slider.oninput=()=>scale(+slider.value);
      function reset(){angle=x=y=0;z=1;paint();}
      function rotate(){
        const before=cover();angle=(angle+1)%4;
        const k=cover()/before;[x,y]=[-y*k,x*k];paint();
      }
      tools.append(kcButton('Повернуть',rotate,'btn btn-ghost'),kcButton('Сбросить',reset,'btn btn-ghost'));
      let result=null;
      const resize=()=>{if(layer.isConnected)frame(focus());};
      layer.onDismiss=()=>{
        window.removeEventListener('resize',resize);
        points.clear();resolve(result);
      };
      const finish=value=>{if(layer.isConnected){result=value;kcDismiss();}};
      const actions=kcEl('div','gl-row');
      actions.append(kcButton('Отмена',()=>finish(null),'btn btn-ghost'));
      panel.append(image,kcEl('div','group-modal-hint','Сдвигайте фото одним пальцем, меняйте масштаб двумя.'),zoom,tools);
      if(wall){
        actions.append(kcButton('Готово',()=>{
          // Рисуем напрямую из исходного кадра. Тёмная подложка чата в файл не попадает.
          const out=kcEl('canvas'),k=1600/Math.max(image.width,image.height);
          out.width=Math.max(1,Math.round(image.width*k));out.height=Math.max(1,Math.round(image.height*k));
          render(out);
          const jpeg=out.toDataURL('image/jpeg',.88);
          if(!jpeg.startsWith('data:image/jpeg;base64,'))throw Error('wallpaper');
          finish({jpeg,state:focus()});
        }));
        window.addEventListener('resize',resize);
      }else if(avatar){
        actions.append(kcButton('Готово',()=>{
          finish(kcAvatarJpeg(image));
        }));
      }else{
        if(index+1<count)actions.append(kcButton('Пропустить',()=>finish(false),'btn btn-ghost'));
        panel.append(kcButton('Сохранить стикер',()=>finish(kcEncodeSquare(image))));
      }
      panel.append(actions);frame(wall?.state);
    });
  }finally{if(!existing)URL.revokeObjectURL(url);}
};
