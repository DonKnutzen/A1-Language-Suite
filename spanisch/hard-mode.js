/* Spanish A1 Finale: a saved exam-style attempt, separate from normal lesson completion. Ported from the English course; German interface. */
(() => {
  'use strict';
  const esc=s=>String(s??'').replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
  const AUDIO_PLAYS=3;
  const byLang=de=>de;
  const en=()=>false;
  const t=(de,english)=>en()?english:de;
  const words=text=>(String(text).match(/[\p{L}\p{N}]+(?:[’'’-][\p{L}\p{N}]+)*/gu)||[]).length;
  function normalize(value,strictAccents=false){
    let text=String(value??'').normalize('NFC').trim().toLocaleLowerCase('es').replace(/[’‘]/g,"'").replace(/\s+([.,;:!?])/g,'$1').replace(/[.,;!?]+$/g,'').replace(/\s+/g,' ').trim().replace(/\s*'\s*/g,"'").replace(/[‐‑–]/g,'-');
    return strictAccents?text:text.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/œ/g,'oe');
  }
  // Preserve the original scoring of saved v1 attempts, including its formatting rules.
  function legacyMatches(value,answers){
    const got=normalize(value);if(!got)return false;
    return answers.some(answer=>{
      const expected=normalize(answer);
      // Telephone groups and decimal commas are formatting, not different numbers.
      if(/^\d[\d\s]*$/.test(expected)){
        if(expected.replace(/\s/g,'').length>=6&&/^\d[\d\s.-]*\d$/.test(got))return got.replace(/[\s.-]/g,'')===expected.replace(/\s/g,'');
        return got.replace(/\s/g,'')===expected.replace(/\s/g,'');
      }
      if(/^\d+[,.]\d+$/.test(expected))return got.replace(',','.')===expected.replace(',','.');
      if(/^\d{1,2}[:h]\d{2}$/.test(expected)){
        const actualTime=got.replace(/\s/g,'').match(/^(\d{1,2})[:h](\d{2})?$/),expectedTime=expected.match(/^(\d{1,2})[:h](\d{2})$/);
        if(actualTime)return Number(actualTime[1])===Number(expectedTime[1])&&Number(actualTime[2]||0)===Number(expectedTime[2]);
      }
      return got===expected;
    });
  }
  function matches(value,answers,policy={}){
    const raw=String(value??'').trim();if(!raw)return false;
    if(policy.format==='email')return answers.some(a=>raw.normalize('NFC').toLowerCase()===String(a).normalize('NFC').toLowerCase());
    const got=normalize(raw,policy.strictAccents);
    return answers.some(answer=>{
      const expected=normalize(answer,policy.strictAccents);
      if(policy.format==='code')return got.replace(/\s/g,'')===expected.replace(/\s/g,'');
      if(policy.format==='phone'){
        const phone=s=>{if(!/^\+?[\d(][\d\s().-]*\d$/.test(s))return null;let n=s.replace(/[\s().-]/g,'');if(n.startsWith('+33'))n='0'+n.slice(3);else if(n.startsWith('0033'))n='0'+n.slice(4);return n;};
        return phone(raw)!==null&&phone(raw)===phone(String(answer));
      }
      if(policy.format==='number'){
        const number=s=>/^\d+(?:[,.]\d{1,2})?$/.test(s)?Number(s.replace(',','.')):null;
        return number(got)!==null&&number(got)===number(expected);
      }
      if(policy.format==='time'){
        const time=s=>{const m=s.replace(/^a\s*/,'').replace(/\s/g,'').match(/^(\d{1,2})(?:[:h](\d{2})?)?$/);if(!m)return null;const h=Number(m[1]),min=Number(m[2]||0);return h<24&&min<60?h*60+min:null;};
        // Explicit word variants can still be authored; arbitrary strings never partially match.
        return got===expected||(time(got)!==null&&time(got)===time(expected));
      }
      if(policy.numberWords)return got.replace(/-/g,' ')===expected.replace(/-/g,' ');
      return got===expected;
    });
  }
  const answerMatches=(data,q,value)=>data.version===1?legacyMatches(value,q.answers):matches(value,q.answers,q);
  const shuffle=values=>{const out=[...values];for(let i=out.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]];}return out;};
  const unlocked=(state,id)=>!!window.ES_A1_PRACTICE?.checkPassed(state,id);
  const questions=data=>data.listening.flatMap(block=>block.questions);
  function objective(data,attempt){
    const gap=data.gaps.filter((q,i)=>answerMatches(data,q,attempt.gaps[i])).length;
    const listening=questions(data).filter((q,i)=>answerMatches(data,q,attempt.listening[i])).length;
    const total=data.gaps.length+questions(data).length;
    return {gap,listening,correct:gap+listening,total,pct:Math.round((gap+listening)/total*(data.version===1?100:1000))/(data.version===1?1:10)};
  }
  // Spanish writing tasks have four content points plus one criterion for form: five ratings, at least 8/10, none at 0.
  const RATINGS=5,RATING_PASS=8;
  function writingPassed(attempt){
    return Array.isArray(attempt.ratings)&&attempt.ratings.length===RATINGS&&attempt.ratings.every(n=>Number.isInteger(n)&&n>=1&&n<=2)&&attempt.ratings.reduce((a,b)=>a+b,0)>=RATING_PASS;
  }
  function passed(data,attempt){
    const score=objective(data,attempt);
    const objectivePassed=score.gap*100>=data.gaps.length*80&&score.listening*100>=questions(data).length*80;
    return objectivePassed&&words(attempt.text)>=data.writing.minWords&&writingPassed(attempt);
  }
  // Award a completed, passed attempt using raw counts, never a rounded display score.
  function achievedResult(attempt){
    const r=attempt?.result;
    return attempt?.phase==='reviewed'&&!!attempt.completedAt&&r?.passed===true&&Number.isInteger(r.correct)&&Number.isInteger(r.total)&&r.total>0&&r.correct>=0&&r.correct<=r.total&&r.correct*100>=r.total*80;
  }
  function achievement(state,id){
    const progress=state.lessonWork?.[id]?.hardMode;
    return [progress?.attempt,...(progress?.history||[]),progress?.games?.attempt,...(progress?.games?.history||[])].filter(achievedResult).sort((a,b)=>b.result.correct/b.result.total-a.result.correct/a.result.total)[0]||null;
  }
  // School grade of a completed, passed attempt from raw counts: A+ (gold) from 90 %, A 80, B 70, C 60, D 50.
  function grade(attempt){
    if(!achievedResult(attempt))return null;
    const r=attempt.result,p=r.correct*100;
    // Game Finale (shared/game-hard-mode.js) as in the French course: gold from 90 % without hints.
    if(attempt.kind==='hard-games')return p>=r.total*90&&attempt.hintsUsed===0?'A+':p>=r.total*80?'A':p>=r.total*70?'B':p>=r.total*60?'C':'D';
    return p>=r.total*95?'A+':p>=r.total*80?'A':p>=r.total*70?'B':p>=r.total*60?'C':'D';
  }
  const goldResult=attempt=>grade(attempt)==='A+';
  const achievementClass=attempt=>achievedResult(attempt)?'is-hard-achieved '+(goldResult(attempt)?'is-hard-gold':'is-hard-flag-es'):'';
  const achievementBadge=attempt=>badgeMarkup(grade(attempt));
  function badgeMarkup(mark){
    const names={'A+':t(byLang('Gold · ab 95 %','Or · dès 95 %'),'Gold · 95% or more'),A:t(byLang('Hervorragend · ab 80 %','Excellent · dès 80 %'),'Excellent · 80% or more'),B:t(byLang('Gut · 70–79 %','Bien · 70–79 %'),'Good · 70–79%'),C:t(byLang('Befriedigend · 60–69 %','Assez bien · 60–69 %'),'Satisfactory · 60–69%'),D:t(byLang('Ausreichend · 50–59 %','Passable · 50–59 %'),'Pass · 50–59%')};
    return `<span class="hard-achievement-badge" data-hard-achievement-badge data-grade="${esc(mark)}" data-i18n-ignore title="${esc(names[mark]||'')}"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8 3h8v6a4 4 0 0 1-8 0V3Zm0 2H4v2a4 4 0 0 0 4 4m8-6h4v2a4 4 0 0 1-4 4M12 13v5m-4 3h8m-7-3h6v3H9z"/></svg>${t('Finale & Arcade','Finale & Arcade')} · <b class="hard-grade">${esc(mark)}</b></span>`;
  }
  let redraw=null,redrawEntry=null,checkDetached=null;
  window.addEventListener('a1suite:languagechange',()=>{redraw?.();redrawEntry?.();document.querySelectorAll('[data-hard-achievement-badge]').forEach(el=>{el.outerHTML=badgeMarkup(el.dataset.grade);});});
  // All 24 lessons: the Finale as mini-games (shared/game-hard-mode.js); the exam-style test stays reachable from there.
  const games=id=>!!window.A1_GAME_HARD?.supports('es',id);
  function entryHtml(lesson,state){
    if(games(lesson.id))return window.A1_GAME_HARD.entryHtml({course:'es',lesson,state,unlocked:unlocked(state,lesson.id)});
    const open=unlocked(state,lesson.id),p=state.lessonWork?.[lesson.id]?.hardMode,data=window.ES_A1_HARD_CONTENT[lesson.id];
    const done=!!p?.passedAt&&(p.passedVersion===data.version||data.compatibleVersions?.includes(p.passedVersion));
    const lock=`<svg class="hard-lock-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0${open?'':'v3'}"/><path d="M12 14v3"/></svg>`;
    const label=open?(p?.attempt?(p.attempt.phase==='reviewed'?t(byLang('Ansehen','Voir'),'Review'):t(byLang('Fortsetzen','Continuer'),'Resume')):t(byLang('Starten','Commencer'),'Start')):t(byLang('Gesperrt','Verrouillé'),'Locked');
    return `<section class="hard-entry ${open?'is-unlocked':'is-locked'}" data-i18n-ignore aria-label="${t('Finale & Arcade','Finale & Arcade')}">
      <button type="button" class="hard-entry-button" data-hard-start ${open?'':'disabled'} aria-describedby="hardEntryHint-${lesson.id}">${lock}<strong>${t('Finale & Arcade','Finale & Arcade')}</strong><span>${label}${open?' →':''}</span></button>
      ${open?`<div class="hard-entry-info"><div class="hard-entry-meta"><span>3 ${t(byLang('Teile','parties'),'parts')}</span><span>${data.taskCount||data.gaps.length+questions(data).length+1} ${t(byLang('Aufgaben','exercices'),'tasks')}</span><span>≈ ${(data.minutes||[25,35]).join('–')}${byLang(` Min.`,` min`)}</span></div><p id="hardEntryHint-${lesson.id}">${t(byLang('Lückentext · Hörverstehen · Eigene Nachricht','Texte à trous · Compréhension orale · Message personnel'),'Cloze text · Listening · Your own message')}</p><small>${done?t(byLang('✓ Trainingsziel erreicht · Schreiben selbst geprüft','✓ Objectif atteint · écrit autocorrigé'),'✓ Practice target met · writing self-assessed'):p?.passedAt?t(byLang('Neue Aufgaben verfügbar · frühere Ergebnisse bleiben gespeichert','Nouveaux exercices disponibles · les anciens résultats restent enregistrés'),'Updated tasks available · previous results are saved'):t(byLang('Freigeschaltet · Fortschritt wird gespeichert.','Débloqué · ta progression est enregistrée.'),'Unlocked · Progress is saved.')}</small></div>`:`<small id="hardEntryHint-${lesson.id}" class="hard-entry-hint">${t(byLang('Ab '+(window.ES_A1_PRACTICE?.PASS||80)+' % im Lektions-Check','Dès 80 % au test de leçon'),'Unlocks at 80% in the lesson check')}</small>`}
    </section>`;
  }
  function renderEntry({lesson,view,state,onStart}){
    const host=document.createElement('div');view.appendChild(host);
    function update(){host.innerHTML=entryHtml(lesson,state);host.querySelector('[data-hard-start]').onclick=onStart;}
    redrawEntry=()=>{if(host.isConnected)update();};update();
  }
  function render({lesson,view,state,save,onBack,legacy=false,arcade=false}){
    const latestData=window.ES_A1_HARD_CONTENT[lesson.id];
    if(!latestData)return onBack();
    if(!legacy&&games(lesson.id)&&unlocked(state,lesson.id)){
      redraw=null;checkDetached=null;
      return window.A1_GAME_HARD.render({course:'es',lesson,view,state,save,onBack,arcade,onLegacy:()=>render({lesson,view,state,save,onBack,legacy:true})});
    }
    if(!unlocked(state,lesson.id)){
      view.innerHTML=`<section class="card" data-i18n-ignore><h2>🔒 ${t('Finale & Arcade','Finale & Arcade')}</h2><p>${t(byLang('Bestehe zuerst den Lektionscheck mit mindestens 80 %.','Réussis d’abord le test de leçon avec au moins 80 %.'),'Pass the lesson check with at least 80% first.')}</p><button class="secondary-btn" id="hardLockedBack">${t(byLang('Zur Lektion','Retour à la leçon'),'Back to lesson')}</button></section>`;
      view.querySelector('button').onclick=onBack;return;
    }
    const work=(state.lessonWork||={})[lesson.id]||={};
    const progress=work.hardMode||={};
    progress.contentVersions||={};progress.history||=[];progress.bestByVersion||={};
    let data=latestData,allQuestions=[],a=progress.attempt,root=null,playing=null,error='',focusTarget=null,focusHeading=true,storageError='',audioRun=0,audioTimer=null;
    if(progress.bestObjective!==undefined&&!Object.keys(progress.bestByVersion).length)progress.bestByVersion[a?.version||1]=progress.bestObjective;
    if(progress.passedAt&&!progress.passedVersion)progress.passedVersion=a?.version||1;
    function bindDataset(){
      const version=a?.version??latestData.version;
      const candidate=progress.contentVersions[version]||(version===latestData.version?latestData:window.ES_A1_HARD_VERSIONS?.[version]?.[lesson.id]||window.ES_A1_HARD_LEGACY?.[lesson.id]);
      data=candidate?.version===version?candidate:null;
      allQuestions=data?questions(data):[];
      if(data){progress.contentVersions[version]||=JSON.parse(JSON.stringify(data));
        if(a&&data.version>=2&&!Array.isArray(a.optionOrders)&&!(a.phase==='running'&&data.version<latestData.version))a.optionOrders=allQuestions.map(q=>q.options?shuffle(q.options):null);
      }
    }
    bindDataset();
    // An unfinished saved attempt must not keep serving superseded, leading questions.
    // Archive it intact, then carry only responses whose task and marking policy still match.
    function updateDraft(){
      if(!a||a.phase!=='running'||!data||data.version>=latestData.version)return false;
      const previous=a,old=data;
      const key=(q,gap=false)=>JSON.stringify({q:gap?q.hint:q.q,answers:[...q.answers].sort(),options:q.options?[...q.options].sort():null,format:q.format||'',strictAccents:!!q.strictAccents,numberWords:!!q.numberWords});
      const orders=[],answers=[],plays=[];let offset=0;
      latestData.listening.forEach((block,b)=>{
        const before=old.listening[b],used=new Set();
        block.questions.forEach(q=>{
          const index=before?.questions.findIndex((candidate,i)=>!used.has(i)&&key(candidate)===key(q))??-1;
          if(index>=0)used.add(index);
          answers.push(index>=0?previous.listening?.[offset+index]||'':'');
          const saved=index>=0?previous.optionOrders?.[offset+index]:null;
          orders.push(q.options?(Array.isArray(saved)&&saved.length===q.options.length&&new Set(saved).size===q.options.length&&saved.every(o=>q.options.includes(o))?[...saved]:shuffle(q.options)):null);
        });
        const sameRecording=before?.text===block.text&&before.questions.length===block.questions.length&&before.questions.every((q,i)=>key(q)===key(block.questions[i]));
        plays.push(sameRecording?Math.max(0,Math.min(AUDIO_PLAYS,Number(previous.plays?.[b])||0)):0);
        offset+=before?.questions.length||0;
      });
      progress.history.push(JSON.parse(JSON.stringify(previous)));
      a=progress.attempt={...previous,version:latestData.version,
        gaps:latestData.gaps.map((q,i)=>old.gaps[i]&&key(old.gaps[i],true)===key(q,true)?previous.gaps?.[i]||'':''),
        listening:answers,optionOrders:orders,plays,ratings:Array(RATINGS).fill(null),
        updatedFromVersion:previous.version,updatedAt:Date.now()};
      delete a.result;delete a.submittedAt;delete a.completedAt;
      bindDataset();return true;
    }
    if(updateDraft())persist();
    function persist(completed=false){
      try{save(completed);storageError='';}
      catch{storageError=t(byLang('Speichern fehlgeschlagen. Lass diese Seite offen und kopiere deinen Text.','L’enregistrement a échoué. Laisse cette page ouverte et copie ton texte.'),'Saving failed. Keep this page open and copy your text.');}
      const status=root?.querySelector('#hardSaveStatus');if(status)status.textContent=storageError||t(byLang('Zwischenstand gespeichert','Progression enregistrée'),'Progress saved');
      return !storageError;
    }
    function fresh(){
      cancelAudio();if(progress.attempt)progress.history.push(JSON.parse(JSON.stringify(progress.attempt)));
      data=latestData;allQuestions=questions(data);
      a=progress.attempt={version:data.version,phase:'running',page:0,gaps:Array(data.gaps.length).fill(''),listening:Array(allQuestions.length).fill(''),plays:Array(data.listening.length).fill(0),text:'',ratings:Array(RATINGS).fill(null),optionOrders:allQuestions.map(q=>q.options?shuffle(q.options):null),startedAt:Date.now()};
      bindDataset();focusHeading=true;persist();draw();
    }
    function cancelAudio(){audioRun++;if(audioTimer)window.clearTimeout(audioTimer);audioTimer=null;playing=null;window.A1Voice?.cancel();}
    function leave(){cancelAudio();redraw=null;checkDetached=null;onBack();}
    function mount(html){
      view.innerHTML=`<div class="hard-mode" data-i18n-ignore data-bug-lesson="${lesson.id}">${html}</div>`;
      root=view.firstElementChild;
      checkDetached=()=>{if(!root?.isConnected&&playing!==null)cancelAudio();};
      redraw=()=>{if(root?.isConnected){
        const active=document.activeElement,selector=active?.id?'#'+active.id:active?.dataset?.hardGap!==undefined?`[data-hard-gap="${active.dataset.hardGap}"]`:active?.dataset?.hardListen!==undefined?`[data-hard-listen="${active.dataset.hardListen}"]`:null;
        const start=active?.selectionStart,end=active?.selectionEnd;
        a?draw():intro();if(selector){const restored=root.querySelector(selector);restored?.focus({preventScroll:true});if(restored?.setSelectionRange&&typeof start==='number')restored.setSelectionRange(start,end);}
      }};
      window.A1BugReports?.setContext({lessonId:lesson.id,step:'hard-mode'});
      root.querySelector('#hardBack')?.addEventListener('click',leave);
      root.querySelector('#hardCurrentVersion')?.addEventListener('click',fresh);
      root.querySelector('#hardHistory')?.addEventListener('click',showHistory);
      root.querySelector('#hardPreviousDraft')?.addEventListener('click',showHistory);
      if(focusHeading){root.querySelector('#hardHeading')?.focus({preventScroll:true});focusHeading=false;}
    }
    function heading(){
      return `<div class="between"><button class="tiny-btn" id="hardBack">← ${t(byLang('Zur Lektion','Retour à la leçon'),'Back to lesson')}</button><span class="hard-eyebrow">${t('FINALE & ARCADE','FINALE & ARCADE')}</span></div><h2 id="hardHeading" tabindex="-1">${lesson.id}. ${esc(en()?window.A1FrenchI18n?.translate(lesson.title)||lesson.title:lesson.title)}</h2>${a?`<p class="hard-save-status" id="hardSaveStatus" role="status">${esc(storageError)||t(byLang('Zwischenstand gespeichert','Progression enregistrée'),'Progress saved')}</p>`:''}${a?.updatedFromVersion?`<p class="hard-version-note">${t(byLang('Hörfragen aktualisiert. Passende Eingaben übernommen; alter Entwurf im Verlauf.','Questions d’écoute mises à jour. Les réponses compatibles ont été reprises ; l’ancien brouillon est dans l’historique.'),'Listening questions updated. Matching responses retained; the previous draft is in history.')} <button class="tiny-btn" id="hardPreviousDraft">${t(byLang('Alter Entwurf','Ancien brouillon'),'Previous draft')}</button></p>`:''}${a&&data&&data.version!==latestData.version?`<p class="hard-version-note">${t(`${byLang(`Gespeicherter Versuch · Version `,`Tentative enregistrée · version `)}${data.version}${byLang(`. Aktuell ist Version `,`. La version actuelle est la `)}${latestData.version}${byLang(`. Dieser Versuch behält seine bisherigen Fragen. Die überarbeiteten Fragen erhältst du mit einem neuen Versuch; dieser Entwurf bleibt im Verlauf gespeichert.`,`. Cette tentative garde ses questions d’origine. Tu obtiens les questions révisées avec une nouvelle tentative ; ce brouillon reste dans l’historique.`)}`,`Saved attempt · version ${data.version}. Current version: ${latestData.version}. This attempt keeps its original questions. Start a new attempt for the revised questions; this draft will be saved in your history.`)} <button class="tiny-btn" id="hardCurrentVersion">${t(byLang('Aktuelle Aufgaben starten','Commencer les exercices actuels'),'Start current tasks')}</button></p>`:''}`;
    }
    function intro(){
      mount(`${heading()}<section class="card hard-intro"><span class="hard-eyebrow">${t(byLang('DEINE LEKTION IM PRÜFUNGSMODUS','TA LEÇON EN MODE EXAMEN'),'YOUR LESSON IN EXAM MODE')}</span><h3>${t(byLang('Drei Teile. Dein Wissen.','Trois parties. Tes connaissances.'),'Three parts. Your knowledge.')}</h3><ol><li><strong>${t(byLang('Lückentext','Texte à trous'),'Cloze text')}</strong> · ${data.gaps.length} ${t(byLang('Wörter oder Wortgruppen selbst einsetzen','compléter toi-même avec des mots ou des groupes de mots'),'words or phrases to type')}</li><li><strong>${t(byLang('Hörverstehen','Compréhension orale'),'Listening')}</strong> · ${allQuestions.length} ${t(byLang('Fragen, dreimal pro Text hören · normales Lerntempo','questions, trois écoutes par texte · vitesse d’apprentissage'),'questions, three plays per recording · learning speed')}</li><li><strong>${t(byLang('Freie Nachricht','Message libre'),'Free writing')}</strong> · ${t(`${byLang(`vier Inhaltspunkte, ungefähr `,`trois points à traiter, environ `)}${data.writing.targetWords||'30'}${byLang(` Wörter`,` mots`)}`,`three content points, about ${data.writing.targetWords||'30'} words`)}</li></ol><p>${t(`${byLang(`Orientierung: etwa `,`Repère : environ `)}${(data.minutes||[25,35]).join('–')}${byLang(` Minuten, ohne Zeitlimit. Du kannst pausieren und Antworten ändern. Lösungen und Transkripte erscheinen erst nach der Abgabe.`,` minutes, sans limite de temps. Tu peux faire une pause et modifier tes réponses. Les solutions et les transcriptions n’apparaissent qu’après la remise.`)}`,`Indicative time: about ${(data.minutes||[25,35]).join('–')} minutes, with no time limit. You can pause and edit answers. Answers and transcripts appear only after submission.`)}</p><p>${rules()}</p><p class="muted">${t(byLang('Eigene A1-Aufgaben nur mit Wörtern und Formen, die du bis zu dieser Lektion gelernt hast. Das Audio nutzt die spanische Browserstimme. Freitext wird anhand eines Beispiels selbst geprüft.','Exercices B1 originaux sur des situations du quotidien. L’audio utilise la voix anglaise du navigateur. Le texte libre se vérifie soi-même à l’aide d’un exemple.'),'Original B1 exercises for everyday situations. Audio uses the English browser voice. Free writing is self-assessed against an example.')}</p>${window.A1LessonFoundations?.preparationHtml('es',lesson.id,'hard')||''}${window.A1LessonFoundations?.hardInstructionsHtml('es',data)||''}<button class="hard-start" id="hardBegin">${t(byLang('Prüfung starten','Commencer l’examen'),'Start the test')} →</button></section>`);
      root.querySelector('#hardBegin').onclick=fresh;
    }
    function unknownVersion(){
      mount(`${heading()}<section class="card"><h3>${t(byLang('Alter Versuch sicher aufbewahrt','Ancienne tentative conservée'),'Previous attempt preserved')}</h3><p>${t(byLang('Der zugehörige Aufgabenstand ist nicht verfügbar. Deine Antworten werden nicht gegen andere Aufgaben bewertet.','La version d’origine des exercices n’est plus disponible. Tes réponses ne sont pas évaluées avec d’autres exercices.'),'The original task version is unavailable. Your answers will not be marked against different tasks.')}</p><pre class="hard-old-draft">${esc(JSON.stringify({version:a.version,gaps:a.gaps,listening:a.listening,text:a.text,ratings:a.ratings,result:a.result},null,2))}</pre><button class="hard-start" id="hardUpdatedStart">${t(byLang('Aktuelle Aufgaben starten · alten Versuch behalten','Commencer les exercices actuels · garder l’ancienne tentative'),'Start current tasks · keep previous attempt')}</button></section>`);
      root.querySelector('#hardUpdatedStart').onclick=fresh;
    }
    function showHistory(){
      cancelAudio();
      mount(`${heading()}<section class="card"><h3>${t(byLang('Gespeicherte Versuche','Tentatives enregistrées'),'Saved attempts')}</h3><div class="hard-history-list">${progress.history.map((item,i)=>`<button class="secondary-btn" data-hard-history="${i}">${t('Version','Version')} ${item.version} · ${new Date(item.startedAt||item.submittedAt||0).toLocaleDateString(en()?'en-CA':'de-DE')} · ${item.completedAt?t(byLang('Ergebnis ansehen','Voir le résultat'),'View result'):item.submittedAt?t(byLang('Selbstprüfung fortsetzen','Continuer l’autocorrection'),'Continue self-assessment'):item.version<latestData.version?t(byLang('Entwurf ansehen','Voir le brouillon'),'View draft'):t(byLang('Entwurf fortsetzen','Continuer le brouillon'),'Resume draft')}</button>`).join('')}</div><button class="tiny-btn" id="hardHistoryBack">← ${t(byLang('Zum aktuellen Versuch','Vers la tentative actuelle'),'Current attempt')}</button></section>`);
      root.querySelector('#hardHistoryBack').onclick=draw;
      root.querySelectorAll('[data-hard-history]').forEach(btn=>btn.onclick=()=>{
        const item=progress.history[Number(btn.dataset.hardHistory)];
        if(item.phase==='running'&&item.version<latestData.version){showDraft(item);return;}
        const chosen=progress.history.splice(Number(btn.dataset.hardHistory),1)[0];if(progress.attempt)progress.history.push(progress.attempt);
        a=progress.attempt=chosen;bindDataset();persist();focusHeading=true;draw();
      });
    }
    function showDraft(item){
      const snapshot=progress.contentVersions[item.version]||window.ES_A1_HARD_VERSIONS?.[item.version]?.[lesson.id];
      const list=(values,tasks)=>`<ol>${(values||[]).map((value,i)=>`<li><strong>${esc(tasks?.[i]?.q||tasks?.[i]?.hint||String(i+1))}</strong><p>${esc(value)||'—'}</p></li>`).join('')}</ol>`;
      mount(`${heading()}<section class="card"><h3>${t(byLang('Alter Entwurf · nur ansehen','Ancien brouillon · lecture seule'),'Previous draft · read only')}</h3><p>${t(byLang('Deine damaligen Eingaben bleiben erhalten. Weiterarbeiten kannst du mit den aktualisierten Fragen.','Tes réponses de l’époque sont conservées. Tu peux continuer avec les questions mises à jour.'),'Your original responses are preserved. Continue working with the updated questions.')}</p><h4>${t(byLang('Lückentext','Texte à trous'),'Cloze text')}</h4>${list(item.gaps,snapshot?.gaps)}<h4>${t(byLang('Hörverstehen','Compréhension orale'),'Listening')}</h4>${list(item.listening,snapshot?questions(snapshot):null)}<h4>${t(byLang('Eigene Nachricht','Message personnel'),'Your message')}</h4><pre class="hard-old-draft">${esc(item.text||'—')}</pre><button class="primary-btn" id="hardDraftBack">${t(byLang('Zum aktuellen Versuch','Vers la tentative actuelle'),'Current attempt')}</button></section>`);
      root.querySelector('#hardDraftBack').onclick=draw;
    }
    function isSubmitted(){return a.phase!=='running';}
    function rules(){return byLang('Trainingsziel: mindestens 80 % im Lückentext und mindestens 80 % im Hörverstehen, ohne Aufrunden. Schreiben: mindestens '+data.writing.minWords+' Wörter, '+RATING_PASS+'/'+(RATINGS*2)+' selbst bewertete Punkte, kein Kriterium mit 0. Gold ab 95 % der objektiven Punkte bei bestandenem Gesamtversuch.','Objectif : au moins 80 % au texte à trous et au moins 80 % en compréhension orale, sans arrondi. Écrit : au moins 90 mots, 6/8 points en autoévaluation, aucun critère à 0. Or dès 95 % des points objectifs si la tentative est réussie.');}
    function counts(){return [a.gaps.filter(s=>s.trim()).length+'/'+data.gaps.length,a.listening.filter(s=>s.trim()).length+'/'+allQuestions.length,words(a.text)+' '+t(byLang('Wörter','mots'),'words')];}
    function nav(){
      const labels=[t(byLang('Lückentext','Texte à trous'),'Cloze text'),t(byLang('Hörverstehen','Compréhension orale'),'Listening'),t(byLang('Schreiben','Écrit'),'Writing')];
      return `<nav class="hard-nav" aria-label="${t(byLang('Prüfungsteile','Parties de l’examen'),'Test sections')}">${labels.map((label,i)=>`<button type="button" data-hard-page="${i}" ${a.page===i?'aria-current="step"':''}><span>${i+1}</span>${label}<small data-hard-count="${i}">${counts()[i]}</small></button>`).join('')}</nav>`;
    }
    function accents(){return `<div class="hard-accents" aria-label="${t('Spanische Sonderzeichen','Spanish characters')}">${['á','é','í','ó','ú','ñ','ü','¿','¡'].map(c=>`<button type="button" data-hard-char="${c}" aria-label="${t('Einfügen','Insert')} ${c}">${c}</button>`).join('')}</div>`;}
    function answerFeedback(q,value){
      const ok=answerMatches(data,q,value);
      return `<div class="hard-answer ${ok?'is-correct':'is-wrong'}"><strong>${ok?'✓':'×'} ${t(byLang('Deine Antwort','Ta réponse'),'Your answer')}:</strong> ${esc(value)||'—'}${!ok?`<br><strong>${t(byLang('Mögliche Lösung','Solution possible'),'Possible answer')}:</strong> ${esc(q.answers[0])}`:''}${ok&&normalize(value)!==String(value).trim().toLocaleLowerCase('es')?`<small>${t(byLang('Schreibweise der Vorlage','Orthographe du modèle'),'Model spelling')}: ${esc(q.answers[0])}</small>`:''}</div>`;
    }
    // German meaning of the gap text, recordings and model (hard-mode-translations.js); shown only after submitting.
    const deOf=()=>window.ES_A1_HARD_DE?.[lesson.id]||null;
    const deText=()=>{const de=deOf();return de?Object.values(de.sentences).join(' '):'';};
    function cloze(){
      const text=data.text.replace(/\{\{(\d+)\}\}/g,(_,n)=>{
        const q=data.gaps[n];
        if(isSubmitted())return `<span class="hard-solution-word ${answerMatches(data,q,a.gaps[n])?'is-correct':'is-wrong'}">${esc(q.answers[0])}</span>`;
        return `<label class="hard-gap"><span class="hard-gap-hint">${Number(n)+1}. ${esc(q.hint)}</span><input type="text" data-hard-gap="${n}" aria-label="${t(byLang('Lücke','Trou'),'Gap')} ${Number(n)+1}: ${esc(q.hint)}" value="${esc(a.gaps[n])}" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="120" lang="es" style="width:${14}ch"></label>`;
      });
      return `<section class="card"><span class="hard-eyebrow">01 · ${data.gaps.length} ${t(byLang('LÜCKEN','TROUS'),'GAPS')}</span><h3>${t(byLang('Ergänze die Nachricht.','Complète le message.'),'Complete the message.')}</h3><p class="muted">${t(byLang('Tippe die fehlenden Wörter oder Wortgruppen. Die Hinweise zeigen die Grundform oder die Bedeutung.','Tape les mots ou groupes de mots qui manquent. Les indices montrent la forme de base ou le sens.'),'Type the missing words or phrases. Hints give the infinitive or meaning.')}</p>${isSubmitted()?'':accents()}<div class="hard-cloze" lang="es">${text}</div>${isSubmitted()&&deText()?`<div class="hard-transcript" lang="de"><strong>Auf Deutsch</strong><p>${esc(deText())}</p></div>`:''}${isSubmitted()?data.gaps.map((q,i)=>`<div class="hard-review-item"><small>${i+1}. ${esc(q.hint)}</small>${answerFeedback(q,a.gaps[i])}</div>`).join(''):''}</section>`;
    }
    function listening(){
      let index=0;
      return `<section class="card"><span class="hard-eyebrow">02 · ${allQuestions.length} ${t(byLang('FRAGEN','QUESTIONS'),'QUESTIONS')}</span><h3>${t(byLang('Höre genau hin.','Écoute attentivement.'),'Listen carefully.')}</h3><p class="muted">${t(byLang('Lies zuerst die Fragen. Jeder Text ist dreimal abspielbar, mit normalem Lerntempo. Tippe kurze Antworten; bei den Auswahlfragen wählst du die passende Angabe.','Lis d’abord les questions. Chaque texte peut être écouté trois fois, à vitesse d’apprentissage. Tape des réponses courtes ; pour les questions à choix, choisis la bonne information.'),'Read the questions first. Each recording can be played three times, at learning speed. Type short answers; multiple-choice options are complete sentences.')}</p>${isSubmitted()?'':accents()}<p class="hard-error" id="hardAudioError" role="status">${esc(error)}</p><button class="tiny-btn" type="button" data-hard-stop ${playing===null?'hidden':''}>${t(byLang('Wiedergabe stoppen · zählt als Anhören','Arrêter la lecture · compte comme une écoute'),'Stop playback · counts as a play')}</button>${data.listening.map((block,b)=>`<section class="hard-recording"><div class="between"><h4>${t(byLang('Hörtext','Texte audio'),'Recording')} ${b+1}${block.kind?' · '+(block.kind==='dialogue'?t(byLang('Gespräch','Dialogue'),'Dialogue'):t(byLang('Nachricht / Ansage','Message / annonce'),'Message / announcement')):''}</h4><button class="secondary-btn" data-hard-play="${b}" ${!isSubmitted()&&(a.plays[b]>=AUDIO_PLAYS||playing!==null)?'disabled':''}>▶ ${t(byLang('Anhören','Écouter'),'Listen')} ${isSubmitted()?'':`(${a.plays[b]}/${AUDIO_PLAYS})`}</button></div>${block.questions.map(q=>{
        const i=index++;
        return `<fieldset class="hard-question"><legend>${data.gaps.length+i+1}. ${esc(q.q)}</legend>${isSubmitted()?answerFeedback(q,a.listening[i]):q.options?(a.optionOrders?.[i]||q.options).map((o,j)=>`<label class="hard-option"><input type="radio" name="hard-q-${i}" value="${esc(o)}" data-hard-listen="${i}" ${a.listening[i]===o?'checked':''}><span>${esc(o)}</span></label>`).join(''):`<input type="text" inputmode="${q.format==='number'?'decimal':q.format==='phone'?'tel':q.format==='email'?'email':'text'}" data-hard-listen="${i}" value="${esc(a.listening[i])}" aria-label="${esc(q.q)}" maxlength="160" autocomplete="off" autocapitalize="off" spellcheck="false" lang="es">`}</fieldset>`;
      }).join('')}${isSubmitted()?`<div class="hard-transcript" lang="es"><strong>${t(byLang('Transkript','Transcription'),'Transcript')}</strong><p>${esc(block.text)}</p></div>${(block.meaning||deOf()?.listening?.[b])?`<div class="hard-transcript" lang="de"><strong>Auf Deutsch</strong><p>${esc(block.meaning||deOf().listening[b])}</p></div>`:''}`:''}</section>`).join('')}</section>`;
    }
    function writing(){
      const w=data.writing;
      return `<section class="card"><span class="hard-eyebrow">03 · ${t(byLang('FREIE NACHRICHT','MESSAGE LIBRE'),'FREE WRITING')}</span><h3>${t(byLang('Schreibe deine eigene Nachricht.','Écris ton propre message.'),'Write your own message.')}</h3><p lang="${byLang(`de`,`fr`)}">${esc(w.situation)}</p><ol lang="${byLang(`de`,`fr`)}">${w.points.map(p=>`<li>${esc(p)}</li>`).join('')}</ol><p class="muted">${t(`${byLang(`Ziel: ungefähr `,`Objectif : environ `)}${w.targetWords||'30'}${byLang(` Wörter, mindestens`,` mots, au moins`)}`,`Aim for about ${w.targetWords||'30'} words, at least`)} ${w.minWords}. ${t(byLang('Schreibe einfache Sätze passend zur Aufgabe. Wenn die Aufgabe eine Nachricht verlangt, nutze eine passende Anrede und einen kurzen Schluss.','Écris des phrases simples adaptées à la consigne. Si on te demande un message, utilise une formule d’appel adaptée et une courte formule de fin.'),'Use simple sentences with a greeting and a closing.')}</p>${isSubmitted()?'':accents()}<label for="hardWriting">${t(byLang('Deine Nachricht auf Spanisch','Ton message en anglais'),'Your message in English')}</label><textarea id="hardWriting" lang="es" rows="9" maxlength="6000" ${isSubmitted()?'readonly':''} autocomplete="off" spellcheck="false">${esc(a.text)}</textarea><p class="muted" id="hardWordCount" aria-live="polite">${words(a.text)} ${t(byLang('Wörter','mots'),'words')}</p>${isSubmitted()?writingReview():''}</section>`;
    }
    function writingReview(){
      const w=data.writing;
      return `<div class="hard-transcript"><strong>${t(byLang('Eine mögliche Antwort','Une réponse possible'),'One possible answer')}</strong><p lang="es">${esc(w.model)}</p>${(w.modelMeaning||deOf()?.model)?`<p lang="de"><small>Auf Deutsch: ${esc(w.modelMeaning||deOf().model)}</small></p>`:''}</div><p>${t(byLang('Vergleiche Inhalt und Verständlichkeit. Andere passende Formulierungen sind richtig. Kleine Fehler sind auf A1 normal, wenn die Nachricht verständlich bleibt. Deine Sprache wird nicht automatisch korrigiert.','Compare le contenu et la clarté. D’autres formulations adaptées sont correctes. Au niveau B1, de petites erreurs sont possibles si le message reste compréhensible. Ta langue n’est pas corrigée automatiquement.'),'Compare content and clarity. Other suitable wording is valid. Small errors are acceptable at B1 if the message remains understandable. Your language is not automatically corrected.')}</p><div class="hard-rubric">${[...w.points,t(byLang('Aufgabengerechte Form und verständliche Sätze','Forme adaptée à la consigne et phrases compréhensibles'),'Greeting, closing and understandable sentences')].map((label,i)=>`<label>${i+1}. ${esc(label)}<select data-hard-rating="${i}" ${a.completedAt?'disabled':''}><option value="">${t(byLang('Bitte selbst bewerten','À évaluer toi-même'),'Assess your answer')}</option>${[0,1,2].map(n=>`<option value="${n}" ${a.ratings[i]===n?'selected':''}>${n} · ${n===2?t(byLang('erfüllt und verständlich','traité et compréhensible'),'fulfilled and understandable'):n===1?t(byLang('teilweise erfüllt / verständlich','partiellement traité / compréhensible'),'partly fulfilled / understandable'):t(byLang('fehlt oder unverständlich','manquant ou incompréhensible'),'missing or unclear')}</option>`).join('')}</select></label>`).join('')}</div><p class="muted">${t(byLang('Dieses Raster ist eine Selbstbewertung für dein Training.','Cette grille est une autoévaluation pour ton entraînement.'),'This rubric is a self-assessment for your practice.')}</p>${!a.completedAt?`<button class="hard-start" id="hardComplete">${t(byLang('Selbstbewertung speichern & Ergebnis','Enregistrer l’autoévaluation et voir le résultat'),'Save self-assessment & view result')} →</button>`:''}`;
    }
    function footer(){
      return `<div class="hard-footer">${a.page>0?`<button class="secondary-btn" data-hard-page="${a.page-1}">← ${t(byLang('Zurück','Retour'),'Back')}</button>`:''}${a.page<2?`<button class="primary-btn" data-hard-page="${a.page+1}">${t(byLang('Weiter','Suivant'),'Next')} →</button>`:isSubmitted()?'':`<button class="hard-start" id="hardSubmit">${t(byLang('Alle drei Teile abgeben','Remettre les trois parties'),'Submit all three parts')}</button>`}${a.completedAt?`<button class="secondary-btn" id="hardResult">${t(byLang('Ergebnis','Résultat'),'Result')}</button>`:''}</div><p class="hard-error" id="hardValidation" role="alert"></p>${progress.history.length?`<button class="tiny-btn" id="hardHistory">${t(byLang('Frühere Versuche','Tentatives précédentes'),'Previous attempts')} (${progress.history.length})</button>`:''}`;
    }
    function answerAudio(autoplay=false){
      if(!isSubmitted()||(!autoplay&&a.page!==0))return;
      const text=data.text.replace(/\{\{(\d+)\}\}/g,(_,n)=>data.gaps[n].answers[0]);
      window.A1AnswerFeedback?.mount(root.querySelector('.hard-cloze')?.parentElement||root.querySelector('#hardValidation'),{text,lang:'es',uiLang:byLang('de','fr'),autoplay});
    }
    function draw(){
      if(!data)return unknownVersion();
      if(a.phase==='reviewed'&&a.page===3)return result();
      mount(`${heading()}${nav()}${[cloze,listening,writing][a.page]?.()||writing()}${footer()}`);
      answerAudio(false);
      const rememberInput=el=>{
        if(isSubmitted())return;
        if(el.hasAttribute('data-hard-gap'))a.gaps[Number(el.dataset.hardGap)]=el.value;
        else if(el.hasAttribute('data-hard-listen'))a.listening[Number(el.dataset.hardListen)]=el.value;
        else if(el.id==='hardWriting'){a.text=el.value;root.querySelector('#hardWordCount').textContent=`${words(a.text)} ${t(byLang('Wörter','mots'),'words')}`;}
        root.querySelectorAll('[data-hard-count]').forEach(el=>el.textContent=counts()[Number(el.dataset.hardCount)]);persist();
      };
      root.querySelectorAll('input[type="text"],textarea:not([readonly])').forEach(el=>{el.oninput=()=>rememberInput(el);el.onfocus=()=>focusTarget=el;});
      root.querySelectorAll('input[type="radio"]').forEach(el=>el.onchange=()=>rememberInput(el));
      root.querySelectorAll('[data-hard-char]').forEach(btn=>{
        btn.onmousedown=e=>e.preventDefault();
        btn.onclick=()=>{if(isSubmitted()||!focusTarget?.isConnected||focusTarget.readOnly)return;const start=focusTarget.selectionStart??focusTarget.value.length,end=focusTarget.selectionEnd??start;
          focusTarget.setRangeText(btn.dataset.hardChar,start,end,'end');focusTarget.focus();rememberInput(focusTarget);
        };
      });
      root.querySelectorAll('[data-hard-page]').forEach(btn=>btn.onclick=()=>{cancelAudio();error='';a.page=Number(btn.dataset.hardPage);focusHeading=true;persist();draw();window.scrollTo({top:0,behavior:'instant'});});
      root.querySelectorAll('[data-hard-play]').forEach(btn=>btn.onclick=()=>play(Number(btn.dataset.hardPlay)));
      root.querySelector('[data-hard-stop]')?.addEventListener('click',()=>{cancelAudio();updateAudio();});
      root.querySelectorAll('[data-hard-rating]').forEach(el=>el.onchange=()=>{if(a.completedAt)return;a.ratings[Number(el.dataset.hardRating)]=el.value===''?null:Number(el.value);persist();});
      root.querySelector('#hardResult')?.addEventListener('click',()=>{cancelAudio();a.page=3;persist();result();});
      root.querySelector('#hardSubmit')?.addEventListener('click',()=>{
        const missing=a.gaps.filter(s=>!s.trim()).length+a.listening.filter(s=>!s.trim()).length,short=words(a.text)<data.writing.minWords;
        root.querySelector('#hardValidation').innerHTML=`${esc(t(`${byLang(`Verbindlich abgeben? `,`Remettre définitivement ? `)}${missing}${byLang(` offene Antworten; `,` réponses vides ; `)}${words(a.text)}${byLang(` Wörter (mindestens `,` mots (au moins `)}${data.writing.minWords}${byLang(`). Leere Antworten zählen als falsch.`,`). Les réponses vides comptent comme fausses.`)}${short?byLang(' Die Mindestwortzahl ist noch nicht erreicht.',' Le nombre minimum de mots n’est pas encore atteint.'):''}${byLang(` Danach sind keine Änderungen möglich.`,` Ensuite, aucune modification n’est possible.`)}`,`Submit now? ${missing} unanswered items; ${words(a.text)} words (minimum ${data.writing.minWords}). Empty answers count as incorrect.${short?' The minimum word count has not been reached.':''} Answers cannot be edited afterwards.`))}<div class="button-row"><button class="secondary-btn" id="hardCancelSubmit">${t(byLang('Weiter bearbeiten','Continuer à modifier'),'Keep editing')}</button><button class="hard-start" id="hardConfirmSubmit">${t(byLang('Jetzt abgeben','Remettre maintenant'),'Submit now')}</button></div>`;
        root.querySelector('#hardCancelSubmit').onclick=()=>root.querySelector('#hardValidation').replaceChildren();
        root.querySelector('#hardConfirmSubmit').onclick=()=>{cancelAudio();a.phase='submitted';a.submittedAt=Date.now();window.ES_A1_REVIEW?.captureHard(state,lesson.id,data,a);a.page=2;focusHeading=true;persist();draw();answerAudio(true);};
        root.querySelector('#hardConfirmSubmit').focus();
      });
      root.querySelector('#hardComplete')?.addEventListener('click',()=>{
        if(!a.ratings.every(n=>Number.isInteger(n)&&n>=0&&n<=2)){
          root.querySelector('#hardValidation').textContent=t(byLang('Bewerte bitte alle vier Kriterien mit 0, 1 oder 2 Punkten.','Évalue les quatre critères avec 0, 1 ou 2 points.'),'Please assess all four criteria with 0, 1 or 2 points.');return;
        }
        if(!a.completedAt){a.completedAt=Date.now();progress.attemptsCompleted=(progress.attemptsCompleted||0)+1;const score=objective(data,a);a.result={...score,passed:passed(data,a),writingPoints:a.ratings.reduce((sum,n)=>sum+n,0)};progress.bestByVersion[data.version]=Math.max(progress.bestByVersion[data.version]||0,score.pct);progress.bestObjective=Math.max(progress.bestObjective||0,score.pct);if(a.result.passed&&(data.version===latestData.version||!progress.passedAt)){progress.passedAt=Date.now();progress.passedVersion=data.version;}}
        a.phase='reviewed';a.page=3;persist(true);focusHeading=true;result();
      });
      updateAudio();
    }
    function updateAudio(){
      if(!root?.isConnected)return;
      const status=root.querySelector('#hardAudioError');if(status)status.textContent=error|| (playing!==null?t(byLang('Audio läuft …','Lecture en cours …'),'Audio playing …'):'');
      root.querySelectorAll('[data-hard-play]').forEach(btn=>{const b=Number(btn.dataset.hardPlay);btn.disabled=playing!==null||(!isSubmitted()&&a.plays[b]>=AUDIO_PLAYS);btn.textContent=`▶ ${t(byLang('Anhören','Écouter'),'Listen')}${isSubmitted()?'':` (${a.plays[b]}/${AUDIO_PLAYS})`}`;});
      const stop=root.querySelector('[data-hard-stop]');if(stop)stop.hidden=playing===null;
    }
    function play(b){
      if(playing!==null||(!isSubmitted()&&a.plays[b]>=AUDIO_PLAYS))return;
      if(!window.speechSynthesis||typeof window.SpeechSynthesisUtterance==='undefined'||!window.A1Voice?.speakDialogue){
        error=t(byLang('Audio ist in diesem Browser nicht verfügbar. Nutze einen Browser mit spanischer Sprachausgabe.','L’audio n’est pas disponible dans ce navigateur. Utilise un navigateur avec une voix anglaise.'),'Audio is unavailable in this browser. Use a browser with English speech synthesis.');updateAudio();return;
      }
      const reviewed=isSubmitted(),currentAttempt=a,run=++audioRun;let finished=false;
      if(!reviewed){a.plays[b]++;persist();}playing=b;error='';updateAudio();
      const finish=failed=>{
        if(finished||run!==audioRun||currentAttempt!==progress.attempt)return;finished=true;
        if(audioTimer)window.clearTimeout(audioTimer);audioTimer=null;
        if(failed&&!reviewed){currentAttempt.plays[b]=Math.max(0,currentAttempt.plays[b]-1);persist();}
        playing=null;if(failed)error=t(byLang('Audio konnte nicht abgespielt werden. Der Versuch zählt nicht. Bitte erneut versuchen.','L’audio n’a pas pu être lu. Cette écoute ne compte pas. Réessaie.'),'Audio could not play. This play does not count. Please try again.');updateAudio();
      };
      audioTimer=window.setTimeout(()=>{finish(true);window.A1Voice?.cancel();},240000);
      try{const block=data.listening[b],started=window.A1Voice.speakDialogue(window.ES_A1_HARD_AUDIO.turns(lesson.id,data,b),{lang:'es-ES',rate:.9,onEnd:()=>finish(false),onError:()=>finish(true)});if(started===false)finish(true);}catch{finish(true);}
    }
    function result(){
      const score=a.result||objective(data,a),success=a.result?.passed??passed(data,a),writingPoints=a.ratings.reduce((sum,n)=>sum+(n||0),0);
      const missed=new Set([...data.gaps,...allQuestions].flatMap((q,i)=>answerMatches(data,q,i<data.gaps.length?a.gaps[i]:a.listening[i-data.gaps.length])?[]:q.skills||[]));
      mount(`${heading()}<section class="card hard-result ${achievementClass(a)}">${achievedResult(a)?achievementBadge(a):''}<span class="hard-eyebrow">${success?t(byLang('✓ TRAININGSZIEL ERREICHT','✓ OBJECTIF ATTEINT'),'✓ PRACTICE TARGET MET'):t(byLang('FINALE AUSGEWERTET','FINALE CORRIGÉE'),'FINALE REVIEWED')}</span><div class="score">${score.pct} %</div><h3>${t(byLang('Automatisch korrigierte Aufgaben','Exercices corrigés automatiquement'),'Automatically marked tasks')}</h3><div class="hard-result-grid"><div><strong>${score.gap}/${data.gaps.length}</strong><span>${t(byLang('Lückentext','Texte à trous'),'Cloze text')} · ${Math.round(score.gap/data.gaps.length*1000)/10} %</span></div><div><strong>${score.listening}/${allQuestions.length}</strong><span>${t(byLang('Hörverstehen','Compréhension orale'),'Listening')} · ${Math.round(score.listening/allQuestions.length*1000)/10} %</span></div><div><strong>${writingPoints}/${RATINGS*2}</strong><span>${t(byLang('Schreiben · Selbstbewertung','Écrit · autoévaluation'),'Writing · self-assessment')}</span></div></div><p>${rules()}</p><p class="muted">${t(byLang('Die Prozentzahl bewertet nur Lückentext und Hörverstehen. Die Schreibaufgabe hast du selbst geprüft. Das ist kein automatisch bestätigter Sprachnachweis.','Le pourcentage évalue seulement le texte à trous et la compréhension orale. Tu as vérifié toi-même l’exercice d’écrit. Ce n’est pas une attestation de niveau confirmée automatiquement.'),'The percentage covers only cloze and listening. You assessed your writing yourself. This is not automatically certified language proficiency.')}</p>${missed.size?`<p>${t(byLang('Gezielt wiederholen','Réviser de façon ciblée'),'Review these topics')}: ${[...missed].map(key=>esc(data.objectives?.[key]?.label||key)).join(' · ')}</p>`:''}<div class="button-row"><button class="secondary-btn" id="hardReview">${t(byLang('Alle Antworten ansehen','Voir toutes les réponses'),'Review all answers')}</button><button class="hard-start" id="hardRetry">${t(byLang('Neuer Versuch','Nouvelle tentative'),'New attempt')}</button></div>${progress.history.length?`<button class="tiny-btn" id="hardHistory">${t(byLang('Frühere Versuche','Tentatives précédentes'),'Previous attempts')} (${progress.history.length})</button>`:''}</section>`);
      root.querySelector('#hardHistory')?.addEventListener('click',showHistory);
      root.querySelector('#hardPreviousDraft')?.addEventListener('click',showHistory);
      root.querySelector('#hardReview').onclick=()=>{a.page=0;persist();focusHeading=true;draw();};
      root.querySelector('#hardRetry').onclick=()=>{
        root.querySelector('#hardRetry').outerHTML=`<div class="hard-retry-confirm"><p>${t(byLang('Ein neuer Versuch startet die aktuellen Aufgaben. Deine bisherigen Antworten, Ergebnisse und Bestwerte bleiben gespeichert.','Une nouvelle tentative lance les exercices actuels. Tes réponses, résultats et meilleurs scores précédents restent enregistrés.'),'A new attempt starts the current tasks. Previous answers, results and best scores are preserved.')}</p><button class="secondary-btn" id="hardKeep">${t(byLang('Ergebnis behalten','Garder le résultat'),'Keep result')}</button><button class="hard-start" id="hardNew">${t(byLang('Neuen Versuch starten','Commencer une nouvelle tentative'),'Start a new attempt')}</button></div>`;
        root.querySelector('#hardKeep').onclick=result;root.querySelector('#hardNew').onclick=fresh;
      };
    }
    if(a)draw();else intro();
  }
  // Cancel speech if navigation removes the test without calling its back button.
  new MutationObserver(()=>checkDetached?.()).observe(document.getElementById('view')||document.body,{childList:true});
  window.ES_A1_HARD_MODE={unlocked,entryHtml,renderEntry,render,normalize,matches,words,objective,passed,achievedResult,goldResult,grade,achievement,achievementClass,achievementBadge};
})();
