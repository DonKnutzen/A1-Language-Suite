/* Spanish A1 module tests: one test per six lessons. New cross-lesson tasks (mastery-specs.js)
   plus two tasks from each lesson check of the module. Results live in state.moduleTests. */
(() => {
  'use strict';
  const PASS=80,FROM_EACH_CHECK=2;
  const esc=s=>String(s??'').replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
  const shuffle=a=>{const r=[...a];for(let i=r.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[r[i],r[j]]=[r[j],r[i]];}return r;};
  const fill=(sentence,answer)=>String(sentence).replace('___',answer);
  const modules=()=>window.ES_A1_MODULE_SPECS||[];
  const module=n=>modules().find(m=>m.n===Number(n));
  // Same expansion as the lesson checks, so drawing, marking and mistake recording are shared.
  function authored(m){
    return m.tasks.map((row,i)=>{
      const id=`m${m.n}-${i}`;
      if(row[0]==='c'){const [,q,answer,wrong,audio,why]=row;return {id,kind:'choice',q,answer,options:[answer,...wrong],audio:audio==='='?answer:(audio||''),why};}
      if(row[0]==='l'){const [,audio,q,answer,wrong,why]=row;return {id,kind:'listen',q,answer,options:[answer,...wrong],audio,why};}
      const [,q,sentence,answers,why,strict]=row;return {id,kind:'type',q,sentence,answers,answer:answers[0],audio:fill(sentence,answers[0]),why,strict:strict===true};
    });
  }
  function pool(m){return [...authored(m),...m.lessons.flatMap(id=>window.ES_A1_PRACTICE?.checkTasks(id)||[])];}
  function sample(m){return [...authored(m).map(t=>t.id),...m.lessons.flatMap(id=>shuffle(window.ES_A1_PRACTICE?.checkTasks(id)||[]).slice(0,FROM_EACH_CHECK).map(t=>t.id))];}
  function store(state,n){if(!state.moduleTests||typeof state.moduleTests!=='object'||Array.isArray(state.moduleTests))state.moduleTests={};return state.moduleTests[n]||={};}
  const best=(state,n)=>state.moduleTests?.[n]?.best!=null?Number(state.moduleTests[n].best):null;
  const passed=(state,n)=>(best(state,n)||0)>=PASS;
  const lessonsDone=(state,m)=>m.lessons.filter(id=>(state.doneLessons||[]).includes(id)).length;
  function count(m){return authored(m).length+m.lessons.length*FROM_EACH_CHECK;}

  // Compact card placed in the course overview after the module's last lesson.
  function cardHtml(state,n){
    const m=module(n);if(!m)return '';
    const b=best(state,n),done=lessonsDone(state,m);
    return `<button type="button" class="practice-card es-module-card ${passed(state,n)?'is-passed':''}" data-module-test="${n}"><span class="eyebrow">MODULTEST ${n} · LEKTIONEN ${m.lessons[0]}–${m.lessons.at(-1)}</span><strong>${esc(m.title)}</strong><small>${count(m)} gemischte Aufgaben · ${b!=null?`Bestwert ${b} %${b>=PASS?' ✓':''}`:done<m.lessons.length?`empfohlen nach Lektion ${m.lessons.at(-1)} · ${done}/${m.lessons.length} Lektionen fertig`:'bereit'}</small></button>`;
  }
  function menuHtml(state){
    return `<div class="list es-module-list">${modules().map(m=>cardHtml(state,m.n)).join('')}</div>`;
  }
  function renderMenu({view,state,save,speak,onBack,backLabel='← Prüfung'}){
    window.A1Voice?.cancel();
    view.innerHTML=`<div class="between"><button class="tiny-btn" id="moduleBack">${esc(backLabel)}</button><span class="pill">MODULTESTS</span></div><section class="card" style="margin-top:12px"><h2>Modultests</h2><p class="muted">Jeder Modultest verbindet sechs Lektionen: neue Situationen, Hörfragen und Formen zum Eintippen, dazu Aufgaben aus den Lektions-Checks. Ab ${PASS} % ist ein Modul sicher.</p></section>${menuHtml(state)}`;
    view.querySelector('#moduleBack').onclick=onBack;
    wire(view,{state,save,speak,onBack:()=>renderMenu({view,state,save,speak,onBack,backLabel})});
    window.scrollTo({top:0,behavior:'instant'});
  }
  function wire(root,{state,save,speak,onBack}){root.querySelectorAll('[data-module-test]').forEach(b=>b.onclick=()=>run({view:document.getElementById('view'),n:Number(b.dataset.moduleTest),state,save,speak,onBack}));}
  function run({view,n,state,save,speak,onBack}){
    const m=module(n),s=store(state,n),all=pool(m),byId=new Map(all.map(t=>[t.id,t]));
    if(!s.session||!Array.isArray(s.sample)||!s.sample.every(id=>byId.has(id)))s.sample=sample(m);
    const tasks=s.sample.map(id=>byId.get(id)).filter(Boolean);
    const P=window.ES_A1_PRACTICE,charBar=window.A1ExerciseEngine?.charBar('es','de')||'',wireChars=(input,c)=>window.A1ExerciseEngine?.wireChars(input,'es',c);
    window.A1Voice?.cancel();
    view.innerHTML=`<div class="between"><button class="tiny-btn" id="moduleRunBack">← Modultests</button><span class="pill">MODULTEST ${n}</span></div><section class="card lesson-flow es-check" style="margin-top:12px"><h2>${esc(m.title)}</h2><p class="muted">Lektionen ${m.lessons[0]}–${m.lessons.at(-1)} · ${tasks.length} Aufgaben</p><div class="es-check-stage"></div></section>`;
    view.querySelector('#moduleRunBack').onclick=onBack;
    const stage=view.querySelector('.es-check-stage');
    P.runSequence(stage,tasks,{store:s,save,speak,charBar,wireChars,label:'Modultest '+n,state,origin:{lessonId:0,topic:'module:'+n,label:'Modultest '+n+' · '+m.title},onFinish:(score,total,wrong)=>{
      const pct=total?Math.round(score/total*100):0;
      Object.assign(s,{last:pct,best:Math.max(Number(s.best||0),pct),done:true,finishedAt:Date.now()});delete s.sample;save(true);
      const ok=pct>=PASS;
      stage.innerHTML=`<div class="center"><span class="pill ${ok?'green':'amber'}">${ok?'MODUL SICHER':'NOCH ÜBEN'}</span><div class="score">${pct}%</div><h3>${score}/${total} richtig</h3><p class="muted">${ok?'Du kannst die Inhalte dieser sechs Lektionen verbinden.':`Ab ${PASS} % gilt das Modul als sicher. Wiederhole die Themen deiner Fehler.`}</p></div>${wrong.length?`<p><strong>Das solltest du wiederholen:</strong></p>${wrong.map(t=>`<p>• ${esc(t.kind==='type'?fill(t.sentence,t.answer):t.answer)}</p>`).join('')}`:''}<div class="button-row">${wrong.length?'<button class="secondary-btn" id="moduleReview">Fehler noch einmal üben</button>':''}<button class="secondary-btn" id="moduleAgain">Neuer Versuch</button><button class="primary-btn" id="moduleMenu">Alle Modultests</button></div>`;
      stage.querySelector('#moduleAgain').onclick=()=>run({view,n,state,save,speak,onBack});
      stage.querySelector('#moduleMenu').onclick=onBack;
      stage.querySelector('#moduleReview')?.addEventListener('click',()=>P.runReview(stage,wrong,{speak,charBar,wireChars,onDone:onBack,state,origin:{lessonId:0,topic:'module:'+n,label:'Modultest '+n+' · '+m.title}}));
    }});
    window.scrollTo({top:0,behavior:'instant'});
  }
  window.ES_A1_MODULES={PASS,modules,module,authored,pool,count,best,passed,cardHtml,menuHtml,renderMenu,wire,run};
})();
