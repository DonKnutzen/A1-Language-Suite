/* Course overview shortcuts: open tasks before the lesson check, a jump to the first open
   task, and direct entries to Finale & Arcade once the lesson check is passed. */
(() => {
  'use strict';
  const esc=s=>String(s??'').replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
  const TEXT={
    de:{apply:'Sprechen & Schreiben',audio:'Hörbeispiele',quiz:'10 Übungen',grammar:'Vertiefung',grammarCheck:'Abschluss-Test',comprehension:'Hörverstehen',open:(n,t)=>`Noch ${n} von ${t} ${t===1?'Aufgabe':'Aufgaben'} bis zum Lektionscheck`,openReady:n=>`Lektionscheck bereit · ${n} ${n===1?'Aufgabe':'Aufgaben'} noch offen`,ready:'Lektionscheck bereit',passed:'Lektionscheck bestanden',go:'Weiter',check:'Lektionscheck',finale:'Finale',arcade:'Arcade',arcadeLocked:'Arcade öffnet nach dem Finale',jump:'Direkt zu'},
    fr:{apply:'Oral et écrit',audio:'Exemples audio',quiz:'10 exercices',grammar:'Approfondir',grammarCheck:'Test final',comprehension:'Compréhension orale',open:(n,t)=>`Encore ${n} sur ${t} ${t===1?'tâche':'tâches'} avant le bilan`,openReady:n=>`Bilan prêt · encore ${n} ${n===1?'tâche':'tâches'} à faire`,ready:'Bilan prêt',passed:'Bilan réussi',go:'Continuer',check:'Bilan',finale:'Finale',arcade:'Arcade',arcadeLocked:'L’arcade s’ouvre après la finale',jump:'Aller à'},
    en:{apply:'Speaking & writing',audio:'Audio examples',quiz:'10 exercises',grammar:'Deepening',grammarCheck:'Final test',comprehension:'Listening',open:(n,t)=>`${n} of ${t} ${t===1?'task':'tasks'} left before the lesson check`,openReady:n=>`Lesson check ready · ${n} ${n===1?'task':'tasks'} still open`,ready:'Lesson check ready',passed:'Lesson check passed',go:'Continue',check:'Lesson check',finale:'Finale',arcade:'Arcade',arcadeLocked:'The arcade opens after the finale',jump:'Go to'}
  };
  const lang=ui=>window.A1Profile?.getUiLang?.()==='en'?'en':(TEXT[ui]?ui:'de');
  // course: 'fr' (French course, German UI) or 'de' (German course, French UI).
  // Spanish course: progress comes from its lesson practice (deepening topics, lesson check, speaking & writing).
  function spanishSummary(lesson,state,p){
    const P=window.ES_A1_PRACTICE,id=lesson.id;
    const targets=[...new Set((lesson.phrases||[]).map(x=>x?.[0]).filter(Boolean))],heard=new Set(Array.isArray(p.heardPhrases)?p.heardPhrases:[]);
    const quiz=Number(state.lessonQuizBest?.[id]||0)>=70,d=P?.deepeningProgress(state,id)||{done:0,total:0};
    const tasks=[{key:'audio',done:targets.length>0&&targets.every(x=>heard.has(x)),start:{step:'listen'}},{key:'quiz',done:quiz,start:{step:'listen',mode:'exercise'}},{key:'grammar',done:p.grammarRead===true&&d.done>=d.total,start:{step:'grammar',nextIncomplete:true}}];
    if(P?.comprehension?.(id))tasks.push({key:'comprehension',done:p.comprehension?.done===true,start:{step:'comprehension'}});
    const best=P?.checkBest(state,id)||0,attempted=p.check?.best!=null,passed=attempted&&best>=(P?.PASS||80);
    const apply={key:'apply',done:p.speakingDone===true&&p.writingDone===true,start:{step:'apply'}};
    return {tasks,open:tasks.filter(t=>!t.done),apply,ready:state.doneLessons?.includes(id)||attempted||quiz,passed,arcade:!!window.A1_GAME_HARD?.arcadeUnlocked?.('es',state,id),hard:!!window.A1_GAME_HARD?.supports?.('es',id)};
  }
  function summary(lesson,state,{course='fr',grammarCheck=false}={}){
    if(course==='es'){const w=state.lessonWork?.[lesson.id];return spanishSummary(lesson,state,w&&typeof w==='object'&&!Array.isArray(w)?w:{});}
    const id=lesson.id,work=state.lessonWork?.[id],p=work&&typeof work==='object'&&!Array.isArray(work)?work:{};
    const targets=[...new Set((lesson.phrases||[]).map(x=>x?.[0]).filter(Boolean))],heard=new Set(Array.isArray(p.heardPhrases)?p.heardPhrases:[]);
    const quiz=grammarCheck?p.quizDone===true:Number(state.lessonQuizBest?.[id]||0)>=70;
    const audio=targets.length>0&&targets.every(x=>heard.has(x));
    // The lesson page records how many topic pages it has; until then only finished practice counts.
    const plan=p.grammarTopics,grammar=plan&&Number(plan.total)>0?Number(plan.done)>=Number(plan.total):false;
    const comprehension=p.comprehension?.done===true;
    const mastery=Number(state.lessonMasteryBest?.[id]||0);
    const attempted=!!(state.lessonMasteryLast&&Object.prototype.hasOwnProperty.call(state.lessonMasteryLast,id));
    const passed=mastery>=80,complete=state.doneLessons?.includes(id)||passed;
    const tasks=[{key:'audio',done:audio,start:{step:'listen'}},{key:'quiz',done:quiz,start:{step:'listen',mode:'exercise'}},{key:'grammar',done:grammar,start:{step:'grammar',nextIncomplete:true}}];
    if(grammarCheck)tasks.push({key:'grammarCheck',done:!!window.FR_A1_LESSON1?.grammarCheckTried?.(state),start:{step:'grammar-check'}});
    tasks.push({key:'comprehension',done:comprehension,start:{step:'comprehension'}});
    const ready=complete||attempted||(quiz&&comprehension);
    const arcade=!!window.A1_GAME_HARD?.arcadeUnlocked?.(course,state,id);
    return {tasks,open:tasks.filter(t=>!t.done),ready,passed,arcade};
  }
  function html(lesson,state,{course='fr',ui='de',grammarCheck=false}={}){
    const L=TEXT[lang(ui)],s=summary(lesson,state,{course,grammarCheck}),id=Number(lesson.id);
    const btn=(cls,start,label,extra='')=>`<button type="button" class="lesson-shortcut ${cls}" data-shortcut-lesson="${id}" data-shortcut-start='${esc(JSON.stringify(start))}'${extra}>${label}</button>`;
    let note,buttons='';
    if(course==='es'&&s.passed&&(!s.apply.done||!s.hard)){
      note=`✓ ${esc(L.passed)}`;
      buttons=s.apply.done?'':btn('is-next',s.apply.start,`${esc(L.go)}: ${esc(L.apply)} →`);
    }else if(s.passed){
      note=`✓ ${esc(L.passed)}`;
      buttons=btn('is-finale',{step:'hard'},`🏆 ${esc(L.finale)}`)+(s.arcade?btn('is-arcade',{step:'hard',arcade:true},`🕹️ ${esc(L.arcade)}`):`<button type="button" class="lesson-shortcut is-arcade" disabled title="${esc(L.arcadeLocked)}" aria-label="${esc(L.arcade)} · ${esc(L.arcadeLocked)}">🔒 ${esc(L.arcade)}</button>`);
    }else if(s.ready){
      note=s.open.length?esc(L.openReady(s.open.length)):esc(L.ready);
      buttons=btn('is-check',{step:'check'},`${esc(L.check)} →`)+(s.open.length?btn('is-next is-secondary',s.open[0].start,esc(L[s.open[0].key]),` aria-label="${esc(L.jump)}: ${esc(L[s.open[0].key])}"`):'');
    }else{
      note=esc(L.open(s.open.length,s.tasks.length));
      buttons=btn('is-next',s.open[0].start,`${esc(L.go)}: ${esc(L[s.open[0].key])} →`);
    }
    return `<div class="lesson-shortcuts" data-i18n-ignore><span class="lesson-shortcut-note">${note}</span><span class="lesson-shortcut-actions">${buttons}</span></div>`;
  }
  // open(lessonId, startAt) opens the lesson at the given step.
  function wire(root,open){
    root.querySelectorAll('[data-shortcut-lesson]').forEach(b=>b.onclick=e=>{
      e.stopPropagation();let start={};try{start=JSON.parse(b.dataset.shortcutStart||'{}');}catch{}
      open(Number(b.dataset.shortcutLesson),start);
    });
  }
  window.A1LessonShortcuts={summary,html,wire};
})();
