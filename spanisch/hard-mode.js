/* Spanish A1 Finale & Arcade: the shared game Hard Mode (shared/game-hard-mode.js) with the Spanish
   lesson content (hard-mode-content.js), plus the quiz show „Millionen-Turm“ (shared/quiz-show.js).
   Unlocks with a passed lesson check (≥ 80 %). Normal lesson completion does not depend on it.
   State: lessonWork[id].hardMode = {games:{attempt,history,arcade}, quiz:{game,best,stars}}. */
(() => {
  'use strict';
  const esc=s=>String(s??'').replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
  const norm=(s,strict=true)=>{let t=String(s??'').normalize('NFC').trim().toLowerCase().replace(/[¿¡.,;:!?«»"“”]/g,' ').replace(/\s+/g,' ').trim();if(!strict)t=t.normalize('NFD').replace(/[̀-̂̈]/g,'').normalize('NFC');return t;};
  // Accents count (sí/si, él/el); ñ is always a different letter. Numbers accept digits with or without spaces.
  function matches(value,answers,policy={}){
    const raw=String(value??'').trim();if(!raw)return false;
    const strict=policy.strictAccents!==false;
    return answers.some(a=>{const exp=norm(a,strict),got=norm(raw,strict);if(got===exp)return true;
      if(/^[\d\s]+$/.test(exp))return got.replace(/\s/g,'')===exp.replace(/\s/g,'');
      return false;});
  }
  const unlocked=(state,id)=>window.ES_A1_PRACTICE?window.ES_A1_PRACTICE.checkBest(state,id)>=window.ES_A1_PRACTICE.PASS:false;
  const supported=id=>!!window.A1_GAME_HARD?.supports('es',id);
  // The best completed and passed finale round, for the badge in the course overview.
  function achievement(state,id){
    const g=state.lessonWork?.[id]?.hardMode?.games;
    const ok=a=>a?.kind==='hard-games'&&a.phase==='reviewed'&&!!a.completedAt&&a.result?.passed===true&&Number(a.result.total)>0;
    return [g?.attempt,...(g?.history||[])].filter(ok).sort((a,b)=>b.result.correct/b.result.total-a.result.correct/a.result.total)[0]||null;
  }
  function grade(a){if(!a)return null;const p=a.result.correct*100/a.result.total;return p>=90&&!a.hintsUsed?'A+':p>=80?'A':p>=70?'B':p>=60?'C':'D';}
  const achievementClass=a=>a?'is-hard-achieved '+(grade(a)==='A+'?'is-hard-gold':'is-hard-flag-es'):'';
  function achievementBadge(a){const mark=grade(a);if(!mark)return '';const names={'A+':'Gold · ab 90 %, ohne Hilfe',A:'Sehr gut · ab 80 %',B:'Gut · 70–79 %',C:'Befriedigend · 60–69 %',D:'Bestanden · 50–59 %'};
    return `<span class="hard-achievement-badge" data-hard-achievement-badge data-grade="${esc(mark)}" title="${esc(names[mark])}">🏆 ${esc(mark)}</span>`;}
  function quizStore(state,id){
    const hm=()=>((state.lessonWork||={})[id]||={}).hardMode||={};const cur=state.lessonWork?.[id]?.hardMode?.quiz,Q=()=>hm().quiz||={};
    return {game:cur?.game||null,best:cur?.best||0,stars:cur?.stars||0,keep(g){if(g)Q().game=g;else delete Q().game;},end(score,stars){const q=Q();if(score>(q.best||0))q.best=score;q.stars=Math.max(q.stars||0,stars);}};
  }
  function quizEntryHtml(lesson,state){
    if(!window.A1_QUIZ_SHOW)return '';const open=unlocked(state,lesson.id),Q=quizStore(state,lesson.id);
    const label=!open?'Gesperrt':Q.game?`Fortsetzen · Frage ${Number(Q.game.level)+1} →`:Q.best?`🏆 ${window.A1_QUIZ_SHOW.money(Q.best,'es')} ${'★'.repeat(Q.stars)}${'☆'.repeat(3-Q.stars)}`:'Spielen →';
    return `<section class="quiz-entry-card ${open?'is-unlocked':'is-locked'}" aria-label="Millionen-Turm"><button type="button" class="quiz-entry-button" data-quiz-entry ${open?'':'disabled'}><strong>Millionen-Turm<small>12 Fragen · immer schwerer</small></strong><span>${esc(label)}</span></button>${open?'':'<small class="quiz-entry-hint">Öffnet sich zusammen mit Finale & Arcade</small>'}</section>`;
  }
  // Entries shown on the lesson-check page of the lesson.
  function entryHtml(lesson,state){
    if(!supported(lesson.id))return '';
    return `<div class="es-hard-entries">${window.A1_GAME_HARD.entryHtml({course:'es',lesson,state,unlocked:unlocked(state,lesson.id)})}${quizEntryHtml(lesson,state)}${unlocked(state,lesson.id)?'':`<p class="muted es-hard-hint">Finale & Arcade öffnen sich, sobald du den Lektions-Check mit mindestens ${window.ES_A1_PRACTICE?.PASS||80} % bestanden hast.</p>`}</div>`;
  }
  function wireEntry(root,{lesson,view,state,save,onBack}){
    root.querySelector('[data-hard-start]')?.addEventListener('click',()=>render({lesson,view,state,save,onBack}));
    root.querySelector('[data-quiz-entry]')?.addEventListener('click',()=>openQuiz({lesson,view,state,save,onBack}));
  }
  function render({lesson,view,state,save,onBack,arcade=false}){
    if(!supported(lesson.id)||!unlocked(state,lesson.id))return onBack();
    window.A1Voice?.cancel();
    window.A1_GAME_HARD.render({course:'es',lesson,view,state,save,onBack,arcade});
    window.scrollTo?.({top:0,behavior:'instant'});
  }
  function openQuiz({lesson,view,state,save,onBack}){
    if(!window.A1_QUIZ_SHOW||!unlocked(state,lesson.id))return onBack();
    window.A1Voice?.cancel();const Q=quizStore(state,lesson.id),keep=()=>{try{save(false);}catch{}};
    view.innerHTML=`<div class="quiz-page" data-bug-lesson="${lesson.id}"><div data-quiz-host></div></div>`;
    window.A1_QUIZ_SHOW.mount(view.querySelector('[data-quiz-host]'),{best:Q.best,saved:Q.game,backLabel:'Lektion',onSave:g=>{Q.keep(g);keep();},onEnd:({score,stars})=>{Q.end(score,stars);keep();},onExit:onBack,
      pool:window.A1_QUIZ_SHOW.generate('es',lesson.id),course:'es',lessonLabel:`Lektion ${lesson.id}`,audioBase:'../francais/audio/quiz/'});
    window.scrollTo?.({top:0,behavior:'instant'});
  }
  window.ES_A1_HARD_MODE={matches,unlocked,achievement,achievementClass,achievementBadge,entryHtml,wireEntry,render,openQuiz};
  // Playback turns of a recording; the speaker roles carry their gender for the role voices.
  window.ES_A1_HARD_AUDIO={turns:(id,data,b)=>(data?.listening?.[b]?.turns||[]).map(t=>({...t}))};
})();
