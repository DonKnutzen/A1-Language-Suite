/* English B1 is one course with two explanation languages: German or French.
   The English material (examples, exercises, answers, recordings) is the same;
   explanations, translations, close-meaning distractors and the notes that
   compare English with the learner's own language live in de/ and fr/.
   Progress stays separate per explanation language, so existing learners keep
   their state and cloud slot (englisch-b1 / anglais-b1). */
(() => {
  'use strict';
  const KEY='a1suite.englishB1.explanation';
  const LANGS=['de','fr'];
  const PACK_VERSION='audit-1';
  const fromUrl=new URLSearchParams(location.search).get('expl');
  let stored=null;try{stored=localStorage.getItem(KEY);}catch{}
  const suite=()=>{try{const p=JSON.parse(localStorage.getItem('a1suite.currentProfile')||'null');return p?.uiLang||localStorage.getItem('a1suite.uiLang');}catch{return null;}};
  const lang=LANGS.includes(fromUrl)?fromUrl:LANGS.includes(stored)?stored:suite()==='fr'?'fr':'de';
  if(fromUrl&&LANGS.includes(fromUrl)){try{localStorage.setItem(KEY,fromUrl);}catch{}}

  window.EN_EXPL=lang;
  // Choose the German or the French variant of a text written in both languages.
  window.byLang=(de,fr)=>lang==='fr'?fr:de;
  window.A1_APP_META=lang==='fr'
    ?{course:'anglais-b1',stateBaseKey:'anglaisB1State_v1',explanation:'fr'}
    :{course:'englisch-b1',stateBaseKey:'englischB1State_v1',explanation:'de'};
  document.documentElement.lang=lang;

  window.EN_EXPLANATION={
    lang,
    languages:LANGS,
    packVersion:PACK_VERSION,
    // Writes the explanation-language scripts in place, so they run in document order.
    pack(names){for(const name of names)document.write(`<script src="${lang}/${name}.js?v=${PACK_VERSION}"><\/script>`);},
    // The course page is rebuilt from the other language pack; progress is kept per language.
    switchTo(next){
      if(!LANGS.includes(next)||next===lang)return;
      try{localStorage.setItem(KEY,next);}catch{}
      const url=new URL(location.href);url.searchParams.set('expl',next);url.hash='';location.replace(url.href);
    },
    // Static page text: elements carry the French text in data-fr / data-fr-<attribute>.
    localize(root=document){
      if(lang!=='fr')return;
      for(const el of root.querySelectorAll('[data-fr]'))el.textContent=el.dataset.fr;
      for(const el of root.querySelectorAll('*'))for(const a of [...el.attributes])if(a.name.startsWith('data-fr-'))el.setAttribute(a.name.slice(8),a.value);
    }
  };
})();
