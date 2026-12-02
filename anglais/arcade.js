/* Finale & Arcade for English A1: the same four games and the quiz show "La tour du million" as English B1
   (French interface), fed only with this lesson's own practice sentences, vocabulary and Finale texts. */
(() => {
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  // A1 practice items carry the gap sentence in q ("Complète : ___ is Ben."); the hint is the first line of the topic rule.
  const plain=s=>String(s||'').replace(/\*\*|`|~~/g,'').replace(/^• /gm,'').split('\n')[0];
  window.A1_QUIZ_SHOW={...window.A1_QUIZ_SHOW,generate:(_course,id)=>window.EN_A1_DATA.lessons.find(l=>l.id===Number(id)).topics.flatMap(t=>[...t.practice,...t.transfer].map(q=>({q,hint:plain(t.rule)}))).filter(({q})=>q.answer&&Array.isArray(q.o)&&String(q.prompt||q.q).includes('___')).map(({q,hint},i)=>{const prompt=q.prompt||String(q.q).replace(/^[^:]{0,30}:\s*/,'');return {kind:'gap',q:[prompt,prompt],o:[q.answer,...q.o.filter(x=>x!==q.answer)],context:q.context,id:'a1-'+id+'-'+i,src:'a1-'+id+'-'+i,l:i%10<6?Math.min(6,1+i%6):Math.min(12,7+i%6),h:[hint,hint]};})};
  const original=window.EN_A1_HARD_MODE.renderEntry;
  function menu({lesson,view,state,save,onBack}){
    window.A1Voice.cancel();
    if(!EN_A1_HARD_MODE.unlocked(state,lesson.id))return onBack();
    const work=(state.lessonWork[lesson.id]||={}),p=(work.arcade||={best:{},stars:{}});
    view.innerHTML=`<div class="between"><h2>Arcade · ${esc(lesson.title)}</h2><button class="tiny-btn" id="arcadeBack">← Retour à la leçon</button></div><p class="muted">Quatre jeux avec les mots et la grammaire de cette leçon. Les records sont enregistrés séparément du test de leçon et du Hard Mode.</p><button class="card" id="b1QuizTower"><h3>💎 La tour du million</h3><p>12 questions de la leçon · jokers · palier de sécurité · partie enregistrée. Les gains sont virtuels.</p></button><div class="lesson-grid">${EN_A1_ARCADE_ENGINE.lessonGames('en',lesson.id).map(g=>`<button class="card" data-b1-game="${g.id}"><h3>${g.icon} ${esc(g.title)}</h3><p>${esc(g.tagline)}</p><p>Record : ${p.best[g.id]||0} · ${'★'.repeat(p.stars[g.id]||0)}</p></button>`).join('')}</div>`;
    view.querySelector('#arcadeBack').onclick=onBack;
    view.querySelector('#b1QuizTower').onclick=()=>{
      const q=p.quiz||={best:0,stars:0,game:null};view.innerHTML='<div id="b1QuizHost"></div>';
      A1_QUIZ_SHOW.mount(view.querySelector('#b1QuizHost'),{pool:A1_QUIZ_SHOW.generate('en',lesson.id),course:'en',lessonLabel:'A1 · Leçon '+lesson.id,audioBase:'../francais/audio/quiz/',best:q.best,saved:q.game,onSave:game=>{q.game=game;save();},onEnd:({score,stars})=>{q.best=Math.max(q.best,score);q.stars=Math.max(q.stars,stars);q.game=null;save(true);},onExit:()=>menu({lesson,view,state,save,onBack})});
    };
    view.querySelectorAll('[data-b1-game]').forEach(b=>b.onclick=()=>{
      const id=b.dataset.b1Game;view.innerHTML='<section class="card"><div id="b1GameHost"></div></section>';
      EN_A1_ARCADE_ENGINE.mount(view.querySelector('#b1GameHost'),id,{course:'en',lesson:lesson.id,best:p.best[id]||0,onExit:()=>menu({lesson,view,state,save,onBack}),onEnd:({score,stars})=>{p.best[id]=Math.max(p.best[id]||0,score);p.stars[id]=Math.max(p.stars[id]||0,stars);save(true);}});
    });
  }
  window.EN_A1_HARD_MODE.renderEntry=opts=>{
    original(opts);if(!EN_A1_HARD_MODE.unlocked(opts.state,opts.lesson.id))return;
    const b=document.createElement('button');b.type='button';b.className='secondary-btn en-arcade-entry';b.textContent='🎮 Arcade de cette leçon';opts.view.append(b);
    b.onclick=()=>menu({...opts,save:completed=>window.EN_A1_APP.save(completed),onBack:()=>window.EN_A1_OPEN_LESSON(opts.lesson.id,{step:'check'})});
  };
  window.EN_A1_ARCADE={menu};
})();
