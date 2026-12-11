function avatar(c,cls='av'){
  const d=document.createElement('div');d.className=cls;
  const img=new Image();const exts=['jpg','png','jpeg','webp'];let k=0;
  const letter=()=>{d.textContent=c[1].replace(/^(عمو|عمه|خاله|زن عمو|زندایی|دایی|آقا|بابا|مامان)\s*/,'').charAt(0)||c[1].charAt(0)};
  img.onload=()=>{d.textContent='';d.appendChild(img)};
  img.onerror=()=>{k++;k<exts.length?img.src=`image/${c[0]}.${exts[k]}`:letter()};
  letter();img.src=`image/${c[0]}.${exts[0]}`;
  return d;
}
