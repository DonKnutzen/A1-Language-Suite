(() => {
  const {add,topic}=window.EN_B1_AUTHORING;
  add(19,'Communauté et coopération',
  'Décrire la coopération et l’entraide|Distinguer pronoms réfléchis et réciproques|Employer à bon escient des phrasal verbs fréquents',
  'community=communauté;charity=association caritative;volunteer=faire du bénévolat;fundraising=collecte de fonds;donation=don;support=soutenir;organise=organiser;take part in=participer à;set up=créer / monter;look after=s’occuper de;give up=abandonner;carry on=continuer;put off=reporter;find out=découvrir / se renseigner;each other=l’un l’autre / mutuellement;myself=moi-même;by myself=tout seul;teamwork=travail d’équipe;share=partager;responsibility=responsabilité',
  `We helped each other.|Nous nous sommes aidés mutuellement.
  I organised it myself.|Je l’ai organisé moi-même.
  She looks after the equipment.|Elle s’occupe du matériel.
  Let's set up a local group.|Créons un groupe local.
  Don't give up.|N’abandonne pas.
  Would you like to take part?|Tu veux participer ?`,
  [topic('Soi-même ou l’un l’autre ?',`Les **pronoms réfléchis** (-self/-selves) = la même personne. **each other** = l’un l’autre.\n• **myself, yourself, himself, herself, itself, ourselves, yourselves, themselves**\n• \`I taught myself.\` = J’ai appris tout seul.\n• **by myself** = seul, sans aide : \`She organised it by herself.\`\n• \`We helped each other.\` = Nous nous sommes aidés mutuellement.\n• \`We helped ourselves.\` = Nous nous sommes aidés nous-mêmes.\n\nBeaucoup de verbes pronominaux français ne sont pas réfléchis en anglais : \`I relax\`, pas ~~I relax myself~~.`,
  `I taught ___ to repair bikes.|myself|me|each other|J’ai appris tout seul à réparer des vélos.
  We send messages to ___ every week.|each other|ourselves|us|Nous nous envoyons des messages chaque semaine.
  She organised the event by ___.|herself|himself|themselves|Elle a organisé l’événement toute seule.
  They should be proud of ___.|themselves|ourselves|himself|Ils devraient être fiers d’eux-mêmes.
  Did you make this ___, Ben?|yourself|myself|each other|Tu as fait ça toi-même, Ben ?
  We introduced ___ to the new team.|ourselves|themselves|yourselves|Nous nous sommes présentés à la nouvelle équipe.
  He hurt ___ while moving a box.|himself|herself|itself|Il s’est blessé en déplaçant un carton.
  The two neighbours often help ___.|each other|himself|itself|Les deux voisins s’entraident souvent.
  You two can choose for ___.|yourselves|yourself|ourselves|Vous deux, vous pouvez choisir vous-mêmes.
  The door closed by ___.|itself|himself|ourselves|La porte s’est fermée toute seule.`),
  topic('Les phrasal verbs en contexte',`Un phrasal verb = verbe + particule, souvent avec un sens propre.\n• **put off** = reporter, **give up** = abandonner, **find out** = découvrir\n• **set up** = créer, **carry on** = continuer, **run out of** = manquer de\n• **look after** = s’occuper de, **take part in** = participer à\n\nLe pronom se place au milieu : \`turn it off\` (éteins-le), \`pick her up\` (va la chercher), pas ~~turn off it~~.\n**look after** et **take part in** ne se séparent pas.`,
  `Please turn ___ off when you leave. (the light)|it|them|her|Éteins-la en partant, s’il te plaît.
  We had to put ___ the event because of rain.|off|up|after|Nous avons dû reporter l’événement à cause de la pluie.
  Who will look ___ the children?|after|off|up|Qui va s’occuper des enfants ?
  We want to set ___ a repair club.|up|off|after|Nous voulons créer un club de réparation.
  Don't give ___; you're making progress.|up|off|after|N’abandonne pas, tu fais des progrès.
  Can you find ___ what time it starts?|out|up|about|Tu peux te renseigner sur l’heure à laquelle ça commence ?
  Let's carry ___ with the next task.|on|off|after|Continuons avec la tâche suivante.
  Would you like to take part ___ the project?|in|on|at|Tu veux participer au projet ?
  Please pick ___ up at six. (Anna)|her|him|them|Va la chercher à six heures, s’il te plaît.
  We ran out ___ paper during the meeting.|of|from|to|Nous n’avions plus de papier pendant la réunion.`)],
  `Tu soulignes que tu as travaillé seul.|I did it by myself.|I did it by me.|I did it by my own.
  Tu veux continuer malgré les difficultés.|Let's carry on.|Let's carry out.|Let's carry off.
  Tu dis que vous vous soutenez mutuellement.|We support each other.|We support ourselves.|We support each others.`,
  `We set {up|créer un groupe} a local group. I designed the poster {myself|moi-même}. The volunteers helped each {other|l’un l’autre}. We look {after|s’occuper de} the equipment and take part {in|participer à} events. When we ran out {of|ne plus avoir de} paper, we found another supplier. Please don't give {up|abandonner}. The light is still on. Before leaving, turn {it|pronom devant off} off.`);

  add(20,'Résoudre des problèmes et prendre ses précautions',
  'Préciser des conditions avec unless et as long as|Distinguer précaution et condition|Demander de l’aide et convenir d’une solution',
  'fault=défaut / panne;damage=dégâts;replacement=remplacement;complaint=réclamation;guarantee=garantie;receipt=reçu / ticket de caisse;sort out=régler;deal with=traiter / s’occuper de;in case=au cas où;unless=sauf si / à moins que;as long as=tant que / à condition que;provided that=à condition que;backup=sauvegarde;spare=de rechange;reliable=fiable;urgent=urgent;apologise=s’excuser;solution=solution;reasonable=raisonnable;request=demande',
  `I'll take a charger in case I need it.|Je prends un chargeur au cas où j’en aurais besoin.
  We can help as long as you have the receipt.|Nous pouvons vous aider à condition que vous ayez le reçu.
  Unless it's repaired, I can't use it.|S’il n’est pas réparé, je ne peux pas l’utiliser.
  Could you sort this out, please?|Pourriez-vous régler ça, s’il vous plaît ?
  I'd like a replacement.|Je voudrais un remplacement.
  What would you suggest?|Que me conseilleriez-vous ?`,
  [topic('Unless, as long as et in case',`Trois expressions de condition. Après elles, on utilise le **present simple** pour le futur, pas will.\n• **unless** = à moins que / si … ne … pas : \`Unless you start now, you'll miss the deadline.\`\n• **as long as / provided that** = à condition que : \`You can borrow it as long as you return it.\`\n• **in case** = au cas où (tu agis dès maintenant) : \`Take a coat in case it gets cold.\`\n\nDifférence :\n• \`Take water in case you get thirsty.\` = prends-en maintenant\n• \`Buy water if you get thirsty.\` = achète-en seulement si tu as soif`,
  `Take a coat in ___ it gets cold.|case|if|unless|Prends un manteau au cas où il ferait froid.
  Unless you ___ now, you'll miss the deadline.|start|will start|don't start|Si tu ne commences pas maintenant, tu rateras la date limite.
  You can borrow it as ___ as you return it.|long|far|much|Tu peux l’emprunter à condition de le rendre.
  I'll call if I ___ help.|need|will need|have needed|J’appellerai si j’ai besoin d’aide.
  Make a backup in case the computer ___.|fails|will fail|has failed|Fais une sauvegarde au cas où l’ordinateur tomberait en panne.
  We won't replace it unless you ___ the receipt.|bring|will bring|don't bring|Nous ne le remplacerons pas si vous n’apportez pas le reçu.
  You may join provided ___ you book first.|that|what|which|Tu peux participer à condition de réserver d’abord.
  Save the number in ___ you need to call.|case|if|unless|Enregistre le numéro au cas où tu devrais appeler.
  As long as she ___, we can proceed.|agrees|will agree|would agree|Si elle est d’accord, nous pouvons continuer.
  If the repair ___ too much, I'll request a refund.|costs|will cost|would cost|Si la réparation coûte trop cher, je demanderai un remboursement.`),
  topic('Formuler une réclamation et une solution',`Une réclamation claire dit **ce qui** a été acheté, **quel** est le problème et **ce que** tu souhaites.\n• Souhait : **I'd like** + nom / to + base verbale – \`I'd like to request a refund.\`\n• Demande : **Could you** + base verbale – \`Could you replace the item?\`\n• Objet : \`I'm writing about a problem with my order.\`\n• **deal with** / **sort out** = s’occuper d’un problème, le régler\n• Étape suivante : \`Could you let me know the next step?\`\n• **apologise for** + -ing, **sorry about** + nom`,
  `I'd like ___ a refund.|to request|requesting|request|Je voudrais demander un remboursement.
  Could you ___ the faulty item?|replace|replacing|to replace|Pourriez-vous remplacer l’article défectueux ?
  I'm writing ___ a problem with my order.|about|at|by|Je vous écris au sujet d’un problème avec ma commande.
  I apologise for ___ you waiting.|keeping|keep|to keep|Je m’excuse de vous avoir fait attendre.
  Who can deal ___ this complaint?|with|of|to|Qui peut traiter cette réclamation ?
  Could you let me ___ the next step?|know|knowing|to know|Pourriez-vous m’indiquer la prochaine étape ?
  I'd be grateful if you could ___ this.|check|checking|to check|Je vous serais reconnaissant de vérifier cela.|could + base verbale (sans to) : if you could check this.
  The item arrived ___, with a broken handle.|damaged|damage|damaging|L’article est arrivé abîmé, avec une poignée cassée.|damaged est ici un adjectif (abîmé) : The item arrived damaged.
  Please could you sort it ___?|out|after|of|Pourriez-vous régler ça, s’il vous plaît ?
  I'm sorry ___ the delay.|about|of|at|Je suis désolé pour le retard.`)],
  `Tu emportes le reçu par précaution.|I'll bring it in case you need it.|I'll bring it unless you need it.|I'll bring it if you will need it.
  Tu fais une réclamation factuelle.|The handle arrived broken. Could you replace the bag?|The handle arrived broken. Replace the bag now or I'll write a bad review.|The handle arrived broken. Could you replacing the bag?
  Tu veux connaître la suite de la procédure.|Could you let me know the next step?|Could you let me to know the next step?|Could you make me know the next step?`,
  `I kept the receipt in {case|par précaution} the item developed a fault. Unless the shop {repairs|repair : condition réelle} it, I will ask for a refund. They can help as {long|à condition que} as I bring proof of purchase. I'm writing {about|au sujet d’un problème} the broken handle. I'd like {to request|request après would like} a replacement. Could you deal {with|traiter} this? I apologise for {sending|send après for} the wrong order number. Please let me {know|know après let} what happens next.`);

  add(21,'Lecture : sens et cohérence du texte',
  'Saisir l’idée principale et l’intention de textes courts|Suivre les références et les liens dans un texte|Résoudre les associations de mots et les textes à trous ouverts',
  'purpose=intention / but;main point=idée principale;detail=détail;attitude=attitude;refer to=faire référence à;clue=indice;notice=avis / affiche;advertisement=annonce / publicité;suitable=adapté;requirement=exigence / critère;however=cependant;therefore=par conséquent;in addition=de plus;instead=à la place;appointment=rendez-vous;make a decision=prendre une décision;do research=faire des recherches;pay attention=faire attention;take place=avoir lieu;make progress=faire des progrès',
  `Please book in advance.|Merci de réserver à l’avance.
  The event has been postponed.|L’événement a été reporté.
  This refers to the previous paragraph.|Cela fait référence au paragraphe précédent.
  The writer seems disappointed.|L’auteur semble déçu.
  We need to take the cost into account.|Nous devons tenir compte du coût.
  Which option meets all the requirements?|Quelle option répond à tous les critères ?`,
  [topic('Logique du texte et références',`Les connecteurs et les pronoms montrent comment les phrases se suivent.\n• Opposition : **However** – conséquence : **Therefore / As a result** – ajout : **In addition**\n• Alternative : **instead** – \`I didn't drive. I took the train instead.\`\n• **it** = une chose, **they** = plusieurs : \`Mia bought two books. They were about travel.\`\n• **This** résume toute la phrase précédente : \`The course was full. This was disappointing.\``,
  `The class is free. ___, you must book a place.|However|Therefore|Because of|Le cours est gratuit. Cependant, tu dois réserver une place.
  The bus broke down. ___, we arrived late.|Therefore|Although|Despite|Le bus est tombé en panne. Par conséquent, nous sommes arrivés en retard.
  Mia bought two books. ___ were both about travel.|They|It|She|Mia a acheté deux livres. Ils parlaient tous les deux de voyage.
  The centre has a pool. In ___, it offers classes.|addition|contrast|because|Le centre a une piscine. De plus, il propose des cours.
  I didn't drive. I took the train ___.|instead|although|despite|Je n’ai pas pris la voiture. J’ai pris le train à la place.
  The course was full. ___ was disappointing.|This|These|Those|Le cours était complet. C’était décevant.
  The library lends books. ___ also provides internet access.|It|They|He|La bibliothèque prête des livres. Elle propose aussi un accès internet.
  We wanted to walk. ___, the rain changed our plans.|However|Therefore|Because of|Nous voulions marcher. Cependant, la pluie a changé nos projets.
  This route is shorter. ___ a result, it saves time.|As|In|For|Cet itinéraire est plus court. Par conséquent, il fait gagner du temps.
  The offer meets all three ___.|requirements|require|requiring|L’offre répond aux trois critères.|Après all three, le nom est au pluriel : three requirements (exigences).`),
  topic('Collocations et un mot par trou',`Beaucoup de noms vont avec un verbe fixe. Ne traduis pas mot à mot depuis le français.\n• **make** a decision = prendre une décision\n• **make** progress = faire des progrès\n• **pay** attention = faire attention\n• **take** place = avoir lieu\n• **do** research = faire des recherches\n\nPrépositions fixes :\n• **in** advance = à l’avance, **in** time = à temps\n• **look forward to** = avoir hâte de, **depend on** = dépendre de, **succeed in** = réussir à\n\n**progress** et **advice** n’ont pas de pluriel.\nFaux amis : **library** = bibliothèque (pas librairie), **actually** = en fait (pas actuellement).`,
  `We need to ___ a decision today.|make|do|have|Nous devons prendre une décision aujourd’hui.
  Please ___ attention to the notice.|pay|spend|cost|Merci de faire attention à l’avis.
  The meeting will ___ place upstairs.|take|make|do|La réunion aura lieu à l’étage.
  She is ___ research for an article.|doing|making|taking|Elle fait des recherches pour un article.
  You should book ___ advance.|in|on|at|Tu devrais réserver à l’avance.
  We've made a lot of ___ this term.|progress|progresses|progressing|Nous avons fait beaucoup de progrès ce trimestre.
  I'm looking forward ___ the trip.|to|for|at|J’ai hâte de faire ce voyage.
  You can depend ___ this service.|on|of|to|Tu peux compter sur ce service.
  He succeeded ___ finding a place.|in|on|for|Il a réussi à trouver une place.
  We arrived ___ time for the start.|in|at|by|Nous sommes arrivés à temps pour le début.`)],
  `Une affiche dit : Book by Friday. Qu’est-ce que cela veut dire ?|Friday is the latest booking day.|The event takes place only on Friday.|Bookings open after Friday.
  Une affiche dit : Please book in advance. Qu’est-ce que cela signifie ?|Reserve a place before the day.|Pay when you arrive.|Booking is not necessary.
  Une affiche dit : The event has been postponed. Qu’est-ce que cela signifie ?|The event will take place later.|The event has been cancelled.|The event has already taken place.`,
  `We had to {make|prendre une décision} a decision about our trip. The event would take {place|avoir lieu} in a village. We booked {in|à l’avance} advance and looked forward {to|avoir hâte de} it. The first bus was full. {However|cependant}, another one arrived. {As|conséquence : as a result} a result, we got there in time. We paid attention {to|faire attention à} the guide. The visit helped us make {progress|progrès : indénombrable} with our English.`);

  add(22,'Écrire : e-mail, article et histoire',
  'Écrire un e-mail qui traite tous les points demandés|Structurer correctement un article et une histoire|Réviser des textes d’environ 100 mots',
  'greeting=formule d’appel;opening=introduction;paragraph=paragraphe;closing=conclusion / formule finale;reader=lecteur;draft=brouillon;revise=réviser;proofread=relire;reply=répondre;request=demande;invite=inviter;suggest=proposer;recommend=recommander;article=article;story=histoire;title=titre;sequence=ordre / enchaînement;linker=mot de liaison;register=registre;checklist=liste de vérification',
  `Thanks for your email.|Merci pour ton e-mail.
  I'm writing to ask about the course.|Je t’écris pour me renseigner sur le cours.
  Why not try something new?|Pourquoi ne pas essayer quelque chose de nouveau ?
  I couldn't believe what happened next.|Je n’en revenais pas de ce qui s’est passé ensuite.
  I look forward to hearing from you.|Dans l’attente de ta réponse.
  Let me know what you think.|Dis-moi ce que tu en penses.`,
  [topic('E-mail : but, ton et réponse complète',`Un bon e-mail répond à **tous** les points de la consigne, en 100 mots environ.\n• Amis : **Hi …** / **Best wishes** – formel : **Dear …** / **Kind regards**\n• Début : \`Thanks for your email.\` – \`I'm writing to ask about …\`\n• Demandes : \`Could you send me …?\` – \`Let me know what you think.\`\n• Proposition : **How about** + -ing – \`How about meeting on Saturday?\`\n• si (indirect) : **whether** – \`Let me know whether breakfast is included.\`\n• Fin : **I look forward to hearing from you.** (-ing après to, car to est ici une préposition)\n• \`I'd be grateful for a reply.\` – **accept** an invitation (pas except)`,
  `Thanks ___ your email.|for|to|at|Merci pour ton e-mail.
  I'm writing ___ ask about the course.|to|for|because|Je t’écris pour me renseigner sur le cours.
  I look forward to ___ from you.|hearing|hear|heard|Dans l’attente de ta réponse.
  Could you ___ me the details?|send|sending|to send|Tu pourrais m’envoyer les détails ?
  Let me ___ what you think.|know|knowing|to know|Dis-moi ce que tu en penses.
  I'd be happy ___ help.|to|for|at|Je serais ravi d’aider.
  I'm sorry I can't ___ your invitation.|accept|except|access|Je suis désolé de ne pas pouvoir accepter ton invitation.
  How about ___ on Saturday instead?|meeting|meet|to meet|Et si on se voyait samedi à la place ?
  Please let me know ___ breakfast is included.|whether|what|which|Merci de me dire si le petit-déjeuner est compris.
  I would be grateful ___ a reply by Friday.|for|to|at|Je vous serais reconnaissant de me répondre d’ici vendredi.`),
  topic('Article et histoire : une structure claire',`Un **article** s’adresse au lecteur, donne un avis et des exemples.\n• Début avec une question : \`Have you ever tried a new hobby?\`\n• Justifier : \`One reason why I recommend it is …\` – ajouter : **In addition**\n• Conclusion : **To sum up**, …\n\nUne **histoire** a un déroulement et une fin.\n• Décor : **past continuous** – \`I was walking home …\`\n• Événement : **past simple** – \`… when someone called my name.\`\n• Antérieur : **past perfect** – \`I had already lost my ticket.\`\n• Fin : **In the end**, …`,
  `Have you ever ___ a new hobby?|tried|try|trying|As-tu déjà essayé un nouveau loisir ?
  In my opinion, everyone should ___ it.|try|trying|to try|À mon avis, tout le monde devrait essayer.|should + base verbale (sans to) : everyone should try it.
  One reason ___ I recommend it is the friendly group.|why|what|where|Une des raisons pour lesquelles je le recommande, c’est le groupe sympathique.
  I was waiting when someone ___ my name.|called|calling|call|J’attendais quand quelqu’un a appelé mon nom.
  By then, I had already ___ my ticket.|lost|lose|losing|À ce moment-là, j’avais déjà perdu mon billet.
  ___ the end, everything worked out.|In|At|On|Finalement, tout s’est bien terminé.
  The class is useful. ___, it's enjoyable.|In addition|Although|Despite|Le cours est utile. De plus, il est agréable.
  I recommend it ___ beginners.|to|at|by|Je le recommande aux débutants.
  While I ___ walking home, I saw an old friend.|was|did|have|Pendant que je rentrais à pied, j’ai vu un vieil ami.
  To sum ___, it's worth a visit.|up|out|after|En résumé, ça vaut le détour.`)],
  `Tu termines une demande formelle.|I look forward to hearing from you.|I look forward to hear from you.|I'm looking forward to hear from you.
  Tu veux commencer un article de façon pertinente.|Have you ever wanted to learn a new skill?|Thanks for your email about learning a new skill.|I was learning a new skill when the phone rang.
  Tu refuses poliment une invitation.|Thanks for inviting me, but I'm afraid I can't come.|Thanks for inviting me, but I'm afraid I can't to come.|Thanks for inviting me, but I don't come.`,
  `Thanks {for|merci pour} your email. I'd be happy {to|happy + infinitif} help with the visit. How about {meeting|meet après how about} outside the station? Please let me {know|know après let} whether that suits you. I look forward to {hearing|hear après look forward to} from you. For an article, I recommend {using|use après recommend} a clear title. In {the|à la fin : in the end} end, a story needs a conclusion. Always check {whether~if|si} you have answered every point.`);

  add(23,'Parler : décrire et décider ensemble',
  'Décrire une photo de façon suivie pendant une minute|Comparer des propositions et négocier une décision|Développer des réponses personnelles avec des raisons et des exemples',
  'foreground=premier plan;background=arrière-plan;on the left=à gauche;on the right=à droite;in the middle=au milieu;seem to=avoir l’air de;perhaps=peut-être;probably=probablement;suggestion=proposition;alternative=alternative;agree on=se mettre d’accord sur;compare=comparer;interrupt=interrompre;clarify=clarifier;take turns=parler chacun son tour;go ahead=vas-y;point of view=point de vue;decision=décision;advantage=avantage;drawback=inconvénient',
  `In the foreground, two people are talking.|Au premier plan, deux personnes discutent.
  They seem to be enjoying themselves.|Elles ont l’air de bien s’amuser.
  What do you think of this option?|Que penses-tu de cette option ?
  That's a good point. How about the cost?|C’est un bon argument. Et pour le coût ?
  Shall we agree on this one?|On se met d’accord sur celle-ci ?
  Could you explain what you mean?|Tu pourrais expliquer ce que tu veux dire ?`,
  [topic('Photos : observer et interpréter avec prudence',`Décris d’abord ce que tu vois, puis ce que tu supposes.\n• Ce qui se passe : **present continuous** – \`Two people are talking.\`\n• Où dans l’image : **in the foreground / background** (au premier plan / à l’arrière-plan), **on the left / right** (à gauche / à droite)\n• Plusieurs choses : **There are** – \`There are several bags under the table.\`\n• Supposition : **might**, **seem to** (sembler), **perhaps** (peut-être) – \`They seem to be working together.\`\n• Apparence : **look** + adjectif – \`They look relaxed.\``,
  `Two people ___ talking beside a table.|are|is|be|Deux personnes discutent à côté d’une table.
  There is a tree ___ the background.|in|on|at|Il y a un arbre à l’arrière-plan.
  A woman is standing ___ the left.|on|in|at the|Une femme se tient à gauche.
  They seem ___ be working together.|to|for|at|Ils ont l’air de travailler ensemble.
  The man ___ be a teacher, but I'm not sure.|might|must|can't|L’homme est peut-être professeur, mais je n’en suis pas sûr.
  In the ___, I can see a cup close to the camera.|foreground|background|distance|Au premier plan, je vois une tasse près de l’objectif.
  She is ___ something on a sheet of paper.|writing|write|wrote|Elle écrit quelque chose sur une feuille.|Ce qui se passe sur la photo : present continuous – She is writing.
  There ___ several bags under the table.|are|is|was|Il y a plusieurs sacs sous la table.
  The people look ___.|relaxed|relaxing|relax|Les gens ont l’air détendus.
  Perhaps they ___ preparing for an event.|are|is|be|Ils préparent peut-être un événement.`),
  topic('Décider ensemble et développer ses réponses',`Dans une discussion, tu proposes, tu réagis et vous décidez ensemble.\n• **suggest / recommend** + -ing : \`I suggest choosing the cheaper option.\`\n• **Why don't we / Shall we** + base verbale : \`Why don't we compare them?\`\n• Demander l’avis : **What do you think of …?**\n• Être d’accord : **agree with** somebody, **agree on** something\n• Faire préciser : \`Could you explain what you mean?\`\n• Après **sound, look, seem**, on met un adjectif : \`That sounds reasonable.\`, pas ~~sounds reasonably~~\n• **consider** + -ing : \`We should consider going by bus.\`\n\nNe réponds pas seulement yes ou no : donne une raison.`,
  `I suggest ___ the cheaper option.|choosing|choose|to choose|Je propose de choisir l’option la moins chère.
  Why don't we ___ the two ideas?|compare|comparing|to compare|Pourquoi ne pas comparer les deux idées ?
  What do you think ___ this one?|of|for|at|Que penses-tu de celle-ci ?
  I agree ___ you about the cost.|with|to|for|Je suis d’accord avec toi sur le coût.
  Shall we agree ___ the park visit?|on|with|at|On se met d’accord sur la visite du parc ?
  Could you explain what you ___?|mean|meaning|to mean|Tu pourrais expliquer ce que tu veux dire ?
  That sounds ___.|reasonable|reasonably|reason|Ça semble raisonnable.
  I'd rather ___ something indoors.|do|doing|to do|Je préférerais faire quelque chose à l’intérieur.
  We should consider ___ there by bus.|going|go|to go|Nous devrions envisager d’y aller en bus.
  Let's choose this one because it ___ both of us.|suits|suit|suiting|Choisissons celle-ci, car elle nous convient à tous les deux.|suit somebody = convenir à quelqu’un. it + verbe avec -s : it suits both of us.`)],
  `Tu fais une supposition sur une relation dans une photo.|They might be colleagues.|They must be colleagues.|They are colleagues.
  Tu fais participer l’autre personne.|What do you think about the cheaper option?|What do you think for the cheaper option?|How do you think about the cheaper option?
  Tu ne comprends pas une question.|Could you explain what you mean?|Could you explain what do you mean?|Could you explain what you meaning?`,
  `In the {foreground|premier plan}, two people {are|present continuous pluriel} discussing a map. A bus is {in|à l’arrière-plan} the background. They seem {to|seem + infinitif} be planning a trip. I suggest {choosing|choose après suggest} a place nearby. What do you think {of~about|avis sur} the park? I agree {with|être d’accord avec quelqu’un} you about the price. Shall we agree {on|se mettre d’accord sur} that option?`);

  add(24,'Relier les acquis B1 et les utiliser avec assurance',
  'Choisir les temps et les conditions dans leur contexte|Transmettre et relier précisément des informations|Évaluer son propre niveau dans les quatre compétences',
  'reflect=réfléchir;strength=point fort;weakness=point faible;improve=progresser;strategy=stratégie;fluency=aisance à l’oral;accuracy=précision;coherence=cohérence;feedback=retour / commentaires;goal=objectif;evidence=preuve;practise=s’entraîner;review=réviser;achievement=réussite;independently=de façon autonome;reliable=fiable;progress=progrès;performance=performance;priority=priorité;next step=prochaine étape',
  `I've made progress, but I need more practice.|J’ai fait des progrès, mais j’ai besoin de plus d’entraînement.
  If I practise regularly, I'll improve.|Si je m’entraîne régulièrement, je vais progresser.
  Could you give me some feedback?|Tu pourrais me faire un retour ?
  I used to avoid speaking, but now I enjoy it.|Avant, j’évitais de parler, mais maintenant j’aime ça.
  I should focus on listening next.|Je devrais maintenant me concentrer sur la compréhension orale.
  My goal is to communicate clearly.|Mon objectif est de communiquer clairement.`,
  [topic('Relier temps, expérience et condition',`Révision : clarifie d’abord le sens, puis choisis la forme.\n• Expérience / durée jusqu’à maintenant : **present perfect** – \`I've studied English for two years.\`\n• Terminé avec un moment précis : **past simple** – \`Last year I joined a course.\`\n• Action interrompue : **was/were + -ing** + past simple\n• Antériorité : **had + participe**\n• Condition : réelle **will**, imaginaire **would**\n• Passif : **be + participe** – \`My presentation will be recorded.\``,
  `I've ___ English for two years.|studied|study|studying|J’apprends l’anglais depuis deux ans.
  Last year I ___ an evening course.|joined|have joined|joining|L’année dernière, je me suis inscrit à un cours du soir.
  I was speaking when the connection ___.|failed|failing|fails|J’étais en train de parler quand la connexion a coupé.|Action interrompue : was/were + -ing, l’événement qui arrive au past simple : the connection failed.
  If I practise, I ___ improve. (futur réaliste)|will|would|am|Si je m’entraîne, je vais progresser.
  If I had more time, I ___ read more.|would|will|have|Si j’avais plus de temps, je lirais davantage.
  The course was ___ by a local teacher.|designed|design|designing|Le cours a été conçu par un enseignant local.|Passif : be + participe – The course was designed by …
  By the time we met, she ___ finished the book.|had|has|was|Quand nous nous sommes vus, elle avait fini le livre.
  I didn't use ___ speak much in class.|to|for|at|Avant, je ne parlais pas beaucoup en cours.|Négation : didn't use to + base verbale (sans -d) : I didn't use to speak much.
  My next presentation will ___ recorded.|be|is|was|Ma prochaine présentation sera enregistrée.
  Unless we ___, we won't improve.|practise|will practise|don't practise|Si nous ne nous entraînons pas, nous ne progresserons pas.|unless = si … ne … pas. Ensuite present simple, sans not en plus : Unless we practise, …`),
  topic('Vérifier la clarté et la précision',`Révision : les erreurs fréquentes à repérer en se relisant.\n• **advice, information** sans -s et sans a : \`some useful information\`\n• Questions indirectes sans inversion : \`Could you tell me where the room is?\`\n• **say** sans personne, **tell** avec personne : \`She told me that …\`\n• Après une préposition, **-ing** : \`look forward to practising\`\n• **although** + phrase, **despite** + nom\n• **ask** somebody **to** + base verbale : \`She asked me to explain.\``,
  `Could you tell me where the classroom ___?|is|does|be|Tu pourrais me dire où est la salle ?
  She ___ me that I had improved.|told|said|spoke|Elle m’a dit que j’avais progressé.
  Thank you for your ___.|advice|advices|an advice|Merci pour tes conseils.
  I look forward to ___ again.|practising|practise|to practise|J’ai hâte de m’entraîner à nouveau.
  ___ I'm nervous, I can explain my ideas.|Although|Despite|Because of|Bien que je sois nerveux, je peux expliquer mes idées.
  We should pay attention ___ the listener.|to|on|for|Nous devrions faire attention à la personne qui écoute.
  She asked me ___ my answer.|to explain|explaining|explain|Elle m’a demandé d’expliquer ma réponse.
  This is the area ___ I need more practice.|where|who|whose|C’est le domaine où j’ai besoin de plus d’entraînement.
  He gave me some useful ___.|information|informations|an information|Il m’a donné des informations utiles.
  I enjoy ___ with other learners.|working|to work|work|J’aime travailler avec d’autres apprenants.|enjoy + -ing : I enjoy working with other learners.`)],
  `Tu demandes un retour.|Could you give me some feedback?|Could you give me some feedbacks?|Could you give me a feedback?
  Tu décris une ancienne habitude qui a changé.|I used to avoid speaking, but now I enjoy it.|I was used to avoid speaking, but now I enjoy it.|I used to avoiding speaking, but now I enjoy it.
  Tu indiques ton objectif.|My goal is to communicate more clearly.|My goal is communicate more clearly.|My goal is to communicating more clearly.`,
  `I have {studied|study : participe} English for two years. Last month I {joined|join : terminé} a conversation group. I enjoy {working|work après enjoy} with other learners. The teacher {told|tell devant une personne} me I had improved. {Although|bien que} I make mistakes, I can explain my ideas. If I {practise|condition réelle} regularly, I will improve further. I asked {for|demander} feedback. My next goal is {to speak|speak : but avec infinitif} more confidently.`);
})();
