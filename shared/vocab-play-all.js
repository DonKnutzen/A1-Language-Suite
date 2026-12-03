/* "Play all" for the opening vocabulary of a lesson, as in French A1 and German A1:
   every phrase is read target language → native language → target language again,
   then the next phrase follows. Pause/resume, stop, an adjustable tempo (0.60×–1.60×)
   and the floating audio dock are included. When the list has further pages, playback
   turns the page itself and continues until the last phrase.

   Configuration through the script tag:
     <script src="../shared/vocab-play-all.js" data-target="en-GB" data-native="fr-FR" data-ui="fr"></script>
   data-native/data-ui may be "auto" for English B1 (German or French explanations).

   The player works on the existing markup: a `.lesson-core-phrases` block (or the
   container of `.lesson-audio-rows`) with `.lesson-core-phrase` rows holding the target
   text in <strong> and the translation in the first <small>. After the last repetition
   of a phrase, the row receives an `a1:phrase-heard` event (detail.index) so the course
   can record it exactly like a tap on its speaker button. */
(() => {
  'use strict';
  const doc=document,script=doc.currentScript||doc.querySelector('script[src*="vocab-play-all.js"]');
  const cfg=script?.dataset||{};
  const expl=()=>window.EN_EXPL||doc.documentElement.lang||'de';
  const nativeLang=()=>cfg.native&&cfg.native!=='auto'?cfg.native:(expl()==='fr'?'fr-FR':'de-DE');
  const uiLang=()=>cfg.ui&&cfg.ui!=='auto'?cfg.ui:(expl()==='fr'?'fr':'de');
  const targetLang=cfg.target||'en-GB';
  const NAMES={de:{en:'Englisch',es:'Spanisch',el:'Griechisch',fr:'Französisch',de:'Deutsch'},fr:{en:'anglais',es:'espagnol',el:'grec',fr:'français',de:'allemand'}};
  const UI={
    de:{play:'▶ Alle Vokabeln anhören',pause:'Ⅱ Pause',resume:'▶ Fortsetzen',stop:'■ Stopp',speed:'Tempo',dock:'Vokabeln',order:(t,n)=>`Jede Vokabel: ${t}, ${n}, dann noch einmal ${t}.`,unavailable:'Vorlesen ist in diesem Browser nicht verfügbar.'},
    fr:{play:'▶ Écouter tout le vocabulaire',pause:'Ⅱ Pause',resume:'▶ Reprendre',stop:'■ Arrêter',speed:'Vitesse',dock:'Vocabulaire',order:(t,n)=>`Chaque mot : ${t}, ${n}, puis encore ${t}.`,unavailable:'La lecture audio n’est pas disponible dans ce navigateur.'}
  };
  const L=()=>UI[uiLang()]||UI.de;
  const SPEED_KEY=`a1suite.vocabPlayAll.speed.${location.pathname.split('/').filter(Boolean).slice(-1)[0]||'course'}.${targetLang}`;
  const MIN=.6,MAX=1.6,STEP=.05;
  const clampSpeed=v=>Math.min(MAX,Math.max(MIN,Math.round((Number(v)||1)/STEP)*STEP));
  let speed=1;try{const s=localStorage.getItem(SPEED_KEY);if(s!==null)speed=clampSpeed(s);}catch{}
  let session=null,hooked=false,internal=false,dock=null;

  function quietly(fn){internal=true;try{return fn();}finally{internal=false;}}
  function quietCancel(){quietly(()=>window.A1Voice?.cancel?.());}
  function hook(){
    // Any other audio (a speaker button, a dialogue, a guide) stops the vocabulary run.
    const voice=window.A1Voice;if(hooked||!voice)return;hooked=true;
    for(const method of ['cancel','speak','speakSequence','speakDialogue']){
      const original=voice[method];if(typeof original!=='function')continue;
      voice[method]=function(...args){if(!internal)session?.stop();return original.apply(this,args);};
    }
  }
  function baseRate(lang){
    // The tempo saved in the shared voice settings wins, as in A1Voice.speakSequence.
    let r=NaN;try{r=Number((JSON.parse(localStorage.getItem('a1suite.voicePrefs.v2')||'{}')||{})[lang.toLowerCase()]?.rate);}catch{}
    if(Number.isFinite(r)&&r>=.65&&r<=1.2)return r;
    return window.A1Voice?.isApple?1:.82;
  }

  const visible=el=>!!el&&!el.hidden&&!el.closest('[hidden]');
  function sections(){
    const found=new Set(doc.querySelectorAll('.lesson-core-phrases'));
    doc.querySelectorAll('.lesson-audio-rows').forEach(rows=>{if(!rows.closest('.lesson-core-phrases')&&rows.querySelector('.lesson-core-phrase'))found.add(rows.parentElement);});
    return [...found].filter(s=>s&&s.querySelector('.lesson-core-phrase'));
  }
  function rowsOf(section){return [...section.querySelectorAll('.lesson-core-phrase')];}
  function rowText(row){
    const target=row.querySelector('strong')?.textContent?.trim()||'';
    const small=[...row.querySelectorAll('small')].find(s=>!s.hasAttribute('data-hint'));
    return {target,native:small?.textContent?.trim()||''};
  }
  const rowKey=(row,i)=>row.dataset.coreRow??String(i);
  function currentSection(){return sections().find(visible)||null;}

  // Turn to the next page of the vocabulary list; returns true when new rows appeared.
  function nextPage(section){
    const rows=rowsOf(section),lastShown=rows.map(visible).lastIndexOf(true);
    const hiddenLater=lastShown>=0&&rows.slice(lastShown+1).some(r=>!visible(r));
    let button=null;
    const next=section.querySelector('#audioNext');
    if(next&&!next.disabled)button=next;
    else if(hiddenLater)button=section.querySelector('.lesson-audio-pager .lesson-audio-switch,#switchAudioPage,#phrasePager');
    if(!button)return false;
    const scrollY=window.scrollY;
    quietly(()=>button.click());
    // Some courses redraw the page; keep the reader where they were.
    try{if(Math.abs(window.scrollY-scrollY)>2)window.scrollTo({top:scrollY,behavior:'instant'});}catch{}
    return true;
  }

  function collect(section){
    return rowsOf(section).map((row,i)=>({row,i})).filter(({row})=>visible(row)).map(({row,i})=>({key:rowKey(row,i),...rowText(row)})).filter(x=>x.target);
  }
  function findRow(key){
    for(const section of sections())for(const [i,row] of rowsOf(section).entries())if(rowKey(row,i)===key)return row;
    return null;
  }
  function highlight(key){
    doc.querySelectorAll('.lesson-core-phrase.vocab-play-current').forEach(r=>r.classList.remove('vocab-play-current'));
    if(key===null)return;
    const row=findRow(key);if(!row)return;
    row.classList.add('vocab-play-current');
  }
  function markHeard(key){
    const row=findRow(key);if(!row)return;
    row.classList.add('is-heard');
    const index=Number(row.dataset.coreRow);
    row.dispatchEvent(new CustomEvent('a1:phrase-heard',{bubbles:true,detail:{index:Number.isInteger(index)?index:null,target:rowText(row).target}}));
  }

  function start(section){
    const synth=window.speechSynthesis;
    if(!synth||typeof window.SpeechSynthesisUtterance==='undefined'||!window.A1Voice?.playUtterance){
      if(window.A1Voice?.showError)window.A1Voice.showError({error:'synthesis-unavailable'});else window.alert?.(L().unavailable);
      return null;
    }
    hook();session?.stop();quietCancel();
    const s={playing:true,done:false,section};
    let queue=[],pos=0,timer=null,run=0;
    const build=list=>list.flatMap(p=>{
      const parts=[{text:p.target,lang:targetLang}];
      if(p.native)parts.push({text:p.native,lang:nativeLang()});
      parts.push({text:p.target,lang:targetLang});
      return parts.map((part,k)=>({...part,key:p.key,first:k===0,last:k===parts.length-1}));
    });
    queue=build(collect(section));
    const clear=()=>{if(timer!==null)window.clearTimeout(timer);timer=null;};
    const finish=()=>{clear();s.playing=false;s.done=true;if(session===s)session=null;highlight(null);refresh();};
    function advancePage(){
      // At the end of a visible page, continue on the next one.
      const sec=s.section?.isConnected?s.section:currentSection();
      if(!sec)return false;
      const seen=new Set(queue.map(x=>x.key));
      if(!nextPage(sec))return false;
      const fresh=currentSection();if(!fresh)return false;
      s.section=fresh;ensureControls();
      const more=build(collect(fresh).filter(p=>!seen.has(p.key)));
      if(!more.length)return false;
      queue=queue.concat(more);return true;
    }
    function play(){
      clear();const mine=++run;
      if(pos>=queue.length&&!advancePage()){finish();return;}
      const item=queue[pos];
      if(item.first)highlight(item.key);
      const u=new window.SpeechSynthesisUtterance(item.text),voice=window.A1Voice.select?.(item.lang);
      u.lang=voice?.lang||item.lang;if(voice)u.voice=voice;
      u.rate=Math.min(2,Math.max(.4,baseRate(item.lang)*speed));u.pitch=1;u.volume=1;
      u.onend=()=>{
        if(mine!==run||!s.playing)return;
        if(item.last)markHeard(item.key);
        pos++;
        timer=window.setTimeout(()=>{timer=null;if(mine===run&&s.playing)play();},item.last?700:400);
      };
      u.onerror=e=>{
        if(mine!==run||!s.playing)return;
        const code=e?.error;if(code==='canceled'||code==='interrupted')return;
        window.A1Voice.showError?.(e);s.pause();
      };
      quietly(()=>window.A1Voice.playUtterance(u,item.lang));
    }
    s.pause=()=>{if(!s.playing||s.done)return;s.playing=false;run++;clear();quietCancel();refresh();};
    s.resume=()=>{if(s.playing||s.done)return;s.playing=true;refresh();quietCancel();play();};
    // Restart the current item so a tempo change is heard at once.
    s.restart=()=>{if(!s.playing||s.done)return;run++;clear();quietCancel();play();};
    s.stop=()=>{if(s.done)return;run++;clear();s.playing=false;s.done=true;if(session===s)session=null;highlight(null);refresh();};
    if(!queue.length)return null;
    session=s;refresh();
    // The first utterance starts inside the click handler (iOS needs the user gesture).
    play();
    return s;
  }

  const fmt=v=>`${v.toFixed(2).replace(/0$/,'').replace('.',',')}×`;
  function controlsHtml(){
    const t=L(),lang=uiLang(),names=NAMES[lang]||NAMES.de;
    const tName=names[targetLang.slice(0,2)]||targetLang,nName=names[nativeLang().slice(0,2)]||nativeLang();
    return `<div class="vocab-play-buttons"><button type="button" class="vocab-play-toggle" data-vocab-play aria-pressed="false">${t.play}</button><button type="button" class="vocab-play-stop" data-vocab-stop hidden>${t.stop}</button></div><label class="vocab-play-speed"><span>${t.speed}</span><input type="range" min="${MIN}" max="${MAX}" step="${STEP}" value="${speed}" data-vocab-speed aria-label="${t.speed}"><output data-vocab-speed-value>${fmt(speed)}</output></label><p class="vocab-play-order">${t.order(tName,nName)}</p>`;
  }
  function ensureControls(){
    for(const section of sections()){
      if(section.querySelector(':scope > .vocab-play-all'))continue;
      const box=doc.createElement('div');box.className='vocab-play-all';box.innerHTML=controlsHtml();
      const firstRow=section.querySelector('.lesson-audio-rows')||section.querySelector('.lesson-core-phrase');
      const anchor=firstRow&&firstRow.parentElement===section?firstRow:[...section.children].find(c=>c.contains(firstRow));
      if(anchor)section.insertBefore(box,anchor);else section.prepend(box);
      wire(box,section);
    }
    refresh();
  }
  function wire(box,section){
    box.querySelector('[data-vocab-play]').addEventListener('click',()=>{
      if(session&&!session.done){session.playing?session.pause():session.resume();return;}
      start(section);
    });
    box.querySelector('[data-vocab-stop]').addEventListener('click',()=>session?.stop());
    const range=box.querySelector('[data-vocab-speed]'),out=box.querySelector('[data-vocab-speed-value]');
    range.addEventListener('input',()=>{const v=clampSpeed(range.value);out.textContent=fmt(v);});
    range.addEventListener('change',()=>{
      speed=clampSpeed(range.value);try{localStorage.setItem(SPEED_KEY,String(speed));}catch{}
      doc.querySelectorAll('[data-vocab-speed]').forEach(r=>{if(r!==range)r.value=String(speed);});
      doc.querySelectorAll('[data-vocab-speed-value]').forEach(o=>o.textContent=fmt(speed));
      session?.restart();
    });
  }
  function refresh(){
    const t=L(),active=!!(session&&!session.done),playing=active&&session.playing;
    doc.querySelectorAll('.vocab-play-all').forEach(box=>{
      const toggle=box.querySelector('[data-vocab-play]'),stop=box.querySelector('[data-vocab-stop]');
      const text=!active?t.play:playing?t.pause:t.resume;
      if(toggle.textContent!==text)toggle.textContent=text;
      toggle.setAttribute('aria-pressed',String(playing));
      toggle.classList.toggle('is-playing',playing);
      stop.hidden=!active;
    });
    if(!dock&&window.A1AudioDock)dock=window.A1AudioDock.attach({label:t.dock,pause:t.pause,resume:t.resume,stop:t.stop,
      onToggle:()=>{if(session&&!session.done)session.playing?session.pause():session.resume();},onStop:()=>session?.stop()});
    if(dock){
      const anchor=doc.querySelector('.vocab-play-all');
      if(dock.options.anchor!==anchor&&active){dock.detach();dock.options.anchor=anchor;}
      dock.update({active,playing,label:t.dock});
    }
  }

  let pending=false;
  const schedule=()=>{if(pending)return;pending=true;(window.queueMicrotask||setTimeout)(()=>{pending=false;ensureControls();});};
  function init(){
    ensureControls();
    if(typeof MutationObserver==='function')new MutationObserver(schedule).observe(doc.body,{childList:true,subtree:true});
    // Leaving the page or hiding the vocabulary ends playback.
    window.addEventListener('pagehide',()=>session?.stop());
  }
  if(doc.readyState==='loading')doc.addEventListener('DOMContentLoaded',init);else init();
  window.A1VocabPlayAll={current:()=>session,stop:()=>session?.stop(),speed:()=>speed,refresh:ensureControls};
})();
