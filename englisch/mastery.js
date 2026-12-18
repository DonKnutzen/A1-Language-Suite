(() => {
  'use strict';
  const specs=window.EN_A1_MASTERY_SPECS||{};
  const data=window.EN_A1_DATA||{};
  const lessons=data.lessons||[];
  const PASS=80;
  const esc=s=>String(s??'').replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
  const norm=s=>String(s||'').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[.,;:!?¿¡“”„"'’]/g,'').replace(/\s+/g,' ');
  const choiceEqual=(a,b)=>String(a).normalize('NFC')===String(b).normalize('NFC');
  const shuffled=a=>{const out=[...(a||[])];for(let i=out.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]];}return out;};
  const byId=id=>lessons.find(l=>Number(l.id)===Number(id));
  const spec=id=>specs[String(id)]||{goals:[],tasks:[]};

  function phraseTasks(lesson){
    return (lesson.quiz||[]).map(q=>({type:'choice',q:q.q,o:shuffled(q.o),answer:q.o[q.a],audio:q.audio,explanation:q.explanation,tag:byLang('Lektionsinhalt','Contenu de la leçon')}));
  }
  function customTasks(lesson){
    return (spec(lesson.id).tasks||[]).map(t=>{
      const out={...t};
      if(out.type==='gap'&&!out.audio)out.audio=out.prompt.replace('___',out.answer).replace(/\s*\([^)]*\)/g,'');
      if(out.type==='choice'){
        const answer=out.answer;
        out.a=(out.o||[]).findIndex(x=>choiceEqual(x,answer));
      }
      return out;
    });
  }
  function spreadAnswers(tasks,lead=[]){
    const pending=[...tasks],out=[...lead];
    const tokens=q=>new Set(norm(q.audio||q.prompt||q.q).replace(/___/g,' ').split(' ').filter(w=>w.length>2));
    function penalty(q){
      let cost=0;const qt=tokens(q);
      out.slice(-3).reverse().forEach((previous,distance)=>{
        const weight=1/(distance+1),pt=tokens(previous),overlap=[...qt].filter(w=>pt.has(w)).length/Math.max(1,Math.min(qt.size,pt.size));
        if(norm(q.answer)===norm(previous.answer))cost+=180*weight;
        if(q.family&&q.family===previous.family)cost+=120*weight;
        if(overlap>.6)cost+=70*weight;
        if(q.type===previous.type)cost+=8*weight;
      });return cost;
    }
    while(pending.length){let index=0,best=Infinity;pending.forEach((q,i)=>{const value=penalty(q);if(value<best){best=value;index=i;}});out.push(pending.splice(index,1)[0]);}
    return out;
  }
  function makeLessonTest(lesson){
    const authored=spec(lesson.id).checkTasks;
    if(!authored)return spreadAnswers(shuffled([...phraseTasks(lesson),...customTasks(lesson)]));
    const context=[authored[0],...shuffled(authored.slice(1))].map(q=>({...q,o:shuffled(q.o)}));
    // The check has its own transfer bank. Sample one variant of each focus;
    // never pad its length with cards already seen in the grammar drills.
    const groups=new Map();
    for(const task of spec(lesson.id).checkTransfers||[]){
      if(!groups.has(task.family))groups.set(task.family,[]);
      groups.get(task.family).push(task);
    }
    const grammar=[...groups.values()].map(tasks=>({...shuffled(tasks)[0]}));
    // Always start with a situation, then preserve this planned order in runTasks.
    const start=context.shift();return spreadAnswers(shuffled([...context,...grammar]),[start]);
  }
  function testCount(id){const l=byId(id);if(!l)return 0;return makeLessonTest(l).length;}
  function best(state,id){return Number(state?.lessonMasteryBest?.[id]||0);}
  function attempted(state,id){return !!(state?.lessonMasteryLast&&Object.prototype.hasOwnProperty.call(state.lessonMasteryLast,id));}
  function passed(state,id){return best(state,id)>=PASS;}
  function passedCount(state){return lessons.filter(l=>passed(state,l.id)).length;}
  function completePassedLessons(state,courseLessons=lessons){
    if(!Array.isArray(state.doneLessons))state.doneLessons=[];
    let changed=false;
    for(const lesson of courseLessons){
      if(best(state,lesson.id)>=PASS&&!state.doneLessons.includes(lesson.id)){
        state.doneLessons.push(lesson.id);changed=true;
      }
    }
    return changed;
  }

  function introHtml(lesson,state){
    const b=best(state,lesson.id),tried=attempted(state,lesson.id),count=state.lessonCheckProgress?.[lesson.id]?.session?.ex?.length||testCount(lesson.id);
    return `<div class="lesson-mastery-intro compact">
      <div class="between"><div><div class="eyebrow">${byLang(`LEKTIONS-CHECK`,`TEST DE LEÇON`)}</div><strong>${byLang(`Zum Schluss: alles noch einmal gemischt`,`Pour finir : tout mélangé une dernière fois`)}</strong></div><span class="pill ${b>=PASS?'green':'gray'}">${b>=PASS?byLang('Bestanden · ','Réussi · ')+b+' %':tried?byLang('Noch üben · ','À retravailler · ')+b+' %':byLang('offen','à faire')}</span></div>
      <p class="muted">${count}${byLang(` Fragen aus den wichtigsten Wendungen und Grammatikmustern dieser Lektion.`,` questions sur les expressions et les structures de grammaire les plus importantes de cette leçon.`)}</p>
    </div>`;
  }

  function accepted(task,input){
    const values=[task.answer,...(task.accept||[])].filter(Boolean);
    const marking=task.marking||{};
    const normalize=value=>{
      value=String(value).trim();
      if(marking.format==='phone'){if(!/^\+?[\d(][\d\s().-]*\d$/.test(value))return null;let phone=value.replace(/[\s().-]/g,'');if(phone.startsWith('+33'))phone='0'+phone.slice(3);else if(phone.startsWith('0033'))phone='0'+phone.slice(4);return phone;}
      if(marking.format==='postal')return /^[\p{L}\d\s]+$/u.test(value)?value.replace(/\s/g,'').toUpperCase():null;
      let out=marking.strictAccents?value.toLowerCase().normalize('NFC').replace(/[’‘ʼ]/g,"'").replace(/[.,;:!?“”„"]/g,'').replace(/\s*'\s*/g,"'").replace(/\s+/g,' '):norm(value);
      if(marking.numberWords)out=out.replace(/[-‐‑–]/g,' ').replace(/\s+/g,' ');
      return out.trim();
    };
    const actual=normalize(String(input));return actual!==null&&values.some(v=>normalize(v)===actual);
  }
  function runTasks({title,subtitle,tasks,view,onBack,onFinish,speak,targetLang='en',lessonId=null,progress=null,saveProgress=()=>{},reviewState=null}){
    const session=progress?.session;
    const resume=session?.version===101&&Array.isArray(session.ex)&&session.i>=0&&session.i<session.ex.length;
    if(resume&&Number(lessonId)===6){
      const updates=new Map(tasks.filter(q=>['L6-context-commander','L6-context-serveur','L6-context-quantite'].includes(q.checkKey)).map(q=>[q.checkKey,q]));
      session.ex=session.ex.map((q,index)=>index<session.i||(index===session.i&&session.response)?q:(updates.get(q.checkKey)?.q!==q.q&&updates.has(q.checkKey)?updates.get(q.checkKey):q));
    }
    if(resume&&Number(lessonId)===7){
      const updates=new Map(tasks.filter(q=>q.qualityRevision===148).map(q=>[q.checkKey,q])),before=JSON.parse(JSON.stringify(session));let changed=false;
      session.ex=session.ex.map((q,index)=>{
        if(index<session.i||(index===session.i&&session.response))return q;
        const next=updates.get(q.checkKey)||[...updates.values()].find(t=>t.legacyTask?.q===q.q);
        const identity=t=>JSON.stringify([t.q,[...(t.o||[])].sort(),t.answer]);
        if(!next||identity(next)===identity(q))return q;changed=true;return next;
      });
      if(changed&&progress){progress.previousDrafts||=[];progress.previousDrafts.push(before);}
    }
    const ex=resume?session.ex:tasks,contentVersion=resume?(session.contentVersion||1):5,review=window.A1ExerciseReview?.create();
    let i=resume?session.i:0,score=resume?session.score:0,draft=resume?session.draft||'':'',response=resume?session.response:null;
    function persist(){if(progress){progress.session={version:101,contentVersion,ex,i,score,draft,response};saveProgress();}}
    function finish(){if(score<ex.length)window.A1Chime?.done();if(progress){delete progress.session;saveProgress();}onFinish(score,ex.length,ex);review?.attach(view);}
    function feedback(ok,task,restoring=false){
      if(!restoring){if(ok)score++;window.A1Chime?.answer(ok,{perfect:ok&&i===ex.length-1&&score===ex.length});if(reviewState)window.EN_A1_REVIEW?.record(reviewState,window.EN_A1_REVIEW.task(lessonId||task.lessonId||Number(task.tag?.match(/^L(\d+)/)?.[1]),"check",byLang("Lektionscheck","Test de leçon"),task),ok);response={ok,chosen:response?.chosen};persist();}
      if(!restoring&&task.type!=='listening'&&task.audio&&speak)speak(task.audio,true,.80);
      const answer=task.answer;
      document.getElementById('masteryFeedback').innerHTML=`<div class="feedback ${ok?'good':'bad'}">${ok?byLang('✓ Richtig','✓ Correct'):byLang('✗ Richtig ist: ','✗ La bonne réponse est : ')+esc(answer)}${task.explanation?`<p>${esc(task.explanation)}</p>`:''}</div><div class="spacer"></div><button class="primary-btn" id="masteryNext">${i<ex.length-1?byLang('Weiter','Suivant'):byLang('Ergebnis','Résultat')}</button>`;
      window.EN_A1_ANSWER_AUDIO?.mount(document.querySelector('#masteryFeedback .feedback'),{task,playAudio:text=>speak?.(text,true,.8)});
      if(ok&&!restoring)view.querySelector('.option-btn.correct,#masteryInput')?.classList.add('answer-success');
      document.getElementById('masteryNext').onclick=()=>{i++;draft='';response=null;if(i<ex.length){persist();draw();}else finish();};if(!restoring)review?.attach(view,true);
    }
    function draw(){
      const q=ex[i];let body='';
      if(q.type==='choice'){
        body=`${q.context?`<p class="mixed-context">${esc(q.context)}</p>`:''}<div class="quiz-q">${window.A1ExerciseReview?.question(q.q)||esc(q.q)}</div><div class="options">${(q.o||[]).map((o,j)=>`<button class="option-btn" data-mastery-o="${j}">${esc(o)}</button>`).join('')}</div>`;
      }else{
        body=`${q.context?`<p class="mixed-context"><strong>${byLang(`Bedeutung:`,`Sens :`)}</strong> ${esc(q.context)}</p>`:''}<label class="mixed-type" for="masteryInput">${byLang(`✍️ Form einsetzen`,`✍️ Écris la forme`)}</label><div class="quiz-q">${esc(q.prompt)}</div><input class="mixed-input" id="masteryInput" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${byLang(`Deine Antwort…`,`Ta réponse…`)}">${window.A1ExerciseEngine?.charBar?A1ExerciseEngine.charBar(targetLang,byLang('de','fr')):''}<div class="spacer"></div><button class="primary-btn" id="masteryCheck">${byLang(`Prüfen`,`Vérifier`)}</button>`;
      }
      view.innerHTML=`<div class="between"><button class="tiny-btn" id="masteryBack">${byLang(`← Zurück`,`← Retour`)}</button><span class="pill">${i+1}/${ex.length}</span></div><section class="card" data-bug-task data-bug-lesson="${lessonId||''}" data-bug-step="check" data-bug-question="${esc(q.q||q.prompt)}" data-bug-audio="${esc(q.audio||'')}" style="margin-top:12px"><div class="between"><div><div class="eyebrow">${byLang(`ABSCHLUSSTEST`,`TEST FINAL`)}</div><h2>${esc(title)}</h2></div></div>${subtitle?`<p class="muted">${esc(subtitle)}</p>`:''}${body}<div id="masteryFeedback"></div></section>`;
      document.getElementById('masteryBack').onclick=onBack;
      if(q.type==='choice'){
        const a=(q.o||[]).findIndex(x=>choiceEqual(x,q.answer));
        document.querySelectorAll('[data-mastery-o]').forEach(b=>b.onclick=()=>{
          const chosen=+b.dataset.masteryO,ok=chosen===a;response={chosen};
          document.querySelectorAll('[data-mastery-o]').forEach((x,j)=>{x.disabled=true;if(j===a)x.classList.add('correct');else if(j===chosen)x.classList.add('wrong');});
          feedback(ok,q);
        });
      }else{
        const input=document.getElementById('masteryInput');input.value=draft;input.oninput=()=>{draft=input.value;persist();};
        window.A1ExerciseEngine?.wireChars?.(input,targetLang,view);
        const check=()=>{if(input.disabled||!input.value.trim())return;input.disabled=true;document.getElementById('masteryCheck').disabled=true;feedback(accepted(q,input.value),q);};
        document.getElementById('masteryCheck').onclick=check;input.onkeydown=e=>{if(e.key==='Enter')check();};
      }
      if(response){
        if(q.type==='choice')document.querySelectorAll('[data-mastery-o]').forEach((b,j)=>{b.disabled=true;b.classList.toggle('correct',choiceEqual(q.o[j],q.answer));b.classList.toggle('wrong',j===response.chosen&&!response.ok);});
        else{document.getElementById('masteryInput').disabled=true;document.getElementById('masteryCheck').disabled=true;}
        feedback(response.ok,q,true);
      }
      review?.attach(view);window.scrollTo({top:0,behavior:'instant'});
    }
    if(!ex.length)return onFinish(0,0,[]);
    window.A1Chime?.reset();persist();draw();
  }

  function renderLessonTest({lesson,view,state,save,onBack,speak,onResult}){
    const tasks=makeLessonTest(lesson),b=best(state,lesson.id);
    state.lessonCheckProgress=state.lessonCheckProgress||{};
    const progress=state.lessonCheckProgress[lesson.id]||=( {} );
    function intro(){
      const older=progress.session&&(progress.session.contentVersion||1)<5;
      view.innerHTML=`<div class="between"><button class="tiny-btn" id="masteryBackIntro">${byLang(`← Lektion`,`← Leçon`)}</button><span class="pill">${byLang(`🏁 LEKTIONS-CHECK`,`🏁 TEST DE LEÇON`)}</span></div><section class="card" style="margin-top:12px"><h2>${lesson.id}. ${esc(lesson.title)}</h2>${introHtml(lesson,state)}${older?byLang('<p class="muted">Dein laufender Versuch bleibt erhalten. Die überarbeiteten Fragen erscheinen beim nächsten neuen Versuch.</p>','<p class="muted">Ta tentative en cours est conservée. Les questions révisées apparaîtront lors de ta prochaine nouvelle tentative.</p>'):''}<button class="primary-btn lesson-finale-btn ${b>=PASS?'is-completed':'en-action-current'}" id="masteryStart">${progress.session?byLang('Test fortsetzen','Reprendre le test'):b?`${byLang(`Noch einmal · Bestwert `,`Recommencer · meilleur score `)}${b} %`:`${byLang(``,`Commencer les `)}${tasks.length}${byLang(` Fragen starten`,` questions`)}`}</button>${older?byLang('<button class="secondary-btn" id="masteryNewCheck">Überarbeiteten Check neu starten</button><p class="muted">Der bisherige Entwurf wird aufbewahrt.</p>','<button class="secondary-btn" id="masteryNewCheck">Recommencer avec le test révisé</button><p class="muted">Le brouillon précédent est conservé.</p>'):''}</section>`;
      document.getElementById('masteryBackIntro').onclick=onBack;
      document.getElementById('masteryStart').onclick=()=>runTasks({reviewState:state,progress,saveProgress:()=>save(),lessonId:lesson.id,title:`${lesson.id}. ${lesson.title}`,subtitle:`${progress.session?.ex?.length||tasks.length}${byLang(` gemischte Fragen`,` questions mélangées`)}`,tasks,view,onBack:intro,speak,onFinish:(score,total)=>{
        const pct=total?Math.round(score/total*100):0;
        state.lessonMasteryBest=state.lessonMasteryBest||{};state.lessonMasteryLast=state.lessonMasteryLast||{};
        state.lessonMasteryLast[lesson.id]=pct;state.lessonMasteryBest[lesson.id]=Math.max(Number(state.lessonMasteryBest[lesson.id]||0),pct);save(true);
        view.innerHTML=`<section class="card center"><span class="pill">${byLang(`LEKTIONS-CHECK`,`TEST DE LEÇON`)}</span><div class="score">${pct}%</div><h2>${score}/${total}${byLang(` richtig`,` bonnes réponses`)}</h2><p class="muted">${byLang(`Das ist dein aktueller Stand. Du kannst den Check jederzeit wiederholen und vorher einzelne Teile noch einmal üben.`,`C’est ton niveau actuel. Tu peux refaire le test quand tu veux et réviser certaines parties avant.`)}</p><div class="button-row"><button class="secondary-btn" id="masteryAgain">${byLang(`Noch einmal`,`Recommencer`)}</button><button class="primary-btn" id="masteryReturn">${byLang(`Zur Lektion`,`Retour à la leçon`)}</button></div></section>`;
        document.getElementById('masteryAgain').onclick=intro;document.getElementById('masteryReturn').onclick=onBack;onResult?.();
      }});
      document.getElementById('masteryNewCheck')?.addEventListener('click',()=>{
        progress.previousDrafts||=[];progress.previousDrafts.push(JSON.parse(JSON.stringify(progress.session)));delete progress.session;save();intro();document.getElementById('masteryStart').click();
      });
    }
    intro();
  }

  function courseModuleTasks(moduleNo){
    const start=(moduleNo-1)*6,group=lessons.slice(start,start+6),out=[];
    for(const lesson of group){
      const ps=phraseTasks(lesson),cs=customTasks(lesson);
      // Every module contains every lesson. Two core-phrase checks + three grammar/structure checks per lesson.
      const phrasePick=shuffled(ps).slice(0,2);
      const customPick=shuffled(cs).slice(0,3);
      const fallback=shuffled(ps.filter(x=>!phrasePick.includes(x))).slice(0,Math.max(0,5-phrasePick.length-customPick.length));
      [...phrasePick,...customPick,...fallback].forEach(t=>out.push({...t,lessonId:lesson.id,tag:`L${lesson.id} · ${t.tag||'A1'}`}));
    }
    return shuffled(out);
  }
  function courseBest(state,n){return Number(state?.courseMasteryBest?.[n]||0);}
  function renderCourseMenu({view,state,save,onBack,speak}){
    state.courseMasteryBest=state.courseMasteryBest||{};
    const allPassed=[1,2,3,4].every(n=>Object.prototype.hasOwnProperty.call(state.courseMasteryBest,n)&&courseBest(state,n)>=0);
    view.innerHTML=`<div class="between"><button class="tiny-btn" id="courseMasteryBack">${byLang(`← Prüfung`,`← Bilan`)}</button><span class="pill">${byLang(`B1 WISSENSCHECK`,`TEST DE CONNAISSANCES B1`)}</span></div><section class="card hero" style="margin-top:12px"><div class="between"><div><h2>${byLang(`Kursweiter B1-Abschlusscheck`,`Bilan B1 de tout le cours`)}</h2><p class="muted">${byLang(`Vier Blöcke à 30 Aufgaben. Jeder Block deckt sechs Lektionen ab; jede Lektion kommt mit fünf Aufgaben vor.`,`Quatre blocs de 30 exercices. Chaque bloc couvre six leçons ; chaque leçon apparaît avec cinq exercices.`)}</p></div><span class="pill ${allPassed?'green':'gray'}">${allPassed?byLang('✓ ausprobiert','✓ essayé'):byLang('4 Teile','4 parties')}</span></div><p class="muted">${byLang(`Der Kurscheck mischt Inhalte aus allen Lektionen und zeigt dir deinen aktuellen Stand.`,`Ce bilan mélange des contenus de toutes les leçons et te montre ton niveau actuel.`)}</p></section><div class="list">${[1,2,3,4].map(n=>{const a=(n-1)*6+1,b=n*6,score=courseBest(state,n);return `<button class="practice-card" data-course-mastery="${n}"><div class="between"><strong>${byLang(`Teil `,`Partie `)}${n}${byLang(` · Lektionen `,` · leçons `)}${a}–${b}</strong><span class="pill ${score>=PASS?'green':'gray'}">${score?score+' %':byLang('offen','à faire')}</span></div><small>${byLang(`30 gemischte Aufgaben`,`30 exercices mélangés`)}</small></button>`;}).join('')}</div>`;
    document.getElementById('courseMasteryBack').onclick=onBack;
    document.querySelectorAll('[data-course-mastery]').forEach(btn=>btn.onclick=()=>{
      const n=+btn.dataset.courseMastery,tasks=courseModuleTasks(n);
      runTasks({reviewState:state,progress:(state.courseCheckProgress||={})[n]||=( {} ),saveProgress:()=>save(),title:`${byLang(`B1 Abschlusscheck · Teil `,`Bilan B1 · partie `)}${n}`,subtitle:`${byLang(`Lektionen `,`Leçons `)}${(n-1)*6+1}–${n*6}${byLang(` · 30 Aufgaben`,` · 30 exercices`)}`,tasks,view,onBack:()=>renderCourseMenu({view,state,save,onBack,speak}),speak,onFinish:(score,total)=>{
        const pct=total?Math.round(score/total*100):0;state.courseMasteryBest[n]=Math.max(courseBest(state,n),pct);save(true);view.innerHTML=`<section class="card center"><span class="pill">${byLang(`TEIL `,`PARTIE `)}${n}</span><div class="score">${pct}%</div><h2>${score}/${total}${byLang(` richtig`,` bonnes réponses`)}</h2><p class="muted">${byLang(`Das ist dein aktueller Stand in diesem Block.`,`C’est ton niveau actuel dans ce bloc.`)}</p><div class="button-row"><button class="secondary-btn" id="courseAgain">${byLang(`Noch einmal`,`Recommencer`)}</button><button class="primary-btn" id="courseMenu">${byLang(`Alle Teile`,`Toutes les parties`)}</button></div></section>`;
        document.getElementById('courseAgain').onclick=()=>btn.click();document.getElementById('courseMenu').onclick=()=>renderCourseMenu({view,state,save,onBack,speak});
      }});
    });
  }
  window.EN_A1_MASTERY={accepted,spreadAnswers,practiceTasks:lesson=>[...phraseTasks(lesson),...customTasks(lesson)],PASS,spec,testCount,best,passed,passedCount,completePassedLessons,introHtml,makeLessonTest,renderLessonTest,renderCourseMenu};
})();


