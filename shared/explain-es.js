/* Spanish A1 grammar explanations (written in German) for the 💡 answer button.
   The engine reads the solution (and the full solution sentence) and returns short cards:
   verb tables with the used person marked, ser/estar/hay, gustar, articles, agreement,
   possessives, question words, prepositions, times, numbers and weather. */
(() => {
  'use strict';
  if(!window.A1Explain)return;
  const PERSONS=['yo','tú','él / ella / usted','nosotros/as','vosotros/as','ellos / ellas / ustedes'];
  const SUBJ={yo:[0],'tú':[1],'él':[2],ella:[2],usted:[2],nosotros:[3],nosotras:[3],vosotros:[4],vosotras:[4],ellos:[5],ellas:[5],ustedes:[5]};
  const REFL={me:0,te:1,se:2,nos:3,os:4};

  /* ---------- verbs ---------- */
  // Irregular or stem-changing verbs of the course: forms yo tú él nosotros vosotros ellos.
  const IRR={
    ser:{de:'sein (Identität, Herkunft, Eigenschaft)',f:'soy eres es somos sois son'},
    estar:{de:'sein (Ort, Zustand)',f:'estoy estás está estamos estáis están'},
    tener:{de:'haben',f:'tengo tienes tiene tenemos tenéis tienen',note:'Stammwechsel e → ie, dazu yo tengo.'},
    ir:{de:'gehen / fahren',f:'voy vas va vamos vais van',note:'Ganz unregelmäßig. Ir a + Infinitiv = etwas vorhaben.'},
    hacer:{de:'machen / tun',f:'hago haces hace hacemos hacéis hacen',note:'Nur yo hago ist unregelmäßig. Beim Wetter: hace frío, hace sol.'},
    poder:{de:'können',f:'puedo puedes puede podemos podéis pueden',note:'Stammwechsel o → ue – nicht bei nosotros und vosotros.'},
    querer:{de:'wollen / möchten',f:'quiero quieres quiere queremos queréis quieren',note:'Stammwechsel e → ie – nicht bei nosotros und vosotros.'},
    preferir:{de:'lieber mögen',f:'prefiero prefieres prefiere preferimos preferís prefieren',note:'Stammwechsel e → ie – nicht bei nosotros und vosotros.'},
    empezar:{de:'anfangen',f:'empiezo empiezas empieza empezamos empezáis empiezan',note:'Stammwechsel e → ie – nicht bei nosotros und vosotros.'},
    entender:{de:'verstehen',f:'entiendo entiendes entiende entendemos entendéis entienden',note:'Stammwechsel e → ie.'},
    venir:{de:'kommen',f:'vengo vienes viene venimos venís vienen',note:'yo vengo, sonst e → ie.'},
    volver:{de:'zurückkommen',f:'vuelvo vuelves vuelve volvemos volvéis vuelven',note:'Stammwechsel o → ue.'},
    costar:{de:'kosten',f:'cuesto cuestas cuesta costamos costáis cuestan',note:'Meist nur cuesta / cuestan: ¿Cuánto cuesta?'},
    jugar:{de:'spielen',f:'juego juegas juega jugamos jugáis juegan',note:'Stammwechsel u → ue. Jugar al fútbol.'},
    salir:{de:'ausgehen / abfahren',f:'salgo sales sale salimos salís salen',note:'Nur yo salgo ist unregelmäßig.'},
    decir:{de:'sagen',f:'digo dices dice decimos decís dicen'},
    saber:{de:'wissen / können (gelernt)',f:'sé sabes sabe sabemos sabéis saben',note:'Nur yo sé ist unregelmäßig.'},
    dar:{de:'geben',f:'doy das da damos dais dan'},
    enviar:{de:'schicken',f:'envío envías envía enviamos enviáis envían',note:'Die Betonung liegt auf dem i: envío, envías – nur nosotros und vosotros ohne Akzent auf dem i.'},
    'llover':{de:'regnen',f:'- - llueve - - -',only:'llueve'},
    doler:{de:'wehtun',f:'- - duele - - duelen',note:'Funktioniert wie gustar: me duele la cabeza.'}
  };
  // Regular verbs used in the course (with German meaning).
  const REG={hablar:'sprechen',trabajar:'arbeiten',estudiar:'studieren / lernen',desayunar:'frühstücken',cenar:'zu Abend essen',llegar:'ankommen',buscar:'suchen',pagar:'bezahlen',llevar:'tragen / mitnehmen',necesitar:'brauchen',reservar:'reservieren',tomar:'nehmen',firmar:'unterschreiben',mandar:'schicken',llamar:'anrufen',escuchar:'hören',nadar:'schwimmen',descansar:'sich ausruhen',alquilar:'mieten',visitar:'besichtigen / besuchen',cambiar:'wechseln / umsteigen',girar:'abbiegen',rellenar:'ausfüllen',viajar:'reisen',comprar:'kaufen',deletrear:'buchstabieren',pronunciar:'aussprechen',funcionar:'funktionieren',marcar:'markieren',bajar:'aussteigen',
    comer:'essen',beber:'trinken',aprender:'lernen',leer:'lesen',vender:'verkaufen',
    vivir:'wohnen / leben',escribir:'schreiben',abrir:'öffnen',recibir:'bekommen'};
  const ENDINGS={ar:['o','as','a','amos','áis','an'],er:['o','es','e','emos','éis','en'],ir:['o','es','e','imos','ís','en']};
  // Reflexive verbs: infinitive → base verb.
  const REFLEXIVE={llamarse:['llamar','heißen'],levantarse:['levantar','aufstehen'],ducharse:['duchar','duschen'],acostarse:['acostar','ins Bett gehen'],ponerse:['poner','anziehen'],dedicarse:['dedicar','beruflich machen']};
  const IRR_REFL={acostar:'acuesto acuestas acuesta acostamos acostáis acuestan',poner:'pongo pones pone ponemos ponéis ponen'};
  // Spelling changes in usted commands: c → qu, g → gu.
  const COMMANDS={siga:['seguir','folgen / weitergehen'],gire:['girar','abbiegen'],tome:['tomar','nehmen'],beba:['beber','trinken'],firme:['firmar','unterschreiben'],rellene:['rellenar','ausfüllen'],llame:['llamar','anrufen'],baje:['bajar','aussteigen'],repita:['repetir','wiederholen'],marque:['marcar','markieren'],lea:['leer','lesen'],escuche:['escuchar','hören'],escriba:['escribir','schreiben'],hable:['hablar','sprechen'],haga:['hacer','machen'],'preséntese':['presentarse','sich vorstellen']};
  const VERBS={},INDEX={};
  const addForms=(inf,de,forms,extra={})=>{VERBS[inf]={de,forms,...extra};forms.forEach((f,p)=>{if(f&&f!=='-')(INDEX[f]||=[]).push([inf,p]);});};
  for(const [inf,v] of Object.entries(IRR))addForms(inf,v.de,v.f.split(' '),{irregular:true,note:v.note});
  for(const [inf,de] of Object.entries(REG)){const type=inf.slice(-2),stem=inf.slice(0,-2);addForms(inf,de,ENDINGS[type].map(e=>stem+e),{type});}
  for(const [inf,[base,de]] of Object.entries(REFLEXIVE)){
    const forms=IRR_REFL[base]?IRR_REFL[base].split(' '):ENDINGS[base.slice(-2)].map(e=>base.slice(0,-2)+e);
    VERBS[inf]={de,forms,reflexive:true,irregular:!!IRR_REFL[base],type:base.slice(-2)};
    forms.forEach((f,p)=>(INDEX[f]||=[]).push([inf,p]));
  }

  /* ---------- text helpers ---------- */
  const H=window.A1Explain.helpers,esc=H.esc;
  const tokens=s=>String(s||'').toLowerCase().normalize('NFC').replace(/[¿?¡!.,;:«»"“”„()]/g,' ').split(/\s+/).filter(Boolean);
  const LOWER=s=>String(s||'').toLowerCase();

  function verbCard(inf,person,form){
    const v=VERBS[inf];
    const rows=v.forms.map((f,p)=>[PERSONS[p],v.reflexive?`${['me','te','se','nos','os','se'][p]} ${f}`:f]);
    const hl=person!=null?[person]:v.forms.map((f,p)=>f===form?p:-1).filter(p=>p>=0);
    let note='';
    if(v.reflexive)note=`<p><b>${esc(inf)}</b> ist reflexiv: Das Pronomen (me, te, se …) steht vor dem Verb und passt zur Person.</p>`;
    else if(v.irregular)note=v.note?`<p>${esc(v.note)}</p>`:'<p>Dieses Verb ist unregelmäßig – lerne die Formen auswendig.</p>';
    else note=`<p>Regelmäßiges Verb auf <b>-${v.type}</b>: Stamm <b>${esc(inf.slice(0,-2))}-</b> + Personenendung.</p>`;
    const who=hl.length===1?`<p>Hier: <b>${esc(PERSONS[hl[0]])}</b> → <b>${esc(rows[hl[0]][1])}</b>. Das Subjektpronomen fällt meist weg, weil die Endung die Person zeigt.</p>`:'';
    return H.card(`Verb: ${esc(inf)} = ${esc(v.de)}`,note+who+H.table(['Person','Form'],rows,hl));
  }
  function serEstarHay(kind){
    const body={
      ser:'<p><b>ser</b> beschreibt, <b>wer oder was</b> etwas ist: Name, Herkunft, Beruf, Eigenschaft. <i>Soy de Alemania. La casa es grande.</i></p>',
      estar:'<p><b>estar</b> beschreibt, <b>wo</b> etwas ist oder <b>wie es jemandem gerade geht</b>: Ort und Zustand. <i>Madrid está en España. Estoy cansado.</i></p>',
      hay:'<p><b>hay</b> heißt „es gibt“ und zeigt, <b>dass</b> etwas vorhanden ist. Es bleibt immer gleich: <i>Hay un banco. Hay dos farmacias.</i> Für den Ort einer bestimmten Sache nimmst du estar: <i>El banco está aquí.</i></p>'
    }[kind];
    return H.card('ser, estar oder hay?',body+H.table(['Frage','Verb','Beispiel'],[['Wer / was? Woher? Wie (Eigenschaft)?','ser','Soy estudiante.'],['Wo genau? Wie geht es?','estar','Estoy en casa.'],['Gibt es …?','hay','Hay una farmacia cerca.']],[kind==='ser'?0:kind==='estar'?1:2]));
  }
  function gustarCard(word){
    const plural=/an$/.test(word);
    return H.card(word.startsWith('duel')?'doler wie gustar':'gustar',`<p>Bei <b>gustar</b> (und <b>doler</b>) ist die Sache das Subjekt: <i>Me gusta el café</i> = „Mir gefällt der Kaffee“. Darum richtet sich das Verb nach der Sache, nicht nach der Person.</p>`+H.table(['Sache','Form','Beispiel'],[['Singular oder Infinitiv','gusta / duele','Me gusta leer. Me duele la cabeza.'],['Plural','gustan / duelen','Me gustan los libros.']],[plural?1:0])+'<p>Die Person steht als Pronomen davor: me, te, le, nos, os, les.</p>');
  }
  const ARTICLES={el:['bestimmt','maskulin','Singular'],la:['bestimmt','feminin','Singular'],los:['bestimmt','maskulin','Plural'],las:['bestimmt','feminin','Plural'],un:['unbestimmt','maskulin','Singular'],una:['unbestimmt','feminin','Singular'],unos:['unbestimmt','maskulin','Plural'],unas:['unbestimmt','feminin','Plural']};
  const EXCEPTIONS={problema:'maskulin, obwohl es auf -a endet',mano:'feminin, obwohl es auf -o endet',día:'maskulin, obwohl es auf -a endet',agua:'feminin, steht aber im Singular mit el (el agua), weil es betont mit a beginnt'};
  function articleCard(article,noun){
    const [type,gender,number]=ARTICLES[article];
    const exception=noun&&EXCEPTIONS[noun.replace(/s$/,'')];
    return H.card('Artikel',`<p><b>${esc(article)}</b> ist der ${type}e Artikel, ${gender}, ${number}${noun?` – passend zu <b>${esc(noun)}</b>`:''}.</p>${exception?`<p>Achtung: <b>${esc(noun)}</b> ist ${esc(exception)}.</p>`:'<p>Faustregel: Nomen auf -o sind meist maskulin, auf -a meist feminin. Lerne jedes Nomen mit Artikel.</p>'}`+H.grid(['','maskulin','feminin'],[['bestimmt Sg.','el','la'],['bestimmt Pl.','los','las'],['unbestimmt Sg.','un','una'],['unbestimmt Pl.','unos','unas']],[[ ['bestimmt Sg.','bestimmt Pl.','unbestimmt Sg.','unbestimmt Pl.'].indexOf(`${type} ${number==='Singular'?'Sg.':'Pl.'}`),gender==='maskulin'?1:2]]));
  }
  const contraction=word=>H.card('al und del',`<p><b>${word}</b> ist zusammengezogen: ${word==='al'?'<b>a + el = al</b> (Voy al cine.)':'<b>de + el = del</b> (al lado del banco)'}. Mit la, los, las wird nichts zusammengezogen: <i>a la estación, de los padres</i>.</p>`);
  const POSS={mi:['mein/e','Singular'],mis:['meine','Plural'],tu:['dein/e','Singular'],tus:['deine','Plural'],su:['sein/e, ihr/e, Ihr/e','Singular'],sus:['seine, ihre, Ihre','Plural'],nuestro:['unser','m. Sg.'],nuestra:['unsere','f. Sg.'],nuestros:['unsere','m. Pl.'],nuestras:['unsere','f. Pl.']};
  function possessiveCard(word,noun){
    const [de,form]=POSS[word];
    return H.card('Possessivbegleiter',`<p><b>${esc(word)}</b> = ${esc(de)} (${form}). Mi, tu und su richten sich nur nach der <b>Zahl</b> des Besitzes: mi hermano – <b>mis</b> hermanos${noun?`; hier: ${esc(word)} ${esc(noun)}`:''}.</p>`+H.table(['ein Besitz','mehrere'],[['mi','mis'],['tu','tus'],['su','sus']],[['mi','mis'].includes(word)?0:['tu','tus'].includes(word)?1:['su','sus'].includes(word)?2:-1]));
  }
  const QWORDS=[['qué','was / welche'],['quién','wer'],['dónde','wo'],['adónde','wohin'],['de dónde','woher'],['cuándo','wann'],['cómo','wie'],['cuánto','wie viel'],['cuántos','wie viele'],['por qué','warum'],['cuál','welcher / welche'],['con quién','mit wem']];
  function questionCard(found){
    return H.card('Fragewörter',`<p>Fragewörter tragen im Spanischen immer einen <b>Akzent</b> (qué, cómo, dónde …). Die Frage beginnt mit <b>¿</b> und endet mit <b>?</b>.${found==='por qué'?' Achtung: <b>por qué</b> (warum, zwei Wörter) – die Antwort beginnt mit <b>porque</b> (weil).':''}</p>`+H.table(['Spanisch','Deutsch'],QWORDS.map(([w,d])=>[w,d]),QWORDS.map(([w],i)=>w===found?i:-1).filter(i=>i>=0)));
  }
  const PREP={a:'Ziel / Richtung: Voy a Madrid. Uhrzeit: a las tres.',de:'Herkunft und Zugehörigkeit: Soy de Alemania. El libro de Ana.',en:'Ort und Verkehrsmittel: Vivo en Berlín. Voy en autobús.',con:'Begleitung oder Mittel: con mi hermana, pagar con tarjeta.',para:'Zweck oder Empfänger: para mí, para dos noches.',por:'Tageszeit und feste Wendungen: por la mañana, por favor.'};
  const prepositionCard=p=>H.card('Präposition '+p,`<p><b>${p}</b> – ${esc(PREP[p])}</p>`+H.table(['Präposition','Gebrauch'],Object.entries(PREP),[Object.keys(PREP).indexOf(p)]));
  const timeCard=()=>H.card('Uhrzeit',`<p><b>Es la una</b> (1 Uhr, Singular), sonst <b>Son las …</b>: Son las tres. „Um“ heißt <b>a la una / a las tres</b>.</p>`+H.table(['Spanisch','Bedeutung'],[['y cuarto','Viertel nach'],['y media','halb (30 Minuten nach)'],['menos cuarto','Viertel vor'],['de la mañana / de la tarde','morgens / nachmittags']]));
  const NUM_UNITS=['cero','uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez','once','doce','trece','catorce','quince','dieciséis','diecisiete','dieciocho','diecinueve','veinte'];
  const numberCard=()=>H.card('Zahlen',`<p>16–29 werden zusammengeschrieben: <b>dieciséis, veintiuno, veintidós</b>. Ab 31 mit <b>y</b>: <b>treinta y uno, cuarenta y dos</b>. Vor einem maskulinen Nomen wird uno zu un: <i>treinta y un años</i>.</p>`+H.table(['Zehner','Spanisch'],[['20','veinte'],['30','treinta'],['40','cuarenta'],['50','cincuenta'],['60','sesenta'],['70','setenta'],['80','ochenta'],['90','noventa'],['100','cien']]));
  const weatherCard=()=>H.card('Wetter mit hace',`<p>Wetter beschreibst du meist mit <b>hace</b>: hace sol, hace frío, hace calor, hace viento. Ausnahmen: <b>llueve</b> / <b>está lloviendo</b> (es regnet).</p><p>Nicht: <s>está frío</s> oder <s>hay frío</s> für das Wetter.</p>`);
  // Adjectives that change for gender (-o/-a) and number (-s).
  const ADJ=['cansado','casado','abierto','pequeño','rico','caro','simpático','enfermo','rojo','nuevo','largo','blanco','bonito','incluido','próximo','alto','español','alemán'];
  function adjectiveCard(word){
    const base=ADJ.find(a=>word===a||word===a.replace(/o$/,'a')||word===a+'s'||word===a.replace(/o$/,'as')||(a==='español'&&/^español(a|es|as)$/.test(word))||(a==='alemán'&&/^aleman(a|es|as)$/.test(word)));
    if(!base)return null;
    const fem=base==='español'?'española':base==='alemán'?'alemana':base.replace(/o$/,'a');
    const plm=base==='español'?'españoles':base==='alemán'?'alemanes':base+'s',plf=fem+'s';
    const cell=[[word===base?0:word===plm?1:-1,1],[word===fem?0:word===plf?1:-1,2]].filter(([r])=>r>=0);
    return H.card('Adjektiv angleichen',`<p>Adjektive passen sich an <b>Geschlecht und Zahl</b> des Nomens an. Sie stehen meist <b>nach</b> dem Nomen: <i>una casa pequeña, los coches rojos</i>. Adjektive auf -e (grande) und auf Konsonant (difícil) haben für m. und f. dieselbe Form.</p>`+H.grid(['','maskulin','feminin'],[['Singular',base,fem],['Plural',plm,plf]],cell));
  }
  const negationCard=()=>H.card('Verneinung',`<p><b>no</b> steht direkt <b>vor dem Verb</b> (und vor me, te, se …): <i>No tengo hijos. No me gusta la carne.</i> Ein deutsches „kein“ wird oft einfach zu no + Verb ohne Artikel: <i>No hay farmacia.</i></p>`);
  const tenerQue=()=>H.card('tener que + Infinitiv',`<p><b>tener que</b> + Infinitiv = müssen: <i>Tengo que trabajar.</i> Tener wird konjugiert, das zweite Verb bleibt im Infinitiv.</p>`);
  const irA=()=>H.card('ir a + Infinitiv',`<p><b>ir a</b> + Infinitiv drückt aus, was jemand vorhat: <i>Voy a comer.</i> Ohne Infinitiv nennt <b>ir a</b> das Ziel: <i>Voy a Madrid.</i></p>`);
  function commandCard(word){
    const [inf,de]=COMMANDS[word];
    return H.card('Aufforderung mit usted',`<p><b>${esc(word)}</b> ist die höfliche Aufforderung (usted) von <b>${esc(inf)}</b> (${esc(de)}). Verben auf -ar bekommen <b>-e</b> (tome, firme), Verben auf -er/-ir bekommen <b>-a</b> (beba, escriba). Die Schreibung kann sich ändern: marcar → marque, seguir → siga.</p>`);
  }
  // German meaning of a Spanish word or phrase from the course material.
  function meaning(text){
    const key=LOWER(text).replace(/[¿?¡!.]/g,'').trim();
    for(const rows of Object.values(window.ES_A1_VOCABULARY||{}))for(const [es,de] of rows)if(LOWER(es).replace(/[¿?¡!.]/g,'').trim()===key)return de;
    for(const l of window.ES_A1_DATA?.lessons||[])for(const [es,de] of l.phrases||[])if(LOWER(es).replace(/[¿?¡!.]/g,'').trim()===key)return de;
    return '';
  }
  function wrongNote(ctx){
    if(!ctx.chosen||ctx.ok)return '';
    const c=tokens(ctx.chosen),a=tokens(ctx.answer);
    let note='';
    const cv=c.map(t=>INDEX[t]).find(Boolean),av=a.map(t=>INDEX[t]).find(Boolean);
    if(cv&&av&&cv[0][0]===av[0][0]&&cv[0][1]!==av[0][1])note=`Deine Form gehört zu <b>${esc(PERSONS[cv[0][1]])}</b>, gesucht war <b>${esc(PERSONS[av[0][1]])}</b>.`;
    else if(cv&&av&&cv[0][0]!==av[0][0])note=`Du hast <b>${esc(cv[0][0])}</b> gewählt, hier passt <b>${esc(av[0][0])}</b>.`;
    return `<p class="gx-wrong">Deine Antwort: <b>${esc(ctx.chosen)}</b>${note?' – '+note:''}</p>`;
  }

  function explain(ctx){
    const answer=H.clean(ctx.answer),full=H.clean(ctx.sentence||''),aT=tokens(answer),sT=tokens(full||answer),cards=[],seen=new Set();
    const add=(key,c)=>{if(c&&!seen.has(key)&&cards.length<3){seen.add(key);cards.push(c);}};
    // A German answer (listening, reading) carries no Spanish grammar: then the Spanish sentence is analysed.
    const germanAnswer=/[äöüß]|\b(der|die|das|ein|eine|ist|und|nicht|ich|sie|er|wir|im|am|um|mit|pro)\b/i.test(answer)||/^[\d\s.,:€%-]+$/.test(answer);
    const scan=germanAnswer&&sT.length?sT:aT.length?aT:sT;
    if(germanAnswer&&full&&full!==answer)cards.push(H.card('Der spanische Satz',`<p lang="es"><b>${esc(full)}</b></p><p>Lösung: <b>${esc(answer)}</b></p>`));
    // 1. verbs in the answer (person from a subject pronoun or reflexive pronoun in the sentence if present)
    scan.forEach(t=>{
      if(COMMANDS[t]){add('cmd',commandCard(t));return;}
      if(t==='hay'){add('seh',serEstarHay('hay'));return;}
      if(['gusta','gustan','duele','duelen'].includes(t)){add('gustar',gustarCard(t));return;}
      const hits=INDEX[t];if(!hits)return;
      let [inf,person]=hits[0];
      if(hits.length>1){
        const i=sT.indexOf(t),before=sT[i-1],reflexive=REFL[before]!=null;
        const pool=hits.filter(h=>!!VERBS[h[0]].reflexive===reflexive);
        const p=SUBJ[before]?.[0]??(reflexive?REFL[before]:null);
        [inf,person]=(pool.length?pool:hits).find(h=>h[1]===p)||(pool.length?pool:hits)[0];
      }
      if(inf==='ser'||inf==='estar')add('seh',serEstarHay(inf));
      add('verb:'+inf,verbCard(inf,person,t));
    });
    // 2. small words
    scan.forEach((t,i)=>{
      const next=scan[i+1]||sT[sT.indexOf(t)+1];
      if(ARTICLES[t]&&next&&!INDEX[next])add('art',articleCard(t,next));
      else if(t==='al'||t==='del')add('contr',contraction(t));
      else if(POSS[t])add('poss',possessiveCard(t,next));
      else if(PREP[t]&&aT.length<=2)add('prep',prepositionCard(t));
      else if(adjectiveCard(t))add('adj',adjectiveCard(t));
    });
    // 3. patterns
    const s=' '+scan.join(' ')+' ',sf=' '+sT.join(' ')+' ';
    const q=QWORDS.map(([w])=>w).find(w=>(' '+scan.join(' ')+' ').includes(' '+w+' '));
    if(q)add('q',questionCard(q));
    if(/ hace (sol|frío|calor|viento|buen|mal)/.test(sf)||/ llueve | lloviendo /.test(sf))add('weather',weatherCard());
    if(/ (es la una|son las|a las|a la una|y media|y cuarto|menos cuarto) /.test(sf+s))add('time',timeCard());
    if(scan.some(t=>NUM_UNITS.includes(t)||/^(veinti|treinta|cuarenta|cincuenta|sesenta|setenta|ochenta|noventa|cien)/.test(t)))add('num',numberCard());
    if(/ no /.test(s))add('neg',negationCard());
    if(/ (tengo|tienes|tiene|tenemos|tienen) que /.test(sf))add('tq',tenerQue());
    if(/ (voy|vas|va|vamos|van) a [a-záéíóú]+(ar|er|ir) /.test(sf))add('ira',irA());
    // 4. no grammar point: German meaning of the solution
    if(!cards.length){const de=meaning(answer)||meaning(full);if(de)add('vocab',H.card('Bedeutung',`<p lang="es"><b>${esc(answer)}</b> = ${esc(de)}</p><p><small>Ein fester Ausdruck – präge ihn dir als Ganzes ein.</small></p>`));}
    if(!germanAnswer&&full&&answer&&full!==answer&&LOWER(full).includes(LOWER(answer))){
      const at=LOWER(full).indexOf(LOWER(answer));
      cards.push(H.card('Ganzer Satz',`<p lang="es">${esc(full.slice(0,at))}<span class="gx-mark">${esc(full.slice(at,at+answer.length))}</span>${esc(full.slice(at+answer.length))}</p>`));
    }
    const wrong=wrongNote(ctx);
    if(wrong&&cards.length)cards[0]={...cards[0],body:wrong+cards[0].body};
    return cards;
  }
  window.A1Explain.register('es',{explain,tokens,VERBS,INDEX});
})();
