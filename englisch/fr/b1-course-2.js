(() => {
  const {add,topic}=window.EN_B1_AUTHORING;
  add(7,'La vie en ville et l’avenir',
  'Nuancer des prévisions selon leur certitude|Exprimer des conditions réelles et leurs conséquences|Faire des recommandations à des visiteurs',
  'public transport=transports en commun;pedestrian=piéton;traffic jam=embouteillage;pollution=pollution;recycle=recycler;reduce=réduire;increase=augmenter;likely=probable;definitely=sans aucun doute;perhaps=peut-être;unless=à moins que / sauf si;as long as=tant que / à condition que;recommend=recommander;attraction=attraction / site touristique;town hall=mairie;crossroads=carrefour;opposite=en face de;within walking distance=accessible à pied;forecast=prévision;development=développement',
  `It might rain later.|Il se pourrait qu’il pleuve plus tard.
  If we leave now, we'll catch the bus.|Si nous partons maintenant, nous aurons le bus.
  Unless it rains, we'll walk.|À moins qu’il pleuve, nous irons à pied.
  You'll probably need a ticket.|Tu auras probablement besoin d’un billet.
  I recommend visiting the market.|Je recommande de visiter le marché.
  It's within walking distance.|C’est accessible à pied.`,
  [topic('Will, may et might',`Le modal dépend de ton degré de certitude.\n• Sûr : **will (definitely)** – \`We will definitely use less plastic.\`\n• Probable : **will probably** / **be likely to** – \`She's likely to travel by train.\`\n• Possible : **may / might** – \`It might rain later.\`\n• Signe visible ou projet : **be going to** – \`Look at those clouds! It's going to rain.\`\n\nAprès will, may, might : base verbale sans **to** et sans **-s** : \`The bus may be late.\``,
  `It ___ rain, but I'm not sure.|might|will|must|Il se peut qu’il pleuve, mais je ne suis pas sûr.
  The city will probably ___ more cycle lanes.|build|building|to build|La ville construira probablement plus de pistes cyclables.
  Look at those clouds! It is ___ rain.|going to|go to|will to|Regarde ces nuages ! Il va pleuvoir.
  Visitors are likely ___ need a map.|to|for|at|Les visiteurs auront probablement besoin d’un plan.
  The bus may ___ late.|be|is|to be|Le bus sera peut-être en retard.
  I think traffic ___ get worse in future.|will|is|does|Je pense que la circulation va empirer à l’avenir.
  We ___ definitely use less plastic next year.|will|are|do|L’année prochaine, nous utiliserons sans aucun doute moins de plastique.
  The museum might not ___ open on Monday.|be|is|being|Le musée ne sera peut-être pas ouvert lundi.
  She's likely ___ by train.|to travel|travelling|travel|Elle voyagera probablement en train.
  There ___ be delays; it's possible.|may|must|will|Il peut y avoir des retards ; c’est possible.`),
  topic('First conditional et futur après when',`Condition réaliste dans le futur : **if + present simple, will + base verbale**.\n• \`If it rains, we will take the bus.\`\n• Pas de **will** après if (comme en français « s’il pleut ») : \`If you leave early, …\`, pas ~~If you will leave~~\n• **unless** = if … not : \`Unless you hurry, you'll miss the train.\` (sans not supplémentaire)\n• Pareil après **when, as soon as, until, as long as** (quand, dès que, jusqu’à ce que, tant que) – contrairement au français « quand j’arriverai » : \`I'll call you when I arrive.\``,
  `If it rains, we ___ the bus.|will take|took|would take|S’il pleut, nous prendrons le bus.
  If you ___ early, you'll avoid traffic.|leave|will leave|left|Si tu pars tôt, tu éviteras la circulation.
  Unless you hurry, you ___ the train.|will miss|missed|would miss|Si tu ne te dépêches pas, tu rateras le train.
  I'll call you when I ___.|arrive|will arrive|arrived|Je t’appellerai quand je serai arrivé.
  If the shop is open, we ___ buy tickets there.|can|will can|had|Si le magasin est ouvert, nous pourrons y acheter les billets.
  We won't leave until she ___.|gets here|will get here|got here|Nous ne partirons pas avant qu’elle soit là.
  If you ___ the map, you'll find the square.|follow|will follow|followed|Si tu suis le plan, tu trouveras la place.|Dans la partie avec if : present simple, pas will : If you follow …, you'll find …
  As soon as the rain ___, we'll set off.|stops|will stop|stopped|Dès que la pluie s’arrêtera, nous partirons.
  You can join as long as you ___ in advance.|book|will book|booked|Tu peux participer à condition de réserver à l’avance.
  We will walk unless it ___.|rains|will rain|doesn't rain|Nous irons à pied, sauf s’il pleut.`)],
  `Tu n’es pas sûr d’une prévision.|It might be crowded.|It will definitely be crowded.|It must be crowded.
  Quelle condition future est correcte ?|If it rains, we'll stay indoors.|If it will rain, we stay indoors.|If it would rain, we'll stay indoors.
  Tu recommandes une activité.|I recommend visiting the harbour.|I recommend to visit the harbour.|I recommend you to visit the harbour.`,
  `Our city {will|futur : prévision} probably become greener. It {might~may|possibilité} get a new tram line. If the council {builds|build après if} it, fewer people will drive. Unless ticket prices {rise|rise après unless}, I'll use it. I will buy a pass as soon {as|dès que} the service starts. The station is likely {to|likely + infinitif} be busy. I recommend {visiting|visit après recommend} the harbour while you wait. It is opposite {the|article défini} station.`);

  add(8,'Objets, inventions et possession',
  'Décrire la fabrication et des événements au passif|Préciser des personnes et des objets|Décrire un mot inconnu avec d’autres mots',
  'device=appareil;material=matériau;leather=cuir;wood=bois;metal=métal;invent=inventer;produce=produire / fabriquer;repair=réparer;owner=propriétaire;valuable=précieux / de valeur;useful=utile;second-hand=d’occasion;belong to=appartenir à;be made of=être fait de / en;be used for=servir à;relative clause=proposition relative;whose=dont (possession);which=qui / que (choses);who=qui (personnes);where=où',
  `It's made of wood.|C’est en bois.
  It was invented in the last century.|Ça a été inventé au siècle dernier.
  It's a device which measures temperature.|C’est un appareil qui mesure la température.
  She's the person who repaired it.|C’est la personne qui l’a réparé.
  It's used for opening bottles.|Ça sert à ouvrir les bouteilles.
  Who does this bag belong to?|À qui appartient ce sac ?`,
  [topic('Le passif au présent et au passé',`Le passif met l’accent sur la chose, pas sur la personne qui agit.\n• Présent : **am/is/are + participe** – \`English is spoken in many countries.\`\n• Passé : **was/were + participe** – \`The bridge was built in 1980.\`\n• La personne qui agit avec **by** : \`written by a local author\`\n• Participes irréguliers : **made, built, written, sent, broken**\n\n**made of** = en (matière) : \`made of wood\` (en bois). **used for** + -ing = sert à : \`used for cutting bread\` (sert à couper le pain).`,
  `These bags ___ made of recycled material.|are|is|was|Ces sacs sont en matériau recyclé.
  The bridge ___ built in 1980.|was|is being|were|Le pont a été construit en 1980.
  The first email was ___ decades ago.|sent|send|sending|Le premier e-mail a été envoyé il y a des décennies.
  The book was written ___ a local author.|by|of|with|Le livre a été écrit par une autrice locale.
  This knife is used for ___ bread.|cutting|cut|to cut|Ce couteau sert à couper le pain.
  The chairs ___ repaired last week.|were|was|are being|Les chaises ont été réparées la semaine dernière.
  The museum ___ visited by thousands every year.|is|are|were|Le musée est visité par des milliers de personnes chaque année.
  This table is made ___ solid wood.|of|by|for|Cette table est en bois massif.
  English ___ spoken in many countries.|is|are|has|On parle anglais dans de nombreux pays.
  The windows were ___ during the storm.|broken|broke|breaking|Les fenêtres ont été cassées pendant la tempête.`),
  topic('Les propositions relatives déterminatives',`Une relative précise de quelle personne ou chose on parle.\n• Personnes : **who** (ou that) – \`the engineer who designed it\`\n• Choses : **which** (ou that) – \`the tool which I need\`\n• Lieux : **where** – \`the shop where I bought my coat\`\n• Possession (« dont ») : **whose** – \`the man whose bike was stolen\`\n\nSi le pronom est complément, il peut disparaître : \`the book (which) I bought\`.\nNe répète pas le complément : \`the phone which I bought\`, pas ~~which I bought it~~.`,
  `She's the engineer ___ designed it.|who|which|where|C’est l’ingénieure qui l’a conçu.
  This is the tool ___ I need.|which|who|where|C’est l’outil dont j’ai besoin.
  That's the shop ___ I bought my coat.|where|which|when|C’est le magasin où j’ai acheté mon manteau.
  He's the man ___ bike was stolen.|whose|who's|which|C’est l’homme dont le vélo a été volé.
  I need something ___ opens this lid.|that|who|where|J’ai besoin de quelque chose qui ouvre ce couvercle.
  The person ___ called left no name.|who|which|whose|La personne qui a appelé n’a pas laissé de nom.
  This is the phone ___ I bought yesterday.|that|who|where|C’est le téléphone que j’ai acheté hier.
  Do you know anyone ___ can repair it?|who|which|where|Tu connais quelqu’un qui peut le réparer ?
  It's a place ___ people exchange books.|where|which|when|C’est un endroit où les gens échangent des livres.
  The woman ___ car broke down is waiting.|whose|who's|who|La femme dont la voiture est tombée en panne attend.`)],
  `Tu ne connais pas le mot bottle opener. Tu le décris :|It's a tool which opens bottles.|It's a tool who opens bottles.|It's a tool which it opens bottles.
  Tu veux mettre l’accent sur la fabrication.|The chairs are made locally.|The chairs make locally.|The chairs are make locally.
  Tu demandes à qui appartient quelque chose.|Who does this jacket belong to?|Who does this jacket belong?|Who is this jacket belonging to?`,
  `This is a tool {which~that|pronom relatif pour les choses} opens jars. It is made {of|matériau reconnaissable} metal and is used for {opening|open après for} tight lids. It {was|passif singulier au passé} invented by a neighbour {who~that|pronom relatif pour les personnes} repaired machines. The factory {where|lieu} it was produced has closed. The woman {whose|possession} father owned it still lives nearby. Hundreds of these tools were {sold|sell : participe} there.`);

  add(9,'Sentiments et nouvelles',
  'Annoncer des nouvelles et leurs conséquences|Distinguer un sentiment et ce qui le provoque|Formuler des excuses et une réaction',
  'relieved=soulagé;disappointed=déçu;embarrassed=gêné;delighted=ravi;worried=inquiet;confused=perdu / confus;annoyed=agacé;frightened=effrayé;surprising=surprenant;exhausting=épuisant;apologise=s’excuser;congratulate=féliciter;cheer up=remonter le moral;let down=décevoir / laisser tomber;find out=découvrir / apprendre;news=nouvelles / informations;recently=récemment;so far=jusqu’à présent;at last=enfin;support=soutien',
  `I've just heard the news.|Je viens d’apprendre la nouvelle.
  That's wonderful news!|C’est une merveilleuse nouvelle !
  I'm sorry to hear that.|Je suis désolé de l’apprendre.
  I'm relieved that you're safe.|Je suis soulagé que tu sois sain et sauf.
  I apologise for being late.|Je m’excuse pour mon retard.
  Please don't worry about it.|Ne t’en fais pas pour ça, s’il te plaît.`,
  [topic('Annoncer des nouvelles liées au présent',`On annonce une nouvelle au **present perfect**, puis on donne les détails datés au **past simple**.\n• Nouvelle : \`I've lost my phone.\` (il manque maintenant)\n• Détail daté : \`I lost it on the train yesterday.\`\n• **just / already** devant le participe, **yet** en fin de phrase : \`He hasn't replied yet.\`\n• Participe, pas prétérit : \`has taken\`, pas ~~has took~~\n\n**news** est singulier : \`The news is good.\``,
  `I've ___ my phone; I can't call anyone.|lost|lose|losing|J’ai perdu mon téléphone, je ne peux appeler personne.
  She has just ___ the exam.|passed|pass|passing|Elle vient de réussir l’examen.
  The news ___ really encouraging.|is|are|were|La nouvelle est vraiment encourageante.
  When ___ you hear about it yesterday?|did|have|has|Quand l’as-tu appris hier ?
  He hasn't replied ___.|yet|ever|since|Il n’a pas encore répondu.
  I've ___ told her, so you needn't call.|already|yet|ever|Je le lui ai déjà dit, tu n’as donc pas besoin d’appeler.
  We have just ___ out the result.|found|find|finding|Nous venons d’apprendre le résultat.
  They ___ the match last Saturday.|won|have won|has won|Ils ont gagné le match samedi dernier.
  Has anyone ___ from Luis recently?|heard|hear|hearing|Quelqu’un a eu des nouvelles de Luis récemment ?
  I haven't ___ him since the accident.|seen|saw|see|Je ne l’ai pas vu depuis l’accident.`),
  topic('Sentiments, réactions et excuses',`**-ed** décrit ce que ressent une personne. **-ing** décrit ce qui provoque le sentiment.\n• \`I was bored because the film was boring.\`\n• \`She felt exhausted.\` – \`The delay was annoying.\`\n\nPrépositions fixes :\n• **worried about** (inquiet pour), **interested in** (intéressé par), **pleased with** (content de)\n• **apologise for** (s’excuser de) + -ing : \`I apologise for being late.\`\n• **congratulations on** (félicitations pour) : \`Congratulations on your new job!\`\n• **thank you for** + -ing : \`Thank you for helping me.\``,
  `I was ___ by the unexpected gift.|surprised|surprising|surprise|J’ai été surpris par le cadeau inattendu.
  The long delay was ___.|annoying|annoyed|annoy|Le long retard était agaçant.
  I'm worried ___ the interview.|about|of|at|Je suis inquiet pour l’entretien.
  I apologise for ___ late.|being|be|to be|Je m’excuse d’être en retard.
  Congratulations ___ your new job!|on|for|at|Félicitations pour ton nouveau travail !
  The lecture was so ___ that I nearly fell asleep.|boring|bored|bore|La conférence était si ennuyeuse que j’ai failli m’endormir.
  She felt ___ after the long shift.|exhausted|exhausting|exhaust|Elle se sentait épuisée après sa longue journée de travail.
  Are you interested ___ joining us?|in|on|for|Ça t’intéresse de nous rejoindre ?
  We're pleased ___ the result.|with|on|to|Nous sommes contents du résultat.
  Thank you for ___ me when I was worried.|supporting|support|to support|Merci de m’avoir soutenu quand j’étais inquiet.`)],
  `Quelqu’un annonce une mauvaise nouvelle. Comment réagis-tu de façon adaptée ?|I'm sorry to hear that.|That's wonderful news!|I'm sorry for hearing that.
  Tu décris ton propre sentiment.|I was disappointed with the result.|I was disappointing with the result.|The result was disappointed with me.
  Tu t’excuses et proposes de réparer.|I'm sorry I'm late. I'll help you set up now.|I'm sorry I'm late. The traffic was terrible.|I'm sorry for be late. I'll help you set up now.`,
  `I've just {heard|hear : participe} from Eva. She has {passed|pass : participe} her exam. The news {is|news : singulier} excellent. She was {worried|inquiet : sentiment} about it because the course was {challenging|exigeant : caractéristique}. I congratulated her {on|féliciter pour} her success. I apologised for {forgetting|forget après for} her birthday. She said, "Don't worry {about|s’inquiéter pour} it."`);

  add(10,'Organiser des voyages et des rendez-vous',
  'Distinguer intention, arrangement prévu et décision spontanée|Modifier poliment une réservation|Planifier clairement un déroulement futur',
  'arrangement=arrangement / accord;reservation=réservation;confirm=confirmer;cancel=annuler;postpone=reporter;check in=s’enregistrer;check out=libérer la chambre;available=disponible;facilities=équipements;departure=départ;arrival=arrivée;accommodation=hébergement;single room=chambre simple;double room=chambre double;included=compris;fully booked=complet;instead of=au lieu de;by Friday=d’ici vendredi au plus tard;until Friday=jusqu’à vendredi;appointment=rendez-vous',
  `I'm meeting Sam at six.|Je vois Sam à six heures, c’est prévu.
  I'm going to book a room.|J’ai l’intention de réserver une chambre.
  I'll carry that bag for you.|Je vais te porter ce sac.
  Could we postpone our meeting?|Pourrions-nous reporter notre réunion ?
  Is breakfast included?|Le petit-déjeuner est-il compris ?
  Please confirm by Friday.|Merci de confirmer d’ici vendredi.`,
  [topic('Projets, arrangements et offres',`Pour parler du futur, la forme dépend de la situation.\n• Intention décidée à l’avance : **be going to** – \`I'm going to book a room.\`\n• Rendez-vous fixé (heure/lieu) : **present continuous** – \`We're meeting Jo at eight.\`\n• Décision spontanée, offre, promesse : **will** – \`It's heavy. I'll carry it.\`\n• Horaire : **present simple** – \`The train leaves at six.\``,
  `It's heavy. I ___ carry it for you. (offre spontanée)|will|am going to|am carrying|C’est lourd. Je te le porte.
  According to the timetable, the train ___ at six.|leaves|leave|left|Selon l’horaire, le train part à six heures.
  We ___ meeting Jo at eight; it's confirmed.|are|do|have|Nous voyons Jo à huit heures, c’est confirmé.
  She's going ___ apply for a visa.|to|for|at|Elle a l’intention de demander un visa.
  I promise I ___ forget your ticket.|won't|am not going to|don't|Je promets de ne pas oublier ton billet.|Promesse ou décision spontanée : will / won't + base verbale – I won't forget.
  ___ you going to stay with friends?|Are|Do|Have|Tu as l’intention de loger chez des amis ?
  The flight ___ at 10:40, according to the schedule.|arrives|arrive|arrived|Selon l’horaire, le vol arrive à 10 h 40.|Horaires et programmes fixes : present simple – The flight arrives at 10:40.
  We are ___ the guide tomorrow at the station.|meeting|meet|met|Nous retrouvons le guide demain à la gare.
  I've decided: I'm going ___ travel by train.|to|for|at|J’ai décidé : je vais voyager en train.
  The phone is ringing. I ___ answer it! (spontané)|will|am going to|do|Le téléphone sonne. Je réponds !`),
  topic('Rendez-vous, délais et changements polis',`Pour les rendez-vous, la bonne préposition compte.\n• **by** = au plus tard : \`by Friday\`\n• **until** = jusqu’à (durée) : \`We're staying until Sunday.\`\n• **during** + nom : \`during the journey\` – **while** + phrase : \`while you are checking in\`\n• **instead of** (au lieu de) + nom/-ing : \`instead of taking a taxi\`\n\nChanger poliment :\n• **Could we** + base verbale : \`Could we move the booking?\`\n• **Would it be possible to** + base verbale : \`Would it be possible to arrive later?\`\n• **postpone** = reporter, **cancel** = annuler`,
  `Please send the form ___ Monday at the latest.|by|until|during|Envoie le formulaire lundi au plus tard.
  We are staying ___ Sunday.|until|by|during|Nous restons jusqu’à dimanche.
  Could we ___ the booking to next week?|move|moving|to move|Pourrions-nous décaler la réservation à la semaine prochaine ?
  Would it be possible ___ arrive later?|to|for|at|Serait-il possible d’arriver plus tard ?
  We talked ___ the journey.|during|while|by|Nous avons discuté pendant le trajet.
  Let's walk instead of ___ a taxi.|taking|take|to take|Allons-y à pied au lieu de prendre un taxi.
  I'll read ___ you are checking in.|while|during|by|Je vais lire pendant que tu t’enregistres.
  Could you ___ whether breakfast is included?|confirm|confirming|to confirm|Pourriez-vous confirmer si le petit-déjeuner est compris ?|Demande polie : Could you + base verbale (sans to) – Could you confirm …?
  You must check out ___ eleven at the latest.|by|until|during|Tu dois libérer la chambre à onze heures au plus tard.
  Instead ___ cancelling, can we change the date?|of|to|for|Au lieu d’annuler, pouvons-nous changer la date ?`)],
  `Tu veux reporter un rendez-vous et proposer une alternative.|Could we meet on Friday instead of Thursday?|Could we meet on Friday instead Thursday?|Could we meeting on Friday instead of Thursday?
  Le formulaire doit arriver mardi au plus tard.|Please return it by Tuesday.|Please return it until Tuesday.|Please return it during Tuesday.
  Tu demandes ce qui est compris dans le prix de la chambre.|Is breakfast included in the price?|Is breakfast include in the price?|Does breakfast included in the price?`,
  `We are {meeting|meet : arrangement fixé} at the station tomorrow. The train {leaves|leave : horaire} at nine. I'm going {to|going + infinitif} book a room tonight. Please confirm {by|date limite} six at the latest. We can stay {until|jusqu’à (durée)} Sunday. Instead of {driving|drive après of}, we'll take a train. Could we {change|change après could} the return date? I'll call you {while|pendant que + proposition} you are waiting.`);

  add(11,'Le logement et les possibilités',
  'Décrire un logement idéal|Formuler des conditions irréelles et des conseils|Peser le pour et le contre d’un quartier',
  'rent=loyer;landlord=propriétaire (bailleur);tenant=locataire;neighbour=voisin / voisine;spacious=spacieux;central=central;peaceful=paisible;noisy=bruyant;move house=déménager;flatmate=colocataire;deposit=caution;repair=réparation;advantage=avantage;disadvantage=inconvénient;on the outskirts=en périphérie;in the suburbs=en banlieue;nearby=à proximité;storage=rangement;view=vue;heating=chauffage',
  `If I had more space, I'd get a desk.|Si j’avais plus de place, je prendrais un bureau.
  If I were you, I'd contact the landlord.|À ta place, je contacterais le propriétaire.
  I'd prefer somewhere quieter.|Je préférerais un endroit plus calme.
  It's on the outskirts of town.|C’est en périphérie de la ville.
  The main advantage is the low rent.|Le principal avantage, c’est le loyer bas.
  On the other hand, it's quite far away.|D’un autre côté, c’est assez loin.`,
  [topic('Second conditional',`Pour une situation imaginaire ou peu probable : **if + past simple, would + base verbale** (comme « si + imparfait, conditionnel »).\n• \`If I had a garden, I would grow vegetables.\` (Je n’en ai pas.)\n• Le prétérit n’exprime **pas** le passé ici, mais l’hypothèse.\n• Pas de **would** après if : \`If she lived nearer, …\`\n• **could** = pourrait : \`If he had a car, he could drive.\`\n• Conseil : **If I were you, I'd …** – après if, **were** est correct pour toutes les personnes.`,
  `If I had a garden, I ___ vegetables.|would grow|will grow|grew|Si j’avais un jardin, je ferais pousser des légumes.
  If she ___ nearer, we'd meet more often.|lived|would live|will live|Si elle habitait plus près, nous nous verrions plus souvent.
  If I ___ you, I'd complain politely.|were|am|will be|À ta place, je me plaindrais poliment.
  What would you do if you ___ the lottery?|won|would win|will win|Que ferais-tu si tu gagnais au loto ?
  We ___ move if the rent were lower.|would|will|did|Nous déménagerions si le loyer était moins cher.
  If he had a car, he ___ drive to work.|could|can|has|S’il avait une voiture, il pourrait aller au travail en voiture.
  If we ___ more money, we'd rent a larger flat.|had|would have|will have|Si nous avions plus d’argent, nous louerions un appartement plus grand.
  I would stay here if it ___ quieter.|were|will be|would be|Je resterais ici si c’était plus calme.
  Would you buy it if it ___ less?|cost|would cost|will cost|Tu l’achèterais s’il coûtait moins cher ?
  If I didn't work here, I ___ to the coast.|would move|will move|moved|Si je ne travaillais pas ici, je m’installerais sur la côte.`),
  topic('Situation, avantages et inconvénients',`Décrire la situation :\n• **on the outskirts** = en périphérie, **in the suburbs** = en banlieue, **in the city centre** = au centre-ville\n• **near** sans to : \`near our flat\` – **next to** avec to : \`next to a bakery\`\n• **opposite** = en face de\n\nPeser le pour et le contre :\n• **the advantage of** (l’avantage de) + nom/-ing, **the problem with** (le problème de) + nom\n• **On the one hand … On the other hand …** = d’un côté … de l’autre\n• **despite** (malgré) + nom/-ing – **although** + phrase : \`Despite being small, …\` / \`Although the rent is high, …\``,
  `The house is on the ___ of town.|outskirts|suburbs|outside|La maison est en périphérie de la ville.
  We live next ___ a bakery.|to|at|of|Nous habitons à côté d’une boulangerie.
  The flat is ___ the station, just across the road.|opposite|next|behind|L’appartement est en face de la gare, de l’autre côté de la rue.
  One advantage ___ living here is the transport.|of|with|to|Un avantage d’habiter ici, ce sont les transports.
  Despite ___ small, the flat is comfortable.|being|it is|be|Malgré sa petite taille, l’appartement est confortable.
  Although the rent ___ high, I like the area.|is|being|be|Bien que le loyer soit élevé, j’aime le quartier.
  On the other ___, the journey is long.|hand|side|way|D’un autre côté, le trajet est long.
  We live ___ the suburbs.|in|on|to|Nous habitons en banlieue.
  The problem ___ this room is the noise.|with|of|for|Le problème de cette pièce, c’est le bruit.
  The park is ___ our flat, a two-minute walk.|near|nearly|next|Le parc est près de notre appartement, à deux minutes à pied.`)],
  `Tu donnes un conseil hypothétique.|If I were you, I'd ask for repairs.|If I would be you, I'd ask for repairs.|If I were you, I'll ask for repairs.
  Tu cites un inconvénient après un avantage.|On the other hand, the rent is high.|On the other side, the rent is high.|In the other hand, the rent is high.
  Tu décris le logement de tes rêves.|If I had more money, I'd choose a balcony.|If I would have more money, I'd choose a balcony.|If I had more money, I'll choose a balcony.`,
  `If I {had|avoir : hypothétique} more money, I {would~could|conditionnel} rent a flat near the sea. If I {were~was|être : hypothétique} less busy, I'd grow vegetables. My current flat is next {to|à côté de} a station. One advantage {of|avantage de} living here is the short journey. {Despite|malgré + -ing} being noisy, the area is friendly. On the other {hand|d’un autre côté}, the rent is high. If I were you, I'd {compare|compare après would} several places.`);

  add(12,'Personnes, lieux et objectifs',
  'Décrire des parcours de vie et des objectifs personnels|Choisir entre gérondif et infinitif|Caractériser plus précisément des personnes et des lieux',
  'achievement=réussite / accomplissement;ambition=ambition / objectif;manage to=réussir à;decide=décider;avoid=éviter;consider=envisager;offer=proposer;promise=promettre;refuse=refuser;purpose=but;opportunity=occasion / opportunité;career=carrière;abroad=à l’étranger;coast=côte;population=population;capital=capitale;famous for=célèbre pour;successful=qui réussit;determined=déterminé;imagine=imaginer',
  `I hope to work abroad.|J’espère travailler à l’étranger.
  I enjoy meeting new people.|J’aime rencontrer de nouvelles personnes.
  She managed to finish on time.|Elle a réussi à finir à temps.
  He moved there to study.|Il s’y est installé pour faire ses études.
  It's a city which attracts many visitors.|C’est une ville qui attire beaucoup de visiteurs.
  What would you like to achieve?|Qu’aimerais-tu accomplir ?`,
  [topic('Verbe + infinitif ou gérondif',`Certains verbes veulent **to + base verbale**, d’autres **-ing**. Apprends-les par groupes.\n• **to** + base verbale : decide (décider de), hope (espérer), plan (prévoir de), manage (réussir à), offer (proposer de), promise (promettre de), refuse (refuser de) – \`She hopes to become a doctor.\`\n• **-ing** : enjoy (aimer), avoid (éviter de), consider (envisager de), finish (finir de), mind (voir un inconvénient à) – \`I enjoy learning.\`\n• Après une préposition, toujours **-ing** : \`I look forward to meeting you.\` (avoir hâte de)\n\nLe sens change :\n• \`He stopped smoking.\` = il a arrêté – \`We stopped to take a photo.\` = on s’est arrêtés pour …\n• \`Remember to lock the door.\` = n’oublie pas – \`I remember locking it.\` = je me souviens de l’avoir fait`,
  `She hopes ___ a doctor.|to become|becoming|become|Elle espère devenir médecin.
  I enjoy ___ about different cultures.|learning|to learn|learn|J’aime découvrir d’autres cultures.
  He avoided ___ during the presentation.|interrupting|to interrupt|interrupt|Il a évité d’interrompre pendant la présentation.|avoid fait partie du groupe -ing (comme enjoy, consider, finish, mind) : avoid interrupting.
  We managed ___ the last train.|to catch|catching|catch|Nous avons réussi à prendre le dernier train.|manage fait partie du groupe to + base verbale (comme decide, hope, plan, promise) : manage to catch.
  I look forward to ___ you.|meeting|meet|to meet|J’ai hâte de te rencontrer.
  Remember ___ the door before you leave.|to lock|locking|lock|Pense à fermer la porte à clé avant de partir.
  They considered ___ to a smaller town.|moving|to move|move|Ils ont envisagé de s’installer dans une ville plus petite.|consider fait partie du groupe -ing (comme enjoy, avoid, finish, mind) : consider moving.
  He stopped ___ because it was unhealthy.|smoking|to smoke|smoke|Il a arrêté de fumer parce que c’était mauvais pour la santé.
  We stopped ___ a photo on our way.|to take|taking|take|Nous nous sommes arrêtés en chemin pour prendre une photo.
  She promised ___ me the details.|to send|sending|send|Elle a promis de m’envoyer les détails.|promise fait partie du groupe to + base verbale (comme decide, hope, plan, manage) : promise to send.`),
  topic('Le but et les descriptions précises',`Exprimer le but (pour / pour que) :\n• **to** / **in order to** + base verbale : \`I moved abroad to improve my English.\` (pas ~~for improve~~)\n• **so that** + sujet + **can/could** : \`She spoke slowly so that everyone could understand.\`\n• **for** + -ing pour un objet : \`This app is for practising vocabulary.\`\n\nDécrire :\n• **be famous for** : \`famous for its music\`\n• Relatives avec **who, which, where, whose** : \`an athlete whose achievements inspire me\``,
  `I moved abroad ___ improve my English.|to|for|because|Je suis parti à l’étranger pour améliorer mon anglais.
  She spoke slowly so that everyone ___ understand.|could|to|for|Elle a parlé lentement pour que tout le monde puisse comprendre.
  This town is famous ___ its music.|for|of|by|Cette ville est célèbre pour sa musique.
  He's a person ___ never gives up.|who|which|where|C’est quelqu’un qui n’abandonne jamais.
  This is the village ___ she grew up.|where|who|whose|C’est le village où elle a grandi.
  This app is for ___ vocabulary.|practising|practise|to practise|Cette application sert à réviser le vocabulaire.
  We saved money in order ___ travel.|to|for|that|Nous avons économisé afin de voyager.
  She's an athlete ___ achievements inspire me.|whose|who's|which|C’est une athlète dont les exploits m’inspirent.
  I wrote it down so that I ___ forget.|wouldn't|to not|not to|Je l’ai noté pour ne pas l’oublier.|so that + sujet + could / would (not) : so that I wouldn't forget = pour ne pas oublier.
  It's a region ___ attracts walkers.|which|where|who|C’est une région qui attire les randonneurs.`)],
  `Tu décris le but de ton déménagement.|I moved to Bristol to study engineering.|I moved to Bristol for studying engineering.|I moved to Bristol for study engineering.
  Tu demandes un objectif futur.|What do you hope to achieve?|What do you hope achieving?|What do you hope achieve?
  Tu décris une personne que tu admires.|She's someone whose work helps others.|She's someone who's work helps others.|She's someone which work helps others.`,
  `I decided {to study|study après decide} languages because I enjoy {meeting|meet après enjoy} people. I moved abroad {to|pour} improve my English. The town is famous {for|célèbre pour} its music. I met a teacher {whose|dont} lessons inspired me. She spoke slowly so that we {could|pouvoir au passé} understand. I avoided {using|use après avoid} translation apps during conversations. Eventually I managed {to give|give après manage} a short presentation.`);
})();
