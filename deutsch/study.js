/* Lesson preparation and task pools share authored German/French examples. */
(() => {
  'use strict';
  const content=window.DE_A1_STUDY_CONTENT;
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const shuffle=a=>{const out=[...a];for(let i=out.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]];}return out;};
  const plain=s=>s.replace(/\|/g,'');
  function ruleHtml(text){return text.split(/(\*\*[^*]+\*\*)/).map(p=>p.startsWith('**')?`<strong>${esc(p.slice(2,-2))}</strong>`:esc(p)).join('');}
  const row=(pair,speakBtn)=>`<div class="phrase-row"><div><strong>${esc(plain(pair[0]))}</strong><small>${esc(pair[1])}</small></div>${speakBtn(plain(pair[0]))}</div>`;
  // Authored selections keep grammatical contrasts. Unselected sentences may only
  // disappear here when the identical audio remains in the opening listening tab.
  function studyExamples(lesson,unit){
    const examples=[...unit.rows,...(unit.extra||[])],selected=new Set(unit.exampleIndices||examples.map((_,i)=>i));
    const listening=new Set(lesson.phrases.map(p=>p[0]));
    return examples.filter((pair,i)=>selected.has(i)||!listening.has(plain(pair[0])));
  }
  function responsiveTables(root){
    for(const table of root.querySelectorAll('.grammar-table:not(.study-pronoun-table)')){
      const headers=[...table.querySelectorAll('thead th')];
      headers.forEach(th=>{
        th.scope='col';
        if(th.textContent==='Personne'){th.textContent='Pers.';th.setAttribute('abbr','Personne');th.title='Personne';}
      });
      // One horizontal paradigm becomes six real pronoun/form rows, with its
      // existing audio controls and text preserved (also easier for screen readers).
      const rows=[...table.querySelectorAll('tbody tr')];
      if(headers.length===6&&rows.length===1){
        const body=table.tBodies[0],cells=[...rows[0].cells];body.replaceChildren();
        headers.forEach((th,i)=>{const tr=document.createElement('tr');th.scope='row';tr.append(th,cells[i]);body.append(tr);});
        table.tHead.remove();table.classList.add('study-conjugation');
      }else if(headers.length>2){
        table.classList.add('study-matrix');
        for(const tr of rows){
          [...tr.cells].forEach((cell,i)=>{
            if(i===0){const th=document.createElement('th');th.scope='row';th.innerHTML=cell.innerHTML;cell.replaceWith(th);}
          });
        }
      }
    }
  }
  // One topic = one calm page, like the French course: rule, table, examples, a short "Bon à savoir"
  // with the notes, the exercise words, then one practice block. Nothing is folded or boxed twice.
  function compactPage(root,lessonId=0,listening=[]){
    const practice=root.querySelector(':scope>.lesson-grammar-practice');
    for(const section of root.querySelectorAll('section.lesson-vocabulary-preparation,details.lesson-vocabulary-preparation')){
      const words=new Map();
      for(const row of section.querySelectorAll('dl>div')){
        const target=row.querySelector('dt')?.textContent.normalize('NFC').trim(),meaning=row.querySelector('dd');
        if(!target||!meaning)continue;
        const previous=words.get(target);
        if(previous){
          const meanings=previous.textContent.split(' ; ');
          if(!meanings.includes(meaning.textContent))previous.textContent+=' ; '+meaning.textContent;
          row.remove();
        }else words.set(target,meaning);
      }
      section.querySelector(':scope>summary,:scope>h4')?.remove();
      section.querySelectorAll(':scope>p').forEach(p=>p.remove());
      // Extra words are a reference, not the lesson itself: folded by default so the
      // page stays calm; the summary shows how many words are inside.
      const block=foldBlock(section,'Mots utiles',section.querySelectorAll('dl>div').length);
      // The words stay right above the exercises that use them.
      if(practice)practice.before(block);
    }
    withoutListeningRepeats(root,listening);
    // A topic whose examples are all in its word series (weekdays, months) keeps no empty list, and the
    // wrapper left behind by the moved word list adds no extra gap to the rule card.
    const leftover=el=>el.matches('.deepening-examples')||!el.attributes.length&&!el.textContent.trim();
    root.querySelectorAll('.deepening-examples,.grammar-detail-body div:not([class])').forEach(el=>{if(!el.children.length&&leftover(el))el.remove();});
    // The leftover reference list repeats writing hints; the page ends with its practice.
    root.querySelectorAll('.deepening-reference').forEach(el=>el.remove());
    // A single-rule topic gets the same titled card as the sub-topics of lesson 1, so every
    // page reads as: rule card(s) → "Bon à savoir" card → words → practice.
    for(const body of root.querySelectorAll('.grammar-detail-body')){
      if(body.querySelector(':scope>.grammar-subtopic'))continue;
      const parts=[...body.children].filter(el=>!el.matches('.lesson-foundations'));
      if(!parts.length)continue;
      const card=document.createElement('section');card.className='grammar-subtopic deepening-rule-card';
      card.innerHTML='<h4 class="grammar-subtopic-title">La règle</h4>';
      parts[0].before(card);card.append(...parts);
    }
    for(const notes of root.querySelectorAll('.lesson-foundations')){
      if(!notes.querySelector('.lesson-foundation-rule')||notes.querySelector(':scope>.deepening-notes-title'))continue;
      notes.classList.add('deepening-notes');
      notes.insertAdjacentHTML('afterbegin','<h4 class="deepening-notes-title">Bon à savoir</h4>');
    }
  }
  // The word list as a closed fold-out (same classes and attributes).
  function foldBlock(node,title,count){
    const details=document.createElement('details');
    for(const {name,value} of node.attributes)details.setAttribute(name,value);
    details.classList.add('deepening-block','deepening-words');
    const summary=document.createElement('summary');summary.textContent=count?`${title} (${count})`:title;
    details.append(summary,...node.childNodes);node.replaceWith(details);return details;
  }
  // A titled, always open block in place of a fold-out (same classes and attributes).
  function openBlock(node,title){
    const section=document.createElement('section');
    for(const {name,value} of node.attributes)section.setAttribute(name,value);
    section.classList.add('deepening-block');
    const heading=document.createElement('h4');heading.textContent=title;
    section.append(heading,...node.childNodes);node.replaceWith(section);return section;
  }
  // "Écouter & comprendre" already plays these sentences with their translation. The deepening
  // shows new examples; a rule without table keeps two of them so it is never left without any.
  function withoutListeningRepeats(root,listening){
    const heard=new Set(listening.map(p=>norm(Array.isArray(p)?p[0]:p)));if(!heard.size)return;
    const text=row=>norm(row.querySelector('strong')?.textContent||'');
    for(const list of root.querySelectorAll('.deepening-examples,.deepening-background,.lesson-foundation-examples')){
      const rows=[...list.querySelectorAll(':scope>.phrase-row,:scope>.lesson-foundation-example')];if(!rows.length)continue;
      const repeats=rows.filter(row=>heard.has(text(row)));if(!repeats.length)continue;
      const reference=list.matches('.deepening-background');
      // On a joined page each card counts for itself: a table in another card does not replace this card's examples.
      const body=list.closest('.grammar-subtopic,.grammar-detail-body,.lesson-foundation-rule');
      const support=body&&!reference?body.querySelectorAll('.grammar-table,.deepening-vocabulary').length:0;
      const keep=reference||support?0:Math.max(0,Math.min(2,rows.length)-(rows.length-repeats.length));
      repeats.slice(keep).forEach(row=>row.remove());
      if(!list.children.length&&!reference)list.remove();
    }
  }
  const norm=s=>String(s||'').normalize('NFC').replace(/\s+/g,' ').trim();
  // Alternatives change one taught detail, not the entire topic of the sentence.
  const contrastGroups=[
    [['heute','aujourd’hui'],['morgen','demain'],['übermorgen','après-demain']],
    [['Montag','lundi'],['Dienstag','mardi'],['Mittwoch','mercredi'],['Donnerstag','jeudi'],['Freitag','vendredi'],['Samstag','samedi'],['Sonntag','dimanche']],
    [['Januar','janvier'],['April','avril'],['Juli','juillet'],['Oktober','octobre']],
    [['achtzehn','dix-huit'],['neunzehn','dix-neuf'],['zwanzig','vingt'],['einundzwanzig','vingt et un']],
    [['acht','huit'],['neun','neuf'],['zehn','dix'],['elf','onze']],
    [['zwei','deux'],['drei','trois'],['vier','quatre']],
    [['sechshundert','six cents'],['fünfhundert','cinq cents'],['siebenhundert','sept cents']],
    [['ersten','premier'],['zweiten','deuxième'],['dritten','troisième']],
    [['am Vormittag','le matin'],['am Nachmittag','l’après-midi'],['am Abend','le soir']],
    [['geschlossen','fermé'],['geöffnet','ouvert']],
    [['einen Kuchen','un gâteau'],['einen Salat','une salade'],['Brot','du pain']],
    [['den Stift','le stylo'],['das Buch','le livre'],['die Tasche','le sac'],['das Glas','le verre']],
    [['eine Briefmarke','un timbre'],['ein Formular','un formulaire'],['einen Umschlag','une enveloppe'],['einen Ausweis','une pièce d’identité']]
  ];
  const words=text=>new Set(plain(text).toLowerCase().match(/[\p{L}\p{N}]+/gu)||[]);
  function contrastPairs(unit,pair){
    const [de,fr]=pair,authored=unit.contrasts?.[de];if(authored)return authored;
    const alternatives=[];
    const replaceWord=(text,word,replacement)=>text.replace(new RegExp('(?<![\\p{L}])'+word+'(?![\\p{L}])','u'),replacement);
    for(const group of contrastGroups)for(const source of group){
      if(source[0]==='ersten'&&!de.includes('Stock'))continue;
      if(!de.includes(source[0])||!fr.includes(source[1]))continue;
      for(const target of group){
        if(target===source)continue;
        const candidate=[replaceWord(de,source[0],target[0]),replaceWord(fr,source[1],target[1])];
        if(candidate[0]!==de&&candidate[1]!==fr)alternatives.push(candidate);
      }
    }
    const key=words(de),neighbours=[...unit.rows,...(unit.extra||[])].map(([a,b])=>[plain(a),b]).filter(p=>p[0]!==de&&p[1]!==fr)
      .map(p=>({pair:p,score:[...words(p[0])].filter(w=>key.has(w)).length})).sort((a,b)=>b.score-a.score).map(p=>p.pair);
    return [...alternatives,...neighbours].filter((p,i,a)=>a.findIndex(q=>q[0]===p[0]||q[1]===p[1])===i).slice(0,2);
  }
  function recognition(unit,pair,{listening=false,application=false}={}){
    const [de,fr]=pair,wrong=contrastPairs(unit,pair).map(p=>p[1]);
    const o=shuffle([fr,...wrong]);
    return {type:listening?'listening':'choice',q:listening?'Écoute. Quel sens correspond à la phrase ?':application?`Choisis l’expression pour : « ${fr} »`:`Que signifie « ${de} » ?`,o:application?shuffle([de,...contrastPairs(unit,pair).map(p=>p[0])]):o,a:0,answer:application?de:fr,audio:de,explanation:`${de} = ${fr}`,skill:application?'application':'recognition'};
  }
  function gapTasks(unit){
    return unit.rows.map(([marked,fr],i)=>{
      const answer=marked.match(/\|([^|]+)\|/)?.[1],prompt=marked.replace(/\|[^|]+\|/,'___'),o=shuffle([answer,...unit.practice[i].wrong]);
      return {type:'gap',didacticRevision:161,qualityRevision:149,marking:{strictAccents:true},...(answer==='geöffnet'?{accept:['offen']}:{}),q:`« ${fr} » — Complète : ${prompt}`,prompt,context:fr,answer,o,a:o.indexOf(answer),audio:plain(marked),explanation:`${plain(marked)} = ${fr}`,skill:'application'};
    });
  }
  function unitTasks(unit,{full=true}={}){
    const entry=Object.entries(content).find(([,units])=>units.includes(unit));
    if(!entry)throw new Error('Unknown German study unit');
    const id=Number(entry[0]),index=entry[1].indexOf(unit);
    const authored=window.DE_A1_QUESTIONS.practiceTasks(id,index),forms=gapTasks(unit);
    if(unit.conjugation){
      const persons=['Ich','Du','Sie','Wir','Ihr','Sie','Sie'],fr=['Je peux','Tu peux','Elle peut','Nous pouvons','Vous pouvez (plusieurs personnes, familier)','Ils/Elles peuvent','Vous pouvez (forme de politesse)'],indices=[0,1,2,3,4,5,5],roles=['','','female','','familiar','plural','formal'],forms=unit.conjugation.forms;
      const conjugations=persons.map((person,i)=>{const answer=forms[indices[i]],o=shuffle([answer,...shuffle([...new Set(forms)].filter(f=>f!==answer)).slice(0,2)]),audio=`${person} ${answer} Deutsch sprechen.`;return {type:'choice',q:`« ${fr[i]} parler allemand. » — Complète : ${person} ___ Deutsch sprechen.`,o,a:o.indexOf(answer),answer,audio,explanation:`${person} + ${answer}. Avec können, sprechen reste à l’infinitif à la fin.`,skill:'application',pronounRole:roles[i],qualityRevision:149,didacticRevision:161};});
      return [...authored,...conjugations,...gapTasks(unit)].map(indexAnswer);
    }
    return [...authored,...forms].map(indexAnswer);
  }
  function indexAnswer(task){return {...task,a:task.o.indexOf(task.answer)};}
  function balanced(units,pool,count){
    const buckets=units.map(pool),result=[];
    while(result.length<count&&buckets.some(b=>b.length))for(const b of buckets){if(b.length&&result.length<count)result.push(b.shift());}
    return result;
  }
  function lessonExercises(lesson){
    const units=content[lesson.id],skipped=lesson.seriesRepeats||new Set(),pool=balanced(units,u=>shuffle([...u.rows.map(([de,fr])=>[plain(de),fr]),...u.extra.slice(0,2)].filter(p=>!skipped.has(plain(p[0])))),10);
    return shuffle(pool.map((pair,i)=>recognition(units.find(u=>[...u.rows,...u.extra].some(p=>plain(p[0])===pair[0])),pair,{listening:i>=8}))).map(indexAnswer);
  }
  function refreshSession(progress,tasks,revision=118){
    if(!progress)return;
    const saved=progress.session;if(!saved?.ex){progress.contentRevision=revision;return;}if(progress.contentRevision===revision)return;
    const current=saved.ex[saved.i];
    if(revision>=149){progress.previousDrafts||=[];progress.previousDrafts.push(JSON.parse(JSON.stringify(saved)));}
    const identity=q=>JSON.stringify([q?.q,q?.answer,q?.o?[...q.o].sort():null,q?.marking,q?.accept]);
    const used=new Set(saved.ex.slice(0,saved.i+Number(!!saved.response)).map(t=>t.q));
    saved.ex=saved.ex.map((old,i)=>{
      if(i<saved.i||(i===saved.i&&saved.response))return old;
      const replacement=tasks.find(t=>t.q===old.q&&!used.has(t.q))||tasks.find(t=>!used.has(t.q));
      if(!replacement)return old;used.add(replacement.q);return replacement;
    });
    if(!saved.response&&(identity(saved.ex[saved.i])!==identity(current))){saved.draft='';saved.orderPicked=[];saved.choicePicked=null;}
    progress.contentRevision=revision;saved.contentRevision=revision;
  }
  function assessmentTasks(lesson){
    const tasks=window.DE_A1_QUESTIONS.checkTasks(lesson.id);
    return window.DE_A1_ASSESSMENTS?.spreadAnswers?window.DE_A1_ASSESSMENTS.spreadAnswers(tasks):tasks;
  }
  function configure(lessons){
    for(const lesson of lessons){
      content[lesson.id].forEach((unit,index)=>{
        unit.key=`study-${lesson.id}-${index}`;unit.practiceCount=unitTasks(unit).length;
        window.DE_A1_GRAMMAR_DRILLS.topics[unit.key]={setId:null,tasks:unitTasks(unit)};
      });
      // The opening check only tests phrases that have an audio example on this page.
      lesson.referencePhrases||=lesson.phrases;
      const phrases=content[lesson.id].flatMap(u=>{
        const series=u.vocabulary?.length?[u.vocabulary.map(p=>p[0]).join(', '),u.vocabulary.map(p=>p[1]).join(', ')]:null;
        const vocabulary=new Set((u.vocabulary||[]).map(p=>p[0]));
        const numbers=lesson.id===3&&u===content[3][0]?(u.table||[]).map(([range,text])=>[text,range]):[];
        return [...numbers,...(series?[series]:[]),...u.rows.filter(p=>!vocabulary.has(plain(p[0]))),...u.extra.slice(0,2).filter(p=>!vocabulary.has(plain(p[0])))].map(([de,fr])=>[plain(de),fr]);
      });
      lesson.phrases=withoutSeriesRepeats(lesson,phrases.filter((p,i)=>phrases.findIndex(q=>q[0]===p[0])===i));
      lesson.quiz=lessonExercises(lesson).map(t=>({...t,q:t.q||t.prompt}));
    }
  }
  // From lesson 5 on, weekdays and numbers are known. A listening series that changes only that
  // slot (Am Samstag / Sonntag / Montag / Freitag spiele ich Fußball) keeps two examples; the
  // exercises still use every row.
  const knownSlot=/^(?:(?:am|um|im)\s+)?(?:montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag|heute|morgen|übermorgen|null|eins?|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|elf|zwölf|[a-zäöüß]*zehn|[a-zäöüß]*zig|[a-zäöüß]*ßig)$/i;
  function withoutSeriesRepeats(lesson,phrases){
    if(lesson.id<5)return phrases;
    const counts={},drop=new Set();
    for(const unit of content[lesson.id])for(const [marked] of [...unit.rows,...unit.extra.slice(0,2)]){
      const slot=marked.match(/\|([^|]+)\|/)?.[1];if(!slot||!knownSlot.test(slot.trim()))continue;
      const template=marked.replace(/\|[^|]+\|/,'_');counts[template]=(counts[template]||0)+1;
      if(counts[template]>2)drop.add(plain(marked));
    }
    lesson.seriesRepeats=drop;
    return phrases.filter(p=>!drop.has(p[0]));
  }
  // Audio button in the format of the reference tables (the tidy pass turns the form before it into the play button).
  const formAudio=text=>`<button type="button" class="grammar-audio-btn" data-grammar-speak="${encodeURIComponent(text)}" aria-label="Écouter la prononciation: ${esc(text)}" title="Écouter la prononciation">🔊</button>`;
  // Lesson 1: the pronouns are introduced together with their first verb. One table reads each person once,
  // with its form of sein and the French meaning, instead of a pronoun table followed by a sein table.
  const PRONOUNS_WITH_SEIN=[['ich','bin','ich bin','je suis'],['du','bist','du bist','tu es'],['er / sie / es','ist','er ist, sie ist, es ist','il / elle est','der Tisch (la table) → er · das Kind (l’enfant) → es'],['wir','sind','wir sind','nous sommes'],['ihr','seid','ihr seid','vous êtes','à plusieurs, tutoiement'],['sie / Sie','sind','sie sind','ils / elles sont','Sie : vous êtes (politesse)']];
  function joinPronounsWithSein(pronouns,sein){
    const body=pronouns?.querySelector('.grammar-detail-body'),seinBody=sein?.querySelector('.grammar-detail-body');if(!body||!seinBody)return;
    body.querySelectorAll(':scope>.grammar-table-wrap').forEach(el=>el.remove());
    seinBody.querySelectorAll(':scope>.grammar-lemma-line,:scope>.grammar-concept-note,:scope>.grammar-table-wrap').forEach(el=>el.remove());
    const note=body.querySelector(':scope>.grammar-concept-note');
    if(note)note.innerHTML='Le pronom indique qui fait l’action et détermine la forme du verbe. Le premier verbe, <strong>sein</strong> (être), est irrégulier : apprends chaque forme avec son pronom.';
    const table=`<div class="grammar-table-wrap"><table class="grammar-table study-pronoun-table"><thead><tr><th scope="col">Pronom</th><th scope="col">sein</th><th scope="col">français</th></tr></thead><tbody>${PRONOUNS_WITH_SEIN.map(([person,form,spoken,fr,note])=>`<tr><th scope="row">${esc(person)}</th><td>${esc(form)} ${formAudio(spoken)}</td><td>${esc(fr)}${note?`<small class="table-translation">${esc(note)}</small>`:''}</td></tr>`).join('')}</tbody></table></div>`;
    if(note)note.insertAdjacentHTML('afterend',table);else body.insertAdjacentHTML('afterbegin',table);
    // The table already gives sie ist / sie sind / Sie sind with audio; the note keeps only what the table cannot show.
    const guide=body.querySelector('.pronoun-guide');
    if(guide){guide.querySelector('.pronoun-examples')?.remove();const text=guide.querySelector('p');if(text)text.innerHTML='En début de phrase, sie (elle), sie (ils / elles) et Sie (vous) s’écrivent tous <strong>Sie</strong> : la forme du verbe (<strong>ist</strong> ou <strong>sind</strong>) et le contexte donnent le sens.';}
  }
  // Lesson 1: one present-tense table for the three verb models of the lesson – wohnen (regular), arbeiten (+e)
  // and sprechen (e → i). kommen follows wohnen exactly and is named in the rule; heißen differs only in
  // du heißt and gets one line under the table (a fourth column does not fit a phone screen).
  const VERB_MEANINGS={wohnen:'habiter',arbeiten:'travailler',sprechen:'parler'};
  function joinPresentTables(regular,irregular,speakBtn){
    const body=regular?.querySelector('.grammar-detail-body'),other=irregular?.querySelector('.grammar-detail-body');
    const table=body?.querySelector('table'),second=other?.querySelector('table');if(!table||!second)return;
    const drop=[...table.rows[0].cells].findIndex(cell=>cell.textContent.trim()==='kommen'),keep=[...second.rows[0].cells].findIndex(cell=>cell.textContent.trim()==='sprechen');
    [...table.rows].forEach((tr,i)=>{if(drop>0)tr.cells[drop]?.remove();const cell=second.rows[i]?.cells[keep];if(keep>0&&cell)tr.append(cell);});
    for(const th of table.rows[0].cells){const meaning=VERB_MEANINGS[th.textContent.trim()];if(meaning)th.insertAdjacentHTML('beforeend',`<small class="verb-meaning">${esc(meaning)}</small>`);}
    // Meanings now head their column, so the two "Forme de base" boxes and the endings line are not repeated.
    body.querySelectorAll(':scope>.grammar-lemma-line').forEach(el=>el.remove());
    [...body.querySelectorAll(':scope>p')].filter(p=>p.textContent.startsWith('Terminaisons')).forEach(p=>p.remove());
    other.querySelectorAll(':scope>.grammar-lemma-line,:scope>.grammar-table-wrap').forEach(el=>el.remove());
    body.insertAdjacentHTML('afterbegin','<p>Radical + terminaison : wohnen → <strong>wohn-</strong> + <strong>-e, -st, -t, -en, -t, -en</strong> ; <strong>kommen</strong> (venir) suit le même modèle. Avec <strong>arbeiten</strong> (radical arbeit-, qui finit par t), ajoute un <strong>e</strong> avant -st et -t pour pouvoir prononcer la terminaison : du arbeitest, er arbeitet, ihr arbeitet.</p>');
    const note=other.querySelector(':scope>.grammar-concept-note'),wrap=body.querySelector(':scope>.grammar-table-wrap');
    if(note)wrap?.before(note);
    wrap?.insertAdjacentHTML('afterend',`<div class="phrase-row"><div><strong>heißen : ich heiße · du heißt · er / sie heißt</strong><small>s’appeler : je m’appelle · tu t’appelles · il / elle s’appelle</small></div>${speakBtn('ich heiße, du heißt, er heißt')}</div>`);
  }
  // Lesson 10 repeats the present-tense table of lesson 1. The page keeps a one-line reminder; the forms of
  // arbeiten, which are new for the job topic, stay in "Bon à savoir".
  function shortRegularReminder(regular){
    const body=regular?.querySelector('.grammar-detail-body');if(!body)return;
    body.innerHTML='<p>Rappel de la leçon 1 : un verbe régulier garde son radical et prend <strong>-e, -st, -t, -en, -t, -en</strong> (ich wohne, du wohnst, er wohnt …).</p>';
  }
  // Lesson 20 repeats the accusative table of lesson 8; the clothes page keeps the rule as a reminder.
  function shortAccusativeReminder(accusative){
    const body=accusative?.querySelector('.grammar-detail-body');if(!body)return;
    body.innerHTML='<p>Rappel de la leçon 8 : l’objet direct est à l’accusatif. Seul le masculin change : <strong>der → den</strong>, <strong>ein → einen</strong>, <strong>kein → keinen</strong> ; le féminin et le neutre gardent leur forme.</p>';
  }
  // Lesson 24: each word-order example appears once, in the table, with its translation under it.
  const WORD_ORDER={'Déclaration':['verbe en 2e position','Aujourd’hui, je ne travaille pas.'],'Question oui/non':['verbe en 1re position','Venez-vous demain ?'],'Question en W-':['verbe en 2e position','Quand commence le cours ?']};
  function wordOrderOnce(order){
    const body=order?.querySelector('.grammar-detail-body');if(!body)return;
    const note=body.querySelector(':scope>.grammar-concept-note');if(note)note.textContent='La place du verbe conjugué dépend du type de phrase.';
    for(const tr of body.querySelectorAll('tbody tr')){
      const [type,example]=tr.cells,entry=WORD_ORDER[type?.textContent.trim()];if(!entry||!example)continue;
      type.insertAdjacentHTML('beforeend',`<small class="table-translation">${esc(entry[0])}</small>`);example.insertAdjacentHTML('beforeend',`<small class="table-translation">${esc(entry[1])}</small>`);
    }
  }
  // Lesson 5: sie (elle) and sie (ils / elles) have the same possessive forms and share one row; the text
  // keeps what the table does not show (choosing row and column, ihr / Ihr, sein as possessive).
  function possessivesOnce(possessives){
    const body=possessives?.querySelector('.grammar-detail-body');if(!body)return;
    body.querySelector(':scope>.grammar-concept-note')?.remove();
    const text=[...body.querySelectorAll(':scope>p')].find(p=>p.textContent.startsWith('Choisis'));
    if(text)text.innerHTML='Choisis la ligne du possesseur, puis la colonne selon le nom qui suit : genre, nombre et rôle (sujet ou objet direct). <strong>ihr</strong> = son / sa / ses (à elle) ou leur / leurs ; <strong>Ihr</strong> = votre / vos (politesse). <strong>sein</strong> = son / sa (à lui), à ne pas confondre avec le verbe sein (être).';
    const row=[...body.querySelectorAll('tbody tr')].find(tr=>/^sie \(elle\)/.test(tr.cells[0]?.textContent.trim()));
    if(row)row.cells[0].innerHTML=`sie ${formAudio('sie')}<small class="table-translation">elle · ils / elles</small>`;
  }
  function grammarHtml(lesson,references,speakBtn){
    const root=document.createElement('div');root.innerHTML=references;
    // Context notes are already covered by the authored preparation below.
    root.querySelectorAll('.lesson-topic-detail').forEach(el=>el.remove());
    const detail=title=>[...root.querySelectorAll('details.grammar-detail')].find(d=>d.querySelector('summary')?.textContent===title);
    if(lesson.id===1){
      joinPronounsWithSein(detail('Pronoms personnels'),detail('sein – conjugaison'));
      joinPresentTables(detail('Verbes réguliers au présent'),detail('heißen et sprechen – conjugaison'),speakBtn);
    }
    if(lesson.id===10)shortRegularReminder(detail('Verbes réguliers au présent'));
    if(lesson.id===20)shortAccusativeReminder(detail('Articles à l’accusatif'));
    if(lesson.id===24)wordOrderOnce(detail('Ordre des mots'));
    if(lesson.id===5){
      possessivesOnce(detail('Possessifs utiles'));
      // The card title names the meaning (haben = avoir); the separate "Forme de base" box would repeat it.
      detail('haben – conjugaison')?.querySelector('.grammar-lemma-line')?.remove();
    }
    const units=content[lesson.id];
    const prepared=units.map((unit,unitIndex)=>{
      const table=unit.table?`<div class="grammar-table-wrap"><table class="grammar-table ${unit.conjugation?'study-conjugation':'study-number-table'}"><tbody>${unit.table.map(([a,b])=>`<tr><th scope="row">${esc(a)}</th><td><span>${esc(b)}</span> ${speakBtn(unit.conjugation?a.split(' (')[0].split(' / ')[0]+' '+b:b)}</td></tr>`).join('')}</tbody></table></div>`:'';
      const examples=studyExamples(lesson,unit);
      const vocabulary=unit.vocabulary?`<div class="deepening-vocabulary"><div class="between deepening-series"><strong>Écouter la série</strong>${speakBtn(unit.vocabulary.map(p=>p[0]).join(', '))}</div>${unit.vocabulary.map(p=>row(p,speakBtn)).join('')}</div>`:'';
      const standalone=new Set((unit.vocabulary||[]).map(p=>p[0]));
      const distinctExamples=examples.filter(p=>!standalone.has(plain(p[0])));
      return `<details class="grammar-detail" data-grammar-original-title="${unit.key}"><summary>${esc(unit.title)}</summary><div class="grammar-detail-body"><div class="deepening-rule-blocks">${unit.rule.split(/\n\s*\n/).map(p=>`<p>${ruleHtml(p)}</p>`).join('')}</div>${table}${vocabulary}<div class="deepening-examples">${distinctExamples.map(p=>row(p,speakBtn)).join('')}</div></div></details>`;
    }).join('');
    const taught=new Set(units.flatMap(u=>[...u.rows,...(u.extra||[])].map(p=>plain(p[0]))));
    // These exact series already have their own audio in a table or word grid.
    for(const unit of units){
      if(unit.vocabulary)taught.add(unit.vocabulary.map(p=>p[0]).join(', '));
      if(!unit.conjugation)for(const [,text] of unit.table||[])taught.add(text);
    }
    const extra=[...(lesson.referencePhrases||lesson.phrases),...lesson.phrases,...(window.DE_A1_APPLICATIONS[lesson.id]?.hints||[])].filter(p=>!taught.has(p[0])&&taught.add(p[0]));
    const holder=document.createElement('div');holder.innerHTML=prepared;
    if(lesson.id===1){
      // Templates repeat the patterns already taught; keep concrete alternatives beside their verb.
      for(const pair of extra.filter(p=>!p[0].includes('…'))){
        const title=/^Ich bin|^Mein Hobby/.test(pair[0])?'sein – conjugaison':/^Mein Name|^Ich spreche/.test(pair[0])?'heißen et sprechen – conjugaison':null;
        const target=title?[...root.querySelectorAll('.grammar-detail')].find(d=>d.querySelector('summary')?.textContent===title)?.querySelector('.grammar-detail-body'):holder.firstElementChild.querySelector('.deepening-examples');
        target?.insertAdjacentHTML('beforeend',row(pair,speakBtn));
      }
    }else if(extra.length)holder.lastElementChild.querySelector('.grammar-detail-body').insertAdjacentHTML('beforeend',`<details class="deepening-reference"><summary>Autres expressions · référence</summary><div class="deepening-background">${extra.map(p=>row(p,speakBtn)).join('')}</div></details>`);
    const result=document.createElement('div');result.innerHTML=holder.innerHTML+root.innerHTML;responsiveTables(result);
    return `<div class="lesson-deepening">${result.innerHTML}</div>`;
  }
  // Lesson 1 shows its six topics on three pages: two related topics share a page and its practice.
  // Indices are the topic pages in their usual order; a joined page stays where its first topic was.
  // A part without label continues the card of the part before it (one table, one explanation).
  const pageGroups={
    1:[
      {title:'Se présenter et poser des questions',parts:[{index:0,label:'Dire qui on est'},{index:1,label:'Poser des questions'}]},
      {title:'Pronoms et verbe sein',parts:[{index:2,label:'Les pronoms avec sein (être)'},{index:3}]},
      {title:'Le présent des verbes',parts:[{index:4,label:'Verbes au présent'},{index:5}]}
    ],
    // Lessons 4 and 5 had four pages, two of them very short: these share one page, so each lesson has three.
    4:[
      {title:'L’heure et les jours',parts:[{index:0,label:'Lire et dire l’heure'},{index:1,label:'Jours de la semaine'}]}
    ],
    5:[
      {title:'Possessifs et verbe haben',parts:[{index:2,label:'Possessifs utiles'},{index:3,label:'haben (avoir) – conjugaison'}]}
    ],
    // A grammar reference that explains the same structure as a topic page sits on that page, not on its own:
    // lesson 8 (hat einen Balkon → accusative), 10 (ich arbeite → reminder of lesson 1), 20 (brauchen + accusative,
    // reminder of lesson 8), 24 (questions → word order). Each of these lessons now has two pages.
    8:[
      {title:'Logement et accusatif',parts:[{index:0,label:'Décrire un logement'},{index:2,label:'Articles à l’accusatif'}]}
    ],
    10:[
      {title:'Métier et horaires',parts:[{index:0,label:'La règle'},{index:2}]}
    ],
    20:[
      {title:'Choisir ses vêtements',parts:[{index:1,label:'La règle'},{index:2}]}
    ],
    24:[
      {title:'Questions et ordre des mots',parts:[{index:0,label:'Répondre et se faire comprendre'},{index:2,label:'Ordre des mots'}]}
    ]
  };
  window.DE_A1_STUDY={pageGroups,configure,content,unitTasks,lessonExercises,assessmentTasks,refreshSession,grammarHtml,ruleHtml,studyExamples,compactPage};
})();
