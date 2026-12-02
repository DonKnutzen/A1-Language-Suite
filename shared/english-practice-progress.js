/* Progress per skill for the English courses (anglais/, anglais-b1/, englisch/).
   Uses the shared A1PracticeProgress counters, but derives what is done from the data the
   English courses already save: topic practice, listening, reading, the speaking and writing
   tasks of each lesson, the registration form and the vocabulary trainer.
   Only the fields A1PracticeProgress needs are added (practiceDone, vocabKnown …); nothing is removed. */
(() => {
  'use strict';
  const TEXT={fr:{vocab:'Vocabulaire'},de:{vocab:'Wortschatz'}};
  function create({lang='fr',lessons,getState,save,view}){
    if(!window.A1PracticeProgress)return null;
    const vocabLessons=lessons.map(l=>({id:l.id,phrases:(window.A1_VOCABULARY_CONTENT||[]).filter(v=>(v.enLessons||[]).includes(l.id)).map(v=>[v.en,v.de])}));
    const grammarSets=lessons.flatMap(l=>(l.topics||[]).map(t=>({id:l.id+'-'+t.key,lesson:l.id,key:t.key,questions:t.practice||[]})));
    const listenIds=id=>(window.A1_COMPREHENSION_CONTENT?.[id]?.fields||[]).map((_,i)=>`L${id}-${i}`);
    const readIds=id=>(window.EN_A1_READING?.[id-1]?.fields||[]).map((_,i)=>`R${id}-${i}`);
    const P=window.A1PracticeProgress.create({lang,lessons:vocabLessons,grammarSets,
      listening:lessons.flatMap(l=>listenIds(l.id).map(id=>({id}))),reading:lessons.flatMap(l=>readIds(l.id).map(id=>({id}))),
      forms:[{id:'form'}],writing:lessons.map(l=>({id:'W'+l.id})),speaking:{lessons:lessons.map(l=>'S'+l.id)},
      bindings:{'[data-skill="grammar"]':'grammar','[data-skill="listening"]':'listening','[data-skill="reading"]':'reading','[data-skill="speaking"]':'speaking','[data-skill="writing"]':'messages','[data-skill="form"]':'forms','#trainingVocab':'vocab'},
      getState,save,view});
    function sync(){
      const s=getState(),add=(list,ids)=>{for(const id of ids)if(!list.includes(id))list.push(id);};
      for(const set of grammarSets)if(s.lessonWork?.[set.lesson]?.deepening?.[set.key]?.best!=null)set.questions.forEach(q=>P.recordGrammar(set,q));
      for(const key of ['masteredListening','masteredReading','writingDone','speakingDone'])if(!Array.isArray(s[key]))s[key]=[];
      for(const l of lessons){
        const work=s.lessonWork?.[l.id]||{},listen=s.training?.['listen-'+l.id],read=s.training?.['read-'+l.id];
        const li=listenIds(l.id);
        if(work.comprehension?.done||listen?.best!=null)li.forEach(id=>P.record('listening',id));
        // readiness counts correct answers: the share of the best score
        const lp=Math.max(work.comprehension?.done?100:0,Number(listen?.best||0));add(s.masteredListening,li.slice(0,Math.round(lp/100*li.length)));
        if(read?.best!=null){const ri=readIds(l.id);ri.forEach(id=>P.record('reading',id));add(s.masteredReading,ri.slice(0,Math.round(Number(read.best)/100*ri.length)));}
        if(work.writingDone===true)add(s.writingDone,['W'+l.id]);
        if(work.speakingDone===true)add(s.speakingDone,['S'+l.id]);
      }
      if(s.training?.form?.checked)add(s.writingDone,['form']);
      // vocabulary trainer: a word counts as known after two correct answers in a row
      const known=new Set(Object.entries(s.vocabularyTrainer?.items||{}).filter(([,v])=>Number(v?.streak)>=2).map(([id])=>{try{return String(JSON.parse(id)[1]).toLowerCase();}catch{return '';}}));
      for(const l of vocabLessons)for(const [en,meaning] of l.phrases)if(known.has(String(en).toLowerCase()))P.markVocab(l.id,en,meaning,true);
    }
    // Skill training page: readiness bars above the theme card, a counter on every skill button.
    function decorateTraining(root,{onVocab}={}){
      sync();
      const card=root.querySelector('section.card'),grid=root.querySelector('.en-skill-grid');if(!card||!grid)return;
      card.insertAdjacentHTML('beforebegin',P.readiness());
      grid.insertAdjacentHTML('afterend',`<div class="en-skill-grid"><button class="secondary-btn" id="trainingVocab">${(TEXT[lang]||TEXT.fr).vocab}</button></div>`);
      root.querySelector('#trainingVocab').onclick=()=>onVocab?.();
      P.decorate();
    }
    return {...P,sync,decorateTraining};
  }
  window.A1EnglishPracticeProgress={create};
})();
