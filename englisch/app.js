(() => {
  'use strict';
  // B1-only adapter: keep the shared player, but snapshot tasks and randomise new choices.
  const comprehensionRender=A1Comprehension.render;
  A1Comprehension.render=options=>{
    const latest=options.data;
    if(!latest)return comprehensionRender(options);
    const work=options.work,previous=work.comprehension;
    const p=work.comprehension=previous&&typeof previous==='object'&&!Array.isArray(previous)?previous:{};
    if(!p.contentSnapshot){
      const existing=p.graded||p.answers?.some(Boolean);
      const source=existing?(latest.legacyContent||latest):latest;
      const snapshot={version:source.version||1,title:source.title,turns:source.turns,
        fields:source.fields.map(f=>({...f,options:existing?[...f.options]:A1Learning.shuffle(f.options)}))};
      p.contentSnapshot=JSON.parse(JSON.stringify(snapshot));options.save();
    }
    comprehensionRender({...options,data:p.contentSnapshot});
    const retry=options.root.querySelector('#dialogueRetry');
    if(retry)retry.onclick=()=>{
      A1Voice.cancel();
      (p.history||=[]).push(JSON.parse(JSON.stringify({content:p.contentSnapshot,answers:p.answers,graded:p.graded,score:p.score})));
      p.answers=[];p.graded=false;delete p.contentSnapshot;
      A1Comprehension.render(options);options.save();
    };
  };
  const lessons=EN_A1_DATA.lessons,view=document.getElementById('view');
  const baseKey=byLang('englischB1State_v1','anglaisB1State_v1'),stateKey=A1Profile.namespacedKey(baseKey);
  const defaults={lastLessonId:0,doneLessons:[],lessonWork:{},lessonQuizBest:{},lessonMasteryBest:{},lessonMasteryLast:{},courseMasteryBest:{},lessonCheckProgress:{},courseCheckProgress:{},grammarBest:{},reviewPractice:{},vocabularyTrainer:{version:2,items:{},settings:{},session:null},training:{},masteredListening:[],masteredReading:[],writingDone:[],speakingDone:[],bestMock:0,examScores:{}};
  let state=A1Learning.loadState(stateKey,defaults),route='home',homeCleanup=[],audioEnabled=localStorage.getItem(byLang('enB1AudioEnabled','anglaisB1AudioEnabled'))==='true';
  let cloudStatePending=false;
  window.A1ApplyCloudProgress=()=>{cloudStatePending=true;if(route==='home'){cleanup();state=A1Learning.loadState(stateKey,defaults);cloudStatePending=false;renderHome();}};
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const percent=()=>Math.round(state.doneLessons.length/lessons.length*100);
  function save(completed=false){
    EN_A1_MASTERY.completePassedLessons(state,lessons);
    localStorage.setItem(stateKey,JSON.stringify(state));
    A1Profile.saveProgress(byLang('englisch-b1','anglais-b1'),state,percent());
    if(completed)A1Streak.completeExercise();
  }
  function speak(text,force=false,rate=.82){if(text&&(force||audioEnabled))A1Voice.speak(text,{lang:'en-GB',rate});}
  function speakBtn(text){return `<button type="button" class="speak-btn" data-speak="${encodeURIComponent(text)}" aria-label="${byLang(`Englische Aussprache anhören`,`Écouter la prononciation anglaise`)}">🔊</button>`;}
  function wireSpeakButtons(){view.querySelectorAll('[data-speak]').forEach(b=>b.onclick=()=>speak(decodeURIComponent(b.dataset.speak),true));}
  function cleanup(){homeCleanup.forEach(f=>f?.());homeCleanup=[];A1Voice.cancel();}
  function setRoute(next){
    if(cloudStatePending){state=A1Learning.loadState(stateKey,defaults);cloudStatePending=false;}
    cleanup();route=next;document.querySelectorAll('[data-route]').forEach(b=>b.classList.toggle('active',b.dataset.route===next));
    ({home:renderHome,learn:renderLearn,practice:renderVocab,exam:renderExam,recap:renderRecap}[next]||renderHome)();
    window.scrollTo({top:0,behavior:'instant'});
  }
  const recording=id=>`<div class="recorder"><button class="secondary-btn" id="startRec${id}">${byLang(`● Aufnehmen`,`● Enregistrer`)}</button><button class="soft-btn" id="stopRec${id}" disabled>${byLang(`■ Stopp`,`■ Stop`)}</button></div><div class="record-status" id="recStatus${id}"></div><div class="playback" id="playback${id}"></div>`;
  // German and French explanations share the English material; each keeps its own progress.
  function explanationSwitch(){
    const names={de:'Deutsch',fr:'Français'};
    return `<div class="expl-switch"><span id="explSwitchLabel">${byLang('Erklärungen auf','Explications en')}</span><div class="expl-switch-options" role="group" aria-labelledby="explSwitchLabel">${EN_EXPLANATION.languages.map(l=>`<button type="button" data-expl-switch="${l}" lang="${l}" aria-pressed="${l===EN_EXPL}">${names[l]}</button>`).join('')}</div><small>${byLang('Jede Erklärungssprache hat ihren eigenen Lernstand.','Chaque langue d’explication a sa propre progression.')}</small></div>`;
  }
  function renderHome(){
    const next=A1LessonFlow.continuation(lessons,state),stats=EN_A1_REVIEW.statistics(state);
    view.innerHTML=`<section class="hero-card en-course-hero"><div class="between"><span class="pill">${byLang(`DE → EN · B1`,`FR → EN · B1`)}</span>${A1Streak.render(byLang('de','fr'),{showEmpty:true})}</div><h2>${byLang(`Mehr ausdrücken. Sicherer kommunizieren.`,`En dire plus. Communiquer avec assurance.`)}</h2><p>${byLang(`24 Lektionen für Lernende mit A2-Grundlagen: Erfahrungen austauschen, Meinungen begründen und zusammenhängend kommunizieren.`,`24 leçons pour les personnes qui ont déjà le niveau A2 : partager des expériences, justifier son opinion et communiquer de façon suivie.`)}</p><div class="progress"><div style="width:${percent()}%"></div></div><p>${state.doneLessons.length}${byLang(` von 24 Lektionen abgeschlossen`,` leçons terminées sur 24`)}</p><button class="primary-btn home-continue-btn en-action-current" id="continueLesson"><span class="en-home-continue-copy"><span>${state.lastLessonId?byLang('Fortsetzen','Continuer'):byLang('Mit Lektion 1 beginnen','Commencer la leçon 1')}</span><small>${next.id}. ${esc(next.title)}</small></span><span class="home-continue-arrow" aria-hidden="true">→</span></button>${explanationSwitch()}</section>${A1DailyReview.html(state,{lang:byLang('de','fr'),available:state.doneLessons.length>0||stats.open>0,mistakes:stats.open,recap:state.doneLessons.length})}<section class="card en-course-summary">${A1LearningOak.render({percent:percent(),lang:byLang('de','fr'),course:byLang('englisch-b1','anglais-b1')})}<div><h3>${byLang(`Dein Lernbaum`,`Ton arbre`)}</h3><p>${byLang(`Mit jeder bestandenen Lektion wächst dein Baum.`,`Ton arbre grandit à chaque leçon réussie.`)}</p></div></section><section class="card"><h3>${byLang(`So lernst du`,`Comment tu apprends`)}</h3><ol class="en-steps"><li><strong>${byLang(`Hören`,`Écouter`)}</strong>${byLang(` – Beispielsätze und Vokabel-Check`,` – exemples et test de vocabulaire`)}</li><li><strong>${byLang(`Grammatik`,`Grammaire`)}</strong>${byLang(` – Regel lesen, Thema üben`,` – lire la règle, s’entraîner`)}</li><li><strong>${byLang(`Hörverstehen`,`Compréhension orale`)}</strong>${byLang(` – Dialog mit Fragen`,` – dialogue et questions`)}</li><li><strong>${byLang(`Lektionscheck`,`Test de leçon`)}</strong>${byLang(` – ab 80 % bestanden`,` – réussi à partir de 80 %`)}</li></ol><p class="muted">${byLang(`Ab 80 % im Lektionscheck werden `,`À partir de 80 % au test de leçon, `)}<strong>Finale &amp; Arcade</strong>${byLang(` freigeschaltet.`,` se débloque.`)}</p><details><summary>${byLang(`Über diesen Kurs und die Quellen`,`À propos de ce cours et des sources`)}</summary><p>${byLang(`Ein eigenständiger B1-Kurs mit A2 als Voraussetzung. Die Themen orientieren sich am bereitgestellten English Unlimited B1 (2010). Ergänzende Fertigkeiten und Aufgaben orientieren sich am aktuellen Cambridge B1 Preliminary. Alle Kurstexte sind neu formuliert. Dieser Kurs vergibt kein Sprachzertifikat.`,`Un cours B1 indépendant, avec le niveau A2 comme prérequis et des explications en français. Les thèmes s’inspirent de English Unlimited B1 (2010). Les compétences et les exercices complémentaires s’inspirent du Cambridge B1 Preliminary actuel. Tous les textes du cours sont rédigés spécialement. Ce cours ne délivre pas de certificat.`)}</p><p>${byLang(`Cambridge prüft Lesen, Schreiben, Hören und Sprechen zu gleichen Anteilen. Die App bietet Sprachtraining und Aufgabenformate; Browserstimmen, Selbstbewertung und verkürzte Trainingssets ersetzen keine vollständige Prüfung.`,`Cambridge évalue la lecture, l’écrit, l’écoute et l’oral à parts égales. L’application propose un entraînement linguistique et des formats d’exercices ; les voix du navigateur, l’autoévaluation et les séries raccourcies ne remplacent pas un examen complet.`)}</p><p><a href="https://www.cambridgeenglish.org/exams-and-tests/qualifications/preliminary/format/" target="_blank" rel="noopener">${byLang(`Offizielles Prüfungsformat`,`Format officiel de l’examen`)}</a> · <a href="LEHRPLAN-B1.md">${byLang(`Lehrplan und Abdeckungsprüfung`,`Programme et couverture (en allemand)`)}</a></p></details></section>`;
    view.querySelector('#continueLesson').onclick=()=>renderLesson(next.id);
    view.querySelectorAll('[data-expl-switch]').forEach(b=>b.addEventListener('click',()=>EN_EXPLANATION.switchTo(b.dataset.explSwitch)));
    view.querySelector('#homeReview')?.addEventListener('click',()=>openReview('mixed'));
    view.querySelector('#homeMistakes')?.addEventListener('click',()=>openReview('mistakes'));
    view.querySelector('#homeRecap')?.addEventListener('click',()=>setRoute('recap'));
    homeCleanup=[A1LearningOak.mount(view.querySelector('[data-learning-oak]')),A1DailyReview.mount(view.querySelector('[data-daily-review]'),{onDayChange:renderHome})];
  }
  function openReview(initialMode){cleanup();EN_A1_REVIEW.render({view,lessons,state,save,onBack:()=>setRoute('home'),speak,grammarHtml:EN_A1_DEEPENING.grammarHtml,initialMode});}
  // „Gelerntes auf einen Blick“ / « L’essentiel en un coup d’œil » as in Français A1: grammar topics,
  // lesson words and key sentences of the completed lessons.
  function renderRecap(){
    cleanup();
    A1RecapSheet.render({...recapOptions(),view,onBack:()=>setRoute('home')});
  }
  function recapOptions(){
    const rules={};for(const l of lessons)rules[l.id]=(l.topics||[]).map(t=>A1RecapSheet.textRule(t.title,t.rule,(t.examples||[]).slice(0,3)));
    return {lessons,done:state.doneLessons,course:'en',ui:window.A1Profile?.getUiLang?.()==='en'?'en':byLang('de','fr'),rules,speak,searchHint:byLang('Suchen, z. B. „used to“ oder „Meinung“','Chercher, p. ex. « used to » ou « avis »'),
      words:l=>(window.A1_VOCABULARY_CONTENT||[]).filter(v=>(v.enLessons||[]).includes(l.id)).map(v=>({t:String(v.en).replace(/\|/g,''),n:String(v.de).replace(/\|/g,''),pl:''}))};
  }
  A1RecapSheet.setSource(recapOptions);
  function renderLearn(){
    view.innerHTML=`<div class="between"><h2>${byLang(`Dein Englisch-B1-Kurs`,`Ton cours d’anglais B1`)}</h2><span class="pill">${percent()} %</span></div><p class="muted">${byLang(`Wähle eine Lektion. Dein Zwischenstand bleibt gespeichert.`,`Choisis une leçon. Ta progression reste enregistrée.`)}</p><div class="lesson-grid">${lessons.map(l=>{const award=EN_A1_HARD_MODE.achievement(state,l.id),done=state.doneLessons.includes(l.id);return `<button class="card lesson-card ${done?'done':''} ${EN_A1_HARD_MODE.achievementClass(award)}" data-lesson="${l.id}"><span class="lesson-number">${l.id}</span><h3>${esc(l.title)}</h3><p>${esc(l.goals[0])}</p>${A1LessonFlow.listProgress(l,state,byLang('de','fr'))}${award?EN_A1_HARD_MODE.achievementBadge(award):''}</button>`;}).join('')}</div>`;
    view.querySelectorAll('[data-lesson]').forEach(b=>b.onclick=()=>renderLesson(+b.dataset.lesson));
  }
  function renderLesson(id,position){
    cleanup();const l=lessons.find(l=>l.id===Number(id));if(!l)return renderLearn();
    if(position){const p=(state.lessonWork[l.id]||={});p.resume=position;}
    state.lastLessonId=l.id;save();
    const goalsHtml=`<div class="notice lesson-goals"><strong>${byLang(`Das kannst du nach dieser Lektion`,`Après cette leçon, tu sais`)}</strong><ul>${l.goals.map(g=>`<li>${esc(g)}</li>`).join('')}</ul></div>`;
    A1LessonFlow.render({lesson:l,content:l,view,state,save,resume:true,lessonCount:24,targetLang:'en',uiLang:byLang('de','fr'),
      goalsHtml,grammarHtml:EN_A1_DEEPENING.grammarHtml(l),masteryHtml:EN_A1_MASTERY.introHtml(l,state),masteryCount:EN_A1_MASTERY.testCount(l.id),
      renderVocabulary:()=>renderVocab(l.id,()=>renderLesson(l.id)),vocabularyLabel:byLang('Wortschatz dieser Lektion','Vocabulaire de cette leçon'),
      renderMastery:({onBack,onResult})=>EN_A1_MASTERY.renderLessonTest({lesson:l,view,state,save,onBack,speak,onResult}),
      renderHardMode:({onBack})=>EN_A1_HARD_MODE.render({lesson:l,view,state,save,onBack}),
      model:l.speakingModel,writingModel:l.model,writingHints:l.topics.flatMap(t=>t.examples).slice(0,4),fullModel:true,
      dialogueHtml:`<details><summary>${byLang(`Sprachliche Hilfe`,`Aide pour la langue`)}</summary>${l.phrases.slice(0,4).map(([t,m])=>`<div class="phrase-row"><div><strong>${esc(t)}</strong><small>${esc(m)}</small></div>${speakBtn(t)}</div>`).join('')}</details>`,
      recorderHtml:recording,speak,speakBtn,wireSpeakButtons,playFeedbackAudio:t=>speak(t,true),renderLesson,renderLearn
    });
  }
  function renderVocab(initialLesson,onBack){cleanup();A1Vocabulary.render({view,state,save,lessons,speak,course:'en',initialLesson:typeof initialLesson==='number'?initialLesson:undefined,onBack,onExercises:renderTraining});}
  function renderExam(){
    cleanup();view.innerHTML=`<h2>${byLang(`B1-Abschluss & Training`,`Bilan B1 et entraînement`)}</h2><section class="card"><h3>${byLang(`Cambridge-orientierte Aufgabenformate`,`Formats d’exercices inspirés de Cambridge`)}</h3><p>${byLang(`Lesen, Schreiben, Hören und Sprechen gezielt üben. Mit gespeicherten Entwürfen und transparenter Selbstbewertung.`,`Entraîne-toi de façon ciblée en lecture, à l’écrit, à l’écoute et à l’oral. Avec brouillons enregistrés et autoévaluation transparente.`)}</p><button class="primary-btn" id="b1ExamFormats">${byLang(`Prüfungstraining öffnen`,`Ouvrir l’entraînement à l’examen`)}</button></section><section class="card"><h3>${byLang(`Kurs in vier Etappen`,`Le cours en quatre étapes`)}</h3><p>${byLang(`Je sechs Lektionen gemeinsam wiederholen. Aufgaben und Zwischenstände bleiben gespeichert.`,`Révise six leçons à la fois. Les exercices et ta progression restent enregistrés.`)}</p><button class="primary-btn" id="courseChecks">${byLang(`Modulchecks öffnen`,`Ouvrir les tests de module`)}</button></section><section class="card"><h3>${byLang(`Fertigkeiten gezielt üben`,`S’entraîner par compétence`)}</h3><p>${byLang(`Grammatik, Hören, Lesen, Sprechen und Schreiben mit Themenauswahl.`,`Grammaire, écoute, lecture, oral et écrit, avec choix du thème.`)}</p><button class="secondary-btn" id="skillTraining">${byLang(`Training öffnen`,`Ouvrir l’entraînement`)}</button></section><section class="card"><h3>${byLang(`Gemischter B1-Abschluss`,`Bilan B1 mixte`)}</h3><p>${byLang(`32 Aufgaben aus allen 24 Lektionen: Grammatik, Situationen, Hören und Lesen. Kein Zeitlimit. Freies Sprechen und Schreiben prüfst du separat mit den Musterantworten.`,`32 exercices tirés des 24 leçons : grammaire, situations, écoute et lecture. Pas de limite de temps. L’oral et l’écrit libres se vérifient à part, avec les réponses modèles.`)}</p><p class="muted">${byLang(`Deine Aufgaben bleiben beim Pausieren gleich. Bestwert: `,`Tes exercices restent les mêmes quand tu fais une pause. Meilleur score : `)}${state.bestMock} %.</p><button class="primary-btn" id="finalMock">${state.training.final?.session?byLang('Abschlussübung fortsetzen','Reprendre le bilan'):byLang('Abschlussübung starten','Commencer le bilan')}</button></section>`;
    view.querySelector('#b1ExamFormats').onclick=()=>EN_B1_PRACTICE.render({view,state,save,onBack:renderExam,speak});
    view.querySelector('#courseChecks').onclick=()=>EN_A1_MASTERY.renderCourseMenu({view,state,save,onBack:renderExam,speak});
    view.querySelector('#skillTraining').onclick=renderTraining;
    view.querySelector('#finalMock').onclick=()=>{
      const grammar=lessons.map(l=>{const t=l.topics[(l.id-1)%2];return {...t.transfer[(l.id-1)%t.transfer.length],lessonId:l.id,tag:`L${l.id}`};});
      const reading=A1Learning.shuffle(EN_A1_READING).slice(0,4).map(r=>{const f=r.fields[0];return{type:'choice',q:r.text+'\n\n'+f.q,answer:f.answer,o:f.o,a:0};});
      const listening=A1Learning.shuffle(lessons.filter(l=>l.id>=7)).slice(0,4).map(l=>{const d=A1_COMPREHENSION_CONTENT[l.id],f=d.fields[0];return{type:'listening',q:f.label,answer:f.answer,o:f.options,a:0,audio:d.turns.map(t=>t.text).join(' '),speech:d.turns.map(t=>t.text).join(' '),turns:d.turns};});
      runRound('final',byLang('Gemischter B1-Abschluss','Bilan B1 mixte'),A1Learning.shuffle([...grammar,...reading,...listening]),renderExam);
    };
  }
  function renderTraining(){
    cleanup();view.innerHTML=`<div class="between"><h2>${byLang(`Fertigkeiten trainieren`,`S’entraîner par compétence`)}</h2><button class="tiny-btn" id="trainingBack">${byLang(`← Start`,`← Accueil`)}</button></div><section class="card"><label for="trainingLesson">${byLang(`Thema`,`Thème`)}</label><select id="trainingLesson">${lessons.map(l=>`<option value="${l.id}">${l.id}. ${esc(l.title)}</option>`).join('')}</select><div class="en-skill-grid">${[['grammar',byLang('Grammatik','Grammaire')],['listening',byLang('Hören','Écoute')],['reading',byLang('Lesen','Lecture')],['speaking',byLang('Sprechen','Oral')],['writing',byLang('Schreiben','Écrit')]].map(([key,label])=>`<button class="secondary-btn" data-skill="${key}">${label}</button>`).join('')}</div></section>`;
    view.querySelector('#trainingBack').onclick=()=>setRoute('home');
    view.querySelector('#trainingLesson').value=String(state.lastLessonId||1);
    view.querySelectorAll('[data-skill]').forEach(b=>b.onclick=()=>{
      const id=+view.querySelector('#trainingLesson').value,l=lessons[id-1];
      if(b.dataset.skill==='grammar')return renderLesson(id,{step:'grammar'});
      if(b.dataset.skill==='speaking'||b.dataset.skill==='writing')return renderLesson(id,{step:b.dataset.skill==='speaking'?'speak':'write'});
      if(b.dataset.skill==='form')return renderForm();
      if(b.dataset.skill==='listening'){
        const d=A1_COMPREHENSION_CONTENT[id];
        return runRound('listen-'+id,byLang('Hören · ','Écoute · ')+l.title,d.fields.map(f=>({type:'listening',q:f.label,answer:f.answer,o:f.options,a:0,audio:d.turns.map(t=>t.text).join(' '),speech:d.turns.map(t=>t.text).join(' '),turns:d.turns})),renderTraining);
      }
      const r=EN_A1_READING[id-1];
      runRound('read-'+id,byLang('Lesen · ','Lecture · ')+l.title,r.fields.map(f=>({type:'choice',q:r.text+'\n\n'+f.q,answer:f.answer,o:f.o,a:0})),renderTraining);
    });
  }
  function runRound(key,title,tasks,onBack){
    cleanup();const p=(state.training[key]||={});
    for(const q of p.session?.ex||[])if(q.type==='listening'&&!q.turns){const d=Object.values(A1_COMPREHENSION_CONTENT).find(d=>d.turns.map(t=>t.text).join(' ')===q.audio);if(d)q.turns=d.turns;}
    A1ExerciseEngine.run({lesson:{id:0,title},view,exercises:tasks.map(q=>{const o=A1Learning.shuffle(q.o);return {...q,o,a:o.indexOf(q.answer)};}),progress:p,exerciseVersion:1001,selectionOnly:true,targetLang:'en',uiLang:byLang('de','fr'),review:true,answerAudioAfterResponse:true,
      saveProgress:()=>save(),playDialogue:turns=>A1Voice.speakDialogue(turns,{lang:'en-GB',rate:.82}),playAudio:t=>speak(t,true),playFeedbackAudio:t=>speak(t,true),onBack,
      onFinish:(score,total)=>{const pct=Math.round(score/total*100);p.best=Math.max(p.best||0,pct);if(key==='final')state.bestMock=Math.max(state.bestMock,pct);save(true);view.innerHTML=`<section class="card center"><h2>${esc(title)}</h2><div class="score">${pct} %</div><p>${score}${byLang(` von `,` bonnes réponses sur `)}${total}${byLang(` richtig`,``)}</p><button class="primary-btn" id="roundBack">${byLang(`Zur Auswahl`,`Retour au choix`)}</button></section>`;view.querySelector('button').onclick=onBack;}
    });
  }
  function renderForm(){
    const p=(state.training.form||={draft:{}}),fields=[['firstName','First name',byLang('Vorname','Prénom'),'Anna'],['surname','Surname',byLang('Nachname','Nom de famille'),'Hill'],['address','Address','Adresse','12 Green Street'],['postcode','Postcode',byLang('Postleitzahl','Code postal'),'B3J 2K9'],['phone','Phone number',byLang('Telefonnummer','Numéro de téléphone'),'555 0148']];
    view.innerHTML=`<section class="card"><button class="tiny-btn" id="formBack">${byLang(`← Training`,`← Entraînement`)}</button><h2>${byLang(`Ein Anmeldeformular ausfüllen`,`Remplir un formulaire d’inscription`)}</h2><p>${byLang(`Nutze erfundene Angaben. Ordne die englischen Feldnamen zu und prüfe danach selbst.`,`Utilise des informations inventées. Associe les noms de champs anglais, puis vérifie toi-même.`)}</p>${fields.map(([key,en,de])=>`<label class="en-form-field">${en}<input data-form-field="${key}" value="${esc(p.draft[key]||'')}" autocomplete="off" ${p.checked?'readonly':''}></label>`).join('')}<button class="primary-btn" id="formCheck">${p.checked?byLang('Noch einmal','Recommencer'):byLang('Mit Beispiel vergleichen','Comparer avec l’exemple')}</button><div id="formModel" ${p.checked?'':'hidden'}>${fields.map(([,en,de,example])=>`<p><strong>${en}</strong> = ${de}<br>${example}</p>`).join('')}<p>${byLang(`Prüfe Feldzuordnung und Vollständigkeit. Die persönlichen Angaben haben keine feste Musterlösung.`,`Vérifie que chaque champ est bien rempli et complet. Les informations personnelles n’ont pas de solution modèle fixe.`)}</p></div></section>`;
    view.querySelector('#formBack').onclick=renderTraining;
    view.querySelectorAll('[data-form-field]').forEach(input=>input.oninput=()=>{p.draft[input.dataset.formField]=input.value;save();});
    view.querySelector('#formCheck').onclick=()=>{if(p.checked){p.checked=false;save();return renderForm();}if(fields.some(([key])=>!p.draft[key]?.trim())){view.querySelector('#formModel').hidden=false;return;}p.checked=true;save(true);renderForm();};
  }
  document.querySelectorAll('[data-route]').forEach(b=>b.onclick=()=>setRoute(b.dataset.route));
  const audioToggle=document.getElementById('audioToggle');
  function audioLabel(){audioToggle.textContent=audioEnabled?'🔊 Auto':'🔇 Auto';audioToggle.setAttribute('aria-pressed',String(audioEnabled));}
  audioToggle.onclick=()=>{audioEnabled=!audioEnabled;localStorage.setItem(byLang('enB1AudioEnabled','anglaisB1AudioEnabled'),String(audioEnabled));audioLabel();if(!audioEnabled)A1Voice.cancel();};
  A1Voice.mount({lang:'en-GB',uiLang:byLang('de','fr')});audioLabel();
  window.EN_A1_OPEN_LESSON=renderLesson;
  window.A1CourseProgressPercent=percent;
  window.A1ResetCourseProgress=async()=>{const fresh=JSON.parse(JSON.stringify(defaults));await A1Profile.resetProgress(byLang('englisch-b1','anglais-b1'),fresh);state=fresh;setRoute('home');};
  window.EN_A1_APP={save,get state(){return state;},renderLesson,renderLearn,renderTraining,renderExam,setRoute};
  setRoute('home');
  if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./service-worker.js').catch(()=>{}));
})();
