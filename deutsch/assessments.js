/* German lesson tests share the resumable exercise runner with the French course. */
(() => {
  'use strict';
  let lessons=[],sets=[],progress;
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const shuffle=a=>A1Learning.shuffle(a);
  function configure(data){lessons=data.lessons;sets=data.grammarSets;progress=data.practiceProgress;}
  function topicPractice(page){
    const root=document.createElement('div');root.innerHTML=page.html;
    const title=root.querySelector('details')?.dataset.grammarOriginalTitle||page.title;
    const drill=window.DE_A1_GRAMMAR_DRILLS?.topics[title];
    return drill?{key:title,title:page.title,setId:drill.setId,tasks:shuffle(drill.tasks)}:null;
  }
  function practiceState(state,id,key){return state.lessonGrammarPractice?.[id]?.[key]||{};}
  function bucket(state,id,key){state.lessonGrammarPractice||={};state.lessonGrammarPractice[id]||={};return state.lessonGrammarPractice[id][key]||={};}
  function normalize(q){
    if(q.type==='gap')return {...q,answer:q.answer,context:q.context||'',audio:q.audio};
    const answer=q.answer||q.o[q.a],o=shuffle(q.o);
    return {...q,type:q.type||'choice',o,a:o.indexOf(answer),answer};
  }
  function runTasks({state,tasks,view,title,onBack,onFinish,speak,session,save,lessonId,step='check',compact=false,topicKey}){
    window.A1BugReports?.setContext({lessonId:lessonId||null,step});
    const exercises=spreadAnswers(tasks.map(normalize));
    // A started check keeps its original questions and scoring rules until completion.
    if(step==='grammar'){const revision=162;window.DE_A1_STUDY.refreshSession(session,exercises,revision);}
    else if(!session.session)session.contentRevision=149;
    if(step!=='grammar')window.A1Chime?.reset();
    A1ExerciseEngine.run({chime:step!=='grammar',finishLabel:'Voir le résultat',answerAudioAfterResponse:true,matchesAnswer:(value,q)=>q.qualityRevision===149?window.DE_A1_QUESTIONS.matchesAnswer(value,q):undefined,lesson:{id:lessonId||0,title},view,targetLang:'de',uiLang:'fr',review:true,compact,bugStep:step,exercises,progress:session,exerciseVersion:102,saveProgress:()=>{window.DE_A1_REVIEW?.captureSession(state,lessonId,session.session,step==='grammar'?'grammar:'+(topicKey||title):step,title);save();},playAudio:t=>speak(t,true,.8),playFeedbackAudio:t=>speak(t,true,.8),onBack,onFinish});
  }
  // One practice per topic page (like the French course): the former short checks after each block
  // are part of it, so the page reads as one explanation followed by one exercise block.
  function decorate({root,practice,lesson,state,save,speak,onUpdate,onStart}){
    if(!practice)return;
    const panel=document.createElement('div');panel.className='lesson-grammar-practice deepening-practice';root.querySelector('#lessonGrammarPage').append(panel);
    const current=bucket(state,lesson.id,practice.key);
    const unitOf=()=>!practice.parts&&unitFor(practice.key);
    const closingTasks=()=>pageTasks(lesson.id,practice);
    practice.tasks=closingTasks();
    function intro(){
      panel.innerHTML=`<div class="between"><strong>À toi de pratiquer</strong><small>${current.done?'✓ Terminé':(current.session?.ex?.length||practice.tasks.length)+' exercices'}</small></div><button class="soft-btn exercise-start-btn ${current.done?'is-completed':''}" id="topicPracticeStart">${current.done?'Refaire les exercices':current.session?'Continuer les exercices':'Commencer les exercices'}</button><div class="grammar-drill-stage"></div>`;
      panel.querySelector('#topicPracticeStart').onclick=event=>{
        if(current.done&&!event?.resume)delete current.session;
        if(unitOf())practice.tasks=closingTasks();
        onStart?.();
        panel.querySelector('#topicPracticeStart').hidden=true;
        runTasks({state,tasks:practice.tasks,view:panel.querySelector('.grammar-drill-stage'),title:practice.title,onBack:intro,speak,session:current,save,lessonId:lesson.id,step:'grammar',compact:true,topicKey:practice.key,onFinish:(score,total)=>{
          current.done=true;current.last=score;current.best=Math.max(current.best||0,score);current.total=total;
          if(practice.setId){const set=sets.find(s=>s.id===practice.setId);if(set)practice.tasks.filter(q=>!q.pageCheck).forEach(q=>progress?.recordGrammar(set,q));}
          save(true);onUpdate();intro();panel.insertAdjacentHTML('beforeend',`<p class="feedback good" role="status">✓ ${score} / ${total} réponses correctes</p>`);
        }});
      };
    }
    intro();
  }
  const unitFor=key=>Object.values(window.DE_A1_STUDY.content).flat().find(u=>u.key===key);
  // Tasks of one topic page: its former short checks, then a varied selection from the topic pool.
  // A page that joins several topics takes turns between them, so every topic keeps its questions.
  // Every practice block aims at the same length (PRACTICE_TARGET tasks). The questions written for the
  // page (its former short checks and closing questions) always stay; the selection from the general
  // topic pool fills the rest, at least one task. Pool tasks left out here stay in the review bank.
  const PRACTICE_TARGET=12;
  function authoredCount(lessonId,practice){
    const checks=window.DE_A1_PAGE_CHECKS;if(!checks)return 0;
    return Object.values(checks.inline(lessonId,practice.key)||{}).flat().length+checks.closing(lessonId,practice.key,[]).length;
  }
  function pageTasks(lessonId,practice,poolCount){
    if(practice.parts){
      // Joined topics often bring twelve page questions between them; then no pool task is added on top.
      const free=Math.max(0,PRACTICE_TARGET-practice.parts.reduce((sum,part)=>sum+authoredCount(lessonId,part),0));
      const share=i=>Math.floor(free/practice.parts.length)+(i<free%practice.parts.length?1:0);
      const lists=practice.parts.map((part,i)=>pageTasks(lessonId,part,share(i))),mixed=[];
      for(let i=0;lists.some(list=>i<list.length);i++)for(const list of lists)if(i<list.length)mixed.push(list[i]);
      return withoutDuplicates(mixed).slice(0,practice.cap||16);
    }
    const checks=window.DE_A1_PAGE_CHECKS,unit=unitFor(practice.key);practice.drillTasks||=practice.tasks;
    const count=poolCount??Math.min(8,Math.max(1,PRACTICE_TARGET-authoredCount(lessonId,practice)));
    return withoutDuplicates(checks?[...Object.values(checks.inline(lessonId,practice.key)||{}).flat(),...checks.closing(lessonId,practice.key,unit?window.DE_A1_STUDY.unitTasks(unit):practice.drillTasks,count)]:practice.tasks);
  }
  // One practice for a page that joins several topics. It is done once it is passed, or once every
  // joined topic was already done before the pages were combined.
  function mergedPractice(page,parts){
    parts=parts.filter(Boolean);if(!parts.length)return null;if(parts.length===1)return parts[0];
    return {key:parts.map(part=>part.key).join(' + '),title:page.title,parts,tasks:[]};
  }
  // The former short checks and the topic pool sometimes hold the very same task (same sentence,
  // same answer); one practice asks it only once.
  function withoutDuplicates(tasks){
    const norm=s=>String(s??'').normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}_]+/gu,' ').trim();
    const key=q=>norm(String(q.prompt||q.q||'').replace(/^«[^»]*»\s*—\s*(?:complète|choisis)[^:]*:\s*/i,''))+'|'+norm(q.answer??q.o?.[q.a]);
    const seen=new Set();
    return tasks.filter(q=>{const k=key(q);if(seen.has(k))return false;seen.add(k);return true;});
  }
  function spreadAnswers(tasks){
    const pending=shuffle(tasks),out=[];
    const norm=s=>String(s||'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
    const signature=q=>norm(q.prompt||q.audio||q.q).replace(/\b(ich|du|er|sie|es|wir|ihr|sie)\b/g,'');
    while(pending.length){
      let best=0,cost=Infinity;
      pending.forEach((q,i)=>{
        let c=0;out.slice(-3).reverse().forEach((p,j)=>{if(norm(q.answer)===norm(p.answer))c+=100/(j+1);if(signature(q)===signature(p))c+=80/(j+1);if(q.skill===p.skill)c+=4/(j+1);});
        if(c<cost){cost=c;best=i;}
      });out.push(pending.splice(best,1)[0]);
    }return out;
  }
  function makeLessonTest(lesson){
    return window.DE_A1_STUDY.assessmentTasks(lesson);
  }
  function testCount(id){const lesson=lessons.find(l=>l.id===id);return lesson?makeLessonTest(lesson).length:0;}
  function attempted(state,id){return Object.prototype.hasOwnProperty.call(state.lessonMasteryLast||{},id);}
  function best(state,id){return Number(state.lessonMasteryBest?.[id]||0);}
  function passedCount(state){return lessons.filter(l=>attempted(state,l.id)).length;}
  function completePassedLessons(state,courseLessons=lessons){
    if(!Array.isArray(state.doneLessons))state.doneLessons=[];
    let changed=false;
    for(const lesson of courseLessons)if(best(state,lesson.id)>=80&&!state.doneLessons.includes(lesson.id)){state.doneLessons.push(lesson.id);changed=true;}
    return changed;
  }
  function introHtml(lesson,state){return `<div class="lesson-mastery-intro compact"><div class="between"><div><div class="eyebrow">BILAN DE LA LEÇON</div><strong>Pour finir : tout revoir ensemble</strong></div><span class="pill ${attempted(state,lesson.id)?'green':'gray'}">${attempted(state,lesson.id)?best(state,lesson.id)+' %':'À faire'}</span></div><p class="muted">${testCount(lesson.id)} nouvelles questions : situations, structures et réponses à saisir.</p></div>`;}
  function result({view,score,total,onAgain,onBack,label='BILAN',retry='ce bilan'}){
    const pct=total?Math.round(score/total*100):0;
    view.innerHTML=`<section class="card center"><span class="pill">${esc(label)}</span><div class="score">${pct}%</div><h2>${score} / ${total} réponses correctes</h2><p class="muted">Tu peux revenir aux explications avant de refaire ${esc(retry)}.</p><div class="button-row"><button class="secondary-btn" id="checkAgain">Réessayer</button><button class="primary-btn" id="checkReturn">Retour</button></div></section>`;
    view.querySelector('#checkAgain').onclick=onAgain;view.querySelector('#checkReturn').onclick=onBack;
  }
  function renderLessonTest({lesson,view,state,save,onBack,speak,onResult}){
    state.lessonCheckProgress||={};const session=state.lessonCheckProgress[lesson.id]||={};
    function intro(){
      view.innerHTML=`<div class="between"><button class="tiny-btn" id="masteryBackIntro">← Leçon</button><span class="pill">BILAN DE LA LEÇON</span></div><section class="card" style="margin-top:12px"><h2>${lesson.id}. ${esc(lesson.title)}</h2>${introHtml(lesson,state)}${session.session&&session.contentRevision!==149?`<p class="muted" role="status">Un ancien bilan de ${session.session.ex.length} questions est en cours. Tu peux le terminer ou commencer le nouveau bilan. Tes meilleurs résultats restent enregistrés.</p><button class="secondary-btn" id="masteryRestart">Commencer le nouveau bilan (${testCount(lesson.id)} questions)</button>`:""}<button class="primary-btn lesson-finale-btn ${attempted(state,lesson.id)?'is-completed':''}" id="masteryStart">${session.session?'Continuer le bilan':'Commencer les '+testCount(lesson.id)+' questions'}</button></section>`;
      view.querySelector('#masteryBackIntro').onclick=onBack;
      view.querySelector('#masteryRestart')?.addEventListener('click',()=>{session.previousDrafts||=[];session.previousDrafts.push(JSON.parse(JSON.stringify(session.session)));delete session.session;session.contentRevision=149;save();intro();view.querySelector('#masteryStart').click();});
      view.querySelector('#masteryStart').onclick=()=>runTasks({state,tasks:makeLessonTest(lesson),view,title:lesson.title,onBack:intro,speak,session,save,lessonId:lesson.id,onFinish:(score,total)=>{
        const pct=total?Math.round(score/total*100):0;
        state.lessonMasteryLast||={};state.lessonMasteryBest||={};state.lessonMasteryLast[lesson.id]=pct;state.lessonMasteryBest[lesson.id]=Math.max(best(state,lesson.id),pct);save(true);
        result({view,score,total,onAgain:intro,onBack,label:'BILAN DE LA LEÇON'});onResult?.();
      }});
    }
    intro();
  }
  function grammarCheckTasks(){return [['sein – conjugaison',3],['Verbes réguliers au présent',4],['heißen et sprechen – conjugaison',3]].flatMap(([title,count])=>shuffle(DE_A1_GRAMMAR_DRILLS.topics[title].tasks).slice(0,count));}
  function grammarCheckTried(state){return Object.prototype.hasOwnProperty.call(state.lessonGrammarCheckLast||{},1);}
  function grammarCheckBest(state){return Number(state.lessonGrammarCheckBest?.[1]||0);}
  function renderGrammarCheck({view,state,save,speak,onBack}){
    state.grammarCheckProgress||={};const session=state.grammarCheckProgress[1]||={};
    function start(){runTasks({state,tasks:grammarCheckTasks(),view,title:'Test final',onBack,speak,session,save,lessonId:1,step:'grammar-check',onFinish:(score,total)=>{
      const pct=total?Math.round(score/total*100):0;state.lessonGrammarCheckLast||={};state.lessonGrammarCheckBest||={};state.lessonGrammarCheckLast[1]=pct;state.lessonGrammarCheckBest[1]=Math.max(grammarCheckBest(state),pct);save(true);
      result({view,score,total,onAgain:start,onBack,label:'TEST FINAL',retry:'ce test'});
    }});}
    start();
  }
  function courseModuleTasks(n){return lessons.slice((n-1)*6,n*6).flatMap(lesson=>shuffle(makeLessonTest(lesson)).slice(0,5).map(q=>({...q,lessonId:lesson.id})));}
  function renderCourseMenu({view,state,save,onBack,speak}){
    function menu(){
      view.innerHTML=`<div class="between"><button class="tiny-btn" id="courseMasteryBack">← Examen</button><span class="pill">BILAN A1</span></div><section class="card"><h2>Bilan du cours</h2><p class="muted">Quatre blocs de 30 questions. Chaque bloc reprend six leçons.</p></section><div class="list">${[1,2,3,4].map(n=>`<button class="practice-card" data-course-mastery="${n}"><strong>Bloc ${n} · Leçons ${(n-1)*6+1}–${n*6}</strong><small>${state.courseCheckProgress?.[n]?.session?'En cours':state.courseMasteryBest?.[n]!==undefined?state.courseMasteryBest[n]+' %':'À faire'} · 30 questions</small></button>`).join('')}</div>`;
      view.querySelector('#courseMasteryBack').onclick=onBack;
      view.querySelectorAll('[data-course-mastery]').forEach(btn=>btn.onclick=()=>{
        const n=Number(btn.dataset.courseMastery);state.courseCheckProgress||={};const session=state.courseCheckProgress[n]||={};
        function start(){runTasks({state,tasks:courseModuleTasks(n),view,title:'Bilan A1 · Bloc '+n,onBack:menu,speak,session,save,onFinish:(score,total)=>{
          const pct=total?Math.round(score/total*100):0;state.courseMasteryBest||={};state.courseMasteryBest[n]=Math.max(Number(state.courseMasteryBest[n]||0),pct);save(true);result({view,score,total,onAgain:start,onBack:menu});
        }});}
        start();
      });
    }
    menu();
  }
  window.DE_A1_ASSESSMENTS={spreadAnswers,withoutDuplicates,configure,topicPractice,mergedPractice,pageTasks,decorate,practiceState,makeLessonTest,testCount,best,attempted,passedCount,completePassedLessons,introHtml,renderLessonTest,grammarCheckTasks,grammarCheckTried,grammarCheckBest,renderGrammarCheck,courseModuleTasks,renderCourseMenu};
})();
