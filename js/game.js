let SP=380;
const fitSP=()=>SP=Math.min(380,Math.max(260,innerWidth*.85));
const SAY=['خب… دختره یا پسر؟','ببینیم چند سالشه','قدش چقدره؟','وزنش رو ببینیم','شغلش چیه؟','اهل کجاست؟','عاشق چیه؟','اسمش با چی شروع می‌شه؟'];
const YAY=['به‌به!','ای جان!','چه جالب!','مبارکه!','عجب!','خوش‌سلیقه!'];
const say=t=>{const e=document.getElementById('say');e.textContent=t;e.classList.remove('show');void e.offsetWidth;e.classList.add('show')};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const Game={
  step:0,
  build(){
    fitSP();this.step=0;
    const tr=document.getElementById('track');tr.innerHTML='';tr.style.transition='none';tr.style.transform='translateX(0)';
    const n=STEPS.length;
    const line=document.createElement('div');line.className='tline';
    line.style.left=(-(n-1)*SP-420)+'px';line.style.width=((n-1)*SP+840)+'px';tr.appendChild(line);
    STEPS.forEach((s,i)=>{
      const d=document.createElement('div');d.className='node';d.style.left=(-i*SP)+'px';
      d.innerHTML=`<div class="ntitle">${s.label}</div><div class="slot" id="slot${i}">؟</div><div class="dot"></div>`;
      tr.appendChild(d);
    });
    void tr.offsetWidth;tr.style.transition='';
  },
  place(){
    fitSP();const n=STEPS.length,tr=document.getElementById('track'),line=tr.querySelector('.tline');if(!line)return;
    line.style.left=(-(n-1)*SP-420)+'px';line.style.width=((n-1)*SP+840)+'px';
    tr.querySelectorAll('.node').forEach((d,i)=>d.style.left=(-i*SP)+'px');
    tr.style.transform=`translateX(${this.step*SP}px)`;
  },
  offer(){
    const b=document.getElementById('reroll');
    return new Promise(res=>{
      const done=v=>{clearTimeout(t);b.onclick=null;b.classList.remove('show');res(v)};
      const t=setTimeout(()=>done(false),2800);
      b.onclick=()=>{Snd.click();done(true)};
      b.classList.add('show');
    });
  },
  async spin(i,not){
    const s=STEPS[i],slot=document.getElementById('slot'+i),final=pick(s.opts.filter(o=>o!==not));
    slot.parentElement.classList.remove('done');say(not?'باشه، یکی دیگه…':SAY[i]);
    slot.className='slot run';
    const steps=24;
    for(let k=0;k<steps;k++){
      slot.textContent=pick(s.opts);Snd.tick();
      await sleep(45+Math.pow(k/steps,3)*420);
    }
    slot.textContent=final;slot.className='slot lock';Snd.click();
    slot.parentElement.classList.add('done');say(pick(YAY));
    const h=document.getElementById('hero');h.classList.remove('hop');void h.offsetWidth;h.classList.add('hop');
    return final;
  },
  async run(){
    this.build();
    const ball=document.getElementById('ball'),tr=document.getElementById('track'),res=[];
    await sleep(500);
    for(let i=0;i<STEPS.length;i++){
      if(i>0){ball.classList.add('moving');this.step=i;tr.style.transform=`translateX(${i*SP}px)`;await sleep(1150);ball.classList.remove('moving')}
      let v=await this.spin(i);
      while(await this.offer())v=await this.spin(i,v);
      res.push(v);
      await sleep(250);
    }
    return res;
  }
};
