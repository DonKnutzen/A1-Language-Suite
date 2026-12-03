/* Spanish A1 Arcade: Millionen-Turm and four action games, built only from this lesson's phrases, deepening and check tasks.
   Records live in state.lessonWork[id].arcade, separate from the lesson check and the Finale. */
(() => {
  'use strict';
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  // The ported games call byLang(de,fr) for their German/French interface; Spanish is German only.
  if(typeof window.byLang!=='function')window.byLang=de=>de;
  const P=()=>window.ES_A1_PRACTICE,lessons=()=>window.ES_A1_DATA?.lessons||[];
  const firstSentence=s=>String(s||'').replace(/\*\*/g,'').split(/(?<=[.!?])\s/)[0].slice(0,140);
  // Vocabulary for the balloon and sort games: every Spanish/German pair the lessons already show.
  function vocabulary(){
    const out=[];
    for(const l of lessons()){
      for(const [es,de] of l.phrases||[])out.push({es,de,esLessons:[l.id]});
      for(const t of P()?.deepeningTopics(l.id)||[])for(const pair of t.pairs||[])if(Array.isArray(pair)&&pair[0]&&pair[1])out.push({es:pair[0],de:pair[1],esLessons:[l.id]});
    }
    return out;
  }
  // Quiz questions: deepening gap sentences first (easier), then check situations; every task has one answer and two distractors.
  function generate(_course,id){
    id=Number(id);const out=[],seen=new Set();
    const add=(q,answer,wrong,context,hint,kind)=>{
      const o=[answer,...(wrong||[])].filter(Boolean);if(o.length<3||seen.has(q+'|'+answer))return;seen.add(q+'|'+answer);
      const i=out.length;out.push({kind,q:[q,q,q],o:o.slice(0,3),context:context||'',id:`es-${id}-${i}`,src:`es-${id}-${i}`,l:0,h:[hint,hint,hint]});
    };
    for(const t of P()?.deepeningTopics(id)||[])for(const task of t.tasks)add(task.q,task.answer,task.options.slice(1),task.meaning,firstSentence(task.why)||t.title,task.q.includes('___')?'gap':'choice');
    for(const task of P()?.checkTasks(id)||[])if(task.kind==='choice')add(task.q,task.answer,task.options.slice(1),'',firstSentence(task.why),'choice');
    // Spread the pool across the 12 levels of the tower: gap sentences low, situations higher.
    out.forEach((q,i)=>{q.l=Math.min(12,1+Math.floor(i*12/Math.max(out.length,1)));});
    return out;
  }
  window.A1_QUIZ_SHOW={...window.A1_QUIZ_SHOW,generate};
  window.A1_VOCABULARY_CONTENT=vocabulary();

  const H=window.ES_A1_HARD_MODE,original=H.renderEntry;
  function menu(opts){
    const {lesson,view,state,save,onBack}=opts;
    window.A1Voice?.cancel();
    if(!H.unlocked(state,lesson.id))return onBack();
    const work=(state.lessonWork[lesson.id]||={}),p=(work.arcade||={best:{},stars:{}});
    p.best||={};p.stars||={};
    const E=window.ES_A1_ARCADE_ENGINE,games=E.lessonGames('es',lesson.id),q=p.quiz||{best:0};
    view.innerHTML=`<div class="between"><h2>Arcade · ${esc(lesson.title)}</h2><button class="tiny-btn" id="arcadeBack">← Zum Finale</button></div><p class="muted">Fünf Spiele mit Wörtern und Formen dieser Lektion. Rekorde werden getrennt vom Lektions-Check und vom Finale gespeichert.</p>
      <button class="card arcade-game-card" id="esQuizTower"><h3>💎 Millionen-Turm</h3><p>12 Fragen aus dieser Lektion · Joker · Sicherheitsstufe · Spielstand wird gespeichert. Die Gewinne sind virtuell.</p>${q.best?`<small>🏆 Rekord: ${esc(window.A1_QUIZ_SHOW.money(q.best,'es'))}</small>`:''}</button>
      ${games.map(g=>`<button class="card arcade-game-card" data-es-game="${esc(g.id)}"><h3>${esc(g.icon)} ${esc(g.title)}</h3><p>${esc(g.tagline)}</p>${p.best[g.id]?`<small>🏆 Rekord: ${esc(E.format?E.format(g.id,p.best[g.id]):p.best[g.id])}</small>`:''}</button>`).join('')}`;
    view.querySelector('#arcadeBack').onclick=onBack;
    view.querySelector('#esQuizTower').onclick=()=>{
      const quiz=p.quiz||={best:0,stars:0,game:null};view.innerHTML='<div id="esQuizHost"></div>';
      window.A1_QUIZ_SHOW.mount(view.querySelector('#esQuizHost'),{pool:generate('es',lesson.id),course:'es',lessonLabel:'Spanisch A1 · Lektion '+lesson.id,audioBase:'../francais/audio/quiz/',best:quiz.best,saved:quiz.game,onSave:game=>{quiz.game=game;save();},onEnd:({score,stars})=>{quiz.best=Math.max(quiz.best,score);quiz.stars=Math.max(quiz.stars,stars);quiz.game=null;save(true);},onExit:()=>menu(opts)});
    };
    view.querySelectorAll('[data-es-game]').forEach(b=>b.onclick=()=>{
      const id=b.dataset.esGame;view.innerHTML='<section class="card"><div id="esGameHost"></div></section>';
      E.mount(view.querySelector('#esGameHost'),id,{course:'es',lesson:lesson.id,best:p.best[id]||0,onExit:()=>menu(opts),onEnd:({score,stars})=>{p.best[id]=Math.max(p.best[id]||0,score);p.stars[id]=Math.max(p.stars[id]||0,stars);save(true);}});
    });
    window.scrollTo?.({top:0});
  }
  H.renderEntry=opts=>{
    original(opts);if(!H.unlocked(opts.state,opts.lesson.id))return;
    const b=document.createElement('button');b.type='button';b.className='secondary-btn b1-arcade-entry';b.textContent='🎮 Arcade dieser Lektion';opts.view.append(b);
    const back=opts.onBack||(()=>{});
    b.onclick=()=>menu({...opts,view:opts.mainView||opts.view,save:opts.save||(()=>{}),onBack:back});
  };
  if(window.ES_A1_PRACTICE)window.ES_A1_PRACTICE.finale=H;
  window.ES_A1_HARD_AUDIO={turns:(_id,data,i)=>data.listening[i].turns};
  window.ES_A1_ARCADE={menu,generate};
})();
