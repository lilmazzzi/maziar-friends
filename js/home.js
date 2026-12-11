const $=id=>document.getElementById(id);
function route(){
  const id=['about','chars'].includes(location.hash.slice(1))?location.hash.slice(1):'home';
  document.querySelectorAll('.page').forEach(p=>p.classList.toggle('active',p.id===id));
  document.querySelectorAll('.nav a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+id));
  scrollTo(0,0);document.querySelector('main').scrollTop=0;
}
CHARS.forEach((c,i)=>{
  const el=document.createElement('button');el.className='char';el.style.animationDelay=i*22+'ms';
  el.append(avatar(c),c[1]);
  el.onclick=()=>{$('iAv').replaceChildren(avatar(c));$('iName').textContent=c[1];$('iText').textContent=BIOS[c[0]]||'';$('info').showModal()};
  $('list').appendChild(el);
});
$('info').onclick=e=>{if(e.target===e.currentTarget)e.currentTarget.close()};
addEventListener('hashchange',route);route();
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
