const $=id=>document.getElementById(id);
let me=null;
function show(id){document.querySelectorAll('.screen').forEach(s=>s.classList.toggle('active',s.id===id))}
function buildPick(){
  const box=$('chars');box.innerHTML='';
  CHARS.forEach((c,i)=>{
    const el=document.createElement('div');el.className='char';el.style.animationDelay=i*22+'ms';
    el.appendChild(avatar(c));el.append(c[1]);
    el.onclick=()=>{Snd.click();me=c;play()};
    box.appendChild(el);
  });
}
function confetti(){
  for(let i=0;i<60;i++){
    const c=document.createElement('i');c.className='conf';
    c.style.left=Math.random()*100+'vw';c.style.animationDuration=(2+Math.random()*2.5)+'s';
    c.style.opacity=.5+Math.random()*.5;c.style.transform=`rotate(${Math.random()*360}deg)`;
    document.body.appendChild(c);setTimeout(()=>c.remove(),5000);
  }
}
async function play(){
  show('game');$('who').textContent='پارتنر آینده‌ی '+me[1];
  $('heroAv').replaceChildren(avatar(me));
  const r=await Game.run();
  await sleep(700);
  const card=$('card');card.innerHTML='';
  card.appendChild(avatar(me,'av'));
  card.insertAdjacentHTML('beforeend',`<h3>پارتنر آینده‌ی ${me[1]}</h3><div class="brand">maziar-challenge</div>`+
    STEPS.map((s,i)=>`<div class="row"><span>${s.label}</span><b>${r[i]}</b></div>`).join(''));
  show('result');Snd.win();confetti();
}
$('btnStart').onclick=()=>{Snd.start();Snd.click();buildPick();show('pick')};
$('again').onclick=()=>{Snd.click();play()};
$('change').onclick=()=>{Snd.click();show('pick')};
$('mute').onclick=e=>{e.currentTarget.classList.toggle('off',!Snd.toggle())};

for(let i=0;i<26;i++){
  const p=document.createElement('i'),s=2+Math.random()*4;
  p.style.cssText=`left:${Math.random()*100}%;width:${s}px;height:${s}px;animation-duration:${10+Math.random()*14}s;animation-delay:-${Math.random()*24}s`;
  $('dust').appendChild(p);
}
addEventListener('resize',()=>Game.place());
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
