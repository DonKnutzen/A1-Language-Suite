/* The three lesson parts share one saved status in the existing course state. */
(() => {
  'use strict';
  const UI={
    de:{back:'← Lektionen',overview:'← Lerninhalt',start:'10 gemischte Übungen starten',apply:'Sprechen & Schreiben üben',part:'TEIL 2 · SELBST ANWENDEN',speak:'Sprechen',write:'Schreiben',dialogueHelp:'Hilfestellung',quiz:'10 Übungen',done:'Erledigt',open:'Offen',complete:'Lektion abgeschlossen',requirements:'Für den Abschluss: mindestens 70 % in den zehn Übungen, dazu Sprechen und Schreiben selbst bearbeiten.',instruction:'Beantworte die Aufgabe laut. Du kannst dich aufnehmen oder ohne Mikrofon üben. Vergleiche anschließend mit dem Beispiel und prüfe, ob du die Aufgabe erfüllt hast.',aloud:'Ich habe die Aufgabe laut beantwortet.',showOral:'Mit dem Sprechbeispiel vergleichen',example:'Mögliche Antwort',blocks:'Beispielbausteine',listen:'Beispiel anhören',self:'Meine Antwort erfüllt die Aufgabe.',again:'↻ Noch einmal üben',good:'✓ Sprechaufgabe abschließen',compare:'Mit dem Schreibbeispiel vergleichen',checkPoints:'Ich habe alle Punkte der Aufgabe bearbeitet.',checkLanguage:'Ich habe meine Antwort mit dem Beispiel geprüft.',writeGood:'✓ Schreibaufgabe abschließen',answer:'Deine Antwort',placeholder:'Schreibe deine eigene Antwort…',min:'Mindestwortzahl',short:'Bearbeite zuerst die Schreibaufgabe ausreichend.',writeNext:'Weiter zur Schreibaufgabe ↓',next:'Nächste Lektion',all:'Zur Kursübersicht',remaining:'Bearbeite die offenen Teile, um die Lektion abzuschließen.',retry:'Für den Abschluss brauchst du mindestens 70 %. Die Selbstaufgaben bleiben gespeichert.',quizAgain:'10 Übungen wiederholen',best:'Bester Wert',dictate:'Nachnamen buchstabiert anhören',dictateTip:'Die Lösung erscheint erst beim Vergleich.',writeHelp:'Hilfestellung',writeHelpText:'Nutze diese Satzbausteine. Namen, Ort, Zeit oder Zahl kannst du passend ersetzen.',noGrade:'Du prüfst deine freien Antworten selbst. Es findet keine automatische Sprachbewertung statt.',saved:'✓ Selbst geprüft und gespeichert.',unavailable:'Mikrofon nicht verfügbar. Übe laut ohne Aufnahme und bestätige dies unten.',denied:'Mikrofon konnte nicht geöffnet werden. Du kannst ohne Aufnahme üben.',recording:'● Aufnahme läuft…',recorded:'Aufnahme fertig. Höre deine Antwort an und vergleiche sie.',empty:'Keine Aufnahme gespeichert. Versuche es erneut.',core:'Lektionsinhalt',old:'Diese Lektion war bereits abgeschlossen. Die Selbstaufgaben kannst du zusätzlich üben.',plan:'Lektionsinhalt',listenDeepen:'Hören & Vertiefung',interactive:'10 interaktive Aufgaben',practical:'Praktisch anwenden',audioExamples:'Hörbeispiele & Nachsprechen',listenStep:'Hören',quizStep:'Übungen',practiceStep:'Praxis'},
    fr:{back:'← Leçons',overview:'← Contenu',start:'Commencer les 10 exercices variés',apply:'Pratiquer à l’oral et à l’écrit',part:'PARTIE 2 · À TOI DE PRATIQUER',speak:'À l’oral',write:'À l’écrit',dialogueHelp:'Aide orale',quiz:'10 exercices',done:'Terminé',open:'À faire',complete:'Leçon terminée',requirements:'Pour terminer : au moins 70 % aux dix exercices, puis les tâches à l’oral et à l’écrit.',instruction:'Réponds à voix haute. Tu peux t’enregistrer ou pratiquer sans micro. Compare ensuite avec l’exemple et vérifie si tu as répondu à la consigne.',aloud:'J’ai répondu à la consigne à voix haute.',showOral:'Comparer avec l’exemple oral',example:'Réponse possible',blocks:'Exemples utiles',listen:'Écouter l’exemple',self:'Ma réponse respecte la consigne.',again:'↻ Réessayer',good:'✓ Terminer la tâche orale',compare:'Comparer avec l’exemple écrit',checkPoints:'J’ai répondu à tous les points de la consigne.',checkLanguage:'J’ai vérifié ma réponse avec l’exemple.',writeGood:'✓ Terminer la tâche écrite',answer:'Ta réponse',placeholder:'Écris ta propre réponse…',min:'Nombre minimal de mots',short:'Fais d’abord la tâche écrite avec une réponse suffisante.',writeNext:'Passer à la tâche écrite ↓',next:'Leçon suivante',all:'Voir les leçons',remaining:'Termine les parties restantes pour compléter la leçon.',retry:'Il faut au moins 70 %. Tes tâches personnelles restent enregistrées.',quizAgain:'Refaire les 10 exercices',best:'Meilleur résultat',dictate:'Écouter le nom épelé',dictateTip:'Écoute le nom épelé et écris-le. La solution apparaît après la comparaison.',writeHelp:'Aide pour écrire',writeHelpText:'Utilise ces blocs de phrase. Tu peux adapter le nom, le lieu, l’heure ou le nombre.',noGrade:'Tu évalues tes propres réponses libres. Il n’y a pas de correction automatique de la langue.',saved:'✓ Auto-évalué et enregistré.',unavailable:'Micro non disponible. Réponds à voix haute sans enregistrement et confirme ci-dessous.',denied:'Micro inaccessible. Tu peux pratiquer sans enregistrement.',recording:'● Enregistrement en cours…',recorded:'Enregistrement terminé. Écoute ta réponse et compare-la.',empty:'Aucun enregistrement. Réessaie.',core:'Contenu de la leçon',old:'Cette leçon était déjà terminée. Tu peux pratiquer les nouvelles tâches en complément.',plan:'Contenu de la leçon',listenDeepen:'Écouter & approfondir',interactive:'10 exercices interactifs',practical:'Mise en pratique',audioExamples:'Exemples audio & répétition',listenStep:'Écoute',quizStep:'Exercices',practiceStep:'Pratique'},
    tr:{back:'← Dersler',overview:'← Ders içeriği',start:'10 karma alıştırmayı başlat',apply:'Konuşma ve yazma çalış',part:'BÖLÜM 2 · ŞİMDİ KENDİN UYGULA',speak:'Konuşma',write:'Yazma',dialogueHelp:'Konuşma yardımı',quiz:'10 alıştırma',done:'Tamamlandı',open:'Yapılacak',complete:'Ders tamamlandı',requirements:'Tamamlamak için: on alıştırmada en az %70, ardından konuşma ve yazma görevlerini yap.',instruction:'Görevi yüksek sesle yanıtla. Sesini kaydedebilir veya mikrofon olmadan çalışabilirsin. Sonra örnekle karşılaştır ve tüm noktaları yanıtladığını kontrol et.',aloud:'Görevi yüksek sesle yanıtladım.',showOral:'Konuşma örneğiyle karşılaştır',example:'Olası yanıt',blocks:'Örnek ifadeler',listen:'Örneği dinle',self:'Yanıtım görevin tüm noktalarını karşılıyor.',again:'↻ Tekrar çalış',good:'✓ Konuşma görevini tamamla',compare:'Yazma örneğiyle karşılaştır',checkPoints:'Görevin tüm noktalarını yanıtladım.',checkLanguage:'Yanıtımı örnekle karşılaştırıp kontrol ettim.',writeGood:'✓ Yazma görevini tamamla',answer:'Yanıtın',placeholder:'Kendi yanıtını yaz…',min:'En az kelime sayısı',short:'Önce yazma görevini yeterli bir yanıtla yap.',writeNext:'Yazma görevine geç ↓',next:'Sonraki ders',all:'Derslere dön',remaining:'Dersi tamamlamak için eksik bölümleri yap.',retry:'Tamamlamak için en az %70 gerekli. Konuşma ve yazma görevlerin kaydedilir.',quizAgain:'10 alıştırmayı tekrarla',best:'En iyi sonuç',dictate:'Harf harf söylenen soyadını dinle',dictateTip:'Soyadını dinleyip yaz. Yanıt karşılaştırmadan sonra gösterilir.',writeHelp:'Yazma yardımı',writeHelpText:'Bu cümle kalıplarını kullan. İsim, yer, saat veya sayıyı değiştirebilirsin.',noGrade:'Serbest yanıtlarını kendin değerlendirirsin. Otomatik dil değerlendirmesi yapılmaz.',saved:'✓ Kontrol edildi ve kaydedildi.',unavailable:'Mikrofon kullanılamıyor. Kayıt olmadan sesli çalış ve aşağıda onayla.',denied:'Mikrofon açılamadı. Kayıt olmadan çalışabilirsin.',recording:'● Kayıt sürüyor…',recorded:'Kayıt hazır. Yanıtını dinle ve örnekle karşılaştır.',empty:'Kayıt boş. Tekrar dene.',core:'Ders içeriği',old:'Bu ders daha önce tamamlandı. Yeni görevleri ek çalışma olarak yapabilirsin.',plan:'Ders içeriği',listenDeepen:'Dinleme & derinleştirme',interactive:'10 etkileşimli alıştırma',practical:'Uygulama',audioExamples:'Dinleme örnekleri & tekrar',listenStep:'Dinleme',quizStep:'Alıştırmalar',practiceStep:'Uygulama'}
  };
  const esc=s=>String(s??'').replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
  function listProgress(lesson,state,uiLang='de'){
    const L=UI[uiLang]||UI.de;
    const p=(state.lessonWork&&typeof state.lessonWork==='object'&&!Array.isArray(state.lessonWork)&&state.lessonWork[lesson.id]&&typeof state.lessonWork[lesson.id]==='object')?state.lessonWork[lesson.id]:{};
    const audioTargets=[...new Set((lesson.phrases||[]).map(x=>x?.[0]).filter(Boolean))];
    const heardSet=new Set(Array.isArray(p.heardPhrases)?p.heardPhrases.filter(v=>typeof v==='string'):[]);
    const heard=audioTargets.filter(x=>heardSet.has(x)).length,total=audioTargets.length;
    const audioDone=total>0&&heard>=total;
    const best=Number(state.lessonQuizBest?.[lesson.id]||0);
    const comprehension=p.comprehension?.done===true;
    const quizScore=Math.max(0,Math.min(10,Math.round(best/10)));
    const lesson1=Number(lesson.id)===1&&!!window.FR_A1_LESSON1;
    const quizDone=lesson1?p.quizDone===true:best>=70;
    const complete=state.doneLessons?.includes(lesson.id)||Number(state.lessonMasteryBest?.[lesson.id]||0)>=80;
    const masteryBest=Number(state.lessonMasteryBest?.[lesson.id]||0);
    const masteryDone=masteryBest>=80;
    const deepeningDone=Object.values(p.deepening&&typeof p.deepening==='object'?p.deepening:{}).some(v=>v?.done===true);
    // Final = Finale & Arcade: best reviewed attempt in percent, done once an attempt passed (from 50 %).
    const hard=p.hardMode&&typeof p.hardMode==='object'?p.hardMode:{},list=x=>Array.isArray(x)?x:[];
    const finals=[hard.attempt,...list(hard.history),hard.games?.attempt,...list(hard.games?.history)].filter(a=>a?.phase==='reviewed'&&a.completedAt&&Number.isInteger(a.result?.correct)&&Number(a.result?.total)>0);
    const finalBest=finals.length?Math.max(...finals.map(a=>Math.round(a.result.correct*100/a.result.total))):null;
    const finalDone=finals.some(a=>a.result.passed===true&&a.result.correct*100>=a.result.total*50);
    const step=(label,value,done)=>`<span class="lesson-list-step ${done?'done':''}"><small>${esc(label)}</small>${value?`<strong>${esc(value)}</strong>`:''}</span>`;
    const mark=(label,done)=>step(label,done?'✓':'',done);
    return `<div class="lesson-list-progress" aria-label="${esc(L.plan)}">${mark(L.listenStep,audioDone)}${mark(({fr:'Approfondissement',tr:'Pekiştirme'})[uiLang]||'Vertiefung',deepeningDone)}${mark(({fr:'Bilan',tr:'Ders kontrolü'})[uiLang]||'Lektionscheck',masteryDone)}${step(({fr:'Finale',tr:'Final'})[uiLang]||'Finaler Abschluss',finalBest===null?'—':finalBest+' %',finalDone)}${complete&&masteryDone?'<span class="lesson-list-complete" aria-label="Wissenscheck bestanden">✓</span>':''}</div>`;
  }
  function continuation(lessons,state){
    const last=lessons.find(l=>l.id===state.lastLessonId),position=last&&state.lessonWork?.[last.id]?.resume;
    const pending=last&&(!state.doneLessons?.includes(last.id)||state.lessonCheckProgress?.[last.id]?.session||(position&&position.step!=='check'));
    return (pending&&last)||lessons.find(l=>!state.doneLessons?.includes(l.id))||last||lessons[lessons.length-1];
  }
  function resumePosition(lesson,state){
    const p=state.lessonWork?.[lesson.id]||{},saved=p.resume;
    if(saved&&['speak','write'].includes(saved.step))return {step:'check'};
    const allowed=['listen','grammar','grammar-check','comprehension','check','speak','write','hard'];
    if(saved&&allowed.includes(saved.step))return {...saved};
    if(state.lessonCheckProgress?.[lesson.id]?.session)return {step:'check',mode:'exercise'};
    if(p.session)return {step:'listen',mode:'exercise'};
    if(p.comprehension?.done)return {step:'check'};
    if(p.quizDone||Number(state.lessonQuizBest?.[lesson.id])>=70)return {step:'grammar',nextIncomplete:true};
    return {step:'listen'};
  }
  function render(opts){
    const {lesson:l,content:c,view,state}=opts,L=UI[opts.uiLang]||UI.de;
    const lesson1=opts.targetLang==='fr'&&Number(l.id)===1&&!!window.FR_A1_LESSON1;
    if(!state.lessonWork||typeof state.lessonWork!=='object'||Array.isArray(state.lessonWork))state.lessonWork={};
    const valid=state.lessonWork[l.id];
    const p=state.lessonWork[l.id]=valid&&typeof valid==='object'&&!Array.isArray(valid)?valid:{};
    if(!Array.isArray(p.heardPhrases))p.heardPhrases=[];
    const legacy=state.doneLessons.includes(l.id);
    const recId='LessonApply'+l.id;
    const best=()=>Number(state.lessonQuizBest[l.id]||0);
    const passed=()=>lesson1?p.quizDone===true:best()>=70;
    const complete=()=>state.doneLessons.includes(l.id)||Number(state.lessonMasteryBest?.[l.id]||0)>=80;
    const hasMastery=typeof opts.renderMastery==='function';
    const masteryBest=()=>Number(state.lessonMasteryBest?.[l.id]||0);
    const masteryAttempted=()=>!!(state.lessonMasteryLast&&Object.prototype.hasOwnProperty.call(state.lessonMasteryLast,l.id));
    const masteryPassed=()=>masteryBest()>=80;
    const model=String(opts.model||'').replace(/\\n/g,'\n');
    const writingModel=String(opts.writingModel||model).replace(/\\n/g,'\n');
    const explicit=c.transfer.writing.match(/(\d+)\s*(?:[–-]\s*\d+\s*)?(?:Wörter|mots|kelime|palabras)/i);
    const minWords=explicit?Number(explicit[1]):opts.targetLang==='fr'&&l.id===2?1:3;
    let comparedText=null;
    const checkReady=()=>complete()||masteryAttempted()||(passed()&&p.comprehension?.done===true);
    const optionalTitle='Finale & Arcade';
    const steps=[['listen','Hören & Verstehen'],['grammar','Vertiefung'],...(lesson1?[['grammar-check','Abschluss-Test']]:[]),['comprehension','Hörverstehen'],...(hasMastery?[['check','Lektions-Check']]:[])];
    let activeStep='listen',grammarIndex=0,audioPage=0,audioLayoutObserver=null;
    const audioPageCount=1; // Alle Hörbeispiele auf einer Seite.
    const audioPageFor=index=>Math.floor(index*audioPageCount/Math.max(1,l.phrases.length));
    const grammarSource=document.createElement('div');
    grammarSource.innerHTML=opts.grammarHtml||'';
    const grammarRoot=grammarSource.querySelector('.lesson-deepening')||grammarSource;
    const grammarTopics=[...grammarRoot.querySelectorAll('details.grammar-detail')];
    const basicElements=[...grammarRoot.children].filter(el=>el.tagName!=='SUMMARY'&&!el.matches('details.grammar-detail'));
    const grammarBasics=basicElements.map(el=>el.outerHTML).join('');
    const intro=basicElements.filter(el=>!el.matches('.lesson-deepening-title')).map(el=>el.outerHTML).join('');
    // Pronouns are a real first topic in lesson 1; other intros belong with the first explanation.
    if(!lesson1&&grammarTopics.length){
      const firstBody=grammarTopics[0].querySelector('.grammar-detail-body')||grammarTopics[0];
      firstBody.insertAdjacentHTML('afterbegin',intro);
    }
    const grammarPages=[...(lesson1||!grammarTopics.length?[{title:'Grundlagen',html:grammarBasics}]:[]),...grammarTopics.map(el=>({title:el.querySelector('summary')?.textContent.trim().replace(/ – .*/, '')||'Grammatik',html:el.outerHTML,practiceKey:el.dataset.deepeningKey||null}))];
    const pronunciation=opts.pronunciationHtml||'';
    if(pronunciation){
      const bonus=pronunciation.replace('Akzente mitnennen','Akzente');
      if(l.id===2){
        const alphabet=grammarPages.find(page=>page.practiceKey==='u0');
        if(alphabet){
          const panel=document.createElement('div');panel.innerHTML=bonus;
          const details=panel.querySelector('details');
          if(details){details.querySelector('summary')?.remove();details.querySelector(':scope > p')?.remove();
            // Rule first, then the alphabet tool, then the examples.
            const tool='<div class="lesson-pronunciation-bonus"><div class="pronunciation-alphabet">'+details.innerHTML+'</div></div>',rule=/(<div class="deepening-preparation">(?:<p>[\s\S]*?<\/p>))/;
            alphabet.html=rule.test(alphabet.html)?alphabet.html.replace(rule,'$1'+tool):alphabet.html.replace('<div class="grammar-detail-body">','<div class="grammar-detail-body">'+tool);}
          grammarPages.splice(grammarPages.indexOf(alphabet),1);grammarPages.unshift(alphabet);
        }
      }else{
        // The pronunciation note belongs to the topic it explains (L10: under the travailler table).
        const target=grammarPages.find(page=>page.practiceKey&&page.practiceKey===l.pronunciation?.page)||grammarPages[grammarPages.length-1];
        const note=`<div class="lesson-pronunciation-bonus">${bonus}</div>`,practice=target.html.lastIndexOf('<div class="deepening-practice"');
        // Explanations first, then the exercise button of the topic.
        target.html=practice>=0?target.html.slice(0,practice)+note+target.html.slice(practice):target.html+note;
      }
    }
    function remember(mode='overview'){
      p.resume={step:activeStep,grammarIndex,audioPage,mode,topicTitle:activeStep==='grammar'?grammarPages[grammarIndex]?.title:null,practiceKey:activeStep==='grammar'?(grammarPages[grammarIndex]?.practiceKey||grammarPracticeKey(grammarIndex)||null):null};
      state.lastLessonId=l.id;save();
    }
    function drawGrammarCheck(){
      remember('exercise');opts.renderGrammarCheck({onBack:()=>goStep('grammar-check')});
    }
    function grammarPracticeKey(i){return lesson1&&Object.keys(FR_A1_LESSON1.GROUPS)[i-1];}
    function grammarTopicDone(i){
      const deepeningKey=grammarPages[i]?.practiceKey;
      if(deepeningKey)return FR_A1_DEEPENING.topicDone(state,l.id,deepeningKey);
      const key=grammarPracticeKey(i);
      return key?state.lessonGrammarPractice?.[1]?.[key]?.done===true:Array.isArray(p.grammarReadPages)&&p.grammarReadPages.includes(i);
    }
    function markGrammarRead(){
      if(grammarPages[grammarIndex]?.practiceKey||grammarPracticeKey(grammarIndex)||grammarTopicDone(grammarIndex))return;
      if(!Array.isArray(p.grammarReadPages))p.grammarReadPages=[];
      p.grammarReadPages.push(grammarIndex);save();
    }
    function goGrammarTopic(index,focus=false){
      if(!Number.isInteger(index)||index<0||index>=grammarPages.length||index===grammarIndex)return;
      if(index>grammarIndex)markGrammarRead();
      grammarIndex=index;drawOverview();
      if(focus)view.querySelector(`[data-grammar-progress="${index}"]`)?.focus({preventScroll:true});
    }
    function stepDone(key){
      return {listen:audioTargets().length>0&&heardCount()===audioTargets().length&&passed(),grammar:grammarPages.every((_,i)=>grammarTopicDone(i)),'grammar-check':lesson1&&FR_A1_LESSON1.grammarCheckTried(state),comprehension:p.comprehension?.done===true,speak:p.speakingDone===true,write:p.writingDone===true,check:masteryPassed()}[key];
    }
    function stepNav(){
      // Remembered for the course overview, which cannot build the topic pages itself.
      p.grammarTopics={total:grammarPages.length,done:grammarPages.filter((_,i)=>grammarTopicDone(i)).length};
      return `<div class="lesson-step-context"><strong>${esc(steps.find(([key])=>key===activeStep)?.[1]||optionalTitle)}</strong><small>${['speak','write'].includes(activeStep)?esc(activeStep==='speak'?L.speak:L.write):(steps.findIndex(([key])=>key===activeStep)+1)+' / '+steps.length}</small></div><nav class="lesson-step-nav" aria-label="Lernschritte">${steps.map(([key,label],i)=>`<button type="button" class="lesson-step ${activeStep===key?'active':''} ${stepDone(key)?'done':''}" data-lesson-step="${key}" aria-label="${i+1}. ${esc(label)}${stepDone(key)?' · erledigt':''}" title="${esc(label)}" ${activeStep===key?'aria-current="step"':''}><span class="lesson-step-number">${stepDone(key)?'✓':i+1}</span><span class="lesson-step-label">${esc(label)}</span></button>`).join('')}</nav>`;
    }
    function stepHead(){
      return `<div class="lesson-back-row"><button class="tiny-btn lesson-back-link" id="backLearn">${esc(L.back)}</button></div><header class="lesson-step-header" data-bug-lesson="${l.id}"><h2>${l.id}. ${esc(l.title)}</h2>${stepNav()}</header>`;
    }
    function refreshNextAction(){
      const ready=activeStep==='grammar'?grammarTopicDone(grammarIndex):activeStep==='listen'?p.quizDone===true:stepDone(activeStep);
      view.querySelectorAll('#nextGrammarTopic,#nextLessonStep').forEach(button=>button.classList.toggle('lesson-next-ready',ready));
    }
    function refreshSteps(){
      refreshNextAction();
      const nav=view.querySelector('.lesson-step-nav');if(nav){view.querySelector('.lesson-step-context')?.remove();nav.outerHTML=stepNav();}wireStepNav();
      view.querySelectorAll('[data-grammar-progress]').forEach(segment=>{
        const i=Number(segment.dataset.grammarProgress),done=grammarTopicDone(i);
        segment.classList.toggle('done',done);segment.querySelector('.lesson-topic-number').textContent=done?'✓':'';
        segment.setAttribute('aria-label',`${grammarPages[i].title}${done?' · erledigt':''}${i===grammarIndex?' · aktuell':''}`);
      });
    }
    function wireStepNav(){view.querySelectorAll('[data-lesson-step]').forEach(btn=>btn.onclick=()=>goStep(btn.dataset.lessonStep));}
    function stepFooter(){
      const i=steps.findIndex(([key])=>key===activeStep),next=steps[i+1];
      if(['speak','write'].includes(activeStep))return `<div class="lesson-step-footer"><button class="secondary-btn" data-lesson-step="check">← Zum Lektionscheck</button><button class="secondary-btn" data-lesson-step="${activeStep==='speak'?'write':'speak'}">${esc(activeStep==='speak'?L.write:L.speak)} →</button></div>`;
      if(activeStep==='comprehension')return '<div class="lesson-step-footer"><button class="secondary-btn" id="previousLessonStep">← Zurück</button></div>';
      if(activeStep==='grammar')return `<div class="lesson-step-footer">${grammarIndex?`<button class="secondary-btn" id="previousGrammarTopic">← Zurück</button>`:'<button class="secondary-btn" id="previousLessonStep">← Zurück</button>'}${grammarIndex<grammarPages.length-1?`<button class="primary-btn" id="nextGrammarTopic">Weiter: ${esc(grammarPages[grammarIndex+1].title)} →</button>`:next?`<button class="primary-btn" id="nextLessonStep">Weiter: ${esc(next[1])} →</button>`:''}</div>`;
      return `<div class="lesson-step-footer">${i?'<button class="secondary-btn" id="previousLessonStep">← Zurück</button>':''}${next?`<button class="primary-btn" id="nextLessonStep">Weiter: ${esc(next[1])} →</button>`:''}</div>`;
    }
    function wireStepFooter(){
      document.getElementById('backLearn').onclick=opts.renderLearn;wireStepNav();refreshNextAction();
      const i=steps.findIndex(([key])=>key===activeStep);
      document.getElementById('previousGrammarTopic')?.addEventListener('click',()=>goGrammarTopic(grammarIndex-1));
      document.getElementById('nextGrammarTopic')?.addEventListener('click',()=>goGrammarTopic(grammarIndex+1));
      view.querySelectorAll('[data-grammar-progress]').forEach(btn=>btn.onclick=()=>goGrammarTopic(Number(btn.dataset.grammarProgress),true));
      document.getElementById('previousLessonStep')?.addEventListener('click',()=>goStep(steps[i-1][0]));
      document.getElementById('nextLessonStep')?.addEventListener('click',()=>goStep(steps[i+1][0]));
    }
    function expandContent(root){
      // Explanations stay visible; answers and self-check solutions keep their reveal controls.
      [...root.querySelectorAll('details:not(.lesson-extra-vocabulary)')].reverse().forEach(detail=>{
        const section=document.createElement('section');section.className=detail.className;
        const summary=detail.querySelector(':scope > summary');
        if(summary){const heading=document.createElement('h3');heading.className='lesson-content-heading';heading.innerHTML=summary.innerHTML;section.appendChild(heading);summary.remove();}
        section.append(...detail.childNodes);detail.replaceWith(section);
      });
    }
    function goStep(key){
      if(!steps.some(([id])=>id===key)&&!['speak','write','hard'].includes(key))return;
      if(activeStep==='grammar'&&steps.findIndex(([id])=>id===key)>steps.findIndex(([id])=>id==='grammar'))markGrammarRead();
      activeStep=key;
      if(key==='hard')drawHardMode();else if(key==='speak'||key==='write')drawApplication();else drawOverview();
    }
    function save(completed=false){
      if(masteryBest()>=80&&!state.doneLessons.includes(l.id))state.doneLessons.push(l.id);
      opts.save(completed);
    }
    function statuses(){const rows=[[lesson1?'Hör-/Satzübung':L.quiz,passed()],[L.speak,p.speakingDone===true],[L.write,p.writingDone===true]];if(hasMastery)rows.push([lesson1?'Lektions-Check':'Abschlusstest',masteryPassed()]);return `<div class="lesson-part-status" aria-label="${esc(L.apply)}">${rows.map(([label,done])=>`<span class="pill ${done?'green':'gray'}">${done?'✓':'○'} ${esc(label)}</span>`).join('')}</div>`;}
    function audioTargets(){return [...new Set((l.phrases||[]).map(x=>x?.[0]).filter(Boolean))];}
    function heardCount(){const heard=new Set(p.heardPhrases);return audioTargets().filter(x=>heard.has(x)).length;}
    function taskPrompt(text,kind){
      let html=esc(text);
      if(lesson1){
        const highlights=kind==='speak'?['Stelle dich in drei Sätzen vor','Fragen nach Name und Wohnort']:['Name, Wohnort und eine Sprache','drei einfachen Sätzen'];
        for(const part of highlights)html=html.replace(esc(part),`<strong>${esc(part)}</strong>`);
      }
      return `<span class="lesson-task-label">Aufgabe:</span> ${html}`;
    }
    function dialogueHelp(){
      const raw=String(opts.dialogueHtml||'');
      if(!raw.trim())return '';
      const body=raw
        .replace(/<summary>[\s\S]*?<\/summary>/,'')
        .replace(/<details[^>]*>/g,'')
        .replace(/<\/details>/g,'')
        .trim();
      if(!body)return '';
      return `<button class="soft-btn lesson-help-toggle" id="speechHelpBtn" aria-expanded="false" aria-controls="speechHelp">💡 ${esc(L.dialogueHelp)}</button><div class="lesson-writing-help lesson-help-content" id="speechHelp" hidden>${body}</div>`;
    }
    function renderExtras(){
      if(view.querySelector('.hard-entry')||!window.FR_A1_HARD_MODE)return;
      FR_A1_HARD_MODE.renderEntry({lesson:l,view,state,onStart:()=>goStep('hard'),onQuiz:()=>{remember('exercise');FR_A1_HARD_MODE.openQuiz({lesson:l,view,state,save,onBack:()=>goStep('check')});}});
      // Order below the lesson check: Hard Mode, tower, then the back button.
      const footer=view.querySelector(':scope > .lesson-step-footer');if(footer)view.append(footer);
    }
    function drawHardMode(){
      if(!opts.renderHardMode)return goStep('check');
      remember('exercise');window.A1Voice?.cancel();
      const arcade=startArcade;startArcade=false;
      opts.renderHardMode({onBack:()=>goStep('check'),arcade});
    }
    function drawMastery(){
      window.A1BugReports?.setContext({lessonId:l.id,step:'check',grammarIndex:activeStep==='grammar'?grammarIndex:null});
      if(!hasMastery)return;
      window.A1Voice?.cancel();remember('exercise');
      opts.renderMastery({onBack:()=>goStep('check'),onResult:()=>{remember();renderExtras();wireStepNav();}});
    }
    function refresh(){
      document.getElementById('lessonPartStatus').innerHTML=statuses();
      refreshSteps();
      const next=document.getElementById('nextLesson');next.disabled=!complete();
      const masteryBtn=document.getElementById('startMasteryFromApplication');if(masteryBtn)masteryBtn.disabled=!checkReady();
      document.getElementById('lessonCompletion').textContent=complete()?L.complete:optionalTitle;
      document.getElementById('continueWriting').hidden=true;
      const oralGood=document.getElementById('oralGood');
      if(p.speakingDone)oralGood.textContent='Weiter zur Schreibaufgabe →';
      for(const [id,done] of [['oralStatus',p.speakingDone],['writingStatus',p.writingDone]]){
        const e=document.getElementById(id);e.textContent=done===true?'✓ '+L.done:L.open;e.className='pill '+(done===true?'green':'gray');
      }
    }
    function drawOverview(){
      remember();
      window.A1BugReports?.setContext({lessonId:l.id,step:activeStep,grammarIndex:activeStep==='grammar'?grammarIndex:null});
      audioLayoutObserver?.disconnect();
      window.A1Voice?.cancel();
      if(p.heardPhrases.some(v=>typeof v!=='string')){p.heardPhrases=p.heardPhrases.filter(v=>typeof v==='string');save();}
      const heardSet=new Set(p.heardPhrases);
      const corePhrases=`<section class="lesson-core-phrases"><div class="between"><h3>${esc(L.audioExamples)}</h3><small class="lesson-audio-page">${heardCount()} / ${l.phrases.length} gehört</small></div><div class="lesson-audio-rows" id="lessonAudioRows">${l.phrases.map(([target,native],i)=>{return `<div class="phrase-row lesson-core-phrase ${heardSet.has(target)?'is-heard':''}" data-core-row="${i}"><div><strong>${esc(target)}</strong><small>${esc(native)}</small></div>${opts.speakBtn(target).replace('<button ',`<button data-core-phrase-index="${i}" `)}</div>`;}).join('')}</div>${audioPageCount>1?`<div class="lesson-audio-pager"><button type="button" class="primary-btn lesson-audio-switch" id="switchAudioPage" aria-controls="lessonAudioRows"></button></div>`:''}</section>`;
      let body='';
      if(activeStep==='listen')body=`${opts.goalsHtml||opts.introHtml||''}<section class="card lesson-step-content">${corePhrases}${window.A1LessonFoundations?.render('fr',l.id)||''}${window.A1LessonFoundations?.preparationHtml('fr',l.id,'listen')||''}<div class="lesson-listening-practice">${p.quizDone?`<p class="muted">Bestwert: ${best()} %</p>`:''}${!p.quizDone?'<small class="exercise-entry-hint">10 kurze Fragen</small>':''}<button class="primary-btn exercise-start-btn ${p.quizDone?'is-completed':''}" id="startQuiz">${p.quizDone?`<span class="exercise-completed-mark" aria-hidden="true">✓</span><span class="exercise-entry-copy"><span>10 Aufgaben abgeschlossen</span><small>Übung wiederholen ↻</small></span>`:p.session?'Vokabel-Check fortsetzen':'Vokabel-Check starten'}</button></div>${window.A1LessonFoundations?.vocabularyHtml('fr',l.id,l.phrases)||''}</section>`;
      if(activeStep==='grammar')body=`<section class="card lesson-step-content"><div class="lesson-grammar-position"><nav class="lesson-grammar-progress" aria-label="Fortschritt der Vertiefung">${grammarPages.map((page,i)=>`<button type="button" class="lesson-grammar-segment ${i===grammarIndex?'active':''} ${grammarTopicDone(i)?'done':''}" data-grammar-progress="${i}" aria-controls="lessonGrammarPage" aria-label="${esc(page.title)}${grammarTopicDone(i)?' · erledigt':''}${i===grammarIndex?' · aktuell':''}" ${i===grammarIndex?'aria-current="step"':''}><span class="lesson-topic-number" aria-hidden="true">${grammarTopicDone(i)?'✓':''}</span></button>`).join('')}</nav><small aria-label="Thema ${grammarIndex+1} von ${grammarPages.length}">${grammarIndex+1} / ${grammarPages.length}</small></div><div id="lessonGrammarPage">${window.A1LessonFoundations?.enhance('fr',l.id,grammarPages[grammarIndex].title,grammarPages[grammarIndex].html,grammarIndex)||grammarPages[grammarIndex].html}</div></section>`;
      if(activeStep==='grammar-check')body=`<section class="card lesson-step-content"><h3>Abschluss-Test</h3><p class="muted">12 gemischte Fragen aus être, habiter/parler, venir und s’appeler.</p>${FR_A1_LESSON1.grammarCheckTried(state)?`<p class="muted">Bestwert: ${FR_A1_LESSON1.grammarCheckBest(state)} %</p>`:''}<button class="primary-btn exercise-start-btn ${FR_A1_LESSON1.grammarCheckTried(state)?'is-completed':''}" id="startGrammarCheck">${FR_A1_LESSON1.grammarCheckTried(state)?'Abschluss-Test wiederholen':'12 Fragen starten'}</button></section>`;
      if(activeStep==='check')body=`<section class="card lesson-step-content">${opts.masteryHtml||''}${window.A1RecapSheet?.checkButtonHtml?.(l.id)||''}<button class="primary-btn lesson-finale-btn ${masteryAttempted()?'is-completed':''}" id="startMasteryOverview" ${!checkReady()?'disabled':''}>${masteryAttempted()?'Lektions-Check wiederholen':'Lektions-Check starten'}</button>${!checkReady()?`<p class="muted">Bearbeite zuerst die Lektionsübungen und das Hörverstehen, um den Lektionscheck zu starten.</p>`:''}${complete()?`<div class="spacer"></div><button class="secondary-btn" id="nextLessonFromCheck">${esc(l.id<opts.lessonCount?L.next:L.all)}</button>`:''}</section>`;
      if(activeStep==='comprehension')body=`${window.A1LessonFoundations?.preparationHtml('fr',l.id,'comprehension')||''}<div id="lessonComprehension"></div>`;
      view.innerHTML=`${stepHead()}${body}${stepFooter()}`;
      if(activeStep==='check')renderExtras();
      wireStepFooter();
      if(activeStep==='listen'){
        const updateAudioPage=()=>{
          view.querySelectorAll('[data-core-row]').forEach(row=>row.hidden=audioPageFor(Number(row.dataset.coreRow))!==audioPage);
          const button=document.getElementById('switchAudioPage');
          if(button){
            const returning=audioPage===audioPageCount-1;
            const destination=returning?0:audioPage+1;
            const label=opts.uiLang==='en'?`Audio examples · page ${destination+1}`:`Hörbeispiele · Seite ${destination+1}`;
            button.textContent=returning?`← ${label}`:`${label} →`;
          }
        };
        document.getElementById('switchAudioPage')?.addEventListener('click',()=>{
          window.A1Voice?.cancel();
          audioPage=audioPage===audioPageCount-1?0:audioPage+1;
          updateAudioPage();remember();
        });
        const audioRows=view.querySelector('.lesson-audio-rows');
        let audioWidth=0;
        const reserveAudioSpace=()=>{
          const rows=[...audioRows.querySelectorAll('[data-core-row]')];
          rows.forEach(row=>row.hidden=false);
          const heights=[];
          rows.forEach((row,i)=>{const page=audioPageFor(i);heights[page]=(heights[page]||0)+row.getBoundingClientRect().height;});
          audioRows.style.minHeight=`${Math.ceil(Math.max(0,...heights))}px`;
          updateAudioPage();
        };
        reserveAudioSpace();
        audioLayoutObserver=new ResizeObserver(()=>{
          if(!audioRows.isConnected){audioLayoutObserver?.disconnect();return;}
          const width=audioRows.getBoundingClientRect().width;
          if(width!==audioWidth){audioWidth=width;reserveAudioSpace();}
        });
        audioLayoutObserver.observe(audioRows);
      }
      document.getElementById('startQuiz')?.addEventListener('click',()=>{if(p.quizDone)delete p.session;drawQuiz();});
      document.getElementById('startMasteryOverview')?.addEventListener('click',drawMastery);
      window.A1RecapSheet?.wireCheck?.(view,()=>goStep('check'));
      document.getElementById('nextLessonFromCheck')?.addEventListener('click',()=>l.id<opts.lessonCount?opts.renderLesson(l.id+1):opts.renderLearn());
      document.getElementById('startGrammarCheck')?.addEventListener('click',drawGrammarCheck);
      if(lesson1&&activeStep==='grammar')FR_A1_LESSON1.decorate({root:view,state,save:(done)=>save(done),speak:opts.speak,onUpdate:refreshSteps});
      if(!lesson1&&activeStep==='grammar')FR_A1_DEEPENING.decorate({root:view,lesson:l,grammarHtml:opts.grammarHtml,state,save:(done)=>save(done),speak:opts.speak,onUpdate:refreshSteps});
      expandContent(view);
      if(activeStep==='comprehension')window.A1Comprehension.render({root:view.querySelector('#lessonComprehension'),data:window.A1_COMPREHENSION_CONTENT[l.id],work:p,lessonId:l.id,targetLang:opts.targetLang,uiLang:opts.uiLang,save:(completed)=>{if(!p.comprehension?.graded&&p.comprehension)delete p.comprehension.reviewRecorded;window.FR_A1_REVIEW?.captureListening(state,l.id,window.A1_COMPREHENSION_CONTENT[l.id],p.comprehension);save(completed);},onUpdate:refreshSteps,onContinue:()=>goStep('check')});
      opts.wireSpeakButtons();window.A1Pronunciation?.wire(view);
      view.querySelectorAll('[data-core-phrase-index]').forEach(btn=>btn.addEventListener('click',()=>{
        const i=Number(btn.dataset.corePhraseIndex),phraseKey=l.phrases[i]?.[0];if(!phraseKey)return;
        if(!p.heardPhrases.includes(phraseKey)){p.heardPhrases.push(phraseKey);save();refreshSteps();const counter=view.querySelector('.lesson-audio-page');if(counter)counter.textContent=`${heardCount()} / ${l.phrases.length} gehört`;}
        view.querySelector(`.lesson-core-phrase[data-core-row="${i}"]`)?.classList.add('is-heard');
      }));
      if(opts.targetLang==='fr')window.FR_A1_GUIDED_AUDIO?.mount({
        view,lesson:l,content:c,grammarIndex,showPage:page=>{activeStep=page.step;if(page.index!==undefined)grammarIndex=page.index;drawOverview();},goalsHtml:opts.goalsHtml,dialogueHtml:opts.dialogueHtml,
        introHtml:(window.A1LessonFoundations?.render('fr',l.id)||'')+(window.A1LessonFoundations?.preparationHtml('fr',l.id,'listen')||''),
        finaleHtml:(window.A1LessonFoundations?.preparationHtml('fr',l.id,'hard')||'')+(window.A1LessonFoundations?.hardInstructionsHtml('fr',window.FR_A1_HARD_CONTENT?.[l.id]||{listening:[]})||''),
        grammarPages:grammarPages.map((page,i)=>({title:page.title,html:window.A1LessonFoundations?.enhance('fr',l.id,page.title,page.html,i)||page.html})),
        step:activeStep,title:activeStep==='grammar'?`Vertiefung. ${grammarPages[grammarIndex].title}`:steps.find(([key])=>key===activeStep)?.[1],
        root:view.querySelector(activeStep==='grammar'?'#lessonGrammarPage':'.lesson-step-content'),goals:view.querySelector('.lesson-goals'),masteryCount:opts.masteryCount,
        onPhraseStart:index=>{const page=audioPageFor(index);if(page!==audioPage){audioPage=page;view.querySelectorAll('[data-core-row]').forEach(row=>row.hidden=audioPageFor(Number(row.dataset.coreRow))!==page);const button=document.getElementById('switchAudioPage');if(button)button.textContent=page===audioPageCount-1?'← Hörbeispiele · Seite 1':`Hörbeispiele · Seite ${page+2} →`; }},
        onPhraseEnd:index=>{const phrase=l.phrases[index][0];if(!p.heardPhrases.includes(phrase)){p.heardPhrases.push(phrase);save();refreshSteps();}view.querySelector(`[data-core-row="${index}"]`)?.classList.add('is-heard');const counter=view.querySelector('.lesson-audio-page');if(counter)counter.textContent=`${heardCount()} / ${l.phrases.length} gehört`;}
      });
      window.scrollTo({top:0,behavior:'instant'});
    }
    function drawQuiz(){
      remember('exercise');
      window.A1BugReports?.setContext({lessonId:l.id,step:'listen-exercise',grammarIndex:activeStep==='grammar'?grammarIndex:null});
      window.A1Voice?.cancel();
      A1ExerciseEngine.run({answerAudioAfterResponse:true,lesson:l,view,exercises:A1ExerciseEngine.makeAuthored(l),progress:p,finishLabel:'Weiter zur Vertiefung',selectionOnly:true,exerciseVersion:97,saveProgress:()=>{window.FR_A1_REVIEW?.captureSession(state,l.id,p.session);save();},targetLang:opts.targetLang,uiLang:opts.uiLang,playAudio:t=>opts.speak(t,true),playFeedbackAudio:opts.playFeedbackAudio,onBack:()=>goStep('listen'),onFinish:(score,total)=>{
        const pct=total?Math.round(score/total*100):0;
        state.lessonQuizBest[l.id]=Math.max(best(),pct);p.quizDone=true;p.quizLast=pct;
        save(true);goStep('grammar');
      }});
    }
    function drawApplication(){
      remember();
      window.A1BugReports?.setContext({lessonId:l.id,step:activeStep,grammarIndex:activeStep==='grammar'?grammarIndex:null});
      window.A1Voice?.cancel();audioLayoutObserver?.disconnect();comparedText=null;
      const miniForm=opts.targetLang==='fr'&&l.id===3;
      const formFields=[['name','Nom','text'],['firstName','Prénom','text'],['age','Âge','text'],['phone','Téléphone','tel'],['email','E-mail','email']];
      const formHtml=miniForm?`<div class="lesson-mini-form">${formFields.map(([key,label,type])=>`<label for="lessonField-${key}">${label}<input class="text-input" id="lessonField-${key}" data-writing-field="${key}" type="${type}" ${key==='age'?'inputmode="numeric"':''} maxlength="160" value="${esc(p.writingFields?.[key]||'')}" autocomplete="off"></label>`).join('')}</div>`:'';
      const appHead=stepHead()+`<div id="lessonPartStatus" hidden>${statuses()}</div>`;
      view.innerHTML=`${appHead}
        <section class="card lesson-flow" id="lessonSpeaking"><div class="between"><h3>🎤 ${esc(L.speak)}</h3><span id="oralStatus"></span></div><p class="lesson-task-prompt">${taskPrompt(c.transfer.speaking,'speak')}</p>${opts.recorderHtml(recId)}${dialogueHelp()}<button class="soft-btn exercise-start-btn" id="showSpeakingModel">Laut beantwortet · Beispiel vergleichen</button><div id="speakingModel" ${p.speakingDone?'':'hidden'}><div class="solution"><strong>${esc(opts.fullModel?L.example:L.blocks)}:</strong><p>${esc(model).replace(/\n/g,'<br>')}</p></div><button class="soft-btn" data-speak="${encodeURIComponent(model)}">🔊 ${esc(L.listen)}</button><p class="muted">Prüfe mit dem Beispiel, ob deine Antwort die Aufgabe erfüllt.</p><div class="button-row"><button class="secondary-btn" id="oralAgain">${esc(L.again)}</button><button class="primary-btn" id="oralGood" ${p.speakingDone?'':'disabled'}>✓ Geprüft · Sprechaufgabe abschließen</button></div><div id="oralFeedback" role="status"></div></div><button class="secondary-btn" id="continueWriting" hidden>${esc(L.writeNext)}</button></section>
        <section class="card lesson-flow" id="lessonWritingSection"><div class="between"><h3>✍️ ${esc(L.write)}</h3><span id="writingStatus"></span></div><label class="lesson-task-prompt" for="${miniForm?'lessonField-name':'lessonWriting'}">${taskPrompt(c.transfer.writing,'write')}</label>${opts.targetLang==='fr'&&l.id===2?`<p class="muted">${esc(L.dictateTip)}</p><button class="soft-btn" data-pron-spell="${esc(writingModel.toUpperCase())}" data-pron-lang="fr">🔊 ${esc(L.dictate)}</button>`:''}${Array.isArray(opts.writingHints)&&opts.writingHints.length?`<button class="soft-btn lesson-help-toggle" id="writingHelpBtn" aria-expanded="false" aria-controls="writingHelp">💡 ${esc(L.writeHelp)}</button><div class="lesson-writing-help lesson-help-content" id="writingHelp" hidden><p class="muted">${esc(opts.writingHelpText||L.writeHelpText)}</p>${opts.writingHints.map(h=>{const target=Array.isArray(h)?h[0]:h,native=Array.isArray(h)?h[1]:'';return `<div class="phrase-row"><div><strong>${esc(target)}</strong>${native?`<small>${esc(native)}</small>`:''}</div></div>`;}).join('')}</div>`:''}${formHtml}<textarea ${miniForm?'hidden':''} class="text-area lesson-writing" id="lessonWriting" placeholder="${esc(opts.placeholder||L.placeholder)}">${esc(p.writingDraft||'')}</textarea>${A1ExerciseEngine.charBar(opts.targetLang,opts.uiLang)}<p class="muted" id="writingCount"></p><button class="soft-btn" id="showWritingModel">${esc(L.compare)}</button><div id="writingModel" role="status"></div></section>
        <section class="card lesson-flow-finish"><div id="lessonCompletion" class="lesson-completion" role="status"></div>${hasMastery?`<button class="primary-btn" id="startMasteryFromApplication" ${lesson1?'':'disabled'}>🏁 ${lesson1?'Lektions-Check':'Abschlusstest starten'} · ${opts.masteryCount||''} Fragen</button><div class="spacer"></div>`:''}<div class="button-row"><button class="secondary-btn" id="repeatQuiz">${esc(lesson1?'10 Hör-/Satzübungen wiederholen':L.quizAgain)}</button><button class="primary-btn" id="nextLesson" disabled>${esc(l.id<opts.lessonCount?L.next:L.all)}</button></div></section>`;
      document.getElementById('lessonSpeaking').hidden=activeStep!=='speak';
      document.getElementById('lessonWritingSection').hidden=activeStep!=='write';
      view.querySelector('.lesson-flow-finish').hidden=true;
      view.insertAdjacentHTML('beforeend',stepFooter());wireStepFooter();
      document.getElementById('repeatQuiz').onclick=drawQuiz;
      if(hasMastery)document.getElementById('startMasteryFromApplication').onclick=drawMastery;
      document.getElementById('nextLesson').onclick=()=>{if(complete())l.id<opts.lessonCount?opts.renderLesson(l.id+1):opts.renderLearn();};
      const show=document.getElementById('showSpeakingModel'),oral=document.getElementById('speakingModel'),good=document.getElementById('oralGood');
      const reveal=()=>{p.speakingAttempted=true;oral.hidden=false;good.disabled=false;save();};
      show.onclick=reveal;
      good.onclick=()=>{if(p.speakingDone){goStep('write');return;}if(!p.speakingAttempted)return;p.speakingDone=true;save(true);document.getElementById('oralFeedback').textContent=L.saved;refresh();};
      document.getElementById('oralAgain').onclick=()=>{oral.hidden=true;good.disabled=true;document.getElementById('oralFeedback').textContent='';show.focus();};
      document.getElementById('continueWriting').onclick=()=>goStep('write');
      A1Learning.wireRecorder(recId,()=>{reveal();save(true);},{unavailable:L.unavailable,denied:L.denied,recording:L.recording,done:L.recorded,empty:L.empty});
      const input=document.getElementById('lessonWriting'),writing=document.getElementById('writingModel');
      const writingHelpBtn=document.getElementById('writingHelpBtn'),writingHelp=document.getElementById('writingHelp');
      if(writingHelpBtn&&writingHelp)writingHelpBtn.onclick=()=>{writingHelp.hidden=!writingHelp.hidden;writingHelpBtn.setAttribute('aria-expanded',String(!writingHelp.hidden));};
      const speechHelpBtn=document.getElementById('speechHelpBtn'),speechHelp=document.getElementById('speechHelp');
      if(speechHelpBtn&&speechHelp)speechHelpBtn.onclick=()=>{speechHelp.hidden=!speechHelp.hidden;speechHelpBtn.setAttribute('aria-expanded',String(!speechHelp.hidden));};
      const fields=[...view.querySelectorAll('[data-writing-field]')];
      const chars=document.getElementById('lessonWritingSection').querySelector('.mixed-char-wrap');
      if(miniForm)chars.hidden=true;
      const lockFields=locked=>fields.forEach(field=>field.readOnly=locked);
      function count(){if(miniForm){document.getElementById('writingCount').textContent=`${fields.filter(f=>f.value.trim()).length} / ${fields.length} Felder`;return;}document.getElementById('writingCount').textContent=`${A1Learning.countWords(input.value)} · ${L.min}: ${minWords}`;}
      input.oninput=()=>{p.writingDraft=input.value.slice(0,12000);if(comparedText!==input.value.trim()){writing.replaceChildren();comparedText=null;}count();save();};
      if(miniForm){
        fields.forEach(field=>field.oninput=()=>{p.writingFields=Object.fromEntries(fields.map(f=>[f.dataset.writingField,f.value]));input.value=formFields.map(([key,label])=>`${label} : ${p.writingFields[key]||''}`).join('\n');input.oninput();});
        if(fields.some(f=>f.value))input.value=formFields.map(([key,label])=>`${label} : ${p.writingFields[key]||''}`).join('\n');
      }
      A1ExerciseEngine.wireChars(input,opts.targetLang,document.getElementById('lessonWritingSection'));
      document.getElementById('showWritingModel').onclick=()=>{
        const text=input.value.trim();
        if(miniForm&&fields.some(f=>!f.value.trim())){writing.innerHTML='<p class="feedback bad">Fülle bitte alle Felder aus.</p>';return;}
        if(!miniForm&&A1Learning.countWords(text)<minWords){writing.innerHTML=`<p class="feedback bad">${esc(L.short)} (${minWords})</p>`;return;}
        input.readOnly=true;lockFields(true);document.getElementById('lessonWritingSection').querySelector('.mixed-char-wrap').hidden=true;
        comparedText=text;p.writingDraft=input.value.slice(0,12000);save();
        writing.innerHTML=`<div class="solution"><strong>${esc(L.answer)}:</strong><p data-i18n-ignore>${esc(text).replace(/\n/g,'<br>')}</p></div><div class="solution"><strong>${esc(opts.fullModel?L.example:L.blocks)}:</strong><p>${esc(writingModel).replace(/\n/g,'<br>')}</p></div><p class="muted">Prüfe, ob du alle Punkte bearbeitet und deine Antwort mit dem Beispiel verglichen hast.</p><button class="secondary-btn" id="editWriting">Antwort bearbeiten</button><button class="primary-btn" id="writingGood">✓ Geprüft · Schreibaufgabe abschließen</button><div id="writingSelfFeedback"></div>`;
        document.getElementById('editWriting').onclick=()=>{input.readOnly=false;lockFields(false);document.getElementById('lessonWritingSection').querySelector('.mixed-char-wrap').hidden=miniForm;writing.replaceChildren();comparedText=null;(miniForm?fields[0]:input).focus();};
        const btn=document.getElementById('writingGood');
        btn.onclick=()=>{if(comparedText!==input.value.trim())return;p.writingDone=true;p.writingAnswer=text.slice(0,12000);save(true);document.getElementById('writingSelfFeedback').textContent=L.saved;refresh();};
      };
      opts.wireSpeakButtons();window.A1Pronunciation?.wire(view);count();refresh();
      window.scrollTo({top:0,behavior:'instant'});
    }
    // A shortcut from the course overview names the step to open (e.g. Finale or Arcade).
    const shortcut=opts.startAt&&typeof opts.startAt==='object'?opts.startAt:null;
    let startArcade=!!shortcut?.arcade;
    const position=shortcut?{...shortcut}:opts.resume?resumePosition(l,state):{step:'listen'};
    activeStep=steps.some(([id])=>id===position.step)||['speak','write','hard'].includes(position.step)?position.step:'listen';
    grammarIndex=Number.isInteger(position.grammarIndex)?Math.max(0,Math.min(grammarPages.length-1,position.grammarIndex)):0;
    audioPage=Number.isInteger(position.audioPage)?Math.max(0,Math.min(audioPageCount-1,position.audioPage)):0;
    if(position.nextIncomplete&&activeStep==='grammar'){
      const first=grammarPages.findIndex((_,i)=>!grammarTopicDone(i));
      if(first>=0)grammarIndex=first;
      else activeStep=lesson1&&!FR_A1_LESSON1.grammarCheckTried(state)?'grammar-check':'comprehension';
    }
    if(activeStep==='hard')drawHardMode();
    else if(activeStep==='listen'&&position.mode==='exercise')drawQuiz();
    else if(activeStep==='check'&&position.mode==='exercise'){
      drawMastery();if(state.lessonCheckProgress?.[l.id]?.session)view.querySelector('#masteryStart')?.click();
    }else if(activeStep==='grammar-check'&&position.mode==='exercise'){
      drawGrammarCheck();if(state.lessonGrammarCheckProgress?.[1]?.session)view.querySelector('#l1GrammarStart')?.click();
    }else if(activeStep==='speak'||activeStep==='write')drawApplication();
    else{
      drawOverview();
      if(opts.resume&&activeStep==='grammar'){
        const key=grammarPages[grammarIndex]?.practiceKey,l1key=grammarPracticeKey(grammarIndex);
        if(key&&p.deepening?.[key]?.session)view.querySelector('.deepening-start')?.onclick?.({resume:true});
        if(l1key&&state.lessonGrammarPractice?.[1]?.[l1key]?.session)view.querySelector('.lesson1-drill-start')?.onclick?.({resume:true});
      }
    }
  }
  window.A1LessonFlow={render,listProgress,resumePosition,continuation};
})();



