const Snd=(()=>{
  let ctx,master,timer,on=true,i=0;
  const scale=[261.6,293.7,329.6,392,440,523.3,392,329.6];
  function tone(f,t,dur,vol,type='sine',dest=master){
    const o=ctx.createOscillator(),g=ctx.createGain();
    o.type=type;o.frequency.value=f;
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.05);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
    o.connect(g);g.connect(dest);o.start(t);o.stop(t+dur+.1);
  }
  function music(){
    const t=ctx.currentTime+.05;
    tone(scale[i%8],t,2.4,.06,'triangle');
    if(i%4===0){[130.8,196,261.6].forEach(f=>tone(f,t,4.5,.035,'sine'))}
    i++;
  }
  return{
    start(){if(!ctx){ctx=new (window.AudioContext||window.webkitAudioContext)();master=ctx.createGain();master.gain.value=on?1:0;master.connect(ctx.destination);music();timer=setInterval(music,1200)}
      if(ctx.state==='suspended')ctx.resume()},
    click(){if(!ctx||!on)return;const t=ctx.currentTime;tone(880,t,.12,.12,'square');tone(1320,t+.04,.1,.06,'square')},
    tick(){if(!ctx||!on)return;tone(700+Math.random()*300,ctx.currentTime,.05,.04,'triangle')},
    win(){if(!ctx||!on)return;const t=ctx.currentTime;[523,659,784,1047].forEach((f,k)=>tone(f,t+k*.12,.6,.1,'triangle'))},
    toggle(){on=!on;if(master)master.gain.value=on?1:0;return on}
  };
})();
