
class Cap extends AudioWorkletProcessor{
  constructor(){super();this.step=sampleRate/24000;this.t=0;this.sum=0;this.n=0;this.i=0;this.buf=new Int16Array(480);}
  process(inp){
    const x=inp[0][0];if(!x)return true;
    for(let k=0;k<x.length;k++){
      this.sum+=x[k];this.n++;
      if(++this.t<this.step)continue;
      this.t-=this.step;this.buf[this.i++]=Math.max(-1,Math.min(1,this.sum/this.n))*32767;this.sum=this.n=0;
      if(this.i===480){this.port.postMessage(this.buf.buffer,[this.buf.buffer]);this.buf=new Int16Array(480);this.i=0;}
    }
    return true;
  }
}
class Play extends AudioWorkletProcessor{
  constructor(){
    super();
    // Все размеры в отсчётах 24 кГц. Один голосовой кадр = 480 отсчётов.
    this.r=new Float32Array(24000);
    this.w=0;this.p=0;this.on=false;this.muted=false;
    this.target=2880; // 120 мс на старте
    this.clock=0;this.last=-1;this.jitter=0;this.calm=0;
    this.bridge=0;this.period=0;this.bridgeMax=Math.round(sampleRate*.032);
    this.holdUntil=0;this.rejoining=false;this.limit=11520; // 480 мс
    this.rate=1;this.tail=0;this.fade=0;this.from=0;
    this.port.onmessage=e=>this.push(e.data);
  }
  // Для короткого провала выбираем похожий участок последних 15 мс.
  // Ограниченный поиск без выделения памяти в аудиопотоке.
  findPeriod(){
    const r=this.r,n=r.length,end=this.w+n;
    let best=Infinity,period=240;
    for(let lag=60;lag<=360;lag+=2){
      let err=0;
      for(let i=1;i<=48;i+=3){
        const d=r[(end-i)%n]-r[(end-lag-i)%n];
        err+=d*d;
      }
      if(err<best){best=err;period=lag;}
    }
    return period;
  }
  push(data){
    if(data==='mute'){
      // Доигрываем остаток речи. Пауза микрофона не считается потерей сети.
      this.muted=true;this.bridge=0;this.rejoining=false;this.last=-1;this.jitter=0;
      return;
    }
    if(!data.length)return;
    if(this.bridge){
      this.from=this.tail;this.fade=0;this.bridge=0;
    }
    this.muted=false;
    if(this.last>=0){
      const interval=(this.clock-this.last)*24000/sampleRate;
      const diff=Math.abs(interval-this.prevSize);
      // Среднее сглаживает редкие провалы. Запоминаем и сам пик,
      // оставляя ещё два кадра на колебания времени доставки.
      if(interval>=1680){
        const peak=Math.min(this.limit,480*(Math.round(interval/480)+2));
        if(peak>=this.target){
          this.target=peak;
          this.holdUntil=this.clock+sampleRate*12;
          this.calm=0;
        }
        // После долгого обрыва старых кадров может уже не быть.
        if(!this.on&&interval>13440)this.rejoining=true;
      }
      this.jitter+=(Math.min(diff,4800)-this.jitter)/16;
    }
    this.last=this.clock;this.prevSize=data.length;
    for(let i=0;i<data.length;i++)this.r[this.w++%this.r.length]=data[i];
    // После зависания не воспроизводим накопившуюся речь с большой задержкой.
    if(this.w-this.p>this.target+5760){
      this.p=this.w-this.target;this.from=this.tail;this.fade=0;this.rate=1;
    }
  }
  process(_,out){
    const o=out[0][0],have=this.w-this.p;
    this.clock+=o.length;
    // 80–480 мс. Учитываем разброс времени доставки декодированных кадров.
    const wanted=Math.min(this.limit,1920+480*Math.ceil(Math.max(0,4*this.jitter-240)/480));
    const startAt=this.rejoining?Math.min(this.target,3840):this.target;
    if(!this.on && (have>=startAt || (this.muted&&have>=2))){
      this.on=true;this.rejoining=false;this.from=this.tail;this.fade=0;this.rate=1;
    }
    if(this.on&&!this.muted){
      if(wanted>this.target){this.target=wanted;this.calm=0;}
      else if(this.clock>=this.holdUntil&&(this.calm+=o.length)>=sampleRate*4){
        this.target=Math.max(wanted,this.target-(this.target>4800?960:480));this.calm=0;
      }
    }
    // Плавно устраняем избыток задержки и небольшой дрейф часов.
    const excess=have-this.target;
    const goal=this.muted?1:excess>1920?1.04:excess>240?1.015:excess < -1920 ? 0.97 : excess < -480 ? 0.985 : 1;
    this.rate+=(goal-this.rate)*Math.min(1,o.length/(sampleRate*.08));
    const step=24000/sampleRate*this.rate,ramp=1/(sampleRate*.004);
    for(let k=0;k<o.length;k++){
      if(this.on&&this.w-this.p<2){
        if(!this.muted&&this.w>=480&&this.bridge<this.bridgeMax){
          if(!this.bridge){
            this.period=this.findPeriod();this.anchor=this.tail;
          }
          const t=this.bridge*24000/sampleRate;
          const j=this.w-this.period+(t%this.period),i=Math.floor(j);
          const a=this.r[i%this.r.length];
          const b=this.r[(i+1===this.w?this.w-this.period:i+1)%this.r.length];
          const mix=Math.min(1,t/36);
          const v=this.anchor*(1-mix)+(a+(b-a)*(j-i))*mix;
          this.tail=o[k]=v*(1-this.bridge/this.bridgeMax);
          this.bridge++;continue;
        }
        this.bridge=0;this.on=false;this.p=this.w;this.calm=0;
        if(!this.muted){
          this.target=Math.min(this.limit,this.target+960);
          this.holdUntil=this.clock+sampleRate*12;
          this.port.postMessage(this.target);
        }
      }
      if(!this.on){
        this.tail*=.96;o[k]=this.tail;
        if(Math.abs(this.tail)<.00001){this.tail=0;o.fill(0,k);break;}
        continue;
      }
      const i=Math.floor(this.p),f=this.p-i;
      const v=this.r[i%this.r.length]*(1-f)+this.r[(i+1)%this.r.length]*f;
      this.fade=Math.min(1,this.fade+ramp);
      this.tail=o[k]=this.from*(1-this.fade)+v*this.fade;
      this.p+=step;
    }
    return true;
  }
}
registerProcessor('k-cap',Cap);registerProcessor('k-play',Play);