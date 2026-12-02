/* Spanish A1: correct-answer pronunciation after a response is marked. German text is never read with the Spanish voice. */
(() => {
  'use strict';
  const clean=value=>String(value??'').replace(/\|/g,'').trim();
  const norm=s=>clean(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[.,;:!?¿¡«»“”„"]/g,'').replace(/\s+/g,' ').trim();
  // Typical German function words; a Spanish answer practically never contains them.
  const GERMAN=/\b(?:ich|du|wir|ihr|sie|der|die|das|und|ist|sind|nicht|ein|eine|einen|mit|von|zu|im|auf|wie|was|wo|bitte|heißt|kommst|wohne|habe|hat|guten|morgen|abend|danke)\b|[äöüß]/i;
  // All German translations of the course: an answer equal to one of them is German, not Spanish.
  let nativeSet=null;
  function natives(){
    if(nativeSet)return nativeSet;
    nativeSet=new Map();
    for(const l of window.ES_A1_DATA?.lessons||[])for(const [es,de] of l.phrases||[])if(!nativeSet.has(norm(de)))nativeSet.set(norm(de),es);
    return nativeSet;
  }
  function looksSpanish(text){const t=clean(text);if(!t||GERMAN.test(t)||natives().has(norm(t)))return false;return true;}
  function resolve(task={},audio='',answer='',lesson={}){
    const correct=clean(answer||task.answer||task.o?.[task.a]);
    const explicit=clean(audio||task.audio);
    if(explicit)return explicit.includes('___')?explicit.replace(/___/g,correct):explicit;
    const phrases=lesson.phrases||[];
    const byNative=phrases.find(p=>norm(p[1])===norm(correct));if(byNative)return clean(byNative[0]);
    const byTarget=phrases.find(p=>norm(p[0])===norm(correct));if(byTarget)return clean(byTarget[0]);
    const prompt=clean(task.prompt||task.q);
    if(prompt.includes('___')&&!GERMAN.test(prompt.replace(/___/g,'')))return prompt.replace(/___/g,correct);
    const known=natives().get(norm(correct));if(known)return clean(known);
    return looksSpanish(correct)?correct:'';
  }
  function play(text){if(text)window.A1Voice?.speak(text,{lang:'es-ES',rate:.8});}
  function mount(root,{task={},text='',answer='',lesson={},playAudio=play}={}){
    if(!root)return;
    const audio=resolve(task,text,answer,lesson);if(!audio)return;
    root.querySelectorAll('[data-answer-replay]').forEach(button=>button.remove());
    const button=document.createElement('button');button.type='button';button.className='tiny-btn answer-audio-repeat';
    button.dataset.answerReplay='';button.dataset.answerAudio=audio;button.dataset.answerLang='es-ES';
    button.textContent='🔊 Richtige Antwort anhören';button.setAttribute('aria-label','Richtige Antwort anhören: '+audio);
    button.onclick=()=>playAudio(audio);root.append(button);return button;
  }
  window.ES_A1_ANSWER_AUDIO={resolve,mount,play,looksSpanish};
})();
