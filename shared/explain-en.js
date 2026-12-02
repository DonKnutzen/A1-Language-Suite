/* English grammar explanations for the 💡 answer button.
   One engine, two explanation languages: 'en-fr' (anglais/, anglais-b1/: French) and 'en-de' (englisch/: German).
   First choice is the course's own authored rule for the grammar topic the exercise belongs to
   (so the explanation never goes beyond the lesson); short form cards and typical mistakes of
   French- or German-speaking learners are added only when the answer itself contains that form. */
(() => {
  'use strict';
  if(!window.A1Explain)return;
  let H;

  /* ---------- word lists ---------- */
  const SUBJ=['I','you','he','she','it','we','they'];
  const OBJ={me:'I',you:'you',him:'he',her:'she',it:'it',us:'we',them:'they'};
  const POSS={my:'I',your:'you',his:'he',her:'she',its:'it',our:'we',their:'they'};
  const BE={am:[0],'\'m':[0],is:[2],'\'s':[2],are:[1,3],'\'re':[1,3],"isn't":[2],"aren't":[1,3],was:[0,2],were:[1,3],"wasn't":[0,2],"weren't":[1,3]};
  const IRR={
    be:['was / were','been'],have:['had','had'],do:['did','done'],go:['went','gone'],come:['came','come'],get:['got','got'],make:['made','made'],take:['took','taken'],
    see:['saw','seen'],say:['said','said'],tell:['told','told'],give:['gave','given'],find:['found','found'],think:['thought','thought'],know:['knew','known'],
    leave:['left','left'],meet:['met','met'],buy:['bought','bought'],bring:['brought','brought'],eat:['ate','eaten'],drink:['drank','drunk'],write:['wrote','written'],
    read:['read','read'],speak:['spoke','spoken'],sleep:['slept','slept'],swim:['swam','swum'],run:['ran','run'],sit:['sat','sat'],stand:['stood','stood'],
    begin:['began','begun'],send:['sent','sent'],spend:['spent','spent'],lose:['lost','lost'],pay:['paid','paid'],put:['put','put'],cost:['cost','cost'],
    feel:['felt','felt'],keep:['kept','kept'],hear:['heard','heard'],fly:['flew','flown'],drive:['drove','driven'],ride:['rode','ridden'],wear:['wore','worn'],
    sing:['sang','sung'],teach:['taught','taught'],catch:['caught','caught'],choose:['chose','chosen'],break:['broke','broken'],forget:['forgot','forgotten'],
    understand:['understood','understood'],become:['became','become'],fall:['fell','fallen'],grow:['grew','grown'],build:['built','built'],sell:['sold','sold'],
    win:['won','won'],cut:['cut','cut'],let:['let','let'],set:['set','set'],hold:['held','held'],lend:['lent','lent'],steal:['stole','stolen'],show:['showed','shown'],
    take_off:['took off','taken off'],rise:['rose','risen'],hide:['hid','hidden'],shut:['shut','shut'],light:['lit','lit'],mean:['meant','meant'],draw:['drew','drawn']
  };
  const PAST={},PART={};
  Object.entries(IRR).forEach(([inf,[p,pp]])=>{p.split(' / ').forEach(x=>PAST[x]=inf);PART[pp]=inf;});
  // have got / has got is possession (A1), never a present perfect here
  delete PART.got;
  const ADJ=new Set('cheap long short big small old young tall fast slow warm cold hot nice large easy happy busy early late new high low near far clean quiet heavy light dark strong wide safe close loud soft hard friendly healthy funny pretty sunny rainy windy cloudy wet dry fit thin rich poor great good bad'.split(' '));
  function adjBase(w){
    w=String(w).toLowerCase();const m=w.match(/^(.+?)(er|est)$/);if(!m)return null;const st=m[1];
    for(const b of [st,st+'e',st.replace(/i$/,'y'),st.replace(/(.)\1$/,'$1')])if(ADJ.has(b))return b;
    return null;
  }
  const IRR_PLURAL={men:'man',women:'woman',children:'child',people:'person',feet:'foot',teeth:'tooth',mice:'mouse'};
  const VERBS=new Set(('live work study speak like love play watch go do have eat drink read write listen talk walk cook clean help need want start finish open close '+
    'call ask answer wait stay visit travel book pay buy sell wash brush get make take see come leave meet teach learn try carry fly cry tidy relax miss fix push '+
    'catch teach finish rain snow use say think know feel enjoy prefer hope plan decide agree arrive move change share check order rent send spend save lose '+
    'run swim sit stand begin bring wear sing drive ride sleep hear forget understand become grow build win keep').split(' '));
  const MODALS=['can',"can't",'cannot','could',"couldn't",'must',"mustn't",'should',"shouldn't",'might','may','will',"won't",'would',"wouldn't","'ll","'d"];
  const STATIVE=['know','like','love','hate','want','need','prefer','understand','believe','mean','own','belong','remember','seem'];
  const NUM_EN=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'];

  /* ---------- explanation-language strings ---------- */
  const T={
    fr:{
      rule:'La règle',lesson:n=>`leçon ${n}`,full:'Phrase complète',choice:'Ton choix',vocab:'Vocabulaire',text:'Dans le texte',wholeText:'Le texte complet',
      inText:a=>`Ce passage montre pourquoi <b>${a}</b> est correct.`,inWhole:a=>`La réponse <b>${a}</b> se trouve dans ce texte – relis-le ou réécoute-le attentivement.`,
      yesNo:(q,a)=>`L’affirmation « ${q} » est <b>${a}</b>. Compare-la mot à mot avec le texte ou l’audio – souvent un seul détail change : un nombre, une heure, un lieu, une personne ou un jour.`,
      ad:'L’annonce qui correspond',situation:'Situation',adTip:'Conseil : cherche les mots-clés de la situation (quoi ? quand ? où ? pour qui ?) dans les textes. Souvent deux textes parlent du même thème – c’est un détail qui décide.',
      with:'avec',
      pron:{title:'Pronoms personnels',head:['Sujet','Complément','Possessif','Français'],rows:[['I','me','my','je, me, mon/ma'],['you','you','your','tu/vous, te, ton/ta, votre'],['he','him','his','il, le/lui, son/sa (à lui)'],['she','her','her','elle, la/lui, son/sa (à elle)'],['it','it','its','il/elle (chose, animal)'],['we','us','our','nous, notre'],['they','them','their','ils/elles, les/leur, leur(s)']],
        subj:'Le <b>sujet</b> fait l’action et se place devant le verbe.',obj:'Après un verbe ou une préposition (<i>with, for, to</i>…), on prend la forme <b>complément</b> : <i>I like <b>him</b>. Come with <b>us</b>.</i>',
        you:'<b>you</b> = tu <b>et</b> vous : l’anglais ne fait pas de différence.',they:'<b>they</b> = ils <b>et</b> elles : pas de genre au pluriel.',it:'<b>it</b> remplace une chose ou un animal : <i>The bag? <b>It</b> is red.</i>'},
      poss:{title:'Possessif : his ou her ?',body:'En anglais, le possessif dépend du <b>possesseur</b>, pas de l’objet possédé. Le français « sa mère » devient <i><b>his</b> mother</i> (la mère de Tom) ou <i><b>her</b> mother</i> (la mère d’Anna).',
        inv:'Le possessif ne s’accorde jamais : <i>my brother, my sisters</i>.'},
      be:{title:'Le verbe be',head:['Sujet','Présent','Négation','Passé'],
        age:'Pour l’âge, l’anglais utilise <b>be</b>, pas « avoir » : <i>I <b>am</b> 30.</i> (J’ai 30 ans.) De même : <i>I am hungry / cold</i> = j’ai faim / froid.',
        short:'À l’oral et dans les messages, on contracte : I’m, you’re, he’s, isn’t, aren’t.',past:'Au passé : <b>was</b> avec I, he, she, it – <b>were</b> avec you, we, they.'},
      have:{title:'have ou has ?',body:'<b>has</b> seulement avec <b>he, she, it</b> (et un nom singulier : <i>my sister <b>has</b></i>). Partout ailleurs : <b>have</b>.',
        got:'<b>have got / has got</b> veut dire la même chose (surtout en anglais britannique) : <i>She’s got two brothers.</i>',
        neg:'Négation et question avec <b>do / does</b> : <i>I don’t have a car. Does she have a sister?</i>'},
      doQ:{title:'do / does / did',body:'Pour les questions et la négation du présent simple, l’anglais a besoin de l’auxiliaire <b>do</b> – il n’existe pas d’équivalent de « est-ce que » : <i><b>Do</b> you work? I <b>don’t</b> work.</i>',
        does:'Avec <b>he, she, it</b> : <b>does / doesn’t</b>. Le -s passe sur l’auxiliaire, le verbe reste à la <b>forme de base</b> : <i>She doesn’t <b>work</b></i> (pas ~~works~~).',
        did:'Au passé, <b>did / didn’t</b> pour toutes les personnes, puis la <b>forme de base</b> : <i>Did you <b>go</b>? I didn’t <b>see</b> him</i> (pas ~~went~~, ~~saw~~).',
        head:['','Question','Négation'],rows:[['I / you / we / they','<b>Do</b> you work?','I <b>don’t</b> work.'],['he / she / it','<b>Does</b> she work?','She <b>doesn’t</b> work.'],['passé (toutes)','<b>Did</b> you work?','I <b>didn’t</b> work.']]},
      s3:{title:'Présent simple : -s avec he / she / it',body:v=>`<b>${v}</b> : au présent simple, il faut un <b>-s</b> avec <b>he, she, it</b> ou un nom singulier. Les francophones l’oublient souvent, car on ne l’entend pas en français (« il travaille »).`,
        head:['Règle','Exemple'],rows:[['la plupart des verbes : + <b>-s</b>','work → work<b>s</b>, live → live<b>s</b>'],['-o, -s, -sh, -ch, -x : + <b>-es</b>','go → go<b>es</b>, watch → watch<b>es</b>'],['consonne + y : y → <b>-ies</b>','study → stud<b>ies</b> (mais play → plays)'],['irrégulier','have → <b>has</b>, do → <b>does</b>']]},
      base:{title:'Forme de base',body:'Avec <b>I, you, we, they</b> (et un nom pluriel), le verbe au présent simple garde sa <b>forme de base</b>, sans -s : <i>I live, they work</i>. Pas de « be » en plus : ~~I am live~~.'},
      cont:{title:'be + -ing (présent continu)',body:'Pour ce qui se passe <b>maintenant</b> ou en ce moment : <b>am / is / are + verbe en -ing</b>. Le français dit simplement « je travaille » ou « je suis en train de travailler ».',
        past:'Au passé : <b>was / were + -ing</b> pour une action en cours à un moment du passé : <i>I was cooking when you called.</i>',
        head:['Règle d’écriture','Exemple'],rows:[['la plupart des verbes : + -ing','work → work<b>ing</b>'],['e muet final disparaît','make → mak<b>ing</b>, write → writ<b>ing</b>'],['voyelle courte + consonne : on double','sit → sit<b>ting</b>, swim → swim<b>ming</b>'],['-ie → -ying','lie → l<b>ying</b>']],
        stative:'Les verbes d’état (<i>know, like, want, need, understand</i>) ne se mettent normalement pas en -ing : <i>I <b>know</b></i>, pas ~~I am knowing~~.'},
      simpleCont:'Habitude, fréquence (<i>usually, every day</i>) → présent simple. Maintenant, en ce moment (<i>now, at the moment, today</i>) → be + -ing.',
      past:{title:'Prétérit (passé simple)',reg:'Verbe <b>régulier</b> : + <b>-ed</b> (live → live<b>d</b>, stop → stop<b>ped</b>, study → stud<b>ied</b>).',irr:(f,v)=>`<b>${f}</b> est le prétérit <b>irrégulier</b> de <b>${v}</b> : à apprendre par cœur.`,
        same:'Une seule forme pour toutes les personnes : <i>I went, she went, they went</i>.',fr:'Le passé composé français (« je suis allé, j’ai mangé ») se traduit le plus souvent par le prétérit quand le moment est terminé (<i>yesterday, last week, in 2019</i>) : <i>I <b>went</b> there yesterday.</i>'},
      perfect:{title:'Present perfect',body:'<b>have / has + participe passé</b> relie le passé au présent : expérience (<i>ever, never</i>), résultat visible maintenant, ou durée qui continue (<i>for, since</i>).',
        fr:'Piège : « J’habite ici <b>depuis</b> 3 ans » → <i>I <b>have lived</b> here <b>for</b> three years</i> (pas ~~I live here since~~). Et avec un moment terminé (<i>yesterday, last year</i>), pas de present perfect : <i>I <b>saw</b> him yesterday.</i>',
        pp:(f,v)=>`<b>${f}</b> = participe passé de <b>${v}</b>.`},
      pastPerfect:{title:'Plus-que-parfait (past perfect)',body:'<b>had + participe passé</b> : ce qui s’était passé <b>avant</b> un autre moment du passé – comme le plus-que-parfait français (« le train était déjà parti ») : <i>When I arrived, the train <b>had</b> already <b>left</b>.</i> Même forme <b>had</b> pour toutes les personnes.'},
      forSince:{title:'for ou since ?',body:'<b>for</b> + durée (<i>for two years, for a week</i>) · <b>since</b> + point de départ (<i>since 2020, since Monday</i>). Les deux traduisent « depuis » ; <b>for</b> peut aussi vouloir dire « pendant ».'},
      art:{title:'a ou an ?',body:'<b>an</b> devant un <b>son</b> de voyelle, <b>a</b> devant un son de consonne : <i>an apple, an orange, a book</i>. C’est le son qui compte, pas la lettre : <i>an hour</i> (h muet), <i>a university</i> (« you »).',
        job:'Pour un métier, l’anglais met l’article : <i>She is <b>a</b> teacher.</i> (Elle est professeure.)'},
      demo:{title:'this, that, these, those',head:['','près','loin'],rows:[['singulier','<b>this</b> (ce…-ci)','<b>that</b> (ce…-là)'],['pluriel','<b>these</b>','<b>those</b>']],body:'Le démonstratif s’accorde en <b>nombre</b> : <i>this bag → these bags</i>.'},
      there:{title:'there is / there are',body:'« il y a » = <b>there is</b> + singulier, <b>there are</b> + pluriel : <i>There <b>is</b> a park. There <b>are</b> two shops.</i>',past:'Au passé : <b>there was / there were</b>.',q:'Question : <i>Is there…? Are there…?</i> Négation : <i>There isn’t / There aren’t…</i>'},
      time:{title:'Prépositions de temps : at, on, in',head:['','pour','Exemple'],rows:[['at','heure précise, moment','at 8 o’clock, at night, at the weekend'],['on','jour, date','on Monday, on 3 May'],['in','mois, saison, année, partie de la journée','in June, in winter, in 2024, in the morning']]},
      place:{title:'Prépositions de lieu',head:['Anglais','Français'],rows:[['in','dans'],['on','sur'],['under','sous'],['next to','à côté de'],['behind','derrière'],['in front of','devant'],['between','entre'],['opposite','en face de'],['at','à (un point précis : at home, at work, at the station)']]},
      modal:{title:'Verbe modal',body:m=>`<b>${m}</b> est un verbe modal : même forme pour toutes les personnes (pas de -s : <i>she ${m.replace(/n't$/,'')}</i>), puis la <b>forme de base</b> sans <i>to</i> : <i>I can <b>swim</b></i>, pas ~~I can to swim~~.`,
        q:'Question : le modal passe devant le sujet – <i><b>Can</b> you help me?</i> Négation : <i>can’t, mustn’t, shouldn’t</i>.',
        must:'Attention : <b>mustn’t</b> = interdiction (« tu ne dois pas »), <b>don’t have to</b> = pas d’obligation (« tu n’es pas obligé »).'},
      would:{title:'would like / want',body:'<b>would like</b> (’d like) = je voudrais, plus poli que <b>want</b>. + nom : <i>I’d like a coffee.</i> + <b>to</b> + verbe : <i>I’d like <b>to</b> book a table.</i>'},
      comp:{title:'Comparatif et superlatif',head:['Adjectif','Comparatif','Superlatif'],rows:[['court : + -er / -est','cheap → cheap<b>er</b>','the cheap<b>est</b>'],['-y → -ier / -iest','easy → eas<b>ier</b>','the eas<b>iest</b>'],['voyelle + consonne : on double','big → big<b>ger</b>','the big<b>gest</b>'],['long : more / most','expensive → <b>more</b> expensive','the <b>most</b> expensive'],['irrégulier','good → <b>better</b>, bad → <b>worse</b>','the <b>best</b>, the <b>worst</b>']],
        than:'« plus … que » = <b>-er than</b> ou <b>more … than</b> – jamais les deux : ~~more cheaper~~.'},
      quant:{title:'some / any – much / many',body:'<b>some</b> dans les phrases affirmatives (et les offres : <i>Would you like some tea?</i>), <b>any</b> dans les questions et les négations : <i>Have you got any milk? There isn’t any bread.</i>',
        many:'<b>many</b> + pluriel dénombrable (<i>how many apples</i>), <b>much</b> + indénombrable (<i>how much water, how much money</i>). <i>How much is it?</i> = Combien ça coûte ?'},
      qw:{title:'Mots interrogatifs',rows:[['what','que / quoi / quel'],['where','où'],['when','quand'],['who','qui'],['why','pourquoi'],['how','comment'],['how old','quel âge'],['how much / how many','combien'],['which','lequel / quel (choix)'],['whose','à qui']],head:['Anglais','Français']},
      freq:{title:'Adverbes de fréquence',body:'<i>always, usually, often, sometimes, never</i> se placent <b>devant le verbe</b> (<i>I <b>often</b> cook</i>) mais <b>après be</b> (<i>She is <b>always</b> late</i>).'},
      imp:{title:'Impératif',body:'Pour une consigne : la <b>forme de base</b> seule, sans sujet : <i>Turn left. Open the door.</i> Négation : <b>Don’t</b> + forme de base : <i>Don’t run!</i>'},
      future:{title:'will ou going to ?',body:'<b>going to</b> + verbe : projet déjà décidé ou ce que l’on voit venir (<i>Look at the clouds – it’s going to rain</i>). <b>will</b> : décision prise sur le moment, promesse, prévision (<i>I’ll help you</i>). Rendez-vous fixé : présent continu (<i>I’m meeting Sam at six</i>).'},
      cond:{title:'Phrases avec if',head:['Type','si …','alors …'],rows:[['réel (futur)','if + présent','will + base'],['imaginé (présent)','if + prétérit','would + base']],
        body:'Comme en français, pas de <i>will</i> ni de <i>would</i> après <b>if</b> : <i>If it <b>rains</b>, we will stay</i> (si + présent). <i>If I <b>had</b> time, I would travel</i> (si + imparfait → prétérit).'},
      passive:{title:'Le passif',body:'<b>be</b> (au bon temps) + <b>participe passé</b> : <i>The bridge <b>was built</b> in 1900. The room <b>is cleaned</b> every day.</i> Celui qui fait l’action : <b>by</b>. Le passif est plus fréquent en anglais qu’en français, où l’on dit souvent « on ».'},
      rel:{title:'Pronoms relatifs',head:['Anglais','pour'],rows:[['who','des personnes (qui)'],['which','des choses (qui / que)'],['that','personnes ou choses (relative déterminative)'],['whose','dont / de qui (possession)'],['where','un lieu (où)']]},
      ger:{title:'-ing ou to + verbe ?',body:'Après <i>enjoy, avoid, mind, finish, suggest, keep</i> et après une préposition : verbe en <b>-ing</b> (<i>I enjoy <b>cooking</b>. Thanks for <b>helping</b>.</i>). Après <i>want, decide, hope, plan, need, would like</i> : <b>to</b> + verbe (<i>I decided <b>to stay</b></i>).'},
      used:{title:'used to',body:'<b>used to</b> + base = une habitude ou un état passé qui n’existe plus (« avant, je … » – souvent l’imparfait français) : <i>I <b>used to</b> live in Paris.</i> Question / négation : <i>Did you use to…? I didn’t use to…</i>'},
      plural:{title:'Le pluriel des noms',head:['Règle','Exemple'],rows:[['la plupart : + -s','book → book<b>s</b>, orange → orange<b>s</b>'],['-s, -sh, -ch, -x, -o : + -es','bus → bus<b>es</b>, watch → watch<b>es</b>, tomato → tomato<b>es</b>'],['consonne + y : -ies','city → cit<b>ies</b> (mais day → days)'],['irrégulier','man → <b>men</b>, woman → <b>women</b>, child → <b>children</b>, person → <b>people</b>']],note:'En français, le -s du pluriel est muet ; en anglais, on l’entend : <i>books</i> [s], <i>bags</i> [z], <i>buses</i> [ɪz]. Après un nombre supérieur à un, toujours le pluriel : <i>two oranges</i>.'},
      clock:{title:'Lire l’heure',head:['Heure','Anglais'],rows:[['6:00','six o’clock'],['6:10','ten <b>past</b> six'],['6:15','(a) quarter <b>past</b> six'],['6:30','half <b>past</b> six'],['6:45','(a) quarter <b>to</b> seven'],['6:50','ten <b>to</b> seven']],note:'<b>past</b> = après l’heure, <b>to</b> = avant l’heure suivante. Attention : <i>half past six</i> = 6 h 30. On peut aussi dire les chiffres : <i>six thirty</i>.'},
      link:{title:'Connecteurs',rows:[['and','et'],['but','mais'],['because','parce que'],['so','donc'],['although / even though','bien que (+ phrase)'],['however','cependant (souvent en début de phrase, suivi d’une virgule)'],['despite / in spite of','malgré (+ nom ou -ing)'],['unless','à moins que'],['while','pendant que']],head:['Anglais','Français']}
    },
    de:{
      rule:'Die Regel',lesson:n=>`Lektion ${n}`,full:'Ganzer Satz',choice:'Deine Wahl',vocab:'Wortschatz',text:'Im Text',wholeText:'Der ganze Text',
      inText:a=>`Diese Stelle zeigt, warum <b>${a}</b> richtig ist.`,inWhole:a=>`Die Antwort <b>${a}</b> steht in diesem Text – lies oder hör ihn noch einmal genau.`,
      yesNo:(q,a)=>`Die Aussage „${q}“ ist <b>${a}</b>. Vergleiche sie Wort für Wort mit dem Text oder der Aufnahme – meist unterscheidet sich nur ein Detail: Zahl, Uhrzeit, Ort, Person oder Tag.`,
      ad:'Der passende Text',situation:'Situation',adTip:'Tipp: Suche die Schlüsselwörter der Situation (was? wann? wo? für wen?) in den Texten. Oft geht es in zwei Texten um dasselbe Thema – ein Detail entscheidet.',
      with:'bei',
      pron:{title:'Personalpronomen',head:['Subjekt','Objekt','Possessiv','Deutsch'],rows:[['I','me','my','ich, mich/mir, mein'],['you','you','your','du/Sie/ihr, dich/dir, dein/Ihr'],['he','him','his','er, ihn/ihm, sein'],['she','her','her','sie, sie/ihr, ihr'],['it','it','its','es (Sache, Tier), sein'],['we','us','our','wir, uns, unser'],['they','them','their','sie, sie/ihnen, ihr']],
        subj:'Das <b>Subjekt</b> handelt und steht vor dem Verb.',obj:'Nach einem Verb oder einer Präposition (<i>with, for, to</i> …) steht die <b>Objektform</b> – es gibt keinen Unterschied zwischen Akkusativ und Dativ: <i>I like <b>him</b>. I give <b>him</b> the book.</i>',
        you:'<b>you</b> = du, ihr <b>und</b> Sie – Englisch unterscheidet nicht.',they:'<b>they</b> = sie (Plural), für Männer und Frauen.',it:'<b>it</b> steht für Sachen und Tiere – auch wenn das deutsche Wort männlich oder weiblich ist: <i>The table? <b>It</b> is new.</i> (nicht ~~he~~)'},
      poss:{title:'Possessiv: his oder her?',body:'Wie im Deutschen richtet sich das Possessiv nach dem <b>Besitzer</b>: <i><b>his</b> mother</i> (seine Mutter), <i><b>her</b> father</i> (ihr Vater). Für Sachen und Tiere: <b>its</b>.',
        inv:'Das englische Possessiv hat keine Endungen: <i>my brother, my sister, my books</i>.'},
      be:{title:'Das Verb be',head:['Subjekt','Gegenwart','Verneinung','Vergangenheit'],
        age:'Beim Alter steht <b>be</b>: <i>I <b>am</b> 30 (years old).</i>',
        short:'Gesprochen und in Nachrichten verkürzt man: I’m, you’re, he’s, isn’t, aren’t.',past:'Vergangenheit: <b>was</b> bei I, he, she, it – <b>were</b> bei you, we, they.'},
      have:{title:'have oder has?',body:'<b>has</b> nur bei <b>he, she, it</b> (und einem Nomen im Singular: <i>my sister <b>has</b></i>). Sonst: <b>have</b>.',
        got:'<b>have got / has got</b> bedeutet dasselbe (vor allem britisch): <i>She’s got two brothers.</i>',
        neg:'Verneinung und Frage mit <b>do / does</b>: <i>I don’t have a car. Does she have a sister?</i>'},
      doQ:{title:'do / does / did',body:'Fragen und Verneinung im Present Simple brauchen das Hilfsverb <b>do</b>. Man stellt nicht einfach das Verb um wie im Deutschen (~~Work you?~~): <i><b>Do</b> you work? I <b>don’t</b> work.</i>',
        does:'Bei <b>he, she, it</b>: <b>does / doesn’t</b>. Das -s steht dann beim Hilfsverb, das Hauptverb bleibt in der <b>Grundform</b>: <i>She doesn’t <b>work</b></i> (nicht ~~works~~).',
        did:'In der Vergangenheit <b>did / didn’t</b> für alle Personen, danach die <b>Grundform</b>: <i>Did you <b>go</b>? I didn’t <b>see</b> him</i> (nicht ~~went~~, ~~saw~~).',
        head:['','Frage','Verneinung'],rows:[['I / you / we / they','<b>Do</b> you work?','I <b>don’t</b> work.'],['he / she / it','<b>Does</b> she work?','She <b>doesn’t</b> work.'],['Vergangenheit (alle)','<b>Did</b> you work?','I <b>didn’t</b> work.']]},
      s3:{title:'Present Simple: -s bei he / she / it',body:v=>`<b>${v}</b>: Im Present Simple bekommt das Verb bei <b>he, she, it</b> (oder einem Nomen im Singular) ein <b>-s</b> – das ist die einzige Personalendung im Englischen und wird leicht vergessen.`,
        head:['Regel','Beispiel'],rows:[['meist: + <b>-s</b>','work → work<b>s</b>, live → live<b>s</b>'],['-o, -s, -sh, -ch, -x: + <b>-es</b>','go → go<b>es</b>, watch → watch<b>es</b>'],['Konsonant + y: y → <b>-ies</b>','study → stud<b>ies</b> (aber play → plays)'],['unregelmäßig','have → <b>has</b>, do → <b>does</b>']]},
      base:{title:'Grundform',body:'Bei <b>I, you, we, they</b> (und Nomen im Plural) steht im Present Simple die <b>Grundform</b> ohne -s: <i>I live, they work</i>. Kein zusätzliches „be“: ~~I am live~~.'},
      cont:{title:'be + -ing (Present Continuous)',body:'Für das, was <b>gerade jetzt</b> oder vorübergehend passiert: <b>am / is / are + Verb mit -ing</b>. Das Deutsche hat dafür keine eigene Form („ich arbeite gerade“).',
        past:'Vergangenheit: <b>was / were + -ing</b> für eine Handlung, die zu einem Zeitpunkt gerade lief: <i>I was cooking when you called.</i>',
        head:['Schreibregel','Beispiel'],rows:[['meist: + -ing','work → work<b>ing</b>'],['stummes -e fällt weg','make → mak<b>ing</b>, write → writ<b>ing</b>'],['kurzer Vokal + Konsonant: verdoppeln','sit → sit<b>ting</b>, swim → swim<b>ming</b>'],['-ie → -ying','lie → l<b>ying</b>']],
        stative:'Zustandsverben (<i>know, like, want, need, understand</i>) stehen normalerweise nicht in der -ing-Form: <i>I <b>know</b></i>, nicht ~~I am knowing~~.'},
      simpleCont:'Gewohnheit, Häufigkeit (<i>usually, every day</i>) → Present Simple. Jetzt, gerade (<i>now, at the moment, today</i>) → be + -ing.',
      past:{title:'Past Simple',reg:'<b>Regelmäßig</b>: + <b>-ed</b> (live → live<b>d</b>, stop → stop<b>ped</b>, study → stud<b>ied</b>).',irr:(f,v)=>`<b>${f}</b> ist die <b>unregelmäßige</b> Vergangenheitsform von <b>${v}</b> – auswendig lernen.`,
        same:'Eine Form für alle Personen: <i>I went, she went, they went</i>.',fr:'Das deutsche Perfekt („ich bin gegangen, ich habe gegessen“) wird bei abgeschlossener Zeit (<i>yesterday, last week, in 2019</i>) zum Past Simple: <i>I <b>went</b> there yesterday.</i>'},
      perfect:{title:'Present Perfect',body:'<b>have / has + Partizip</b> verbindet Vergangenheit und Gegenwart: Erfahrung (<i>ever, never</i>), Ergebnis, das jetzt sichtbar ist, oder Dauer bis jetzt (<i>for, since</i>).',
        fr:'Falle: „Ich wohne <b>seit</b> drei Jahren hier“ → <i>I <b>have lived</b> here <b>for</b> three years</i> (nicht ~~I live here since~~). Und mit abgeschlossener Zeit (<i>yesterday, last year</i>) kein Present Perfect, obwohl man im Deutschen Perfekt sagt: <i>I <b>saw</b> him yesterday.</i>',
        pp:(f,v)=>`<b>${f}</b> = Partizip (3. Form) von <b>${v}</b>.`},
      pastPerfect:{title:'Past Perfect',body:'<b>had + Partizip</b>: was <b>vorher</b> in der Vergangenheit passiert war – wie das deutsche Plusquamperfekt („der Zug war schon abgefahren“): <i>When I arrived, the train <b>had</b> already <b>left</b>.</i> Auch hier immer <b>had</b>, nie „was“: ~~the train was left~~.'},
      forSince:{title:'for oder since?',body:'<b>for</b> + Zeitdauer (<i>for two years, for a week</i>) · <b>since</b> + Zeitpunkt (<i>since 2020, since Monday</i>). Beide entsprechen „seit“; <b>for</b> kann auch „lang“ bedeuten (<i>for two hours</i> = zwei Stunden lang).'},
      art:{title:'a oder an?',body:'<b>an</b> vor einem Vokal-<b>Laut</b>, <b>a</b> vor einem Konsonanten-Laut: <i>an apple, an orange, a book</i>. Es zählt der Laut, nicht der Buchstabe: <i>an hour</i> (stummes h), <i>a university</i> („ju“).',
        job:'Bei Berufen steht im Englischen der Artikel: <i>She is <b>a</b> teacher.</i> (Sie ist Lehrerin.)'},
      demo:{title:'this, that, these, those',head:['','nah','fern'],rows:[['Singular','<b>this</b> (dies hier)','<b>that</b> (das dort)'],['Plural','<b>these</b>','<b>those</b>']],body:'Das Demonstrativ richtet sich nach der <b>Zahl</b>: <i>this bag → these bags</i>.'},
      there:{title:'there is / there are',body:'„es gibt“ = <b>there is</b> + Singular, <b>there are</b> + Plural: <i>There <b>is</b> a park. There <b>are</b> two shops.</i> (nicht ~~it gives~~)',past:'Vergangenheit: <b>there was / there were</b>.',q:'Frage: <i>Is there …? Are there …?</i> Verneinung: <i>There isn’t / There aren’t …</i>'},
      time:{title:'Zeitpräpositionen: at, on, in',head:['','für','Beispiel'],rows:[['at','Uhrzeit, Zeitpunkt','at 8 o’clock, at night, at the weekend'],['on','Tag, Datum','on Monday, on 3 May'],['in','Monat, Jahreszeit, Jahr, Tageszeit','in June, in winter, in 2024, in the morning']]},
      place:{title:'Ortspräpositionen',head:['Englisch','Deutsch'],rows:[['in','in'],['on','auf / an'],['under','unter'],['next to','neben'],['behind','hinter'],['in front of','vor'],['between','zwischen'],['opposite','gegenüber'],['at','an / bei (Punkt: at home, at work, at the station)']]},
      modal:{title:'Modalverb',body:m=>`<b>${m}</b> ist ein Modalverb: gleiche Form für alle Personen (kein -s: <i>she ${m.replace(/n't$/,'')}</i>), danach die <b>Grundform</b> ohne <i>to</i>: <i>I can <b>swim</b></i>, nicht ~~I can to swim~~. Anders als im Deutschen steht das zweite Verb direkt dahinter, nicht am Satzende.`,
        q:'Frage: Das Modalverb steht vor dem Subjekt – <i><b>Can</b> you help me?</i> Verneinung: <i>can’t, mustn’t, shouldn’t</i>.',
        must:'Falle: <b>mustn’t</b> = Verbot („darf nicht“), <b>don’t have to</b> = keine Pflicht („muss nicht“).'},
      would:{title:'would like / want',body:'<b>would like</b> (’d like) = ich möchte, höflicher als <b>want</b>. + Nomen: <i>I’d like a coffee.</i> + <b>to</b> + Verb: <i>I’d like <b>to</b> book a table.</i> Vorsicht: <i>I will</i> heißt „ich werde“, nicht „ich will“.'},
      comp:{title:'Steigerung',head:['Adjektiv','Komparativ','Superlativ'],rows:[['kurz: + -er / -est','cheap → cheap<b>er</b>','the cheap<b>est</b>'],['-y → -ier / -iest','easy → eas<b>ier</b>','the eas<b>iest</b>'],['Vokal + Konsonant: verdoppeln','big → big<b>ger</b>','the big<b>gest</b>'],['lang: more / most','expensive → <b>more</b> expensive','the <b>most</b> expensive'],['unregelmäßig','good → <b>better</b>, bad → <b>worse</b>','the <b>best</b>, the <b>worst</b>']],
        than:'„als“ beim Vergleich = <b>than</b> (nicht ~~as~~): <i>cheaper <b>than</b></i>. Nie doppelt steigern: ~~more cheaper~~.'},
      quant:{title:'some / any – much / many',body:'<b>some</b> in Aussagesätzen (und Angeboten: <i>Would you like some tea?</i>), <b>any</b> in Fragen und Verneinungen: <i>Have you got any milk? There isn’t any bread.</i>',
        many:'<b>many</b> + zählbarer Plural (<i>how many apples</i>), <b>much</b> + Unzählbares (<i>how much water, how much money</i>). <i>How much is it?</i> = Wie viel kostet das?'},
      qw:{title:'Fragewörter',rows:[['what','was / welche(r)'],['where','wo / wohin'],['when','wann'],['who','wer'],['why','warum'],['how','wie'],['how old','wie alt'],['how much / how many','wie viel / wie viele'],['which','welche(r) (Auswahl)'],['whose','wessen']],head:['Englisch','Deutsch']},
      freq:{title:'Häufigkeitsadverbien',body:'<i>always, usually, often, sometimes, never</i> stehen <b>vor dem Verb</b> (<i>I <b>often</b> cook</i>), aber <b>nach be</b> (<i>She is <b>always</b> late</i>) – anders als im Deutschen nicht hinter dem Verb (~~I cook often~~ klingt falsch).'},
      imp:{title:'Imperativ',body:'Aufforderung: nur die <b>Grundform</b>, ohne Subjekt: <i>Turn left. Open the door.</i> Verneinung: <b>Don’t</b> + Grundform: <i>Don’t run!</i>'},
      future:{title:'will oder going to?',body:'<b>going to</b> + Verb: schon gefasster Plan oder etwas, das man kommen sieht (<i>Look at the clouds – it’s going to rain</i>). <b>will</b>: spontaner Entschluss, Versprechen, Vorhersage (<i>I’ll help you</i>). Fester Termin: Present Continuous (<i>I’m meeting Sam at six</i>). Achtung: <i>will</i> ≠ „wollen“.'},
      cond:{title:'Sätze mit if',head:['Typ','if …','dann …'],rows:[['real (Zukunft)','if + Present','will + Grundform'],['gedacht (Gegenwart)','if + Past','would + Grundform']],
        body:'Nach <b>if</b> steht kein <i>will</i> und kein <i>would</i>: <i>If it <b>rains</b>, we will stay. If I <b>had</b> time, I would travel</i> (wenn ich Zeit hätte). Achtung: „wenn“ als Bedingung = <b>if</b>, „wenn“ = sobald/immer wenn = <b>when</b>.'},
      passive:{title:'Passiv',body:'<b>be</b> (in der passenden Zeit) + <b>Partizip</b>: <i>The bridge <b>was built</b> in 1900. The room <b>is cleaned</b> every day.</i> Wer es tut: <b>by</b>. Anders als im Deutschen bildet man das Passiv mit <b>be</b>, nicht mit „werden“ – <i>will</i> wäre Zukunft.'},
      rel:{title:'Relativpronomen',head:['Englisch','für'],rows:[['who','Personen (der / die)'],['which','Sachen (der / die / das)'],['that','Personen oder Sachen (notwendiger Relativsatz)'],['whose','dessen / deren'],['where','Orte (wo)']]},
      ger:{title:'-ing oder to + Verb?',body:'Nach <i>enjoy, avoid, mind, finish, suggest, keep</i> und nach Präpositionen: <b>-ing</b> (<i>I enjoy <b>cooking</b>. Thanks for <b>helping</b>.</i>). Nach <i>want, decide, hope, plan, need, would like</i>: <b>to</b> + Verb (<i>I decided <b>to stay</b></i>).'},
      used:{title:'used to',body:'<b>used to</b> + Grundform = frühere Gewohnheit oder früherer Zustand, der vorbei ist („früher habe ich …“): <i>I <b>used to</b> live in Paris.</i> Frage / Verneinung: <i>Did you use to …? I didn’t use to …</i>'},
      plural:{title:'Plural der Nomen',head:['Regel','Beispiel'],rows:[['meist: + -s','book → book<b>s</b>, orange → orange<b>s</b>'],['-s, -sh, -ch, -x, -o: + -es','bus → bus<b>es</b>, watch → watch<b>es</b>, tomato → tomato<b>es</b>'],['Konsonant + y: -ies','city → cit<b>ies</b> (aber day → days)'],['unregelmäßig','man → <b>men</b>, woman → <b>women</b>, child → <b>children</b>, person → <b>people</b>']],note:'Anders als im Deutschen gibt es fast nur eine Pluralendung: <b>-s</b>. Nach Zahlen über eins steht immer der Plural: <i>two oranges</i>.'},
      clock:{title:'Die Uhrzeit',head:['Uhrzeit','Englisch'],rows:[['6:00','six o’clock'],['6:10','ten <b>past</b> six'],['6:15','(a) quarter <b>past</b> six'],['6:30','half <b>past</b> six'],['6:45','(a) quarter <b>to</b> seven'],['6:50','ten <b>to</b> seven']],note:'<b>past</b> = nach, <b>to</b> = vor. Achtung: <i>half past six</i> = 6:30 – also „halb sieben“, nicht „halb sechs“! Man kann auch die Ziffern sagen: <i>six thirty</i>.'},
      link:{title:'Satzverbindungen',rows:[['and','und'],['but','aber'],['because','weil (normale Wortstellung!)'],['so','also / deshalb'],['although / even though','obwohl (+ Satz)'],['however','jedoch (meist am Satzanfang, mit Komma)'],['despite / in spite of','trotz (+ Nomen oder -ing)'],['unless','außer wenn'],['while','während']],head:['Englisch','Deutsch']}
    }
  };

  /* ---------- course index: which grammar topic does this exercise belong to? ---------- */
  const norm=s=>String(s||'').toLowerCase().replace(/[’‘`]/g,"'").replace(/[^a-z0-9'_]+/g,' ').trim();
  let INDEX=null;
  function courseIndex(){
    if(INDEX)return INDEX;
    INDEX={sentence:new Map(),prompt:new Map()};
    const lessons=window.EN_A1_DATA?.lessons||[];
    for(const l of lessons)for(const topic of l.topics||[]){
      const hit={lesson:l,topic};
      for(const r of topic.rows||[]){if(!r[0]||!r[1])continue;INDEX.sentence.set(norm(r[0].replace('___',r[1])),hit);INDEX.prompt.set(norm(r[0]),hit);}
      for(const x of [...(topic.practice||[]),...(topic.transfer||[])]){
        if(x.audio)INDEX.sentence.set(norm(x.audio),hit);
        const prompt=x.prompt||String(x.q||'').replace(/^[^:]{0,30}:\s*/,'');
        if(prompt.includes('___'))INDEX.prompt.set(norm(prompt),hit);
      }
    }
    return INDEX;
  }
  function findTopic(ctx){
    const idx=courseIndex();
    const prompt=String(ctx.question||'').replace(/^[^:]{0,30}:\s*/,'');
    return idx.sentence.get(norm(ctx.sentence))||(prompt.includes('___')&&idx.prompt.get(norm(prompt)))||null;
  }
  // Rules carry light markup: **bold**, `example`, ~~wrong~~, "• " list rows, blank lines between paragraphs.
  function ruleHtml(rule){
    const inline=s=>H.esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/`(.+?)`/g,'<i lang="en">$1</i>').replace(/~~(.+?)~~/g,'<s>$1</s>');
    return String(rule||'').split(/\n{2,}/).map(block=>{
      const lines=block.split('\n').filter(Boolean),items=lines.filter(x=>/^•\s*/.test(x)),text=lines.filter(x=>!/^•\s*/.test(x));
      return (text.length?`<p>${text.map(inline).join('<br>')}</p>`:'')+(items.length?`<ul>${items.map(x=>`<li>${inline(x.replace(/^•\s*/,''))}</li>`).join('')}</ul>`:'');
    }).join('');
  }

  /* ---------- helpers ---------- */
  // I'm → I + 'm, she's → she + 's (only after pronouns: Tom's bag stays one word), don't stays one word
  const tokens=text=>(String(text||'').replace(/[’‘]/g,"'").match(/[A-Za-z0-9]+(?:'[A-Za-z]+)?|'(?:m|s|re|ll|d|ve)\b/g)||[]).flatMap(w=>{
    const m=w.match(/^([A-Za-z]+)('(?:m|re|ll|d|ve|s))$/);
    if(!m||m[2]==="'s"&&!/^(he|she|it|that|there|what|where|who|here|how)$/i.test(m[1]))return [w];
    return [m[1],m[2]];
  });
  const low=w=>String(w||'').toLowerCase();
  const strike=s=>s.replace(/~~(.+?)~~/g,'<s>$1</s>');
  function baseOf(w){
    w=low(w);
    if(/ies$/.test(w)&&VERBS.has(w.slice(0,-3)+'y'))return w.slice(0,-3)+'y';
    if(/es$/.test(w)&&VERBS.has(w.slice(0,-2)))return w.slice(0,-2);
    if(/s$/.test(w)&&VERBS.has(w.slice(0,-1)))return w.slice(0,-1);
    return null;
  }
  function edBase(w){
    w=low(w);if(!/ed$/.test(w))return null;
    for(const b of [w.replace(/ied$/,'y'),w.slice(0,-1),w.slice(0,-2),w.slice(0,-3)])if(b!==w&&VERBS.has(b))return b;
    return null;
  }
  const isSubject3=(prev,prev2)=>/^(he|she|it)$/i.test(prev)||(/^[A-Z][a-z]+$/.test(prev)&&!/^(I|The|My|Your|Our|Their|They|We|You)$/.test(prev))||/^(sister|brother|mother|father|friend|son|daughter|husband|wife|boss|teacher|shop|bus|train|film|class|baby|dog|cat)$/i.test(prev)&&/^(my|your|his|her|our|their|the|a)$/i.test(prev2||'');
  const FREQ=/^(always|usually|often|sometimes|never|normally|rarely|occasionally)$/i;

  /* ---------- cards ---------- */
  function pronounCard(t,word,kind){
    const P=t.pron,w=low(word);
    const cells=[];P.rows.forEach((row,r)=>row.slice(0,3).forEach((f,c)=>{if(low(f)===w&&(kind===undefined||kind===c))cells.push([r,c]);}));
    const notes=[kind===1?P.obj:kind===0?P.subj:'',w==='you'?P.you:'',w==='they'||w==='them'?P.they:'',w==='it'?P.it:''].filter(Boolean);
    return H.card(P.title,`${notes.map(n=>`<p>${n}</p>`).join('')}${H.grid(P.head,P.rows,cells)}`);
  }
  function possCard(t,word){
    const P=t.pron,w=low(word),r=P.rows.findIndex(row=>low(row[2])===w);
    return H.card(t.poss.title,`<p>${t.poss.body}</p>${H.grid(P.head,P.rows,r<0?[]:[[r,2]])}<p><small>${t.poss.inv}</small></p>`);
  }
  function beCard(t,form,W){
    const B=t.be,f=low(form).replace(/^'/,"'"),past=/^(was|were|wasn't|weren't)$/.test(f);
    const rows=[['I','am (I’m)','’m not','was'],['you','are (you’re)','aren’t','were'],['he / she / it','is (’s)','isn’t','was'],['we / you / they','are (’re)','aren’t','were']];
    const col=past?3:/n't$/.test(f)?2:1;
    let rws=BE[f]||[];
    if(f==='are'&&W){const subj=low(W[W.findIndex(x=>low(x)==='are')-1]);rws=subj==='you'?[1]:[3];}
    const head=past?B.head:B.head.slice(0,3),data=past?rows:rows.map(r=>r.slice(0,3));
    let body=H.grid(head,data,rws.map(r=>[r,col]));
    if(W&&W.some(x=>/^\d+$/.test(x)||/^(years|old|hungry|thirsty|cold|hot)$/i.test(x)))body=`<p>${B.age}</p>`+body;
    body+=`<p><small>${past?B.past:B.short}</small></p>`;
    return H.card(B.title,body);
  }
  function s3Card(t,form){const S=t.s3;return H.card(S.title,`<p>${S.body(H.esc(form))}</p>${H.table(S.head,S.rows,[])}`);}
  function contCard(t,W,past){
    const C=t.cont,stat=W.some(x=>STATIVE.includes(low(x)));
    return H.card(C.title,`<p>${C.body}</p>${past?`<p>${C.past}</p>`:''}${H.table(C.head,C.rows,[])}<p><small>${t.simpleCont}${stat?' '+strike(C.stative):''}</small></p>`);
  }
  function pastCard(t,form){
    const P=t.past,f=low(form),irr=PAST[f],reg=!irr&&edBase(f);
    let body=irr?`<p>${P.irr(H.esc(form),irr)}</p>${H.table(null,[[irr,`<b>${H.esc(IRR[irr][0])}</b>`,IRR[irr][1]]],[0])}`:`<p>${P.reg}</p>`;
    body+=`<p>${P.same}</p><p><small>${P.fr}</small></p>`;
    return H.card(P.title,body);
  }
  function perfectCard(t,pp){
    const P=t.perfect,inf=PART[low(pp)]||edBase(pp);
    return H.card(P.title,`<p>${P.body}</p>${inf?`<p>${P.pp(H.esc(pp),inf)}</p>`:''}<p><small>${strike(P.fr)}</small></p>`);
  }
  const simple=(c)=>H.card(c.title,`<p>${strike(c.body)}</p>`);
  function tableCard(c,hl){return H.card(c.title,`${c.body?`<p>${strike(c.body)}</p>`:''}${H.table(c.head,c.rows,hl)}`);}

  /* ---------- main ---------- */
  function explain(ctx,helpers,ui){
    H=helpers;const t=T[ui];
    const quote=x=>ui==='fr'?`« ${x} »`:`„${x}“`;
    const answer=String(ctx.answer||'').trim(),q=ctx.question||'';
    const full=ctx.sentence||(q.includes('___')?q.replace(/^[^:]*?:\s*(?=[^:]*___)/,'').replace(/_{3,}/,answer):answer);
    const aT=tokens(answer);
    let W=tokens(full),offset=-1;
    for(let k=0;k+aT.length<=W.length&&aT.length;k++)if(aT.every((x,j)=>low(W[k+j])===low(x))){offset=k;break;}
    if(offset<0){W=aT;offset=0;}
    const cards=[],seen=new Set();
    const add=(key,c)=>{if(c&&!seen.has(key)&&cards.length<4){seen.add(key);cards.push(c);}};

    // lettered answers (A / B): compare the situation with the texts
    if(/^[A-F]$/.test(answer)&&ctx.ads?.length){
      const rows=ctx.ads.map(ad=>[`<b>${H.esc(ad.label)}</b>${ad.label===answer?' ✓':''}`,H.esc(ad.text)]);
      return [H.card(t.ad,`${ctx.situation?`<p><b>${t.situation}:</b> ${H.esc(ctx.situation)}</p>`:''}${H.table(null,rows,ctx.ads.map((ad,i)=>ad.label===answer?i:-1).filter(i=>i>=0))}<p><small>${t.adTip}</small></p>`)];
    }
    // comprehension: the sentence of the text that proves the answer
    const yesNo=/^(true|false|right|wrong|yes|no|vrai|faux|richtig|falsch|oui|non|ja|nein)\.?$/i.test(answer);
    if(ctx.comprehension){
      const best=ctx.passage&&answer?H.bestSentence(ctx.passage,answer,q,'en'):'';
      if(best)add('passage',H.card(t.text,`<p lang="en">${quote(H.esc(best))}</p><p><small>${t.inText(H.esc(answer))}</small></p>`));
      else if(ctx.passage)add('passage',H.card(t.wholeText,`<p lang="en">${H.esc(ctx.passage.slice(0,900))}${ctx.passage.length>900?' …':''}</p><p><small>${t.inWhole(H.esc(answer))}</small></p>`));
      if(yesNo)return [H.card('💡',`<p>${t.yesNo(H.esc(q),H.esc(answer))}</p>`),...cards];
      if(cards.length&&!ctx.sentence)return cards;
    }

    // 1. the course's own rule for this exercise's grammar topic
    const hit=findTopic(ctx);
    if(hit)add('rule',H.card(`${t.rule}: ${H.esc(hit.topic.title)}`,`${ruleHtml(hit.topic.rule)}<p><small>${t.lesson(hit.lesson.id)}</small></p>`));

    // 2. form cards for what the answer actually contains
    const L=W.map(low);
    const AUX=/^(am|is|are|was|were|be|been|being|'m|'s|'re|have|has|had|'ve|get|got|gets)$/i;
    const before=i=>W.slice(Math.max(0,i-3),i);
    const verbish=y=>!!y&&(BE[low(y)]!==undefined||MODALS.includes(low(y))||/^(do|does|did|don't|doesn't|didn't|have|has|'ll|'d)$/i.test(y)||VERBS.has(low(y))||!!baseOf(y)||!!PAST[low(y)]);
    const hasPerfect=L.some((y,k)=>/^(have|has|'ve|haven't|hasn't)$/.test(y)&&L[k+1]!=='got'&&(PART[L[k+1]]||edBase(L[k+1])||PART[L[k+2]]||edBase(L[k+2]||'')));
    const pastMarker=/\b(yesterday|last|ago|in 19\d\d|in 20\d\d)\b/i.test(full);
    // Whole-sentence answers: explain what differs from the learner's choice (I bought ↔ I have).
    const chosenT=new Set(tokens(ctx.chosen).map(low));
    const focus=aT.length>=3&&chosenT.size?aT.map((x,ai)=>chosenT.has(low(x))?-1:ai).filter(ai=>ai>=0):[];
    // plural nouns: two oranges, three children
    const pluralOf=x=>{const w=low(x);if(IRR_PLURAL[w])return IRR_PLURAL[w];if(/ies$/.test(w))return w.slice(0,-3)+'y';if(/(ches|shes|sses|xes|oes)$/.test(w))return w.slice(0,-2);if(/s$/.test(w)&&!/ss$/.test(w))return w.slice(0,-1);return null;};
    if(aT.length===1&&!baseOf(aT[0])&&pluralOf(aT[0])&&/^(two|three|four|five|six|seven|eight|nine|ten|twenty|\d+|many|these|those|some|a few|few|several|all|my|your|our|their)$/i.test(W[offset-1]||''))add('plural',pluralCard(t,aT[0],pluralOf(aT[0])));
    // clock times: "Ten past six is 6:10."
    const CLOCK=/\b(half|quarter|five|ten|twenty|twenty-five)\s+(past|to)\s+(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\b|\bo'clock\b/;
    if(/^\d{1,2}[:.]\d{2}$/.test(answer)&&CLOCK.test(low(full))||CLOCK.test(low(answer)))add('clock',H.card(t.clock.title,`${H.table(t.clock.head,t.clock.rows,[])}<p><small>${t.clock.note}</small></p>`));
    aT.forEach((x,ai)=>{
      if(focus.length&&!focus.includes(ai))return;
      const i=offset+ai,w=low(x),prev=W[i-1]||'',prev2=W[i-2]||'',next=L[i+1]||'';
      const afterAux=/^(do|does|did|don't|doesn't|didn't|is|are|was|were|isn't|aren't|wasn't|weren't|have|has|haven't|hasn't|can|can't|could|couldn't|will|won't|would|wouldn't|should|shouldn't|must|shall)$/i.test(prev);
      if((['I','he','she','we','they'].includes(w==='i'?'I':w)||(w==='you'||w==='it')&&(i===0||verbish(W[i+1])))&&!(afterAux&&i>0)){add('pron',pronounCard(t,x==='i'?'I':x,0));return;}
      if(SUBJ.includes(w==='i'?'I':w)&&afterAux)return;
      if(OBJ[w]&&w!=='you'&&w!=='it'&&!(w==='her'&&/^[a-z]+$/.test(next)&&!/^(and|with|to|for|at|in|on|now|today|yesterday|please|a|the|every|very|too|again|later|soon|back)$/.test(next))){add('pron',pronounCard(t,x,1));return;}
      if(POSS[w]){add('poss',possCard(t,x));return;}
      if(BE[w]!==undefined){
        if(/ing$/.test(next)&&next.length>4)add('cont',contCard(t,W,/^(was|were)/.test(w)));
        else if(PART[next]&&next!=='got'||edBase(next)&&L.includes('by'))add('passive',simple(t.passive));
        if(low(prev)==='there'||next==='there')add('there',thereCard(t,w));
        add('be',beCard(t,x,W));
        return;
      }
      if(w==='there'&&/^(is|are|was|were|isn't|aren't|wasn't|weren't|'s)$/.test(next)){add('there',thereCard(t,next));return;}
      if(/^(had|hadn't|'d)$/.test(w)&&W.slice(i+1,i+4).some(y=>PART[low(y)]||edBase(y))&&!(w==="'d"&&next==='like')){add('pastPerfect',simple(t.pastPerfect));return;}
      if(/^(have|has|haven't|hasn't|'ve)$/.test(w)){
        if(next==='got'){add('have',simple({title:t.have.title,body:t.have.body+' '+t.have.got}));return;}
        if(next==='to'){add('modal',H.card(t.modal.title,`<p>${strike(t.modal.must)}</p>`));return;}
        const pp=W.slice(i+1,i+4).find(y=>PART[low(y)]||edBase(y));
        if(pp&&hasPerfect){add('perfect',perfectCard(t,pp));return;}
        add('have',simple({title:t.have.title,body:t.have.body+(/n't/.test(w)?'':' '+t.have.neg)}));return;
      }
      if(/^(don't|doesn't|didn't)$/.test(w)||/^(do|does|did)$/.test(w)&&(i===0||/^(what|where|when|who|why|how|which)$/i.test(prev)||SUBJ.includes(W[i+1]||'')||/^(you|your|the|my|his|her|they|we)$/i.test(next)||/^[A-Z]/.test(W[i+1]||'')&&i>0)){
        if(i===0&&w==="don't"&&!/\?\s*$/.test(full)&&VERBS.has(next)){add('imp',simple(t.imp));return;}
        const D=t.doQ,hl=/^(did|didn't)$/.test(w)?[2]:/^(does|doesn't)$/.test(w)?[1]:[0];
        add('do',H.card(D.title,`<p>${D.body}</p><p>${strike(/did/.test(w)?D.did:D.does)}</p>${H.table(D.head,D.rows,hl)}`));return;
      }
      if(PART[w]&&hasPerfect&&before(i).some(y=>/^(have|has|haven't|hasn't|'ve|ever|never|already|just|not)$/i.test(y))){add('perfect',perfectCard(t,x));return;}
      if(PART[w]&&w!=='got'&&before(i).some(y=>/^(is|are|was|were|be|been|being|isn't|aren't|wasn't|weren't)$/i.test(y))){add('passive',simple(t.passive));return;}
      if(PAST[w]&&!before(i).some(y=>AUX.test(y))&&(PAST[w]!==w||pastMarker)){add('past',pastCard(t,x));return;}
      if(edBase(w)&&!before(i).some(y=>AUX.test(y))){add('past',pastCard(t,x));return;}
      if(/ing$/.test(w)&&w.length>4&&before(i).some(y=>/^(am|is|are|was|were|'m|'s|'re)$/i.test(y))){add('cont',contCard(t,W,before(i).some(y=>/^(was|were)$/i.test(y))));return;}
      if(/ing$/.test(w)&&w.length>4&&/^(enjoy|enjoys|enjoyed|avoid|mind|finish|suggest|keep|for|of|about|without|before|after|like|love|hate)$/i.test(prev)){add('ger',simple(t.ger));return;}
      if(w==='to'&&/^(want|wants|decide|decided|hope|plan|need|like|would)$/i.test(prev)&&VERBS.has(next)){add('ger',simple(t.ger));return;}
      const b=baseOf(w);
      if(b&&i>0&&(isSubject3(prev,prev2)||FREQ.test(prev)&&isSubject3(prev2,W[i-3]))){add('s3',s3Card(t,x));return;}
      if(VERBS.has(w)&&i>0&&/^(I|you|we|they)$/i.test(prev)&&!/^(shall|let's|don't|do|did|can|could|will|would|should|must|might|may|why)$/i.test(prev2)){add('base',simple(t.base));return;}
      if(MODALS.includes(w)&&!/^('ll|will|won't|'d|would|wouldn't)$/.test(w)&&!(x==='May'&&i>0)){
        const M=t.modal;add('modal',H.card(M.title,`<p>${strike(M.body(H.esc(x)))}</p><p>${M.q}</p>${/must|have to/.test(full.toLowerCase())?`<p><small>${strike(M.must)}</small></p>`:''}`));return;
      }
      if(/^(would|'d)$/.test(w)&&next==='like'||w==='like'&&/^(would|'d)$/.test(low(prev))){add('would',simple(t.would));return;}
      if(/^(would|wouldn't)$/.test(w)&&L.includes('if')){add('cond',tableCard(t.cond,[1]));return;}
      if(/^(will|'ll|won't)$/.test(w)||w==='going'&&next==='to'&&VERBS.has(L[i+2]||'')){if(L.includes('if'))add('cond',tableCard(t.cond,[0]));else add('future',simple(t.future));return;}
      if(w==='if'){add('cond',tableCard(t.cond,[]));return;}
      if(w==='a'||w==='an'){add('art',H.card(t.art.title,`<p>${t.art.body}</p>${/^(teacher|doctor|nurse|student|cook|driver|waiter|engineer|farmer|nurse|mechanic|receptionist)$/i.test(next)?`<p><small>${t.art.job}</small></p>`:''}`));return;}
      if(/^(this|that|these|those)$/.test(w)&&!(w==='that'&&i>0&&/^[a-z]+$/i.test(prev)&&!/^(is|was|like|love|want|buy|take|see)$/i.test(prev))){const r=['this','that','these','those'].indexOf(w);add('demo',H.card(t.demo.title,`<p>${t.demo.body}</p>${H.grid(t.demo.head,t.demo.rows,[[r>>1,(r%2)+1]])}`));return;}
      const TIME=/^(\d.*|monday|tuesday|wednesday|thursday|friday|saturday|sunday|january|february|march|april|may|june|july|august|september|october|november|december|spring|summer|autumn|winter|night|noon|midnight|weekend|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|half|christmas|easter|lunchtime)$/;
      if(/^(at|on|in)$/.test(w)&&(TIME.test(next)&&!(w==='in'&&/^(one|two|three|four|five|six|seven|eight|nine|ten)$/.test(next))||next==='the'&&/^(morning|afternoon|evening|weekend)$/.test(L[i+2]||''))){add('time',tableCard(t.time,[['at','on','in'].indexOf(w)]));return;}
      const PLACEVERB=/^(is|are|was|were|isn't|aren't|wasn't|weren't|'s|'re|be|live|lives|lived|living|sit|sits|sitting|stand|stands|wait|waits|waiting|work|works|meet|stay|stays|put|leave|park|keep|it|bag|phone|keys|book|cat|dog|flat|house|shop|bank|station|car)$/i;
      if(/^(in|on|under|behind|between|opposite|next|at)$/.test(w)&&!(w==='next'&&next!=='to')&&/^(the|a|my|your|his|her|our|their|to|home|work|school|front)$/.test(next)&&i>0&&PLACEVERB.test(prev)){
        const key=w==='in'&&next==='front'?'in front of':w==='next'?'next to':w;
        const r=t.place.rows.findIndex(row=>row[0]===key||row[0].startsWith(key+' ('));add('place',tableCard(t.place,r<0?[]:[r]));return;
      }
      if(/^(some|any)$/.test(w)){add('quant',simple(t.quant));return;}
      if(/^(much|many)$/.test(w)){add('quant',simple({title:t.quant.title,body:t.quant.many}));return;}
      if(w==='since'&&hasPerfect||w==='for'&&(hasPerfect||/^(years?|months?|weeks?|days?|hours?|minutes?|ages)$/.test(L[i+2]||'')||next==='ages')){add('forSince',simple(t.forSince));return;}
      if(/^(who|which|that|whose|where)$/.test(w)&&i>0&&/^[a-z]+$/i.test(prev)&&!/\?\s*$/.test(full)){const r=['who','which','that','whose','where'].indexOf(w);add('rel',tableCard(t.rel,[r]));return;}
      if(/^(what|where|when|who|why|how|which|whose)$/.test(w)){const key=w==='how'&&/^(old|much|many)$/.test(next)?(next==='old'?'how old':'how much / how many'):w;add('qw',tableCard(t.qw,[t.qw.rows.findIndex(r=>r[0]===key)]));return;}
      if(FREQ.test(w)){add('freq',simple(t.freq));return;}
      if(w==='used'&&next==='to'){add('used',simple(t.used));return;}
      if(/^(and|but|because|so|although|however|despite|unless|while|though)$/.test(w)){const r=t.link.rows.findIndex(row=>row[0].split(' / ').some(k=>k===w||k.split(' ').pop()===w));add('link',tableCard(t.link,r<0?[]:[r]));return;}
      if(/(er|est)$/.test(w)&&(next==='than'||low(prev)==='the'&&/est$/.test(w)||adjBase(w))||/^(more|most|better|best|worse|worst|less|least)$/.test(w)){
        const C=t.comp,r=/^(better|best|worse|worst)$/.test(w)?4:/^(more|most)$/.test(w)?3:/ier$|iest$/.test(w)?1:/(bb|dd|gg|nn|tt)(er|est)$/.test(w)?2:0;
        add('comp',H.card(C.title,`${H.table(C.head,C.rows,[r])}<p><small>${strike(C.than)}</small></p>`));return;
      }
    });
    // imperative sentences: base form first, no subject
    if(aT.length&&offset===0&&!focus.length&&VERBS.has(low(W[0]))&&!/\?$/.test(full.trim())&&W.length>1&&!cards.length)add('imp',simple(t.imp));

    // generic cards (I, a/an, be …) step back when a more specific card explains the difference
    const GENERIC=['pron','art','be','base','place'];
    if(aT.length>=3)for(let k=cards.length-1;k>=0&&cards.length>2;k--)if(GENERIC.includes([...seen][k])&&k>0){cards.splice(k,1);seen.delete([...seen][k]);}
    // 3. vocabulary: single words, or the words that differ from the learner's choice
    if(cards.length<2){
      const list=window.A1_VOCABULARY_CONTENT||[],strip=x=>norm(x).replace(/^(a|an|the|to)\s+/,'');
      const find=x=>{const a=strip(x);return a?list.find(e=>norm(e.en)===a)||list.find(e=>strip(e.en)===a):null;};
      const hits=[];
      if(aT.length<=3&&!cards.length){const v=find(answer);if(v)hits.push(v);}
      if(!hits.length)for(const ai of focus){const v=find(aT[ai]);if(v&&!hits.includes(v))hits.push(v);}
      if(hits.length)add('vocab',H.card(t.vocab,hits.slice(0,3).map(v=>`<p><b lang="en">${H.esc(v.en)}</b> = ${H.esc(v.de)}</p>`).join('')));
    }
    // 4. the learner's choice, when it is a word with a clear grammatical role
    if(ctx.chosen&&cards.length){
      const desc=[];
      for(const c of tokens(ctx.chosen)){
        const w=low(c);if(aT.some(x=>low(x)===w))continue;
        const P=t.pron.rows.find(r=>low(r[0])===w||low(r[1])===w||low(r[2])===w);
        if(P)desc.push(`${quote(H.esc(c))} = ${H.esc(P[3])}`);
        else if(BE[w]!==undefined)desc.push(`${quote(H.esc(c))} = be ${t.with} ${/^(am|'m)$/.test(w)?'I':/^(was|wasn't)$/.test(w)?'I / he / she / it':/^(is|'s|isn't)$/.test(w)?'he / she / it':'you / we / they'}`);
        else if(baseOf(w)&&/s$/.test(w))desc.push(`${quote(H.esc(c))} = ${baseOf(w)} + -s (he / she / it)`);
        else if(PAST[w])desc.push(`${quote(H.esc(c))} = ${t.past.title.toLowerCase()} (${PAST[w]})`);
        if(desc.length>=2)break;
      }
      if(desc.length)cards[0]={...cards[0],body:`<p class="gx-wrong">${t.choice}${ui==='fr'?' : ':': '}${desc.join(' · ')}</p>`+cards[0].body};
    }
    // 5. the whole sentence with the answer marked
    if(full&&answer&&full!==answer&&full.toLowerCase().includes(answer.toLowerCase())){
      const at=full.toLowerCase().indexOf(answer.toLowerCase());
      cards.push(H.card(t.full,`<p lang="en">${H.esc(full.slice(0,at))}<span class="gx-mark">${H.esc(full.slice(at,at+answer.length))}</span>${H.esc(full.slice(at+answer.length))}</p>`));
    }
    return cards;
  }
  function pluralCard(t,form,sing){
    const P=t.plural,w=low(form),r=IRR_PLURAL[w]?3:/ies$/.test(w)?2:/(ches|shes|sses|xes|oes)$/.test(w)?1:0;
    return H.card(P.title,`<p><b>${H.esc(sing)} → ${H.esc(form)}</b></p>${H.table(P.head,P.rows,[r])}<p><small>${P.note}</small></p>`);
  }
  function thereCard(t,form){
    const f=low(form),past=/^(was|were|wasn't|weren't)$/.test(f);
    return H.card(t.there.title,`<p>${strike(t.there.body)}</p>${past?`<p>${t.there.past}</p>`:''}<p><small>${t.there.q}</small></p>`);
  }
  window.A1Explain.register('en-fr',{explain:(ctx,h)=>explain(ctx,h,'fr'),tokens});
  window.A1Explain.register('en-de',{explain:(ctx,h)=>explain(ctx,h,'de'),tokens});
})();
