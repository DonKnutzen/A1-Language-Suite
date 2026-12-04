/* Spanish A1: profile-scoped review (adapted from English B1). Profile-scoped review of taught content. No external service or inferred grading. */
(() => {
  'use strict';
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const copy=x=>JSON.parse(JSON.stringify(x));
  const en=()=>false;
  const tr=(de,english)=>en()?english:de;
  const translate=s=>s;
  const shuffle=a=>window.A1Learning.shuffle(a);
  function store(state){
    const p=state.reviewPractice||={};p.items||={};return p;
  }
  function task(lessonId,topic,label,q){
    if(!Number.isInteger(Number(lessonId))||Number(lessonId)<0)return null;
    const answer=q.answer??q.o?.[q.a],prompt=q.q||q.prompt;
    if(!prompt||typeof answer!=='string'||!answer.trim())return null;
    const choices=q.o?[...new Set(q.o)]:null;
    if(choices&&(!choices.includes(answer)||choices.length<2))return null;
    const out={lessonId:Number(lessonId),topic,label,q:prompt,answer,accept:q.accept||[],context:q.context||q.meaning||'',explanation:q.explanation||'',explanationEn:q.explanationEn||'',contextEn:q.contextEn||q.meaningEn||'',audio:q.audio||'',speech:q.speech||(q.type==='listening'?q.audio:'')||'',turns:q.turns||null,kind:choices?'choice':'gap',...(choices?{o:choices}:{}),...(q.marking?{marking:q.marking}:{}),...(q.legacyTask?{legacyTask:q.legacyTask}:{}),...(q.legacyTaskForms?{legacyTaskForms:q.legacyTaskForms}:{})};
    // Content participates in the identity: changed questions cannot silently reuse a grade.
    out.id=JSON.stringify([out.lessonId,topic,prompt,answer,out.accept,out.context,choices?[...choices].sort():null,out.speech,out.turns,out.marking||null]);
    return out;
  }
  function record(state,question,ok,inReview=false){
    if(!question||!question.id||typeof ok!=='boolean')return;
    const p=store(state),old=p.items[question.id];
    if(ok&&!old)return;
    const item=p.items[question.id]||={task:copy(question),wrong:0,right:0,streak:0};
    item.task=copy(question);item.lastAt=Date.now();
    if(ok){item.right++;if(inReview)item.streak++;}else{item.wrong++;item.streak=0;item.failedAt=item.lastAt;}
  }
  const pending=state=>Object.values(store(state).items).filter(x=>x.task&&x.streak<2&&!x.retired);
  function history(state,scope='all'){
    return Object.values(store(state).items).filter(x=>x.task&&!x.retired&&x.wrong>0&&(scope==='open'?x.streak<2:scope==='resolved'?x.streak>=2:true));
  }
  function statistics(state){
    const all=history(state),open=history(state,'open').length;
    return {open,resolved:all.length-open,total:all.length,top:all.filter(x=>x.wrong>1).sort((a,b)=>b.wrong-a.wrong||(b.failedAt||0)-(a.failedAt||0)||a.task.id.localeCompare(b.task.id)).slice(0,5)};
  }
  const byLang=(de)=>de;
  const plain=s=>String(s||'').normalize('NFC').toLowerCase().replace(/[¿¡.,;:!?«»"“”]/g,' ').replace(/\s+/g,' ').trim();
  const noAccent=s=>plain(s).normalize('NFD').replace(/[̀-ͯ]/g,'').normalize('NFC');
  const fill=(sentence,answer)=>String(sentence).replace('___',answer);
  const strip=s=>String(s||'').replace(/\*\*/g,'');
  // Spanish A1 tasks (deepening topics and lesson check) become review questions.
  function fromPractice(lessonId,t,label){
    if(t.kind==='type')return task(lessonId,'check',label,{q:fill(t.sentence,'___'),context:t.q,answer:t.answer,accept:t.answers.slice(1),explanation:strip(t.why),audio:t.audio,...(t.strict?{marking:{strictAccents:true}}:{})});
    return task(lessonId,t.id.startsWith('c')?'check':'grammar:'+t.id.split('-')[1],label,{q:t.q,o:t.options,answer:t.answer,context:strip(t.meaning),explanation:strip(t.why),audio:t.audio,speech:t.kind==='listen'?t.audio:''});
  }
  function catalogue(lessons,onlyDone,state){
    const P=window.ES_A1_PRACTICE,out=[];
    for(const l of lessons){
      if(onlyDone&&!state.doneLessons.includes(l.id))continue;
      P.deepeningTopics(l.id).forEach(topic=>topic.tasks.forEach(t=>{const q=fromPractice(l.id,t,topic.title);if(q)out.push(q);}));
      P.checkTasks(l.id).forEach(t=>{const q=fromPractice(l.id,t,'Lektions-Check');if(q)out.push(q);});
    }
    return out;
  }
  function lessonOf(taskId){return Number(String(taskId).match(/^[cd](\d+)-/)?.[1]);}
  function labelOf(lessonId,t){if(t.id.startsWith('c'))return 'Lektions-Check';const ti=Number(t.id.split('-')[1]);return window.ES_A1_PRACTICE.deepeningTopics(lessonId)[ti]?.title||'Vertiefung';}
  // Called live from the lesson practice (deepening topics and lesson check).
  function recordPractice(state,t,ok){
    const id=lessonOf(t?.id);if(!id)return;
    record(state,fromPractice(id,t,labelOf(id,t)),ok);
  }
  // One-time import of mistakes that were already saved in running or finished sequences.
  function seed(state){
    const p=store(state);if(p.imported)return;
    const P=window.ES_A1_PRACTICE;
    for(const [id,w]of Object.entries(state.lessonWork||{})){
      const all=[...P.deepeningTopics(Number(id)).flatMap(t=>t.tasks),...P.checkTasks(Number(id))],byId=new Map(all.map(t=>[t.id,t]));
      const stores=[...Object.values(w.deepening||{}),w.check].filter(Boolean);
      for(const s of stores)for(const tid of s.session?.wrong||[])if(byId.has(tid))recordPractice(state,byId.get(tid),false);
    }
    p.imported=true;
  }
  function buildBank(lessons,state){
    return [...new Map(catalogue(lessons,true,state).map(t=>[t.id,t])).values()];
  }
  const restrictRound=()=>{};
  function refreshQuestions(state,lessons){
    const p=store(state),exact=new Map(catalogue(lessons,false,state).map(q=>[q.id,q]));
    for(const [id,item]of Object.entries(p.items)){
      if(item.retired||!item.task)continue;
      const unchanged=exact.get(id);if(unchanged){item.task=copy(unchanged);continue;}
      item.retired=true;item.retiredReason='Aufgabe überarbeitet';p.questionQualityUpdated=true;
    }
    const s=p.session;
    if(s?.tasks?.some(q=>!exact.has(q.id))){
      const kept=s.tasks.map((q,i)=>({q:exact.get(q.id),i})).filter(x=>x.q);
      if(!kept.length)delete p.session;
      else{s.tasks=kept.map(x=>copy(x.q));s.answers=kept.map(x=>s.answers[x.i]||null);s.index=kept.filter(x=>x.i<s.index).length;s.draft='';delete s.order;}
      p.questionQualityUpdated=true;
    }
  }
  function choose(pool,count){
    const distinct=new Map();
    for(const q of shuffle(pool)){const key=JSON.stringify([q.lessonId,q.q,q.context,q.answer]);if(!distinct.has(key))distinct.set(key,q);}
    const groups=new Map();
    for(const q of distinct.values()){const key=q.lessonId+':'+q.topic;if(!groups.has(key))groups.set(key,[]);groups.get(key).push(q);}
    const buckets=shuffle([...groups.values()]),picked=[];
    while(picked.length<count&&buckets.some(b=>b.length))for(const b of buckets){if(b.length&&picked.length<count)picked.push(b.pop());}
    return picked;
  }
  function accepted(q,value){
    if(q.kind==='choice')return value===q.answer;
    const answers=[q.answer,...(q.accept||[])];
    if(answers.some(a=>plain(a)===plain(value)))return true;
    return !q.marking?.strictAccents&&answers.some(a=>noAccent(a)===noAccent(value));
  }
  let redraw=null;
  window.addEventListener('a1suite:languagechange',()=>redraw?.());
  function render({view,lessons,state,save,onBack,speak,grammarHtml,initialMode}){
    seed(state);const p=store(state);restrictRound(p);const bank=buildBank(lessons,state);refreshQuestions(state,lessons);
    const selectable=bank;
    const topicKeys=new Set(selectable.map(q=>q.lessonId+':'+q.topic));
    let mode=['mixed','custom','mistakes'].includes(initialMode)?initialMode:p.settings?.mode||'mixed',count=p.settings?.count===20?20:10,selected=new Set((p.settings?.selected||[...topicKeys]).filter(key=>topicKeys.has(key)));
    let mistakeScope=['open','resolved','all'].includes(p.settings?.mistakeScope)?p.settings.mistakeScope:'open';
    let reviewAudio=null;
    const cancel=()=>{reviewAudio?.stop(false);window.A1Voice?.cancel();};
    const finishBack=()=>{cancel();redraw=null;onBack();};
    const shell=html=>{cancel();view.innerHTML=`<div class="review-practice" data-i18n-ignore>${html}</div>`;view.querySelector('#reviewBack')?.addEventListener('click',finishBack);view.querySelector('h2')?.focus();window.scrollTo({top:0,behavior:'instant'});};
    const heading=()=>`<div class="between"><button class="tiny-btn" id="reviewBack">← ${tr(byLang('Start','Accueil'),'Home')}</button><span class="pill">${tr(byLang('WIEDERHOLUNG','RÉVISION'),'REVIEW')}</span></div>`;
    function saveSettings(){p.settings={mode,count,selected:[...selected],mistakeScope};save();}
    function pool(){return mode==='mistakes'?history(state,mistakeScope).map(x=>x.task):mode==='custom'?selectable.filter(q=>selected.has(q.lessonId+':'+q.topic)):bank;}
    function mistakePanel(){
      const stats=statistics(state);
      return `<div id="reviewMistakePanel" ${mode==='mistakes'?'':'hidden'}><label class="review-length" for="reviewMistakeScope">${tr(byLang('Fehlerauswahl','Choix des erreurs'),'Mistake selection')}<select id="reviewMistakeScope">${[['open',tr(byLang('Offene Fehler','Erreurs à revoir'),'Open mistakes'),stats.open],['resolved',tr(byLang('Bereits gefestigt','Déjà consolidées'),'Already consolidated'),stats.resolved],['all',tr(byLang('Alle bisherigen Fehler','Toutes les erreurs'),'All saved mistakes'),stats.total]].map(([value,label,n])=>`<option value="${value}" ${mistakeScope===value?'selected':''}>${label} (${n})</option>`).join('')}</select></label><details class="review-error-stats"><summary>${tr(byLang('Deine Fehlerübersicht','Tes erreurs en un coup d’œil'),'Your mistake overview')}</summary><p>${stats.open} ${tr(byLang('offen','à revoir'),'open')} · ${stats.resolved} ${tr(byLang('gefestigt','consolidées'),'consolidated')}</p><h3>${tr(byLang('Häufige Fehler','Erreurs fréquentes'),'Frequent mistakes')}</h3><p class="muted">${tr(byLang('Hier erscheinen bis zu fünf Aufgaben, die du mehr als einmal falsch beantwortet hast.','Ici apparaissent jusqu’à cinq exercices auxquels tu as répondu faux plus d’une fois.'),'Up to five tasks you have answered incorrectly more than once.')}</p>${stats.top.length?`<ol>${stats.top.map(item=>`<li><span class="muted">${tr(byLang('Lektion','Leçon'),'Lesson')} ${item.task.lessonId} · ${esc(translate(item.task.label))}</span><p>${esc(translate(item.task.q))}</p><strong>${item.wrong} ${tr(byLang('mal falsch','fois faux'),'times incorrect')}</strong> · ${item.streak>=2?tr(byLang('gefestigt','consolidées'),'consolidated'):tr(byLang('offen','à revoir'),'open')}</li>`).join('')}</ol>`:`<p class="muted">${tr(byLang('Noch keine Aufgabe mehrfach falsch beantwortet.','Aucun exercice raté plusieurs fois pour l’instant.'),'No task answered incorrectly more than once yet.')}</p>`}</details></div>`;
    }
    function setup(){
      redraw=()=>{if(view.querySelector('.review-practice'))setup();};
      const groups=[...new Map(selectable.map(q=>[q.lessonId+':'+q.topic,q])).values()];
      shell(`${heading()}<section class="card"><h2 tabindex="-1">${tr(byLang('Gelerntes festigen','Consolider ce que tu as appris'),'Practise what you have learned')}</h2><p class="muted">${tr(byLang('Wiederhole Grammatikthemen abgeschlossener Lektionen oder übe deine gespeicherten Fehler.','Révise les thèmes de grammaire des leçons terminées ou entraîne-toi sur tes erreurs enregistrées.'),'Review grammar topics from completed lessons or practise your saved mistakes.')}</p>${p.questionQualityUpdated?`<p class="muted">${tr(byLang('Offene Aufgaben wurden überarbeitet. Bereits bewertete Antworten und frühere Ergebnisse bleiben erhalten.','Les exercices à revoir ont été révisés. Les réponses déjà évaluées et les résultats précédents sont conservés.'),'Unanswered tasks have been updated. Graded answers and earlier results are preserved.')}</p>`:''}${p.grammarPoolUpdated?`<p class="muted">${tr(byLang('Laufende Themenrunden wurden auf Grammatikaufgaben beschränkt.','Les séries en cours ont été limitées aux exercices de grammaire.'),'Ongoing topic rounds now contain grammar tasks only.')}</p>`:''}<fieldset class="review-modes"><legend>${tr(byLang('Was möchtest du üben?','Que veux-tu réviser ?'),'What would you like to practise?')}</legend>${[['mixed',tr(byLang('Alles mischen','Tout mélanger'),'Mix everything'),tr(byLang('Grammatik aus deinen abgeschlossenen Lektionen.','La grammaire de tes leçons terminées.'),'Grammar from your completed lessons.')],['custom',tr(byLang('Selbst auswählen','Choisir moi-même'),'Choose topics'),tr(byLang('Lektionen und Themen gezielt auswählen.','Choisir des leçons et des thèmes précis.'),'Select individual lessons and topics.')],['mistakes',tr(byLang('Fehler gezielt üben','Revoir mes erreurs'),'Practise mistakes'),`${pending(state).length} ${tr(pending(state).length===1?byLang('Aufgabe vorgemerkt','exercice à revoir'):byLang('Aufgaben vorgemerkt','exercices à revoir'),pending(state).length===1?'task to review':'tasks to review')}`]].map(([id,label,hint])=>`<label class="review-mode"><input type="radio" name="review-mode" value="${id}" ${mode===id?'checked':''}><span><strong>${label}</strong><small>${hint}</small></span></label>`).join('')}</fieldset><div id="reviewTopics" ${mode==='custom'?'':'hidden'}><div class="review-select-actions"><button class="tiny-btn" id="reviewAll">${tr(byLang('Alle auswählen','Tout sélectionner'),'Select all')}</button><button class="tiny-btn" id="reviewNone">${tr(byLang('Auswahl löschen','Effacer la sélection'),'Clear selection')}</button></div>${lessons.filter(l=>groups.some(g=>g.lessonId===l.id)).map(l=>`<details class="review-lesson"><summary>${l.id}. ${esc(translate(l.title))}</summary><label><input type="checkbox" data-review-lesson="${l.id}">${tr(byLang("Alle Themen dieser Lektion","Tous les thèmes de cette leçon"),"All topics in this lesson")}</label>${groups.filter(g=>g.lessonId===l.id).map(g=>`<label><input type="checkbox" data-review-topic="${g.lessonId}:${esc(g.topic)}" ${selected.has(g.lessonId+':'+g.topic)?'checked':''}>${esc(translate(g.label))}</label>`).join('')}</details>`).join('')}</div>${mistakePanel()}<p class="muted" id="reviewMistakeHint" ${mode==='mistakes'?'':'hidden'}>${tr(byLang('Zweimal hintereinander richtig in der Wiederholung: Dann ist eine Aufgabe gefestigt.','Deux bonnes réponses de suite en révision : l’exercice est alors consolidé.'),'Answer correctly in two successive reviews to clear a task.')}</p><details id="reviewMistakeDetails" ${mode==='mistakes'?'':'hidden'}><summary>${tr(byLang('Welche Fehler werden gespeichert?','Quelles erreurs sont enregistrées ?'),'Which mistakes are saved?')}</summary><p class="muted">${tr(byLang('Neue Fehler merken wir uns ab jetzt; vorhandene einzelne Fehler übernehmen wir. Frühere Gesamtwerte verraten keine einzelnen Antworten. Freie Texte bewertest du weiterhin selbst.','Les nouvelles erreurs sont enregistrées à partir de maintenant ; les erreurs individuelles existantes sont reprises. Les anciens scores globaux ne disent rien sur les réponses individuelles. Tu continues d’évaluer toi-même les textes libres.'),'New mistakes are saved from now on; existing individual errors are imported. Earlier overall scores cannot identify individual answers. Free writing remains self-assessed.')}</p></details><label class="review-length" for="reviewCount">${tr(byLang('Umfang','Taille'),'Length')}<select id="reviewCount"><option value="10" ${count===10?'selected':''}>10 ${tr(byLang('Fragen','questions'),'questions')}</option><option value="20" ${count===20?'selected':''}>20 ${tr(byLang('Fragen','questions'),'questions')}</option></select></label><p id="reviewPoolInfo" class="muted" role="status"></p>${p.session?`<button class="primary-btn" id="reviewResume">${tr(byLang('Runde fortsetzen','Reprendre la série'),'Resume round')} · ${p.session.index+1}/${p.session.tasks.length}</button>`:''}<button class="${p.session?'secondary':'primary'}-btn" id="reviewStart">${p.session?tr(byLang('Neue Runde starten','Commencer une nouvelle série'),'Start a new round'):tr(byLang('Wiederholung starten','Commencer la révision'),'Start review')}</button><p class="muted">${tr(byLang('Deine Antworten werden gespeichert. Die Wiederholung verändert keine Lektionsbestwerte.','Tes réponses sont enregistrées. La révision ne modifie pas tes meilleurs scores de leçon.'),'Your answers are saved. Review does not change lesson best scores.')}</p></section>`);
      function update(){
        view.querySelectorAll('[data-review-lesson]').forEach(el=>{
          const keys=groups.filter(g=>g.lessonId===Number(el.dataset.reviewLesson)).map(g=>g.lessonId+':'+g.topic),n=keys.filter(k=>selected.has(k)).length;
          el.checked=n===keys.length;el.indeterminate=n>0&&n<keys.length;
        });
        const n=choose(pool(),count).length;
        view.querySelector('#reviewMistakePanel').hidden=mode!=='mistakes';view.querySelector('#reviewTopics').hidden=mode!=='custom';view.querySelector('#reviewMistakeHint').hidden=mode!=='mistakes';view.querySelector('#reviewMistakeDetails').hidden=mode!=='mistakes';
        view.querySelector('#reviewPoolInfo').textContent=n?`${n} ${tr(n===1?byLang('Frage in dieser Runde','question dans cette série'):byLang('Fragen in dieser Runde','questions dans cette série'),n===1?'question in this round':'questions in this round')}${n<count?' · '+tr(byLang('ohne doppelte Aufgaben','sans exercices en double'),'without duplicate tasks'):''}`:mode==='mistakes'?tr(byLang('Keine offenen Fehler. Du kannst eine gemischte Runde starten.','Aucune erreur à revoir. Tu peux commencer une série mélangée.'),'No mistakes pending. You can start a mixed round.'):tr(byLang('Wähle mindestens ein Thema aus einer abgeschlossenen Lektion.','Choisis au moins un thème d’une leçon terminée.'),'Select at least one topic from a completed lesson.');
        if(!n&&mode==='mistakes'&&mistakeScope!=='open')view.querySelector('#reviewPoolInfo').textContent=mistakeScope==='resolved'?tr(byLang('Keine gefestigten Fehler vorhanden.','Aucune erreur consolidée.'),'No consolidated mistakes yet.'):tr(byLang('Keine gespeicherten Fehler vorhanden.','Aucune erreur enregistrée.'),'No saved mistakes yet.');
        view.querySelector('#reviewStart').disabled=!n;saveSettings();
      }
      view.querySelectorAll('[name="review-mode"]').forEach(el=>el.onchange=()=>{mode=el.value;update();});
      view.querySelectorAll('[data-review-topic]').forEach(el=>el.onchange=()=>{if(el.checked)selected.add(el.dataset.reviewTopic);else selected.delete(el.dataset.reviewTopic);update();});
      view.querySelectorAll('[data-review-lesson]').forEach(el=>el.onchange=()=>{
        const id=Number(el.dataset.reviewLesson);groups.filter(g=>g.lessonId===id).forEach(g=>{const key=id+':'+g.topic;if(el.checked)selected.add(key);else selected.delete(key);});
        view.querySelectorAll('[data-review-topic]').forEach(box=>box.checked=selected.has(box.dataset.reviewTopic));update();
      });
      view.querySelector('#reviewAll').onclick=()=>{groups.forEach(g=>selected.add(g.lessonId+':'+g.topic));setup();};
      view.querySelector('#reviewNone').onclick=()=>{selected.clear();setup();};
      view.querySelector('#reviewMistakeScope').onchange=e=>{mistakeScope=e.target.value;update();};
      view.querySelector('#reviewCount').onchange=e=>{count=Number(e.target.value);update();};
      view.querySelector('#reviewResume')?.addEventListener('click',draw);
      view.querySelector('#reviewStart').onclick=()=>{
        const start=()=>{delete p.grammarPoolUpdated;delete p.questionQualityUpdated;p.session={version:1,tasks:choose(pool(),count).map(copy),index:0,answers:[],draft:'',mode,startedAt:Date.now()};save();draw();};
        if(!p.session)return start();
        view.querySelector('#reviewPoolInfo').innerHTML=`${tr(byLang('Die neue Runde ersetzt deine laufende Runde. Gemerkte Fehler bleiben erhalten.','La nouvelle série remplace ta série en cours. Les erreurs enregistrées sont conservées.'),'The new round replaces your current round. Saved mistakes are kept.')} <button class="tiny-btn" id="reviewReplace">${tr(byLang('Neue Runde bestätigen','Confirmer la nouvelle série'),'Confirm new round')}</button>`;
        view.querySelector('#reviewReplace').onclick=start;
      };
      update();
    }
    function result(){
      const s=p.session,right=s.answers.filter(a=>a.ok).length;
      const finishedAt=Date.now();window.A1DailyReview?.complete(state,s,finishedAt);
      p.lastResult={right,total:s.tasks.length,finishedAt};delete p.session;save(true);
      const missed=s.tasks.filter((q,i)=>!s.answers[i].ok);
      redraw=()=>{if(view.querySelector('.review-practice'))show();};
      function show(){shell(`${heading()}<section class="card center"><h2 tabindex="-1">${tr(byLang('Runde abgeschlossen','Série terminée'),'Round complete')}</h2><div class="score">${right}/${s.tasks.length}</div>${window.A1DailyReview?.resultHtml(state,{lang:en()?'en':byLang('de','fr')})||''}<p>${tr(byLang('richtig beantwortet','bonnes réponses'),'correct answers')}</p><p class="muted">${pending(state).length} ${tr(pending(state).length===1?byLang('Aufgabe bleibt zum gezielten Üben vorgemerkt.','exercice reste à revoir.'):byLang('Aufgaben bleiben zum gezielten Üben vorgemerkt.','exercices restent à revoir.'),pending(state).length===1?'task remains for targeted practice.':'tasks remain for targeted practice.')}</p><div class="review-actions">${missed.length?`<button class="primary-btn" id="reviewErrors">${tr(byLang('Fehler dieser Runde üben','Revoir les erreurs de cette série'),'Practise this round’s mistakes')}</button>`:''}<button class="secondary-btn" id="reviewSetup">${tr(byLang('Neue Wiederholung zusammenstellen','Préparer une nouvelle révision'),'Set up another review')}</button></div></section>`);
        view.querySelector('#reviewSetup').onclick=setup;view.querySelector('#reviewErrors')?.addEventListener('click',()=>{p.session={version:1,tasks:missed,index:0,answers:[],draft:'',mode:'mistakes',startedAt:Date.now()};save();draw();});
      }show();
    }
    function draw(){
      const s=p.session;if(!s?.tasks?.length)return setup();if(s.index>=s.tasks.length)return result();
      const q=s.tasks[s.index],answer=s.answers[s.index],lesson=lessons.find(l=>l.id===q.lessonId);
      s.order||=q.o?shuffle(q.o):null;
      redraw=()=>{if(view.querySelector('.review-practice'))draw();};
      shell(`${heading()}<section class="card" data-bug-task data-bug-lesson="${q.lessonId}" data-bug-step="review"><div class="between"><span class="pill">${s.index+1}/${s.tasks.length}</span><button class="tiny-btn" id="reviewPause">${tr(byLang('Pausieren','Pause'),'Pause')}</button></div><h2 tabindex="-1">${esc(translate(lesson?.title||tr(byLang('Zusätzliches Training','Entraînement supplémentaire'),'Extra practice')))}</h2><p class="muted">${esc(translate(q.label))}</p>${q.context?`<p class="mixed-context">${esc(en()&&q.contextEn?q.contextEn:translate(q.context))}</p>`:''}${q.turns||q.speech?window.A1ReviewAudio.html(en()?'en':byLang('de','fr')):''}<div class="quiz-q">${esc(translate(q.q))}</div>${q.kind==='choice'?`<div class="options">${s.order.map((o,i)=>`<button class="option-btn" data-review-option="${i}" ${answer?'disabled':''}>${esc(translate(o))}</button>`).join('')}</div><button class="primary-btn" id="reviewCheck" ${answer||!s.draft?'disabled':''}>${tr(byLang('Prüfen','Vérifier'),'Check')}</button>`:`<label for="reviewInput">${tr(byLang('Deine Antwort','Ta réponse'),'Your answer')}</label><input class="mixed-input" id="reviewInput" lang="es" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(s.draft)}" ${answer?'disabled':''}>${window.A1ExerciseEngine.charBar('es',en()?'en':byLang('de','fr'))}<button class="primary-btn" id="reviewCheck" ${answer?'disabled':''}>${tr(byLang('Prüfen','Vérifier'),'Check')}</button>`}<div id="reviewFeedback" role="status"></div></section>`);
      view.querySelector('#reviewPause').onclick=setup;
      reviewAudio=q.turns||q.speech?window.A1ReviewAudio.mount({root:view,turns:q.turns,speech:q.speech,targetLang:'es-ES',uiLang:en()?'en':byLang('de','fr')}):null;
      function mistakeProgress(){
        const item=p.items[q.id];if(!item||item.retired)return '';
        const message=item.streak>=2?tr(byLang('Gefestigt – aus den offenen Fehlern entfernt.','Consolidé – retiré des erreurs à revoir.'),'Consolidated — removed from open mistakes.'):item.streak===1?tr(byLang('Noch einmal richtig beantworten, dann ist diese Aufgabe gefestigt.','Encore une bonne réponse et cet exercice sera consolidé.'),'One more correct review will consolidate this task.'):tr(byLang('Diese Aufgabe bleibt zum Üben offen.','Cet exercice reste à revoir.'),'This task remains open for practice.');
        return `<p class="review-mistake-progress">${message} <span>${pending(state).length} ${tr(byLang('offen','à revoir'),'open')}</span></p>`;
      }
      function feedback(a){
        view.querySelectorAll('[data-review-option]').forEach((el,i)=>{const o=s.order[i];el.disabled=true;el.classList.toggle('correct',o===q.answer);el.classList.toggle('wrong',o===a.value&&!a.ok);});
        view.querySelectorAll('#reviewInput,#reviewCheck,.mixed-char,.mixed-shift').forEach(el=>el.disabled=true);
        view.querySelector('#reviewFeedback').innerHTML=`<div class="feedback ${a.ok?'good':'bad'}"><strong>${a.ok?tr(byLang('✓ Richtig','✓ Correct'),'✓ Correct'):tr(byLang('Richtig ist: ','La bonne réponse est : '),'Correct answer: ')+esc(translate(q.answer))}</strong>${q.explanation?`<p>${esc(en()&&q.explanationEn?q.explanationEn:translate(q.explanation))}</p>`:''}${q.audio?`<button class="tiny-btn" id="reviewAnswerAudio">🔊 ${tr(byLang('Anhören','Écouter'),'Listen')}</button>`:''}</div>${mistakeProgress()}<button class="primary-btn" id="reviewNext">${s.index<s.tasks.length-1?tr(byLang('Weiter','Suivant'),'Next'):tr(byLang('Ergebnis','Résultat'),'Result')}</button>`;
        view.querySelector('#reviewAnswerAudio')?.addEventListener('click',()=>{cancel();speak(q.audio,true);});
        view.querySelector('#reviewNext').onclick=()=>{s.index++;s.draft='';delete s.order;save();draw();};
      }
      function check(value){
        if(s.answers[s.index]||!value.trim())return;
        const a={value,ok:accepted(q,value)};s.answers[s.index]=a;record(state,q,a.ok,true);save();cancel();feedback(a);if(q.audio&&!q.turns&&!q.speech)speak(q.audio,true);view.querySelector("#reviewNext").focus();
      }
      const options=[...view.querySelectorAll('[data-review-option]')];
      function selectOption(value){
        if(s.answers[s.index])return;
        s.draft=value;
        options.forEach((el,i)=>{const selected=s.order[i]===value;el.classList.toggle('selected',selected);el.setAttribute('aria-pressed',String(selected));});
        view.querySelector('#reviewCheck').disabled=!value;save();
      }
      options.forEach((el,i)=>{el.setAttribute('aria-pressed',String(s.draft===s.order[i]));el.classList.toggle('selected',s.draft===s.order[i]);el.onclick=()=>selectOption(s.order[i]);});
      if(q.kind==='choice')view.querySelector('#reviewCheck').onclick=()=>check(s.draft);

      const input=view.querySelector('#reviewInput');
      if(input){
        input.oninput=()=>{s.draft=input.value;save();};
        window.A1ExerciseEngine.wireChars(input,'es',view);
        view.querySelector('#reviewCheck').onclick=()=>check(input.value);input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();check(input.value);}};
      }
      if(answer)feedback(answer);save();
    }
    setup();
  }
  window.ES_A1_REVIEW={task,record,recordPractice,pending,history,statistics,seed,buildBank,choose,accepted,render};
})();
