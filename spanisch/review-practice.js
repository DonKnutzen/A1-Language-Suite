/* Spanish A1: profile-scoped review of taught content and targeted mistake practice.
   Stored in state.reviewPractice of the existing course state; no external service, no inferred grading. */
(() => {
  'use strict';
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const copy=x=>JSON.parse(JSON.stringify(x));
  const shuffle=a=>window.A1Learning?.shuffle?window.A1Learning.shuffle(a):[...a].sort(()=>Math.random()-.5);
  const plain=s=>String(s||'').normalize('NFC').toLowerCase().replace(/[¿¡.,;:!?«»"“”]/g,' ').replace(/\s+/g,' ').trim();
  const noAccent=s=>plain(s).normalize('NFD').replace(/[̀-̂̈]/g,'').normalize('NFC');
  function store(state){const p=state.reviewPractice&&typeof state.reviewPractice==='object'&&!Array.isArray(state.reviewPractice)?state.reviewPractice:(state.reviewPractice={});if(!p.items||typeof p.items!=='object')p.items={};return p;}

  // A self-contained task. The content belongs to its identity, so changed questions never reuse an old grade.
  function task(lessonId,topic,label,q){
    if(!q||!Number.isInteger(Number(lessonId))||Number(lessonId)<0)return null;
    const answer=q.answer??q.o?.[q.a],prompt=q.q||q.prompt;
    if(!prompt||typeof answer!=='string'||!answer.trim())return null;
    const choices=Array.isArray(q.o)&&!['gap','text','order','type'].includes(q.type||q.kind)?[...new Set(q.o)]:null;
    if(choices&&(!choices.includes(answer)||choices.length<2))return null;
    const speech=q.speech||(q.type==='listening'||q.kind==='listen'?q.audio:'')||'';
    const out={lessonId:Number(lessonId),topic:String(topic),label:String(label||''),q:prompt,answer,accept:Array.isArray(q.accept)?q.accept:[],context:q.context||q.meaning||'',explanation:q.explanation||q.why||'',audio:q.audio||'',speech,turns:Array.isArray(q.turns)?q.turns:null,kind:choices?'choice':'gap',strict:q.strict===true,...(choices?{o:choices}:{})};
    out.id=JSON.stringify([out.lessonId,out.topic,prompt,answer,out.accept,out.context,choices?[...choices].sort():null,out.speech,out.turns]);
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
  function history(state,scope='all'){return Object.values(store(state).items).filter(x=>x.task&&!x.retired&&x.wrong>0&&(scope==='open'?x.streak<2:scope==='resolved'?x.streak>=2:true));}
  function statistics(state){
    const all=history(state),open=history(state,'open').length;
    return {open,resolved:all.length-open,total:all.length,top:all.filter(x=>x.wrong>1).sort((a,b)=>b.wrong-a.wrong||(b.failedAt||0)-(a.failedAt||0)).slice(0,5)};
  }
  // Grammar topics (Vertiefung) of completed lessons form the mixed pool. Lesson checks and listening stay out of it.
  function buildBank(lessons,state){
    const practice=window.ES_A1_PRACTICE,out=[];if(!practice)return out;
    for(const l of lessons.filter(l=>(state.doneLessons||[]).includes(l.id)))
      for(const t of practice.deepeningTopics(l.id))for(const q of t.tasks){const x=task(l.id,'grammar:'+t.key,t.title,{q:q.q,answer:q.answer,o:q.options,context:q.meaning,why:q.why,audio:q.audio});if(x)out.push(x);}
    return [...new Map(out.map(q=>[q.id,q])).values()];
  }
  function spread(tasks){const rest=[...tasks],out=[];while(rest.length){const prev=plain(out.at(-1)?.answer);let i=rest.findIndex(q=>plain(q.answer)!==prev);if(i<0)i=0;out.push(rest.splice(i,1)[0]);}return out;}
  function choose(pool,count){
    const distinct=new Map();
    for(const q of shuffle(pool)){const key=JSON.stringify([q.lessonId,q.q,q.context,q.answer,q.speech]);if(!distinct.has(key))distinct.set(key,q);}
    const groups=new Map();
    for(const q of distinct.values()){const key=q.lessonId+':'+q.topic;if(!groups.has(key))groups.set(key,[]);groups.get(key).push(q);}
    const buckets=shuffle([...groups.values()]),picked=[];
    while(picked.length<count&&buckets.some(b=>b.length))for(const b of buckets){if(b.length&&picked.length<count)picked.push(b.pop());}
    return spread(picked);
  }
  function accepted(q,value){
    if(q.kind==='choice')return value===q.answer;
    const answers=[q.answer,...(q.accept||[])];
    if(answers.some(a=>plain(a)===plain(value)))return true;
    return !q.strict&&answers.some(a=>noAccent(a)===noAccent(value));
  }

  function render({view,lessons,state,save,onBack,speak,initialMode}){
    const p=store(state),bank=buildBank(lessons,state);
    const topicKeys=new Set(bank.map(q=>q.lessonId+':'+q.topic));
    let mode=['mixed','custom','mistakes'].includes(initialMode)?initialMode:p.settings?.mode||'mixed',count=p.settings?.count===20?20:10;
    let selected=new Set((p.settings?.selected||[...topicKeys]).filter(k=>topicKeys.has(k)));
    let mistakeScope=['open','resolved','all'].includes(p.settings?.mistakeScope)?p.settings.mistakeScope:'open';
    let reviewAudio=null;
    const cancel=()=>{reviewAudio?.stop(false);window.A1Voice?.cancel();};
    const shell=html=>{cancel();view.innerHTML=`<div class="review-practice">${html}</div>`;view.querySelector('#reviewBack')?.addEventListener('click',()=>{cancel();onBack();});window.scrollTo({top:0,behavior:'instant'});};
    const heading=()=>`<div class="between"><button class="tiny-btn" id="reviewBack">← Start</button><span class="pill">WIEDERHOLUNG</span></div>`;
    const saveSettings=()=>{p.settings={mode,count,selected:[...selected],mistakeScope};save();};
    const pool=()=>mode==='mistakes'?history(state,mistakeScope).map(x=>x.task):mode==='custom'?bank.filter(q=>selected.has(q.lessonId+':'+q.topic)):bank;
    function mistakePanel(){
      const s=statistics(state);
      return `<div id="reviewMistakePanel" ${mode==='mistakes'?'':'hidden'}><label class="review-length" for="reviewMistakeScope">Fehlerauswahl<select id="reviewMistakeScope">${[['open','Offene Fehler',s.open],['resolved','Schon gefestigt',s.resolved],['all','Alle gespeicherten Fehler',s.total]].map(([v,label,n])=>`<option value="${v}" ${mistakeScope===v?'selected':''}>${label} (${n})</option>`).join('')}</select></label><details class="review-error-stats"><summary>Meine Fehler im Überblick</summary><p>${s.open} offen · ${s.resolved} gefestigt</p><h3>Häufige Fehler</h3><p class="muted">Bis zu fünf Aufgaben, die du mehrmals falsch beantwortet hast.</p>${s.top.length?`<ol>${s.top.map(item=>`<li><span class="muted">${item.task.lessonId?'Lektion '+item.task.lessonId:'Zusatztraining'} · ${esc(item.task.label)}</span><p>${esc(item.task.q)}</p><strong>${item.wrong}× falsch</strong> · ${item.streak>=2?'gefestigt':'offen'}</li>`).join('')}</ol>`:'<p class="muted">Noch keine Aufgabe mehrmals falsch beantwortet.</p>'}</details></div>`;
    }
    function setup(){
      const groups=[...new Map(bank.map(q=>[q.lessonId+':'+q.topic,q])).values()],open=pending(state).length;
      shell(`${heading()}<section class="card"><h2 tabindex="-1">Gelerntes festigen</h2><p class="muted">Wiederhole die Grammatikthemen abgeschlossener Lektionen oder übe gezielt deine gespeicherten Fehler.</p><fieldset class="review-modes"><legend>Was möchtest du üben?</legend>${[['mixed','Alles mischen','Themen aus abgeschlossenen Lektionen.'],['custom','Selbst auswählen','Lektionen und einzelne Themen ankreuzen.'],['mistakes','Fehler gezielt üben',`${open} ${open===1?'Aufgabe':'Aufgaben'} offen`]].map(([id,label,hint])=>`<label class="review-mode"><input type="radio" name="review-mode" value="${id}" ${mode===id?'checked':''}><span><strong>${label}</strong><small>${hint}</small></span></label>`).join('')}</fieldset><div id="reviewTopics" ${mode==='custom'?'':'hidden'}><div class="review-select-actions"><button class="tiny-btn" id="reviewAll">Alle auswählen</button><button class="tiny-btn" id="reviewNone">Auswahl löschen</button></div>${lessons.filter(l=>groups.some(g=>g.lessonId===l.id)).map(l=>`<details class="review-lesson"><summary>${l.id}. ${esc(l.title)}</summary><label><input type="checkbox" data-review-lesson="${l.id}">Alle Themen dieser Lektion</label>${groups.filter(g=>g.lessonId===l.id).map(g=>`<label><input type="checkbox" data-review-topic="${g.lessonId}:${esc(g.topic)}" ${selected.has(g.lessonId+':'+g.topic)?'checked':''}>${esc(g.label)}</label>`).join('')}</details>`).join('')}</div>${mistakePanel()}<p class="muted" id="reviewMistakeHint" ${mode==='mistakes'?'':'hidden'}>Ein Fehler gilt als gefestigt, wenn du dieselbe Aufgabe in zwei Wiederholungen hintereinander richtig beantwortest.</p><label class="review-length" for="reviewCount">Länge<select id="reviewCount"><option value="10" ${count===10?'selected':''}>10 Fragen</option><option value="20" ${count===20?'selected':''}>20 Fragen</option></select></label><p class="muted" id="reviewPoolInfo" role="status"></p><div class="review-actions">${p.session?.tasks?.length?'<button class="secondary-btn" id="reviewResume">Laufende Runde fortsetzen</button>':''}<button class="primary-btn" id="reviewStart">Runde starten</button></div></section>`);
      function update(){
        view.querySelectorAll('[data-review-lesson]').forEach(el=>{const keys=groups.filter(g=>g.lessonId===Number(el.dataset.reviewLesson)).map(g=>g.lessonId+':'+g.topic),n=keys.filter(k=>selected.has(k)).length;el.checked=n===keys.length;el.indeterminate=n>0&&n<keys.length;});
        const n=choose(pool(),count).length;
        view.querySelector('#reviewMistakePanel').hidden=mode!=='mistakes';view.querySelector('#reviewTopics').hidden=mode!=='custom';view.querySelector('#reviewMistakeHint').hidden=mode!=='mistakes';
        view.querySelector('#reviewPoolInfo').textContent=n?`${n} ${n===1?'Frage':'Fragen'} in dieser Runde${n<count?' · ohne doppelte Aufgaben':''}`:mode==='mistakes'?(mistakeScope==='open'?'Keine offenen Fehler. Du kannst eine gemischte Runde starten.':'Hier gibt es noch keine Fehler.'):'Wähle mindestens ein Thema einer abgeschlossenen Lektion.';
        view.querySelector('#reviewStart').disabled=!n;saveSettings();
      }
      view.querySelectorAll('[name="review-mode"]').forEach(el=>el.onchange=()=>{mode=el.value;update();});
      view.querySelectorAll('[data-review-topic]').forEach(el=>el.onchange=()=>{if(el.checked)selected.add(el.dataset.reviewTopic);else selected.delete(el.dataset.reviewTopic);update();});
      view.querySelectorAll('[data-review-lesson]').forEach(el=>el.onchange=()=>{const id=Number(el.dataset.reviewLesson);groups.filter(g=>g.lessonId===id).forEach(g=>{const key=id+':'+g.topic;if(el.checked)selected.add(key);else selected.delete(key);});view.querySelectorAll('[data-review-topic]').forEach(b=>b.checked=selected.has(b.dataset.reviewTopic));update();});
      view.querySelector('#reviewAll').onclick=()=>{groups.forEach(g=>selected.add(g.lessonId+':'+g.topic));setup();};
      view.querySelector('#reviewNone').onclick=()=>{selected.clear();setup();};
      view.querySelector('#reviewMistakeScope').onchange=e=>{mistakeScope=e.target.value;update();};
      view.querySelector('#reviewCount').onchange=e=>{count=Number(e.target.value);update();};
      view.querySelector('#reviewResume')?.addEventListener('click',draw);
      view.querySelector('#reviewStart').onclick=()=>{
        const start=()=>{p.session={version:1,tasks:choose(pool(),count).map(copy),index:0,answers:[],draft:'',mode,startedAt:Date.now()};save();draw();};
        if(!p.session)return start();
        view.querySelector('#reviewPoolInfo').innerHTML='Die neue Runde ersetzt die laufende. Gespeicherte Fehler bleiben erhalten. <button class="tiny-btn" id="reviewReplace">Neue Runde bestätigen</button>';
        view.querySelector('#reviewReplace').onclick=start;
      };
      update();
    }
    function result(){
      const s=p.session,right=s.answers.filter(a=>a?.ok).length;
      window.A1DailyReview?.complete(state,s,Date.now());
      p.lastResult={right,total:s.tasks.length,finishedAt:Date.now()};delete p.session;save(true);
      const missed=s.tasks.filter((q,i)=>!s.answers[i]?.ok),open=pending(state).length;
      shell(`${heading()}<section class="card center"><h2 tabindex="-1">Runde beendet</h2><div class="score">${right}/${s.tasks.length}</div>${window.A1DailyReview?.resultHtml(state,{lang:'de'})||''}<p>richtige Antworten</p><p class="muted">${open} ${open===1?'Aufgabe bleibt':'Aufgaben bleiben'} für das Fehlertraining offen.</p><div class="review-actions">${missed.length?'<button class="primary-btn" id="reviewErrors">Fehler dieser Runde üben</button>':''}<button class="secondary-btn" id="reviewSetup">Neue Wiederholung einrichten</button></div></section>`);
      view.querySelector('#reviewSetup').onclick=setup;
      view.querySelector('#reviewErrors')?.addEventListener('click',()=>{p.session={version:1,tasks:missed,index:0,answers:[],draft:'',mode:'mistakes',startedAt:Date.now()};save();draw();});
    }
    function draw(){
      const s=p.session;if(!s?.tasks?.length)return setup();if(s.index>=s.tasks.length)return result();
      const q=s.tasks[s.index],answer=s.answers[s.index],lesson=lessons.find(l=>l.id===q.lessonId);
      s.order||=q.o?shuffle(q.o):null;
      const listening=!!(q.turns||q.speech);
      shell(`${heading()}<section class="card" data-bug-task data-bug-lesson="${q.lessonId||''}" data-bug-step="review" data-bug-question="${esc(q.q)}"><div class="between"><span class="pill">${s.index+1}/${s.tasks.length}</span><button class="tiny-btn" id="reviewPause">Pause</button></div><h2 tabindex="-1">${esc(lesson?`${lesson.id}. ${lesson.title}`:'Zusatztraining')}</h2><p class="muted">${esc(q.label)}</p>${q.context?`<p class="mixed-context">${esc(q.context)}</p>`:''}${listening?window.A1ReviewAudio.html('de'):''}<div class="quiz-q">${esc(q.q)}</div>${q.kind==='choice'?`<div class="options">${s.order.map((o,i)=>`<button class="option-btn" data-review-option="${i}" ${answer?'disabled':''}>${esc(o)}</button>`).join('')}</div><button class="primary-btn" id="reviewCheck" ${answer||!s.draft?'disabled':''}>Prüfen</button>`:`<label for="reviewInput">Deine Antwort</label><input class="mixed-input" id="reviewInput" lang="es" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(s.draft)}" ${answer?'disabled':''}>${window.A1ExerciseEngine?.charBar('es','de')||''}<button class="primary-btn" id="reviewCheck" ${answer?'disabled':''}>Prüfen</button>`}<div id="reviewFeedback" role="status"></div></section>`);
      view.querySelector('#reviewPause').onclick=setup;
      reviewAudio=listening?window.A1ReviewAudio.mount({root:view,turns:q.turns,speech:q.speech,targetLang:'es-ES',uiLang:'de'}):null;
      function mistakeProgress(){
        const item=p.items[q.id];if(!item||item.retired)return '';
        const msg=item.streak>=2?'Gefestigt: aus den offenen Fehlern entfernt.':item.streak===1?'Noch eine richtige Wiederholung, dann ist diese Aufgabe gefestigt.':'Diese Aufgabe bleibt im Fehlertraining.';
        return `<p class="review-mistake-progress">${msg} <span>${pending(state).length} offen</span></p>`;
      }
      function feedback(a){
        view.querySelectorAll('[data-review-option]').forEach((el,i)=>{const o=s.order[i];el.disabled=true;el.classList.toggle('correct',o===q.answer);el.classList.toggle('wrong',o===a.value&&!a.ok);});
        view.querySelectorAll('#reviewInput,#reviewCheck,.mixed-char,.mixed-shift').forEach(el=>el.disabled=true);
        const audio=window.ES_A1_ANSWER_AUDIO?.resolve(q,q.audio,q.answer,lesson||{})||'';
        view.querySelector('#reviewFeedback').innerHTML=`<div class="feedback ${a.ok?'good':'bad'}"><strong>${a.ok?'✓ Richtig':'✗ Richtig ist: '+esc(q.answer)}</strong>${q.explanation?`<p>${esc(q.explanation)}</p>`:''}${audio?`<button class="tiny-btn" id="reviewAnswerAudio" data-answer-replay data-answer-audio="${esc(audio)}">🔊 Anhören</button>`:''}</div>${mistakeProgress()}<button class="primary-btn" id="reviewNext">${s.index<s.tasks.length-1?'Weiter':'Ergebnis'}</button>`;
        view.querySelector('#reviewAnswerAudio')?.addEventListener('click',()=>{cancel();speak(audio,true);});
        view.querySelector('#reviewNext').onclick=()=>{s.index++;s.draft='';delete s.order;save();draw();};
        return audio;
      }
      function check(value){
        if(s.answers[s.index]||!String(value).trim())return;
        const a={value,ok:accepted(q,value)};s.answers[s.index]=a;record(state,q,a.ok,true);save();cancel();
        const audio=feedback(a);if(audio&&!listening)speak(audio,true);view.querySelector('#reviewNext').focus();
      }
      const options=[...view.querySelectorAll('[data-review-option]')];
      const select=value=>{if(s.answers[s.index])return;s.draft=value;options.forEach((el,i)=>{const on=s.order[i]===value;el.classList.toggle('selected',on);el.setAttribute('aria-pressed',String(on));});view.querySelector('#reviewCheck').disabled=!value;save();};
      options.forEach((el,i)=>{el.setAttribute('aria-pressed',String(s.draft===s.order[i]));el.classList.toggle('selected',s.draft===s.order[i]);el.onclick=()=>select(s.order[i]);});
      if(q.kind==='choice')view.querySelector('#reviewCheck').onclick=()=>check(s.draft);
      const input=view.querySelector('#reviewInput');
      if(input){input.oninput=()=>{s.draft=input.value;save();};window.A1ExerciseEngine?.wireChars(input,'es',view);view.querySelector('#reviewCheck').onclick=()=>check(input.value);input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();check(input.value);}};}
      if(answer)feedback(answer);
    }
    setup();
  }
  window.ES_A1_REVIEW={task,record,pending,history,statistics,buildBank,choose,accepted,render};
})();
