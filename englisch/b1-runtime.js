/* Compile authored content to the existing lesson, review and hard-mode APIs. */
(() => {
  'use strict';
  const lessons=window.EN_B1_AUTHORING.lessons,{scenes,reading}=window.EN_B1_SKILLS;
  const specs={},hard={},comprehension={},vocabulary=[],plan={},entries=[],meanings={};
  const contractions={"don't":'do not',"doesn't":'does not',"isn't":'is not',"aren't":'are not',"can't":'cannot',"won't":'will not',"wouldn't":'would not',"mustn't":'must not',"haven't":'have not',"hasn't":'has not',"didn't":'did not'};
  function variants(answer){
    const out=new Set();
    for(const[short,long]of Object.entries(contractions)){
      if(answer.includes(short))out.add(answer.replace(short,long));
      if(answer.includes(long))out.add(answer.replace(long,short));
    }
    if(answer.includes('practising'))out.add(answer.replace('practising','practicing'));
    return [...out];
  }
  // Curated equivalents are tied to a particular sentence and its German meaning.
  const equivalents={
    '1-t0-6':['are rehearsing'], '1-t1-6':['Even though'], '1-t1-9':['Nevertheless','Still'],
    '2-t0-7':["haven't received","have not got","haven't got","have not gotten","haven't gotten"],
    '2-t0-8':['finished'], '4-t1-8':['Luckily'],
    '5-t0-7':['may','are allowed to'], '5-t0-8':["needn't",'need not','do not need to',"don't need to"],
    '6-t0-9':['more difficult','more challenging'], '7-t0-9':['might','could'],
    '9-t1-6':['tired','worn out'], '9-t1-8':['about','at','by'], '9-t1-9':['helping'],
    '10-t0-6':['gets in'], '11-t0-7':['was'], '11-t1-9':['close to'],
    '12-t0-9':['to email'], '13-t0-8':['buy'], 
    '14-t0-6':['could'], '14-t1-8':['Nevertheless','Still'],
    '15-t0-8':['been'], '15-t1-9':['may','might'],
    '16-t0-6':['if'], '17-t0-7':['got','gotten'],
    '18-t0-7':['released'], '19-t0-7':['one another'],
    '20-t1-9':['for'], '21-t1-7':['upon'], '21-t1-9':['on'],
    '22-t0-8':['if'], '22-t1-6':['Also','Furthermore','Moreover'],
    '24-t1-7':['in which']
  };
  // Rules carry light markup (**bold**, `example`, ~~wrong~~); hints need plain text.
  const plain=s=>s.replace(/\*\*|`|~~/g,'').replace(/^• /gm,'');
  // Feedback after an answer: the rule line that names the chosen form, not always the rule's first sentence.
  const words=s=>s.toLowerCase().replace(/[’]/g,"'").split(/[^a-z']+/).filter(Boolean);
  const contains=(hay,needle)=>{const h=words(hay),n=words(needle);if(!n.length)return false;for(let i=0;i+n.length<=h.length;i++)if(n.every((w,k)=>h[i+k]===w))return true;return false;};
  // Words of the task itself (avoid, thank you for, each …) point to the right rule line when the answer alone does not.
  const STOP=new Set("the a an i you he she it we they me us him her them my your our their his its this that these those to of in on at for from with by and or but so not no is are was were be been am do does did have has had will would can could should may might must there here what when where who which how why than as if very".split(' '));
  const ruleLine=(rule,answer,prompt='')=>{
    const lines=rule.split('\n').filter(x=>x.trim()),keys=[...new Set(words(String(prompt).replace(/___/g,' ')).filter(w=>w.length>2&&!STOP.has(w)))];
    let best=0,score=0;
    lines.forEach((line,n)=>{const bold=(line.match(/\*\*[^*]+\*\*/g)||[]).join(' '),ex=(line.match(/`[^`]+`/g)||[]).join(' '),bw=words(bold),ew=words(ex);
      const s=(contains(bold,answer)?4:0)+(contains(ex,answer)?2:0)+keys.filter(k=>bw.includes(k)).length*3+keys.filter(k=>ew.includes(k)).length;
      if(s>score){score=s;best=n;}});
    // A heading such as "Rat geben:" says nothing on its own: show the line below with it.
    let text=lines[best];if(/:\s*$/.test(text)&&lines[best+1])text+=' '+lines[best+1];
    return plain(text);
  };
  const task=(r,l,t,i)=>{
    const [prompt,answer,b,c,meaning,why]=r,audio=prompt.replace('___',answer);
    return {type:'choice',kind:'form',q:byLang('Ergänze: ','Complète : ')+prompt,prompt,answer,o:[answer,b,c],a:0,context:meaning,meaning,audio,hint:plain(t.rule.split('\n')[0]),answerLang:'en',
      accept:[...variants(answer),...(equivalents[`${l.id}-${t.key}-${i}`]||[]),...((l.id===8||l.id===12)&&['who','which','that'].includes(answer)?(answer==='who'?['that']:answer==='which'?['that']:['which']):[])],
      family:`b1-${l.id}-${t.key}`,checkKey:`b1-${l.id}-${t.key}-${i}`,explanation:`${audio} = ${meaning} ${why||ruleLine(t.rule,answer,prompt)}`};
  };
  // Nearby meanings from the same situation, rather than unrelated joke answers.
  const listeningAlternatives={
    1:{0:['To learn about vegetables','To meet gardening experts'],3:['Using the old tools','Working fewer days']},
    2:{3:['A place on a training course','A different shift pattern']},
    3:{0:["At Maya's home",'At a restaurant'],2:['The salad ingredients','The dessert ingredients']},
    4:{1:['He was waiting to collect someone','He was meeting his sister'],3:['The speaker','A colleague']},
    6:{3:['He thinks the classes should cost extra','He prefers the old centre because it costs less']},
    7:{1:['An afternoon exhibition closure','An afternoon bus cancellation'],2:['Buy a ticket at the station','Arrive without a reservation'],3:['The buses take longer than driving','The car parks are too far away']},
    9:{1:['Confident','Embarrassed'],3:['Less time spent travelling to lessons','Less money spent buying a car']},
    10:{1:['The train fare includes parking','The hotel has no parking spaces'],3:['By email','Through the course organiser']},
    11:{0:['In an isolated coastal house','In a quiet city centre'],3:['Look for a quieter shop nearby','Arrange a viewing of another flat']},
    12:{0:['To train as a repair worker','To take a job with a neighbour'],2:['Studying with a neighbour at home','Taking a more advanced class'],3:['More time to study on his own','A group where everyone speaks his language']},
    13:{3:['Call only at weekends','Send an email instead']},
    14:{0:['Shorter journeys','Easier deliveries'],1:['Parking for customers','The safety of the cycle lane'],2:['Delivery times outside shop hours','A different route for the cycle lane'],3:['Willing to give up deliveries','Determined to remove this cycle lane']},
    15:{1:['Asking a colleague to speak to the manager','Changing shifts without consulting the manager'],2:['Attending the meeting together','Helping prepare a written request'],3:['Wait for the manager to change the rota','Ask a colleague to arrange the meeting']},
    16:{3:['The platform number was for a different train','His ticket requires a different route']},
    17:{2:['The organiser','The meeting speaker'],3:['The date in the old email','The details of the main decision']},
    18:{0:['One park this month','Both parks this week'],1:['Gloves and safety instructions','A collection bag and special tools'],3:['Which paths produce the most rubbish','Which group collects the heaviest bags']},
    19:{0:["Selling new children's bikes","Repairing adults' bikes"],1:['Teaching repairs and organising appointments','Repairing bikes and ordering parts'],3:['The website was temporarily unavailable','The change was too late to post online']},
    20:{0:["The kettle's lid","The kettle's base"],1:['A receipt and a photo','A photo of the packaging only'],3:['It must be returned to the manufacturer','It is needed to identify the order']},
    21:{1:['Extra speaking sessions','Individual lessons'],2:['A different payment date','A place on a waiting list'],3:['Writing feedback matters more than the timetable','The cheaper course is worth missing some lessons']},
    22:{3:['The choice of greeting','The order of the questions']},
    23:{0:['A museum visit','A walk in the park'],1:['Limited time to talk','The price of concert tickets']},
    24:{0:['Explaining a grammar rule','Following a conversation in class'],3:['Preparing a complete script','Remembering words for familiar situations']}
  };
  const speakingTasks=[
    byLang('Erzähle Alex von deinem Alltag und einem neuen Hobby. Nenne Gewohnheiten, eine aktuelle Aktivität und deine Gründe.','Parle à Alex de ton quotidien et d’un nouveau loisir. Cite des habitudes, une activité actuelle et tes raisons.'),
    byLang('Berichte einer Sprachpartnerin von deiner Lern- und Arbeitserfahrung. Nenne ein Ereignis mit Zeitpunkt, eine Dauer und dein nächstes Ziel.','Raconte à une partenaire d’échange ton expérience d’études et de travail. Cite un événement daté, une durée et ton prochain objectif.'),
    byLang('Plane mit Jamie ein Abendessen. Schlage Essen vor, beachte die Nussallergie und kläre Einkauf oder Reservierung.','Organise un dîner avec Jamie. Propose un repas, tiens compte de l’allergie aux noix et règle les courses ou la réservation.'),
    byLang('Erzähle eine Geschichte, die mit „I was waiting for the bus when I heard my name.“ beginnt. Beschreibe die Begegnung und ihr Ende.','Raconte une histoire qui commence par « I was waiting for the bus when I heard my name. ». Décris la rencontre et sa fin.'),
    byLang('Gib einer Freundin vor ihrer ersten Reise allein Rat zu Geld, Regeln und einem sinnvollen Budget.','Conseille une amie avant son premier voyage seule : argent, règles et budget raisonnable.'),
    byLang('Vergleiche zwei Möglichkeiten, aktiver zu werden, und empfiehl eine davon.','Compare deux façons d’être plus actif et recommandes-en une.'),
    byLang('Gib einem Gast Empfehlungen für einen Stadtbesuch. Berücksichtige Regen, Verkehr und eine mögliche Planänderung.','Fais des recommandations à un invité pour visiter la ville. Tiens compte de la pluie, de la circulation et d’un éventuel changement de programme.'),
    byLang('Beschreibe einen nützlichen Gegenstand: Material, Funktion, Herkunft und persönlichen Wert.','Décris un objet utile : matériau, fonction, origine et valeur personnelle.'),
    byLang('Entschuldige dich bei einer Freundin für einen verpassten Termin. Erkläre den Grund und vereinbare einen neuen Termin.','Excuse-toi auprès d’une amie pour un rendez-vous manqué. Explique la raison et fixe un nouveau rendez-vous.'),
    byLang('Bitte an einer Hotelrezeption um eine Buchungsänderung. Nenne alte und neue Daten, frage nach Ausstattung und Kosten.','À la réception d’un hôtel, demande à modifier ta réservation. Indique les anciennes et les nouvelles dates, pose des questions sur les équipements et le prix.'),
    byLang('Vergleiche zwei Wohnungen nach Lage und Kosten. Sage, was du bei mehr Geld wählen würdest, und bitte um Rat.','Compare deux appartements selon l’emplacement et le coût. Dis ce que tu choisirais avec plus d’argent et demande conseil.'),
    byLang('Erzähle von einer Person, die dich inspiriert. Beschreibe ihren Lebensweg, eine Leistung und dein eigenes Ziel.','Parle d’une personne qui t’inspire. Décris son parcours, une réussite et ton propre objectif.'),
    byLang('Erkläre einem Freund, wie sich deine Kommunikation seit der Kindheit verändert hat. Gib eine Nachricht einer anderen Person weiter.','Explique à un ami comment ta façon de communiquer a changé depuis ton enfance. Transmets le message d’une autre personne.'),
    byLang('Diskutiere, ob Autos im Stadtzentrum eingeschränkt werden sollten. Wäge beide Seiten ab und schlage einen Kompromiss vor.','Discute de la question : faut-il limiter les voitures en centre-ville ? Présente les deux côtés et propose un compromis.'),
    byLang('Reagiere auf eine Freundin, die nach langen Arbeitstagen erschöpft ist. Frage nach ihrer Belastung, mache vorsichtige Vorschläge und biete Hilfe an.','Réagis face à une amie épuisée par de longues journées de travail. Demande-lui ce qui lui pèse, fais des suggestions prudentes et propose ton aide.'),
    byLang('Frage bei einer Reiseauskunft höflich nach Abfahrt, Umstieg und Gültigkeit deiner Fahrkarte.','Demande poliment à un service d’information voyageurs l’heure de départ, la correspondance et la validité de ton billet.'),
    byLang('Erzähle eine Geschichte mit dem Anfang „By the time we arrived, everyone had gone.“ Gib auch eine Bitte oder Anweisung weiter.','Raconte une histoire qui commence par « By the time we arrived, everyone had gone. ». Rapporte aussi une demande ou une consigne.'),
    byLang('Stelle einen Vorschlag zur Abfallvermeidung vor. Erkläre Maßnahme, Beteiligte, erwartete Wirkung und eine Schwierigkeit.','Présente une proposition pour réduire les déchets. Explique la mesure, les personnes concernées, l’effet attendu et une difficulté.'),
    byLang('Lade eine Freundin zu einem Gemeinschaftsprojekt ein. Erkläre Ziel, Aufgaben und wie ihr einander helfen könnt.','Invite une amie à un projet collectif. Explique le but, les tâches et comment vous pouvez vous entraider.'),
    byLang('Beschwere dich sachlich über eine beschädigte Lieferung. Nenne Bestellung, Schaden, Beleg und gewünschte Lösung.','Fais une réclamation factuelle au sujet d’une livraison endommagée. Cite la commande, les dégâts, la preuve et la solution souhaitée.'),
    byLang('Berate eine Freundin bei der Kurswahl. Vergleiche zwei Angebote nach Zeit, Preis und ihren Bedürfnissen.','Conseille une amie qui choisit un cours. Compare deux offres selon l’horaire, le prix et ses besoins.'),
    byLang('Antworte Alex auf die Einladung zu einem Sprachwochenende. Wähle eine Aktivität mit Begründung und frage nach Unterkunft.','Réponds à Alex, qui t’invite à un week-end linguistique. Choisis une activité en justifiant et pose une question sur l’hébergement.'),
    byLang('Alex schlägt ein Konzert am Samstag vor. Vergleiche Park, Museum und Konzert. Reagiere auf seinen Vorschlag, vergleiche Optionen und bitte um seine Meinung.','Alex propose un concert samedi. Compare le parc, le musée et le concert. Réagis à sa proposition, compare les options et demande-lui son avis.'),
    byLang('Ziehe mit deiner Lernpartnerin Bilanz: Belege deinen Fortschritt, nenne eine Schwierigkeit und vereinbare einen konkreten Übungsplan.','Fais le bilan avec ta partenaire d’apprentissage : illustre tes progrès, cite une difficulté et convenez d’un plan d’entraînement concret.')
  ];
  for(const l of lessons){
    l.transfer.speaking=byLang('Sprich 1–2 Minuten: ','Parle 1 à 2 minutes : ')+speakingTasks[l.id-1]+byLang(' Details darfst du erfinden.',' Tu peux inventer les détails.');
    l.speakingModel=l.model.replace(/^(?:Hi [^,]+|Dear [^,]+),\s*/, '').replace(/ (?:Best wishes|Kind regards), [^.]+$/, '').replace(/I'm writing about/, "I'd like to ask about").replace(/I have attached a copy of my receipt/, 'I have a copy of my receipt');
    l.transfer.writing=byLang('Schreibe etwa 100 Wörter. ','Écris environ 100 mots. ')+l.writingTask+byLang(' Details darfst du erfinden.',' Tu peux inventer les détails.');
    l.quiz=l.phraseRows.map(([target,meaning,b,c])=>({q:`${byLang(`Was bedeutet „`,`Que veut dire « `)}${target}${byLang(`“?`,` » ?`)}`,o:[meaning,b,c],a:0,audio:target,explanation:meaning}));
    const check=l.contexts.map(([q,answer,b,c],i)=>({type:'choice',q,answer,o:[answer,b,c],audio:answer,explanation:answer,family:`b1-${l.id}-communication-${i}`}));
    l.topics.forEach((t,ti)=>{
      t.key='t'+ti;t.practice=t.rows.slice(0,6).map((r,i)=>task(r,l,t,i));
      t.transfer=t.rows.slice(6).map((r,i)=>task(r,l,t,i+6));
      check.push(...t.transfer.map(q=>({...q,type:'gap',o:undefined})));
    });
    specs[l.id]={goals:l.goals,checkTasks:check,tasks:l.topics.flatMap(t=>t.transfer),checkTransfers:[]};
    const gaps=[],text=l.cloze.replace(/\{([^{}]+)\}/g,(_,value)=>{const[a,hint]=value.split('|');gaps.push({answers:a.split('~'),hint,strictAccents:true});return `{{${gaps.length-1}}}`;});
    const regular=scenes[l.id][0],legacy={version:1,title:l.title,...JSON.parse(JSON.stringify(regular))};
    const alternatives=listeningAlternatives[l.id];
    if(alternatives){
      regular.fields=regular.fields.map((f,i)=>{const wrong=alternatives[i];return wrong?{...f,options:[f.answer,...wrong],o:[f.answer,...wrong]}:f;});
      if(l.id===19){const f=regular.fields[1],answer='Organising appointments and looking after tools';regular.fields[1]={...f,answer,options:[answer,...f.options.slice(1)],o:[answer,...f.options.slice(1)]};}
      if(l.id===7)regular.fields[1]={...regular.fields[1],label:'What might happen after lunch?',q:'What might happen after lunch?'};
    }
    comprehension[l.id]={version:alternatives?2:1,title:l.title,...regular,legacyContent:legacy};
    hard[l.id]={version:1,minutes:[30,40],text,gaps,objectives:l.goals,
      listening:scenes[l.id].slice(1).map(s=>({turns:s.turns,text:s.turns.map(t=>t.text).join(' '),questions:s.fields.map((f,i)=>({q:f.label,answers:[f.answer,...f.accept],...(i===3?{options:f.options}:{}),strictAccents:true}))})),
      writing:{situation:l.writingTask,points:l.points,model:l.model,minWords:90,targetWords:100}};
    const words=l.vocabulary.map(([en])=>en);
    plan[l.id]={regular:words,hard:[],hardOnly:[],stages:{listen:words.slice(0,6),'grammar:0':words.slice(6,13),'grammar:1':words.slice(13),comprehension:[],hard:[]}};
    for(const [en,de]of l.vocabulary){
      if(!meanings[en]){meanings[en]=de;entries.push({en,de,enLessons:[l.id],deLessons:[]});}
      else {
        const entry=entries.find(e=>e.en===en);entry.enLessons.push(l.id);
        if(!entry.de.split(' / ').includes(de)&&entry.de!==de){entry.de+=' / '+de;meanings[en]=entry.de;}
      }
      vocabulary.push({en,de,enLessons:[l.id],deLessons:[]});
    }
  }
  // Keep the original text available even for attempts created before snapshots existed.
  const old19=JSON.parse(JSON.stringify(hard[19]));
  old19.text=old19.text.replace('The light is still on. Before leaving,','Before leaving,');
  const old8=JSON.parse(JSON.stringify(hard[8]));
  old8.listening[0].questions[0].q='Where had the table been used?';
  old8.listening[0].questions[0].answers=['a café','in a café'];
  const old23=JSON.parse(JSON.stringify(hard[23]));
  old23.writing.situation=old23.writing.situation.replace(byLang('Alex schlägt ein Konzert am Samstag vor. Vergleiche Park, Museum und Konzert, reagiere auf seinen Vorschlag','Alex propose un concert samedi. Compare le parc, le musée et le concert, réagis à sa proposition'), byLang('Vergleiche Park, Museum und Konzert, reagiere auf seine Idee','Compare le parc, le musée et le concert, réagis à son idée'));
  window.EN_A1_HARD_VERSIONS={1:{8:old8,19:old19,23:old23}};
  hard[23].version=2;hard[23].compatibleVersions=[1];
  hard[8].version=2;hard[8].compatibleVersions=[1];
  hard[19].version=2;hard[19].compatibleVersions=[1];
  // Hard Mode listening: at most three questions per recording. The previous version stays available for saved attempts and still counts as passed.
  {const versions=window.EN_A1_HARD_VERSIONS||={};for(const [id,d] of Object.entries(hard)){if(!d.listening.some(b=>b.questions.length>3))continue;const v=d.version;(versions[v]||={})[id]=JSON.parse(JSON.stringify(d));for(const b of d.listening)b.questions=b.questions.slice(0,3);d.compatibleVersions=[...new Set([...(d.compatibleVersions||[]),v])];d.version=v+1;}}
  window.EN_A1_DATA={lessons};window.EN_A1_MASTERY_SPECS=specs;window.EN_A1_HARD_CONTENT=hard;
  window.EN_A1_HARD_AUDIO={turns:(_id,data,i)=>data.listening[i].turns};
  window.A1_COMPREHENSION_CONTENT=comprehension;window.EN_A1_READING=reading;
  window.EN_A1_VOCABULARY={plan,entries,meanings};window.A1_VOCABULARY_CONTENT=entries;
  window.A1LessonVocabularyPlan={en:plan};window.A1LessonLexicon={entries:{en:entries.map(e=>[e.en,e.enLessons,[],e.de])}};
  window.EN_A1_FOUNDATIONS={en:Object.fromEntries(lessons.map(l=>[l.id,{words:l.vocabulary}]))};
})();
