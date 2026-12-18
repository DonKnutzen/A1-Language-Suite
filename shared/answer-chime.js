/* Music-box answer sounds for the lesson check and the finale (synthesised, no files):
   every correct answer – a soft music-box arpeggio; 5 and 10 in a row – a longer, brighter phrase;
   a test with every answer right – a short music-box tune; any other finished test – a calm closing cadence.
   A wrong answer only resets the streak. Follows the arcade sound switch ('a1-arcade-sound'). */
(() => {
  'use strict';
  const soundOn=()=>{try{return localStorage.getItem('a1-arcade-sound')!=='off';}catch{return true;}};
  const reduced=()=>{try{return localStorage.getItem('a1-answer-chime')==='off';}catch{return false;}};
  let ctx=null,bus=null,streak=0,lastAt=0,lastName='';
  function ac(){
    if(!ctx){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;try{ctx=new C();}catch{return null;}
      // One gentle compressor + lowpass for everything: overlapping notes never clip (no crackle).
      const comp=ctx.createDynamicsCompressor();comp.threshold.value=-18;comp.knee.value=12;comp.ratio.value=4;comp.attack.value=.003;comp.release.value=.2;
      const out=ctx.createGain();out.gain.value=.9;bus=ctx.createBiquadFilter();bus.type='lowpass';bus.frequency.value=6500;
      bus.connect(comp).connect(out).connect(ctx.destination);}
    if(ctx.state==='suspended')ctx.resume?.();return ctx;
  }
  // Soft attack (12 ms) and a tail that reaches true zero before the oscillator stops: no clicks.
  function note(c,{f,at=0,dur=.3,type='sine',vol=.05,attack=.012,detune=0,cut=null}){
    try{
      const t=c.currentTime+.02+at,o=c.createOscillator(),g=c.createGain();
      o.type=type;o.frequency.value=f;o.detune.value=detune;
      g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+attack);
      g.gain.setTargetAtTime(0,t+attack,dur/4);
      let node=o;if(cut){const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=cut;o.connect(lp);node=lp;}
      node.connect(g).connect(bus);o.start(t);o.stop(t+attack+dur*1.6+.05);
    }catch{}
  }
  // Music-box tone: sine plus a slightly detuned twin.
  const box=(c,f,at,dur=.35,vol=.05)=>{note(c,{f,at,dur,vol});note(c,{f,at,dur,vol:vol*.7,detune:9});};
  const bass=(c,f,at,dur,vol=.05)=>note(c,{f,at,dur,type:'triangle',vol,attack:.02,cut:1400});
  const G5=784,st=(r,n)=>r*Math.pow(2,n/12),vary=()=>Math.pow(2,(Math.random()*2-1)/48);
  const S={
    correct(){const c=ac();if(!c)return;const k=vary();[1319,1568,2093].forEach((f,i)=>box(c,f*k,i*.055,.35,.05));},
    streak5(){const c=ac();if(!c)return;const r=G5*vary();[0,4,7,12].forEach((n,i)=>box(c,st(r,n),i*.06,.38,.05));[19,24].forEach((n,i)=>note(c,{f:st(r,n),at:.26+i*.06,dur:.25,vol:.016}));},
    streak10(){const c=ac();if(!c)return;const r=G5*vary();[0,4,7,12,16,19,24].forEach((n,i)=>box(c,st(r,n),i*.05,.4,.045));bass(c,r/2,0,.7);bass(c,r*.75,.3,.6,.035);[28,31,36,31,36].forEach((n,i)=>note(c,{f:st(r,n),at:.36+i*.06,dur:.22,vol:.013}));},
    perfect(){const c=ac();if(!c)return;const r=G5;[[0,0],[4,.09],[7,.18],[12,.27],[11,.40],[12,.49],[16,.58],[19,.70]].forEach(([n,t])=>box(c,st(r,n),t,.38,.05));
      const h=.86;[0,4,7,12,24].forEach((n,i)=>box(c,st(r,n),h+i*.015,1.3,.035));bass(c,r/2,h,1.3);[31,28,24,28,31,36].forEach((n,i)=>note(c,{f:st(r,n),at:h+.12+i*.07,dur:.25,vol:.014}));},
    done(){const c=ac();if(!c)return;const r=G5,chord=(ns,at,dur,vol=.035)=>ns.forEach((n,i)=>box(c,st(r,n),at+i*.03,dur,vol));
      chord([-7,-3,0],0,.5);bass(c,st(r,-19),0,.5,.04);chord([-5,-1,2],.32,.5);bass(c,st(r,-17),.32,.5,.04);chord([-12,-8,-5,0],.66,1.1,.038);bass(c,st(r,-24),.66,1.1,.05);note(c,{f:st(r,12),at:.8,dur:.6,vol:.014});}
  };
  const play=name=>{lastName=name;if(!soundOn()||reduced())return;S[name]?.();lastAt=Date.now();};
  /* One or more answers graded together (a page of tasks counts as one moment → one sound).
     perfect:true marks the last answer of a test in which every answer was right. */
  function answers(oks,{perfect=false}={}){
    let best=null;
    for(const ok of oks){if(ok){streak++;const ev=streak%10===0?'streak10':streak%5===0?'streak5':'correct';if(!best||rank[ev]>rank[best])best=ev;}else streak=0;}
    if(perfect){streak=0;return play('perfect');}
    if(best)play(best);
  }
  const rank={correct:1,streak5:2,streak10:3};
  window.A1Chime={
    answer:(ok,opts)=>answers([ok],opts),answers,
    perfect:()=>{streak=0;play('perfect');},
    // Test finished without a perfect run; waits briefly if an answer sound is still ringing.
    done:()=>{streak=0;const wait=Math.max(0,450-(Date.now()-lastAt));setTimeout(()=>play('done'),wait);},
    reset:()=>{streak=0;},
    get streak(){return streak;},
    get last(){return lastName;},
    preview:name=>S[name]?.()
  };
})();
