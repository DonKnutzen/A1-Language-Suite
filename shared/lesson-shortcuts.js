/* Course overview shortcuts: open tasks before the lesson check, a jump to the first open
   task, and direct entries to Finale & Arcade once the lesson check is passed. */
(() => {
  'use strict';
  const esc=s=>String(s??'').replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
  const TEXT={
    de:{audio:'Hörbeispiele',quiz:'10 Übungen',grammar:'Vertiefung',grammarCheck:'Abschluss-Test',comprehension:'Hörverstehen',open:(n,t)=>`Noch ${n} von ${t} ${t===1?'Aufgabe':'Aufgaben'} bis zum Lektionscheck`,openReady:n=>`Lektionscheck bereit · ${n} ${n===1?'Aufgabe':'Aufgaben'} noch offen`,ready:'Lektionscheck bereit',passed:'Lektionscheck bestanden',go:'Weiter',check:'Lektionscheck',finale:'Finale',arcade:'Arcade',arcadeLocked:'Arcade öffnet nach dem Finale',jump:'Direkt zu'},
    fr:{audio:'Exemples audio',quiz:'10 exercices',grammar:'Approfondir',grammarCheck:'Test final',comprehension:'Compréhension orale',open:(n,t)=>`Encore ${n} sur ${t} ${t===1?'tâche':'tâches'} avant le bilan`,openReady:n=>`Bilan prêt · encore ${n} ${n===1?'tâche':'tâches'} à faire`,ready:'Bilan prêt',passed:'Bilan réussi',go:'Continuer',check:'Bilan',finale:'Finale',arcade:'Arcade',arcadeLocked:'L’arcade s’ouvre après la finale',jump:'Aller à'},
    en:{audio:'Audio examples',quiz:'10 exercises',grammar:'Deepening',grammarCheck:'Final test',comprehension:'Listening',open:(n,t)=>`${n} of ${t} ${t===1?'task':'tasks'} left before the lesson check`,openReady:n=>`Lesson check ready · ${n} ${n===1?'task':'tasks'} still open`,ready:'Lesson check ready',passed:'Lesson check passed',go:'Continue',check:'Lesson check',finale:'Finale',arcade:'Arcade',arcadeLocked:'The arcade opens after the finale',jump:'Go to'}
  };
  // English courses keep their fixed explanation language (French or German) for the whole interface.
  const lang=(ui,course)=>course!=='en'&&window.A1Profile?.getUiLang?.()==='en'?'en':(TEXT[ui]?ui:'de');
  // course: 'fr' (French course, German UI), 'de' (German course, French UI) or 'en' (English courses).
  function summary(lesson,state,{course='fr',grammarCheck=false}={}){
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
  // arcade:false hides the arcade entry for courses without an arcade (only the finale is offered);
  // arcadeReady overrides the unlock check for courses with their own arcade (English B1).
  function html(lesson,state,{course='fr',ui='de',grammarCheck=false,arcade=true,arcadeReady}={}){
    const L=TEXT[lang(ui,course)],s=summary(lesson,state,{course,grammarCheck}),id=Number(lesson.id);
    if(arcadeReady!==undefined)s.arcade=!!arcadeReady;
    const btn=(cls,start,label,extra='')=>`<button type="button" class="lesson-shortcut ${cls}" data-shortcut-lesson="${id}" data-shortcut-start='${esc(JSON.stringify(start))}'${extra}>${label}</button>`;
    let note,buttons='';
    if(s.passed){
      note=`✓ ${esc(L.passed)}`;
      buttons=btn('is-finale',{step:'hard'},`🏆 ${esc(L.finale)}`)+(!arcade?'':s.arcade?btn('is-arcade',{step:'hard',arcade:true},`🕹️ ${esc(L.arcade)}`):`<button type="button" class="lesson-shortcut is-arcade" disabled title="${esc(L.arcadeLocked)}" aria-label="${esc(L.arcade)} · ${esc(L.arcadeLocked)}">🔒 ${esc(L.arcade)}</button>`);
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
