/* Prerequisites are attached to their learning moment. Lexical notes never generate grammar tasks. */
(() => {
  'use strict';
  const content = {
  "fr": {
    "1": {
      "intro": [],
      "topics": {
        "Grundlagen": [
          {
            "title": [
              "Ein Nomen mit seinem Artikel lernen",
              "Learning a noun with its article"
            ],
            "rule": [
              "un / une = ein / eine, des = mehrere. le / la / les = der, die, das; vor Vokal l’.",
              "un / une = a, des = several. le / la / les = the; before a vowel l’."
            ],
            "examples": [
              [
                "un ami → des amis",
                "ein Freund → Freunde",
                "a friend → friends"
              ],
              [
                "une amie / l’amie",
                "eine Freundin / die Freundin",
                "a friend / the friend (female)"
              ]
            ]
          },
          {
            "title": [
              "Eine Aussage verneinen",
              "Making a statement negative"
            ],
            "rule": [
              "Ne … pas = nicht. Ne steht vor dem Verb, pas dahinter; vor Vokal wird ne zu n’.",
              "ne … pas = not. ne goes before the verb, pas after it; before a vowel ne becomes n’."
            ],
            "examples": [
              [
                "Elle va bien. → Elle ne va pas bien.",
                "Ihr geht es gut. → Ihr geht es nicht gut.",
                "She is well. → She is not well."
              ]
            ]
          }
        ],
        "venir": [
          {
            "title": [
              "Die Herkunft als Wendung lernen",
              "Learning origin as a phrase"
            ],
            "rule": [
              "Lerne die Herkunft als feste Wendung: de France, d’Allemagne, du Canada.",
              "Learn the origin as a fixed phrase: de France, d’Allemagne, du Canada."
            ],
            "examples": [
              [
                "Je viens de France.",
                "Ich komme aus Frankreich.",
                "I come from France."
              ],
              [
                "Je viens d’Allemagne.",
                "Ich komme aus Deutschland.",
                "I come from Germany."
              ],
              [
                "Je viens du Canada.",
                "Ich komme aus Kanada.",
                "I come from Canada."
              ]
            ]
          }
        ],
        "habiter & parler": [
          {
            "title": [
              "Eine Sprache nennen",
              "Naming a language"
            ],
            "rule": [
              "Nach parler steht die Sprache ohne Artikel: je parle allemand.",
              "After parler the language has no article: je parle allemand."
            ],
            "examples": [
              [
                "Je parle allemand et un peu français.",
                "Ich spreche Deutsch und ein bisschen Französisch.",
                "I speak German and a little French."
              ]
            ]
          }
        ]
      },
      "words": [
        [
          "un ami",
          "ein Freund",
          "a friend"
        ],
        [
          "une amie",
          "eine Freundin",
          "a friend (female)"
        ],
        [
          "maintenant",
          "jetzt",
          "now"
        ],
        [
          "oui",
          "ja",
          "yes"
        ],
        [
          "non",
          "nein",
          "no"
        ],
        [
          "mon ami",
          "mein Freund",
          "my friend"
        ]
      ]
    },
    "2": {
      "intro": [],
      "topics": {
        "Buchstabieren lassen & nachfragen": [
          {
            "title": [
              "Prüfen, ob Angaben stimmen",
              "Checking information"
            ],
            "rule": [
              "Damit fragst du, ob alles richtig notiert ist.",
              "Use it to ask whether everything was noted correctly."
            ],
            "examples": [
              [
                "Les informations sont correctes ?",
                "Sind die Angaben richtig?",
                "Is the information correct?"
              ]
            ]
          }
        ]
      },
      "words": [
        [
          "écrire",
          "schreiben",
          "to write"
        ],
        [
          "correct / correcte",
          "richtig",
          "correct"
        ]
      ]
    },
    "3": {
      "intro": [
        {
          "title": [
            "Das Alter mit avoir",
            "Age with avoir"
          ],
          "rule": [
            "Im Französischen sagt man das Alter mit avoir (haben). Für ich steht j’ai, für du tu as. Das Wort ans bedeutet hier Jahre.",
            "French uses avoir (to have) for age. Use j’ai for I and tu as for you. Here ans means years."
          ],
          "examples": [
            [
              "J’ai vingt ans.",
              "Ich bin zwanzig Jahre alt.",
              "I am twenty years old."
            ],
            [
              "Tu as trente ans.",
              "Du bist dreißig Jahre alt.",
              "You are thirty years old."
            ]
          ]
        }
      ],
      "topics": {
        "Zahlen bis 100": [
          {
            "title": [
              "Eine Zahl korrigieren",
              "Correcting a number"
            ],
            "rule": [
              "Mit pas vor einer Zahl korrigierst du sie:",
              "pas before a number corrects it:"
            ],
            "examples": [
              [
                "J’ai vingt-six ans, pas trente-six.",
                "Ich bin sechsundzwanzig, nicht sechsunddreißig.",
                "I am twenty-six, not thirty-six."
              ]
            ]
          }
        ]
      },
      "words": [
        [
          "la naissance",
          "die Geburt",
          "birth"
        ],
        [
          "avril",
          "April",
          "April"
        ],
        [
          "mai",
          "Mai",
          "May"
        ],
        [
          "juin",
          "Juni",
          "June"
        ],
        [
          "le code postal",
          "die Postleitzahl",
          "postcode"
        ]
      ]
    },
    "4": {
      "intro": [
        {
          "title": [
            "Eine Uhrzeit angeben",
            "Giving a time"
          ],
          "rule": [
            "Um eine Uhrzeit zu nennen, beginnt der Satz mit il est. Der Zeitpunkt eines Termins steht dagegen mit à.",
            "Use il est to tell the time. Use à to introduce the time of an appointment."
          ],
          "examples": [
            [
              "Il est dix heures.",
              "Es ist zehn Uhr.",
              "It is ten o’clock."
            ],
            [
              "Le cours est à dix heures.",
              "Der Kurs ist um zehn Uhr.",
              "The class is at ten o’clock."
            ]
          ]
        }
      ],
      "topics": {
        "Einen Termin vereinbaren & bestätigen": [
          {
            "title": [
              "Sagen, dass es keinen Termin gibt",
              "Saying there is no appointment"
            ],
            "rule": [
              "Il n’y a pas de … = es gibt kein … . Nach pas wird un / une / des zu de (vor Vokal d’). Aber nach être nicht: ce n’est pas un cours.",
              "Il n’y a pas de … = there is no … . After pas, un / une / des become de (before a vowel d’). But not after être: ce n’est pas un cours."
            ],
            "examples": [
              [
                "Il y a un cours. → Il n’y a pas de cours.",
                "Es gibt einen Kurs. → Es gibt keinen Kurs.",
                "There is a class. → There is no class."
              ],
              [
                "Je n’ai pas d’adresse.",
                "Ich habe keine Adresse.",
                "I have no address."
              ],
              [
                "Ce n’est pas un cours.",
                "Das ist kein Kurs.",
                "This is not a class."
              ]
            ]
          }
        ],
        "Uhrzeiten verstehen & sagen": [
          {
            "title": [
              "Eine Zeitspanne angeben",
              "Giving a time range"
            ],
            "rule": [
              "de … à … = von … bis …",
              "de … à … = from … to …"
            ],
            "examples": [
              [
                "de neuf heures à midi",
                "von neun Uhr bis mittags",
                "from nine o’clock until noon"
              ]
            ]
          }
        ]
      },
      "words": [
        [
          "midi",
          "Mittag / 12 Uhr",
          "noon"
        ],
        [
          "minuit",
          "Mitternacht / 0 Uhr",
          "midnight"
        ],
        [
          "libre",
          "verfügbar / frei",
          "available / free"
        ],
        [
          "devant",
          "vor",
          "in front of"
        ],
        [
          "à partir de",
          "ab",
          "from (a starting point)"
        ]
      ]
    },
    "5": {
      "intro": [
        {
          "title": [
            "Mein oder meine?",
            "Saying my"
          ],
          "rule": [
            "Der Begleiter richtet sich nach dem französischen Nomen: vor einem männlichen Nomen steht mon, vor einem weiblichen ma. Mehrere Dinge oder Personen bekommen mes.",
            "The determiner agrees with the French noun: mon before a masculine noun, ma before a feminine noun, mes before a plural noun."
          ],
          "examples": [
            [
              "mon père / ma mère / mes parents",
              "mein Vater / meine Mutter / meine Eltern",
              "my father / my mother / my parents"
            ]
          ]
        }
      ],
      "topics": {},
      "words": [
        [
          "célibataire",
          "ledig",
          "single"
        ],
        [
          "marié / mariée",
          "verheiratet",
          "married"
        ],
        [
          "divorcé / divorcée",
          "geschieden",
          "divorced"
        ],
        [
          "calme",
          "ruhig",
          "calm"
        ],
        [
          "sympa",
          "nett",
          "nice"
        ]
      ]
    },
    "6": {
      "intro": [
        {
          "title": [
            "Eine unbestimmte Menge bestellen",
            "Ordering an unspecified amount"
          ],
          "rule": [
            "Bei Essen und Trinken ohne genaue Menge steht du vor männlichen Nomen und de la vor weiblichen. Vor einem Vokal oder stummen h wird daraus de l’. Das ist der Unterschied zur einzelnen Portion mit un oder une.",
            "Use du before a masculine noun and de la before a feminine noun for food or drink without a specified amount. Before a vowel or silent h, use de l’. A single portion instead uses un or une."
          ],
          "examples": [
            [
              "du lait / de la soupe / de l’eau",
              "Milch / Suppe / Wasser",
              "milk / soup / water"
            ],
            [
              "un café / une salade",
              "ein Kaffee / ein Salat",
              "one coffee / one salad"
            ]
          ]
        }
      ],
      "topics": {
        "Höflich bestellen": [
          {
            "title": [
              "Prendre: nehmen oder bestellen",
              "Prendre: taking or ordering"
            ],
            "rule": [
              "prendre (nehmen, bestellen) ist unregelmäßig:",
              "prendre (to take, to order) is irregular:"
            ],
            "examples": [
              [
                "je prends · tu prends · il/elle prend",
                "ich nehme · du nimmst · er/sie nimmt",
                "I take · you take · he/she takes"
              ],
              [
                "nous prenons · vous prenez · ils/elles prennent",
                "wir nehmen · ihr nehmt/Sie nehmen · sie nehmen",
                "we take · you take · they take"
              ]
            ]
          },
          {
            "title": [
              "Möchten Sie …?",
              "Would you like …?"
            ],
            "rule": [
              "So bietest du einem Gast etwas an.",
              "Use it to offer something to a guest."
            ],
            "examples": [
              [
                "Vous voulez un café ?",
                "Möchten Sie einen Kaffee?",
                "Would you like a coffee?"
              ]
            ]
          }
        ],
        "Etwas Brot: du / de la / de l’": [
          {
            "title": [
              "Eine Menge verneinen",
              "Negating an amount"
            ],
            "rule": [
              "Nach ne … pas wird du / de la / des zu de (vor Vokal d’).",
              "After ne … pas, du / de la / des become de (before a vowel d’)."
            ],
            "examples": [
              [
                "Je prends du café. → Je ne prends pas de café.",
                "Ich nehme Kaffee. → Ich nehme keinen Kaffee.",
                "I am having coffee. → I am not having coffee."
              ]
            ]
          }
        ]
      },
      "words": [
        [
          "préféré / préférée",
          "Lieblings-",
          "favourite"
        ],
        [
          "un dessert",
          "ein Nachtisch",
          "a dessert"
        ],
        [
          "une glace",
          "ein Eis",
          "an ice cream"
        ],
        [
          "sans",
          "ohne",
          "without"
        ]
      ]
    },
    "7": {
      "intro": [
        {
          "title": [
            "Nach einer Mengenangabe",
            "After a quantity"
          ],
          "rule": [
            "Nach einer konkreten Menge steht de ohne zusätzlichen Artikel. Beginnt das nächste Wort mit einem Vokal, wird de zu d’.",
            "Use de without an extra article after a specified quantity. Before a vowel, de becomes d’."
          ],
          "examples": [
            [
              "un kilo de pommes",
              "ein Kilo Äpfel",
              "a kilo of apples"
            ],
            [
              "deux bouteilles d’eau",
              "zwei Flaschen Wasser",
              "two bottles of water"
            ]
          ]
        }
      ],
      "topics": {
        "Nach Preis fragen & bezahlen": [
          {
            "title": [
              "Ein bestimmtes Kleidungsstück zeigen",
              "Pointing to a specific item"
            ],
            "rule": [
              "ce (männlich) / cette (weiblich) = dieser / diese.",
              "ce (masculine) / cette (feminine) = this."
            ],
            "examples": [
              [
                "ce pantalon / cette taille",
                "diese Hose / diese Größe",
                "this pair of trousers / this size"
              ]
            ]
          }
        ],
        "Mengen + de": [
          {
            "title": [
              "Cent mit und ohne s",
              "Cent with and without s"
            ],
            "rule": [
              "deux cents = 200 (mit s). Folgt noch eine Zahl, fällt das s weg: six cent cinquante.",
              "deux cents = 200 (with s). If another number follows, the s is dropped: six cent cinquante."
            ],
            "examples": [
              [
                "deux cents grammes",
                "zweihundert Gramm",
                "two hundred grams"
              ],
              [
                "six cent cinquante euros",
                "sechshundertfünfzig Euro",
                "six hundred and fifty euros"
              ]
            ]
          }
        ]
      },
      "words": [
        [
          "par carte",
          "mit Karte",
          "by card"
        ],
        [
          "en espèces",
          "bar / in bar",
          "in cash"
        ],
        [
          "la taille",
          "die Größe",
          "size"
        ],
        [
          "payer",
          "bezahlen",
          "to pay"
        ]
      ]
    },
    "8": {
      "intro": [
        {
          "title": [
            "Sagen, was es gibt",
            "Saying what there is"
          ],
          "rule": [
            "Il y a bedeutet es gibt. Die Wendung bleibt gleich, ob du eine oder mehrere Sachen nennst.",
            "Il y a means there is or there are. This phrase stays the same for one thing or several things."
          ],
          "examples": [
            [
              "Dans la chambre, il y a un lit.",
              "Im Schlafzimmer gibt es ein Bett.",
              "There is a bed in the bedroom."
            ]
          ]
        }
      ],
      "topics": {
        "Räume & il y a": [
          {
            "title": [
              "Was es nicht gibt",
              "What there is not"
            ],
            "rule": [
              "Was fehlt: il n’y a pas de + Nomen. mais = aber.",
              "What is missing: il n’y a pas de + noun. mais = but."
            ],
            "examples": [
              [
                "Il y a un jardin, mais il n’y a pas de balcon.",
                "Es gibt einen Garten, aber keinen Balkon.",
                "There is a garden, but there is no balcony."
              ]
            ]
          }
        ]
      },
      "words": [
        [
          "derrière",
          "hinter",
          "behind"
        ],
        [
          "une pièce",
          "ein Zimmer",
          "a room"
        ],
        [
          "une chambre",
          "ein Schlafzimmer",
          "a bedroom"
        ],
        [
          "le loyer",
          "die Miete",
          "rent"
        ],
        [
          "par mois",
          "pro Monat",
          "per month"
        ],
        [
          "visiter",
          "besichtigen / besuchen",
          "to view / to visit"
        ]
      ]
    },
    "9": {
      "intro": [],
      "topics": {
        "Orte erfragen": [
          {
            "title": [
              "Nach dem passenden Verkehrsmittel fragen",
              "Asking which transport to take"
            ],
            "rule": [
              "faut-il prendre = muss man nehmen. Lerne die Frage als Ganzes.",
              "faut-il prendre = do you have to take. Learn the question as a whole."
            ],
            "examples": [
              [
                "Quel bus faut-il prendre ?",
                "Welchen Bus muss man nehmen?",
                "Which bus should one take?"
              ]
            ]
          }
        ]
      },
      "words": [
        [
          "un quai",
          "ein Bahnsteig",
          "a platform"
        ],
        [
          "un arrêt de bus",
          "eine Bushaltestelle",
          "a bus stop"
        ],
        [
          "à pied",
          "zu Fuß",
          "on foot"
        ],
        [
          "le retard",
          "die Verspätung",
          "delay"
        ],
        [
          "puis",
          "dann",
          "then"
        ]
      ]
    },
    "10": {
      "intro": [],
      "topics": {
        "Beruf & Studium": [
          {
            "title": [
              "Eine Pflicht nennen",
              "Stating an obligation"
            ],
            "rule": [
              "je dois … = ich muss … . Lerne den Satz als Ganzes.",
              "je dois … = I must … . Learn the sentence as a whole."
            ],
            "examples": [
              [
                "Je dois faire mes devoirs.",
                "Ich muss meine Hausaufgaben machen.",
                "I must do my homework."
              ]
            ]
          }
        ]
      },
      "words": [
        [
          "étudier",
          "lernen / studieren",
          "to study"
        ],
        [
          "les devoirs",
          "die Hausaufgaben",
          "homework"
        ],
        [
          "le métier",
          "der Beruf",
          "profession"
        ]
      ]
    },
    "11": {
      "intro": [
        {
          "title": [
            "Bei se lever gehört me dazu",
            "Me is part of se lever"
          ],
          "rule": [
            "Se lever heißt aufstehen. Für „ich“ sagst du je me lève: Das me gehört dazu.",
            "Se lever means to get up. For “I” say je me lève: the me belongs to it."
          ],
          "examples": [
            [
              "Je me lève à sept heures.",
              "Ich stehe um sieben Uhr auf.",
              "I get up at seven o’clock."
            ]
          ]
        }
      ],
      "topics": {
        "Zeit- und Reihenfolgewörter": [
          {
            "title": [
              "Losgehen und zur Arbeit fahren",
              "Leaving and going to work"
            ],
            "rule": [
              "je pars = ich gehe los. Die Uhrzeit steht mit à.",
              "je pars = I leave. The time goes with à."
            ],
            "examples": [
              [
                "Je pars à huit heures.",
                "Ich gehe um acht Uhr los.",
                "I leave at eight o’clock."
              ],
              [
                "Je vais au travail.",
                "Ich gehe/fahre zur Arbeit.",
                "I go to work."
              ]
            ]
          }
        ]
      },
      "words": [
        [
          "tôt",
          "früh",
          "early"
        ],
        [
          "d’habitude",
          "gewöhnlich",
          "usually"
        ],
        [
          "d’abord",
          "zuerst",
          "first"
        ],
        [
          "ensuite",
          "danach",
          "then"
        ],
        [
          "enfin",
          "schließlich",
          "finally"
        ],
        [
          "se coucher",
          "ins Bett gehen",
          "to go to bed"
        ]
      ]
    },
    "12": {
      "intro": [],
      "topics": {},
      "words": [
        [
          "chez",
          "bei einer Person",
          "at someone’s home or premises"
        ],
        [
          "contre",
          "gegen",
          "against"
        ],
        [
          "deux fois par jour",
          "zweimal täglich",
          "twice a day"
        ],
        [
          "pendant trois jours",
          "drei Tage lang",
          "for three days"
        ]
      ]
    },
    "13": {
      "intro": [
        {
          "title": [
            "Dieses Kleid",
            "This dress"
          ],
          "rule": [
            "Vor einem weiblichen Nomen wie robe heißt „diese / dieses“ cette.",
            "Before a feminine noun such as robe, “this” is cette."
          ],
          "examples": [
            [
              "Je voudrais cette robe.",
              "Ich möchte dieses Kleid.",
              "I would like this dress."
            ]
          ]
        },
        {
          "title": [
            "Das Wetter morgen",
            "Tomorrow’s weather"
          ],
          "rule": [
            "Das Wetter von morgen sagst du mit il va faire.",
            "Tomorrow’s weather uses il va faire."
          ],
          "examples": [
            [
              "Demain, il va faire vingt degrés.",
              "Morgen wird es zwanzig Grad warm.",
              "It will be twenty degrees tomorrow."
            ]
          ]
        }
      ],
      "topics": {},
      "words": [
        [
          "le printemps",
          "der Frühling",
          "spring"
        ],
        [
          "l’été",
          "der Sommer",
          "summer"
        ],
        [
          "l’automne",
          "der Herbst",
          "autumn"
        ],
        [
          "l’hiver",
          "der Winter",
          "winter"
        ],
        [
          "un parapluie",
          "ein Regenschirm",
          "an umbrella"
        ]
      ]
    },
    "14": {
      "intro": [
        {
          "title": [
            "Sport treiben mit faire",
            "Doing sport with faire"
          ],
          "rule": [
            "Faire ist unregelmäßig. Für ich heißt es je fais; für Sie oder ihr heißt es vous faites. Faire du sport ist die Wendung für Sport treiben.",
            "Faire is irregular. Use je fais for I and vous faites for formal or plural you. Faire du sport means to do sport."
          ],
          "examples": [
            [
              "Je fais du sport.",
              "Ich treibe Sport.",
              "I do sport."
            ],
            [
              "Vous faites du sport ?",
              "Treiben Sie Sport? / Treibt ihr Sport?",
              "Do you do sport?"
            ]
          ]
        }
      ],
      "topics": {
        "Aktivitäten & Vorlieben": [
          {
            "title": [
              "faire: alle Formen",
              "faire: all forms"
            ],
            "rule": [
              "Faire (machen) ist unregelmäßig:",
              "Faire (to do) is irregular:"
            ],
            "examples": [
              [
                "je fais · tu fais · il/elle fait",
                "ich mache · du machst · er/sie macht",
                "I do · you do · he/she does"
              ],
              [
                "nous faisons · vous faites · ils/elles font",
                "wir machen · ihr macht/Sie machen · sie machen",
                "we do · you do · they do"
              ]
            ]
          },
          {
            "title": [
              "préférer: é wird zu è",
              "préférer: é becomes è"
            ],
            "rule": [
              "Bei préférer wird é zu è – nur bei nous und vous nicht.",
              "In préférer, é becomes è – except with nous and vous."
            ],
            "examples": [
              [
                "je préfère · nous préférons · ils préfèrent",
                "ich mag lieber · wir mögen lieber · sie mögen lieber",
                "I prefer · we prefer · they prefer"
              ]
            ]
          }
        ],
        "Fragen & Wochenende beschreiben": [
          {
            "title": [
              "Mit on eine Aktivität vorschlagen",
              "Suggesting an activity with on"
            ],
            "rule": [
              "On heißt im Alltag oft „wir“, hat aber die Verbform von il: on va. Mit On va … ? schlägst du etwas vor.",
              "In everyday speech on often means we but takes a third-person singular verb. On va … ? is a simple way to suggest an activity."
            ],
            "examples": [
              [
                "On va au cinéma samedi ?",
                "Gehen wir am Samstag ins Kino?",
                "Shall we go to the cinema on Saturday?"
              ]
            ]
          }
        ]
      },
      "words": [
        [
          "faire du sport",
          "Sport treiben",
          "to do sport"
        ],
        [
          "préférer",
          "bevorzugen / lieber mögen",
          "to prefer"
        ]
      ]
    },
    "15": {
      "intro": [
        {
          "title": [
            "Einen Plan ausdrücken",
            "Expressing a plan"
          ],
          "rule": [
            "Ein Plan besteht aus einer Form von aller und einem zweiten Verb in der Grundform. Für ich verwendest du je vais.",
            "A plan uses a form of aller followed by another verb in the infinitive. For I use je vais."
          ],
          "examples": [
            [
              "Demain, je vais visiter Paris.",
              "Morgen werde ich Paris besuchen.",
              "I am going to visit Paris tomorrow."
            ]
          ]
        }
      ],
      "topics": {},
      "words": [
        [
          "une nuit",
          "eine Nacht / Übernachtung",
          "a night"
        ],
        [
          "inclus / incluse",
          "inbegriffen",
          "included"
        ],
        [
          "un aller simple",
          "eine einfache Fahrt",
          "a one-way ticket"
        ],
        [
          "un aller-retour",
          "eine Hin- und Rückfahrt",
          "a return ticket"
        ]
      ]
    },
    "16": {
      "intro": [],
      "topics": {
        "Einladen und antworten: vouloir & pouvoir": [
          {
            "title": [
              "vouloir (wollen): alle Formen",
              "vouloir (to want): all forms"
            ],
            "rule": [
              "Vouloir ist unregelmäßig:",
              "Vouloir is irregular:"
            ],
            "examples": [
              [
                "je veux · tu veux · il/elle veut",
                "ich will · du willst · er/sie will",
                "I want · you want · he/she wants"
              ],
              [
                "nous voulons · vous voulez · ils/elles veulent",
                "wir wollen · ihr wollt/Sie wollen · sie wollen",
                "we want · you want · they want"
              ]
            ]
          }
        ]
      },
      "words": [
        [
          "apporter",
          "mitbringen",
          "to bring"
        ],
        [
          "reporter",
          "verschieben",
          "to postpone"
        ],
        [
          "rappeler",
          "zurückrufen",
          "to call back"
        ],
        [
          "désolé / désolée",
          "entschuldigt / tut mir leid",
          "sorry"
        ]
      ]
    },
    "17": {
      "intro": [
        {
          "title": [
            "Nach einer Angabe fragen",
            "Asking for information"
          ],
          "rule": [
            "Quel / quelle heißt welcher / welche. Vor weiblichen Wörtern wie adresse steht quelle, vor männlichen quel.",
            "Quel / quelle means which / what. Use quelle before feminine words such as adresse, quel before masculine ones."
          ],
          "examples": [
            [
              "Quelle est votre adresse ?",
              "Wie lautet Ihre Adresse?",
              "What is your address?"
            ],
            [
              "Quel est votre prénom ?",
              "Wie lautet Ihr Vorname?",
              "What is your first name?"
            ]
          ]
        }
      ],
      "topics": {
        "Formularfelder verstehen": [
          {
            "title": [
              "Bei mehreren: quels / quelles",
              "Several items: quels / quelles"
            ],
            "rule": [
              "Bei mehreren Angaben: quels / quelles + sont.",
              "For several items: quels / quelles + sont."
            ],
            "examples": [
              [
                "Quels sont les horaires ?",
                "Wie sind die Unterrichtszeiten?",
                "What are the class times?"
              ],
              [
                "Quelles sont les dates ?",
                "Welche Termine gibt es?",
                "What are the dates?"
              ]
            ]
          }
        ]
      },
      "words": [
        [
          "les horaires",
          "die Unterrichts- / Öffnungszeiten",
          "class times / opening hours"
        ],
        [
          "la signature",
          "die Unterschrift",
          "signature"
        ],
        [
          "en bas",
          "unten",
          "at the bottom"
        ],
        [
          "répondre",
          "antworten",
          "to reply"
        ],
        [
          "le courriel",
          "die E-Mail",
          "email"
        ]
      ]
    },
    "18": {
      "intro": [],
      "topics": {},
      "words": [
        [
          "comprendre",
          "verstehen",
          "to understand"
        ],
        [
          "expliquer",
          "erklären",
          "to explain"
        ],
        [
          "dernier / dernière",
          "letzter / letzte",
          "last"
        ],
        [
          "d’avance",
          "im Voraus",
          "in advance"
        ]
      ]
    },
    "19": {
      "intro": [],
      "topics": {},
      "words": [
        [
          "un prix",
          "ein Preis",
          "a price"
        ],
        [
          "une clé",
          "ein Schlüssel",
          "a key"
        ]
      ]
    },
    "20": {
      "intro": [],
      "topics": {},
      "words": [
        [
          "doucement",
          "leise / sanft",
          "quietly / gently"
        ],
        [
          "dehors",
          "draußen",
          "outside"
        ],
        [
          "réserver",
          "reservieren",
          "to reserve"
        ]
      ]
    },
    "21": {
      "intro": [],
      "topics": {},
      "words": [
        [
          "combien",
          "wie viel / wie viele",
          "how much / how many"
        ],
        [
          "pourquoi",
          "warum",
          "why"
        ]
      ]
    },
    "22": {
      "intro": [
        {
          "title": [
            "Über etwas Abgeschlossenes sprechen",
            "Talking about a completed action"
          ],
          "rule": [
            "Das passé composé braucht hier eine Form von avoir und ein Partizip. Bei regelmäßigen -er-Verben ersetzt -é die Endung -er. Mit nous steht avons; mit je heißt es j’ai.",
            "Here the passé composé uses a form of avoir and a past participle. Regular -er verbs replace -er with -é. Use avons with nous and j’ai with je."
          ],
          "examples": [
            [
              "visiter → visité",
              "besuchen → besucht",
              "visit → visited"
            ],
            [
              "J’ai visité Lyon. Nous avons visité Paris.",
              "Ich habe Lyon besucht. Wir haben Paris besucht.",
              "I visited Lyon. We visited Paris."
            ]
          ]
        }
      ],
      "topics": {},
      "words": [
        [
          "prendre",
          "nehmen",
          "to take"
        ],
        [
          "faire",
          "machen",
          "to do"
        ]
      ]
    },
    "23": {
      "intro": [],
      "topics": {},
      "words": [
        [
          "la farine",
          "das Mehl",
          "flour"
        ],
        [
          "le lait",
          "die Milch",
          "milk"
        ],
        [
          "un œuf",
          "ein Ei",
          "an egg"
        ],
        [
          "une carotte",
          "eine Karotte",
          "a carrot"
        ],
        [
          "une pomme de terre",
          "eine Kartoffel",
          "a potato"
        ],
        [
          "les légumes",
          "das Gemüse",
          "vegetables"
        ],
        [
          "le sel",
          "das Salz",
          "salt"
        ],
        [
          "un couteau",
          "ein Messer",
          "a knife"
        ],
        [
          "une cuillère",
          "ein Löffel",
          "a spoon"
        ],
        [
          "couper",
          "schneiden",
          "to cut"
        ],
        [
          "ajouter",
          "hinzufügen",
          "to add"
        ],
        [
          "mélanger",
          "mischen / verrühren",
          "to mix"
        ]
      ]
    },
    "24": {
      "intro": [
        {
          "title": [
            "Ein Reiseziel nennen",
            "Naming a destination"
          ],
          "rule": [
            "Eine Stadt steht mit à. Bei Ländern lernst du die passende Verbindung mit: en France, au Canada, aux États-Unis. Die ausführliche Länderregel folgt in der Vertiefung.",
            "Use à with a city. Learn countries with their destination phrase: en France, au Canada, aux États-Unis. The full country rule follows in the grammar section."
          ],
          "examples": [
            [
              "Je vais à Lyon. Je vais au Canada.",
              "Ich fahre nach Lyon. Ich fahre nach Kanada.",
              "I am going to Lyon. I am going to Canada."
            ]
          ]
        }
      ],
      "topics": {
        "Abfahrt planen: devoir & partir": [
          {
            "title": [
              "partir (abfahren): alle Formen",
              "partir (to leave): all forms"
            ],
            "rule": [
              "Partir ist unregelmäßig:",
              "Partir is irregular:"
            ],
            "examples": [
              [
                "je pars · tu pars · il/elle part",
                "ich fahre ab · du fährst ab · er/sie fährt ab",
                "I leave · you leave · he/she leaves"
              ],
              [
                "nous partons · vous partez · ils/elles partent",
                "wir fahren ab · ihr fahrt ab/Sie fahren ab · sie fahren ab",
                "we leave · you leave · they leave"
              ]
            ]
          }
        ]
      },
      "words": [
        [
          "partir",
          "abfahren / losgehen",
          "to leave"
        ],
        [
          "rester",
          "bleiben",
          "to stay"
        ],
        [
          "rentrer",
          "zurückkommen",
          "to return"
        ]
      ]
    }
  },
  "de": {
    "1": {
      "intro": [],
      "topics": {
        "Poser les premières questions": [
          {
            "title": "Répondre avec oui ou non",
            "rule": "Sans mot interrogatif (wie, wo, woher), le verbe vient en premier. On répond Ja (oui) ou Nein (non) ; nicht = ne … pas.",
            "examples": [
              [
                "Wohnen Sie in Paris? — Nein, ich wohne nicht in Paris.",
                "Habitez-vous à Paris ? — Non, je n’habite pas à Paris."
              ]
            ]
          },
          {
            "title": "Vous : Sie ou Ihnen ?",
            "rule": "Wie geht es Ihnen? = Comment allez-vous ? (mot à mot « Comment ça va pour vous ? »). Ihnen est une forme de Sie (vous, politesse) ; avec un ami, on dit Wie geht es dir? ou simplement Wie geht’s?. Apprends ces questions comme des blocs.",
            "examples": [
              [
                "Wie geht es Ihnen? — Gut, danke.",
                "Comment allez-vous ? — Bien, merci."
              ]
            ]
          }
        ],
        "sein": [
          {
            "title": "Être à la maison",
            "rule": "Zu Hause = à la maison (le lieu où l’on est).",
            "examples": [
              [
                "Ich bin zu Hause.",
                "Je suis à la maison."
              ]
            ]
          },
          {
            "title": "Dire son âge",
            "rule": "L’âge se dit avec sein (être), pas avec haben (avoir) : Ich bin … Jahre alt (mot à mot « je suis … ans vieux »).",
            "examples": [
              [
                "Ich bin dreißig Jahre alt.",
                "J’ai trente ans."
              ]
            ]
          }
        ],
        "Pronoms personnels": [
          {
            "title": "Le genre des noms : der, die, das",
            "rule": "Chaque nom a un genre : der = masculin, die = féminin, das = neutre (un genre absent du français). Il ne suit pas le français : die Sonne (le soleil), das Mädchen (la fille). Le pronom suit l’article : der → er, die → sie, das → es. Apprends le nom avec son article ; -ung est féminin (die Wohnung), -chen neutre.",
            "examples": [
              [
                "der Name → er · die Sprache → sie",
                "le nom → il · la langue → elle"
              ]
            ]
          }
        ],
        "Se présenter": [
          {
            "title": "Une majuscule à tous les noms",
            "rule": "En allemand, tous les noms prennent une majuscule, pas seulement les noms propres : der Name, die Sprache, das Hobby. Les adjectifs et les verbes restent en minuscules : Ich spreche Deutsch, mais deutsch (allemand, adjectif).",
            "examples": [
              [
                "Mein Name ist Claire. Mein Hobby ist Volleyball.",
                "Mon nom est Claire. Mon passe-temps est le volleyball."
              ]
            ]
          }
        ]
      },
      "words": [
        [
          "ein bisschen",
          "un peu"
        ],
        [
          "nicht",
          "ne … pas"
        ],
        [
          "zu Hause",
          "à la maison (lieu)"
        ]
      ]
    },
    "2": {
      "intro": [],
      "topics": {
        "Lettres et signes": [
          {
            "title": "man = « on »",
            "rule": "man est un pronom impersonnel : il ne désigne personne en particulier, mais « quelqu’un » ou « tout le monde ». Il correspond exactement au français « on ». Le verbe est toujours à la 3e personne du singulier (comme avec er/sie/es) : man spricht, man kann, man darf. Ne confonds pas avec der Mann (l’homme).",
            "examples": [
              [
                "Wie schreibt man das?",
                "Comment on écrit ça ?"
              ],
              [
                "Anna schreibt man mit Doppel-n.",
                "On écrit Anna avec deux n."
              ]
            ]
          },
          {
            "title": "mit einem Punkt",
            "rule": "Après mit (avec), ein devient einem : mit einem Punkt. Apprends ce groupe tel quel ; la règle viendra plus tard.",
            "examples": [
              [
                "mit einem Punkt",
                "avec un point"
              ]
            ]
          },
          {
            "title": "Taper ä, ö, ü et ß",
            "rule": "Pour ä, ö, ü, ß : boutons sous le champ, ou appui long sur a, o, u, s. Le bilan accepte ae, oe, ue, ss ; le mode difficile veut ä, ö, ü.",
            "examples": []
          }
        ],
        "Faire épeler et répéter": [
          {
            "title": "Den Namen : article et terminaison",
            "rule": "der Name = le nom. Quand le nom est ce qu’on épelle ou écrit (l’objet du verbe), der devient den, et Name prend un -n : den Namen. Les deux veulent dire « le nom » ; seule la place dans la phrase change. Retiens simplement le groupe den Namen ; cette règle (l’accusatif) sera expliquée plus tard.",
            "examples": [
              [
                "der Name → den Namen",
                "le nom (sujet) → le nom (ce qu’on épelle ou écrit)"
              ],
              [
                "Ich kann den Namen buchstabieren.",
                "Je peux épeler le nom."
              ]
            ]
          },
          {
            "title": "Das peut remplacer un mot",
            "rule": "Dans Können Sie das buchstabieren?, das signifie cela : das remplace le nom ou le mot déjà mentionné. Ce n’est pas l’article placé devant un nom. Bitte rend la demande polie.",
            "examples": [
              [
                "Können Sie das bitte buchstabieren?",
                "Pouvez-vous épeler cela, s’il vous plaît ?"
              ]
            ]
          }
        ]
      },
      "words": [
        [
          "der Umlaut",
          "le tréma allemand"
        ],
        [
          "der Bindestrich",
          "le trait d’union"
        ],
        [
          "Doppel-n",
          "deux n"
        ],
        [
          "langsamer",
          "plus lentement"
        ]
      ]
    },
    "3": {
      "intro": [],
      "topics": {
        "Dates et coordonnées": [
          {
            "title": "Lire un jour dans une date",
            "rule": "Pour les jours 1–19, ajoute généralement -te au nombre ; les exceptions sont erste (1er), dritte (3e), siebte (7e) et achte (8e, avec un seul t). À partir de 20, ajoute -ste. Après am, la terminaison devient -ten ou -sten. Pour une année 19xx, dis neunzehnhundert puis les deux derniers chiffres.",
            "examples": [
              [
                "der dritte April → am dritten April",
                "le 3 avril (seul) → le 3 avril (dans une phrase : am = « le »)"
              ],
              [
                "der siebzehnte April → am siebzehnten April",
                "le 17 avril (seul) → le 17 avril (dans une phrase avec am)"
              ],
              [
                "neunzehnhundertsechsundneunzig",
                "mille neuf cent quatre-vingt-seize"
              ]
            ]
          },
          {
            "title": "Nommer sa date de naissance",
            "rule": "Dans Ich bin am … geboren, bin … geboren signifie je suis né(e). Apprends la phrase Ich bin am … geboren pour ta date de naissance ; tu n’as pas à construire une nouvelle conjugaison ici.",
            "examples": [
              [
                "Ich bin am siebzehnten April geboren.",
                "Je suis né(e) le dix-sept avril."
              ]
            ]
          }
        ],
        "Construire les nombres": [
          {
            "title": "Construire les centaines",
            "rule": "Pour plusieurs centaines, place le nombre devant hundert. Le tout s’écrit en un mot. Cette construction servira aussi pour les loyers et les prix.",
            "examples": [
              [
                "zweihundert · sechshundert · sechshundertfünfzig",
                "deux cents · six cents · six cent cinquante"
              ]
            ]
          }
        ]
      },
      "words": [
        [
          "die Postleitzahl",
          "le code postal"
        ],
        [
          "der Geburtsort",
          "le lieu de naissance"
        ],
        [
          "das Geburtsdatum",
          "la date de naissance"
        ],
        [
          "zweitausend",
          "deux mille"
        ]
      ]
    },
    "4": {
      "intro": [],
      "topics": {
        "Fixer un rendez-vous": [
          {
            "title": "Dire que l’on n’est pas disponible",
            "rule": "Nicht rend un verbe négatif. Il n’entoure pas le verbe comme « ne … pas » : il se place à la fin de la phrase simple (Ich verstehe das nicht), mais devant l’infinitif final, un lieu ou un adjectif : Ich kann nicht kommen · Ich wohne nicht in Paris · Das ist nicht teuer. Devant un nom, utilise kein / keine (pas de). Zeit est féminin : utilise keine Zeit pour dire que tu n’as pas le temps.",
            "examples": [
              [
                "Heute arbeite ich nicht.",
                "Aujourd’hui, je ne travaille pas."
              ],
              [
                "Ich kann nicht kommen.",
                "Je ne peux pas venir."
              ],
              [
                "Ich habe keine Zeit.",
                "Je n’ai pas le temps."
              ]
            ]
          },
          {
            "title": "Une proposition de rencontre",
            "rule": "sich treffen = se retrouver ; avec wir, on dit wir treffen uns (uns = nous, comme « nous nous retrouvons »). Uns suit directement le verbe conjugué.",
            "examples": [
              [
                "Wir treffen uns vor der Bibliothek.",
                "Nous nous retrouvons devant la bibliothèque."
              ],
              [
                "Wir treffen uns am Montag.",
                "Nous nous retrouvons lundi."
              ]
            ]
          }
        ],
        "Mois et dates": [
          {
            "title": "Am, im et zum sont des contractions",
            "rule": "Am = an dem, im = in dem, vom = von dem et zum = zu dem. Pour les dates de cette leçon, retiens les groupes entiers : am + jour ou date, im + mois, vom … bis zum … pour une période. Les terminaisons après ces petits mots ne se déduisent pas de la traduction française.",
            "examples": [
              [
                "im April · am siebzehnten April",
                "en avril · le dix-sept avril"
              ],
              [
                "vom ersten bis zum dritten August",
                "du premier au trois août"
              ]
            ]
          }
        ],
        "Lire et dire l’heure": [
          {
            "title": "Also ne veut pas dire « aussi »",
            "rule": "Attention, faux ami : also = donc, c’est-à-dire. On l’entend souvent pour préciser une heure. « Aussi » se dit auch.",
            "examples": [
              [
                "Es ist halb fünf, also sechzehn Uhr dreißig.",
                "Il est quatre heures et demie, donc 16 h 30."
              ],
              [
                "Ich komme auch.",
                "Je viens aussi."
              ]
            ]
          }
        ]
      },
      "words": [
        [
          "die Zeit",
          "le temps (disponible)"
        ],
        [
          "die Bibliothek",
          "la bibliothèque"
        ]
      ]
    },
    "5": {
      "intro": [],
      "topics": {
        "Présenter sa famille": [
          {
            "title": "Hier ne veut pas dire « hier »",
            "rule": "Attention, faux ami : hier = ici. Le français « hier » se dit gestern.",
            "examples": [
              [
                "Meine Eltern sind hier.",
                "Mes parents sont ici."
              ],
              [
                "Gestern war ich in Bonn.",
                "Hier, j’étais à Bonn."
              ]
            ]
          },
          {
            "title": "Dire avec ma femme",
            "rule": "Le datif est une autre forme des petits mots devant le nom. Il vient après certaines prépositions comme mit (avec), bei, seit, zu et von. Avec un nom féminin comme Frau (femme), meine devient meiner : mit meiner Frau = avec ma femme ; au masculin, mit dem Bus (leçon 9). Pour l’instant, apprends ces groupes entiers ; pas besoin de connaître toute la règle.",
            "examples": [
              [
                "Ich wohne mit meiner Frau in Bonn.",
                "J’habite à Bonn avec ma femme."
              ]
            ]
          },
          {
            "title": "Un frère, deux frères",
            "rule": "Le pluriel allemand ne se forme pas avec un simple -s. Il faut l’apprendre avec le nom : der Bruder → die Brüder, die Schwester → die Schwestern. Les frères et sœurs ensemble : die Geschwister.",
            "examples": [
              [
                "Ich habe einen Bruder und zwei Schwestern.",
                "J’ai un frère et deux sœurs."
              ],
              [
                "Ich habe zwei Brüder.",
                "J’ai deux frères."
              ]
            ]
          }
        ],
        "Possessifs utiles": [
          {
            "title": "Son, sa : à lui ou à elle ?",
            "rule": "En français, son / sa dépend de l’objet possédé (son frère, sa sœur). En allemand, on regarde d’abord le possesseur : à lui → sein, à elle → ihr. Ensuite seulement, la terminaison suit le nom : seine Schwester, ihr Bruder.",
            "examples": [
              [
                "Anna und ihr Bruder",
                "Anna et son frère"
              ],
              [
                "Paul und seine Schwester",
                "Paul et sa sœur"
              ]
            ]
          }
        ]
      },
      "words": [
        [
          "ledig",
          "célibataire"
        ],
        [
          "verheiratet",
          "marié(e)"
        ],
        [
          "geschieden",
          "divorcé(e)"
        ]
      ]
    },
    "6": {
      "intro": [],
      "topics": {
        "Commander un repas": [
          {
            "title": "Une demande pour plusieurs personnes",
            "rule": "Les deux formes changent avec la personne. Hätte s’emploie avec gern : wir hätten gern … Apprends ces formes comme des blocs pour commander ; tu n’as pas besoin de former le conditionnel d’autres verbes. En commandant, on entend aussi zwei Kaffee (sans -s) : les deux sont corrects.",
            "examples": [
              [
                "ich hätte · du hättest · er/sie hätte",
                "(+ gern) je voudrais · tu voudrais · il/elle voudrait"
              ],
              [
                "wir hätten · ihr hättet · sie/Sie hätten",
                "(+ gern) nous voudrions · vous voudriez (à plusieurs, familier) · ils/elles voudraient / vous voudriez (politesse)"
              ],
              [
                "ich möchte · du möchtest · er/sie möchte",
                "je voudrais · tu voudrais · il/elle voudrait"
              ],
              [
                "wir möchten · ihr möchtet · sie/Sie möchten",
                "nous voudrions · vous voudriez (à plusieurs, familier) · ils/elles voudraient / vous voudriez (politesse)"
              ],
              [
                "Wir hätten gern zwei Kaffees.",
                "Nous voudrions deux cafés."
              ]
            ]
          }
        ]
      },
      "words": [
        [
          "bezahlen",
          "payer"
        ],
        [
          "zusammen",
          "ensemble / au total"
        ],
        [
          "das Frühstück",
          "le petit-déjeuner"
        ]
      ]
    },
    "7": {
      "intro": [],
      "topics": {
        "Trouver un article": [
          {
            "title": "Distinguer deux articles par leur couleur",
            "rule": "Devant un nom, la couleur prend une terminaison : rot (rouge) → die rote Jacke, blau (bleu) → die blaue Jacke. Si Jacke (veste) vient d’être nommé, tu peux omettre le nom : die blaue = la bleue.",
            "examples": [
              [
                "Die rote Jacke ist zu teuer. Ich nehme die blaue.",
                "La veste rouge est trop chère. Je prends la bleue."
              ]
            ]
          },
          {
            "title": "Zu devant un adjectif",
            "rule": "Dans zu teuer, zu klein ou zu groß, zu signifie trop. Ici, zu ne désigne pas une destination (comme dans zur Schule). Apprends le sens du groupe : ce petit mot n’a pas toujours la même traduction.",
            "examples": [
              [
                "Das ist zu teuer.",
                "C’est trop cher."
              ]
            ]
          }
        ],
        "Prix et quantités": [
          {
            "title": "Le pluriel des noms",
            "rule": "Le pluriel allemand ne se forme pas avec un simple -s : der Apfel → die Äpfel, die Flasche → die Flaschen, das Kind → die Kinder, das Auto → die Autos. Apprends chaque nom avec son article et son pluriel ; la liste de mots l’indique. Au pluriel, l’article est toujours die, et le verbe prend -en : die Äpfel kosten.",
            "examples": [
              [
                "ein Apfel → zwei Äpfel",
                "une pomme → deux pommes"
              ],
              [
                "eine Flasche → zwei Flaschen",
                "une bouteille → deux bouteilles"
              ]
            ]
          }
        ]
      },
      "words": [
        [
          "rot",
          "rouge"
        ],
        [
          "blau",
          "bleu"
        ],
        [
          "zu teuer",
          "trop cher"
        ],
        [
          "die Größe",
          "la taille"
        ]
      ]
    },
    "8": {
      "intro": [],
      "topics": {
        "Décrire un logement": [
          {
            "title": "Dire ce qui manque",
            "rule": "Pour dire « pas de » devant un nom, utilise kein à la place de ein (ou devant un nom sans article). Comme ein, kein change avec le nom et son rôle : kein Balkon quand il est sujet ; après hat, keinen Balkon. Au féminin, keine ; au neutre, kein.",
            "examples": [
              [
                "Die Wohnung hat einen Balkon. → Die Wohnung hat keinen Balkon.",
                "L’appartement a un balcon. → L’appartement n’a pas de balcon."
              ],
              [
                "Die Wohnung hat keine Küche und kein Bad.",
                "L’appartement n’a ni cuisine ni salle de bains."
              ]
            ]
          },
          {
            "title": "Après mit au pluriel",
            "rule": "Après mit (avec), le nom prend la forme du datif. Au pluriel, Zimmer reçoit alors un n : mit zwei Zimmern.",
            "examples": [
              [
                "Ich suche eine Wohnung mit zwei Zimmern.",
                "Je cherche un appartement de deux pièces."
              ]
            ]
          }
        ],
        "Demander une visite": [
          {
            "title": "Il y a : es gibt",
            "rule": "« Il y a » + chose = es gibt + accusatif : es gibt einen Balkon. Mais « il y a deux ans » = vor zwei Jahren (leçon 11), et pour la météo : Es ist windig.",
            "examples": [
              [
                "Es gibt eine Küche, aber es gibt keinen Balkon.",
                "Il y a une cuisine, mais il n’y a pas de balcon."
              ]
            ]
          }
        ]
      },
      "words": [
        [
          "die Besichtigung",
          "la visite (d’un logement)"
        ],
        [
          "die Nebenkosten",
          "les charges"
        ],
        [
          "frei",
          "disponible (pour un logement)"
        ]
      ]
    },
    "9": {
      "intro": [],
      "topics": {
        "Expliquer un chemin": [
          {
            "title": "À un proche : Geh ou Nimm",
            "rule": "Gehen Sie et Nehmen Sie sont des consignes polies. Avec une personne que tu tutoies (du), utilise Geh et Nimm, sans le mot du. Nimm est irrégulier : le e de nehmen devient i. Pour mitbringen (apporter), mit reste à la fin. Garde la même forme d’adresse pendant l’échange.",
            "examples": [
              [
                "Gehen Sie geradeaus. → Geh geradeaus.",
                "Allez tout droit. → Va tout droit."
              ],
              [
                "Nehmen Sie den Bus. → Nimm den Bus.",
                "Prenez le bus. → Prends le bus."
              ],
              [
                "Bring bitte Wasser mit.",
                "Apporte de l’eau, s’il te plaît."
              ]
            ]
          },
          {
            "title": "Zum et zur : une destination",
            "rule": "Avec un nom, zu peut indiquer une destination. Zu + dem devient zum (masculin ou neutre), zu + der devient zur (féminin). Zu Hause (à la maison) reste une expression fixe pour le lieu où l’on est.",
            "examples": [
              [
                "Ich gehe zum Bahnhof.",
                "Je vais à la gare."
              ],
              [
                "Ich gehe zur Post.",
                "Je vais à la poste."
              ]
            ]
          },
          {
            "title": "Aller à : nach, zum / zur ou ins ?",
            "rule": "« Aller à » : nach + ville ou pays (nach Berlin) ; zum / zur + lieu (zum Bahnhof, zur Post) ; ins + bâtiment neutre (ins Kino). Être à : in Berlin, im Kino.",
            "examples": [
              [
                "Ich fahre nach Berlin.",
                "Je vais à Berlin."
              ]
            ]
          }
        ],
        "Comprendre les transports": [
          {
            "title": "La voyelle de fahren",
            "rule": "Fahren est irrégulier : a devient ä avec du et er/sie/es. Les autres personnes gardent a.",
            "examples": [
              [
                "ich fahre · du fährst · er/sie fährt",
                "je vais (en véhicule) · tu vas · il/elle va"
              ],
              [
                "wir fahren · ihr fahrt · sie/Sie fahren",
                "nous allons · vous allez (à plusieurs, familier) · ils/elles vont / vous allez (politesse)"
              ]
            ]
          },
          {
            "title": "Le transport avec mit",
            "rule": "Après mit, l’article prend la forme du datif : der Bus devient dem Bus ; die Bahn devient der Bahn. La préposition ne change pas selon la personne.",
            "examples": [
              [
                "Ich fahre mit dem Bus. Ich fahre mit der Bahn.",
                "Je prends le bus. Je prends le train."
              ]
            ]
          },
          {
            "title": "Müssen dans une consigne",
            "rule": "Sie müssen … signifie vous devez. Avec Sie, müssen garde la forme de base ; umsteigen reste à l’infinitif à la fin. Retiens cette consigne ici ; les autres formes de müssen sont expliquées en leçon 15.",
            "examples": [
              [
                "Sie müssen am Bahnhof umsteigen.",
                "Vous devez changer à la gare."
              ]
            ]
          }
        ]
      },
      "words": [
        [
          "neben",
          "à côté de"
        ],
        [
          "umsteigen",
          "changer de transport"
        ],
        [
          "das Gleis",
          "la voie / le quai"
        ],
        [
          "die Verspätung",
          "le retard"
        ]
      ]
    },
    "10": {
      "intro": [],
      "topics": {
        "Prévenir au travail": [
          {
            "title": "Demander de prévenir un collègue",
            "rule": "Dans une demande polie avec Sie, le verbe vient avant Sie ; bitte peut se placer devant. La personne prévenue est l’objet direct : mein devient meinen à l’accusatif masculin et, comme der Name → den Namen (leçon 2), Kollege prend aussi -n : der Kollege → den Kollegen. Reprends la phrase entière comme un bloc quand tu annonces un retard.",
            "examples": [
              [
                "Bitte informieren Sie meinen Kollegen.",
                "Veuillez prévenir mon collègue."
              ]
            ]
          }
        ],
        "Verbes réguliers au présent": [
          {
            "title": "Les terminaisons de arbeiten",
            "rule": "Le radical de arbeiten finit en t. Devant -st et -t, un e facilite la prononciation : arbeitest et arbeitet. Les formes avec wir et Sie se terminent normalement en -en.",
            "examples": [
              [
                "ich arbeite · du arbeitest · er arbeitet",
                "je travaille · tu travailles · il travaille"
              ],
              [
                "wir arbeiten · ihr arbeitet · sie arbeiten",
                "nous travaillons · vous travaillez (à plusieurs, familier) · ils/elles travaillent"
              ]
            ]
          }
        ],
        "Métier et horaires": [
          {
            "title": "Im Büro et in der Schule",
            "rule": "Pour le lieu où l’on travaille, in est suivi du datif : das Büro devient dem Büro, et in dem se contracte en im. Die Schule devient der Schule ; in der reste séparé. Als introduit le métier, pas le lieu.",
            "examples": [
              [
                "Ich arbeite im Büro.",
                "Je travaille au bureau."
              ],
              [
                "Ich arbeite in der Schule.",
                "Je travaille à l’école."
              ]
            ]
          }
        ]
      },
      "words": [
        [
          "später",
          "plus tard"
        ],
        [
          "pünktlich",
          "à l’heure"
        ],
        [
          "der Kollege",
          "le collègue"
        ]
      ]
    },
    "11": {
      "intro": [],
      "topics": {
        "Apprendre et demander de l’aide": [
          {
            "title": "Lire : lesen est irrégulier",
            "rule": "Avec du et er/sie/es, e devient ie. Pour ihr, la forme est lest, sans ie. Les autres personnes gardent la voyelle de lesen.",
            "examples": [
              [
                "ich lese · du liest · er/sie liest",
                "je lis · tu lis · il/elle lit"
              ],
              [
                "wir lesen · ihr lest · sie/Sie lesen",
                "nous lisons · vous lisez (à plusieurs, familier) · ils/elles lisent / vous lisez (politesse)"
              ]
            ]
          },
          {
            "title": "Apporter un livre",
            "rule": "Sans verbe comme können, mitbringen se sépare : mit va à la fin. Après können, l’infinitif reste entier à la fin.",
            "examples": [
              [
                "Ich bringe mein Buch mit.",
                "J’apporte mon livre."
              ],
              [
                "Kannst du dein Wörterbuch mitbringen?",
                "Peux-tu apporter ton dictionnaire ?"
              ]
            ]
          }
        ],
        "Parler du cours": [
          {
            "title": "Seit et le pluriel au datif",
            "rule": "Seit signifie depuis et demande le datif. Au pluriel, Monate reçoit un n : seit sechs Monaten. Le présent décrit une activité qui continue ; le français utilise aussi le présent dans cette phrase.",
            "examples": [
              [
                "Ich lerne seit sechs Monaten Deutsch.",
                "J’apprends l’allemand depuis six mois."
              ]
            ]
          },
          {
            "title": "Wer, wo, wann",
            "rule": "Attention : wer = qui, même s’il ressemble au français « où ». « Où » se dit wo ; « quand » se dit wann.",
            "examples": [
              [
                "Wer ist das? — Das ist mein Lehrer.",
                "Qui est-ce ? — C’est mon professeur."
              ],
              [
                "Wo ist der Kurs?",
                "Où est le cours ?"
              ]
            ]
          }
        ]
      },
      "words": [
        [
          "das Wörterbuch",
          "le dictionnaire"
        ],
        [
          "mitbringen",
          "apporter"
        ],
        [
          "die Hausaufgaben",
          "les devoirs"
        ]
      ]
    },
    "12": {
      "intro": [],
      "topics": {
        "Organiser le week-end": [
          {
            "title": "Proposer une activité",
            "rule": "Wollen wir … ? (mot à mot « voulons-nous … ? », du verbe wollen = vouloir) sert à proposer une activité ensemble, comme « Et si on … ? ». L’autre verbe reste à l’infinitif à la fin ; il ne prend pas une terminaison personnelle.",
            "examples": [
              [
                "Wollen wir zusammen spielen?",
                "On joue ensemble ?"
              ]
            ]
          },
          {
            "title": "Lieu ou destination ?",
            "rule": "Wo? demande où l’on est : zu Hause. Wohin? demande où l’on va : nach Hause. Le français dit dans les deux cas « à la maison » ; retiens la phrase allemande entière.",
            "examples": [
              [
                "Ich bin zu Hause.",
                "Je suis à la maison."
              ],
              [
                "Ich gehe nach Hause.",
                "Je rentre à la maison."
              ]
            ]
          }
        ],
        "Dire ce qu’on aime": [
          {
            "title": "Ins Kino : une destination",
            "rule": "Ins = in das. Avec gehen, ins Kino indique où tu vas. Kino est neutre : das Kino. Apprends cette destination comme un groupe ; la même contraction reviendra avec ins Museum en leçon 21.",
            "examples": [
              [
                "Ich gehe lieber ins Kino.",
                "Je préfère aller au cinéma."
              ]
            ]
          },
          {
            "title": "Gern, mögen ou möchte ?",
            "rule": "Ich spiele gern Tennis = j’aime jouer au tennis : verbe + gern pour une activité. Ich mag Tennis = j’aime bien le tennis (mögen + nom). Ich möchte einen Kaffee = je voudrais un café : c’est une demande polie, pas un goût. Ne dis pas Ich möchte Tennis pour « j’aime le tennis ».",
            "examples": [
              [
                "Ich schwimme gern.",
                "J’aime nager."
              ],
              [
                "Ich möchte schwimmen gehen.",
                "Je voudrais aller nager."
              ]
            ]
          }
        ]
      },
      "words": [
        [
          "gern",
          "volontiers / avec plaisir"
        ],
        [
          "lieber",
          "de préférence"
        ],
        [
          "nach Hause",
          "à la maison (destination)"
        ]
      ]
    },
    "13": {
      "intro": [],
      "topics": {
        "Réserver une chambre": [
          {
            "title": "Für : personnes et durée",
            "rule": "Für signifie ici pour. Nacht devient Nächte au pluriel ; les nombres servent à compter les nuits ou les personnes. Une durée comme für zwei Nächte ne donne pas l’heure de départ.",
            "examples": [
              [
                "für zwei Personen · für drei Nächte",
                "pour deux personnes · pour trois nuits"
              ]
            ]
          }
        ]
      },
      "words": [
        [
          "das Einzelzimmer",
          "la chambre individuelle"
        ],
        [
          "das Doppelzimmer",
          "la chambre double"
        ],
        [
          "das Familienzimmer",
          "la chambre familiale"
        ],
        [
          "inklusive",
          "compris"
        ],
        [
          "pro Nacht",
          "par nuit"
        ],
        [
          "dauern",
          "durer"
        ]
      ]
    },
    "14": {
      "intro": [],
      "topics": {
        "Décrire des symptômes": [
          {
            "title": "Depuis combien de temps ?",
            "rule": "Une situation qui continue s’exprime avec seit et le présent. Après seit, le nom prend la forme du datif : au pluriel, Tage reçoit un n (seit zwei Tagen). Sans seit, zwei Tage indique seulement une durée (pendant deux jours) : Ich kann zwei Tage nicht kommen.",
            "examples": [
              [
                "Ich bin seit zwei Tagen krank.",
                "Je suis malade depuis deux jours."
              ],
              [
                "Ich kann zwei Tage nicht kommen.",
                "Je ne peux pas venir pendant deux jours."
              ]
            ]
          }
        ],
        "Prendre rendez-vous et prévenir": [
          {
            "title": "Beim Arzt : une contraction",
            "rule": "Beim = bei dem. Bei demande le datif : der Arzt devient dem Arzt. Le groupe beim Arzt signifie ici chez le médecin ; il ne s’agit pas d’un nouveau verbe ou d’un possessif.",
            "examples": [
              [
                "Ich brauche einen Termin beim Arzt.",
                "J’ai besoin d’un rendez-vous chez le médecin."
              ]
            ]
          }
        ]
      },
      "words": [
        [
          "der Husten",
          "la toux"
        ],
        [
          "das Fieber",
          "la fièvre"
        ],
        [
          "müde",
          "fatigué(e)"
        ]
      ]
    },
    "15": {
      "intro": [],
      "topics": {
        "Répondre à une invitation": [
          {
            "title": "Une obligation avec müssen",
            "rule": "Müssen signifie devoir. Au singulier, le ü devient u (ich muss, du musst) ; au pluriel, il reste (wir müssen). Le deuxième verbe reste à l’infinitif à la fin. Une obligation de travailler peut expliquer une absence.",
            "examples": [
              [
                "ich muss · du musst · er/sie muss",
                "je dois · tu dois · il/elle doit"
              ],
              [
                "wir müssen · ihr müsst · sie/Sie müssen",
                "nous devons · vous devez (à plusieurs, familier) · ils/elles doivent / vous devez (politesse)"
              ],
              [
                "Ich muss leider arbeiten.",
                "Je dois malheureusement travailler."
              ]
            ]
          },
          {
            "title": "Proposer d’apporter quelque chose",
            "rule": "Soll ich … ? peut servir à demander ce que tu dois faire ou à proposer ton aide. Dans cette question, mitbringen reste entier à la fin.",
            "examples": [
              [
                "Soll ich einen Salat mitbringen?",
                "Dois-je apporter une salade ?"
              ]
            ]
          },
          {
            "title": "Une fin de message amicale",
            "rule": "Bitte schreib mir et Ich freue mich auf … (j’ai hâte de …) terminent bien un message, mais ne remplacent pas les informations demandées dans la consigne.",
            "examples": [
              [
                "Bitte schreib mir.",
                "Écris-moi, s’il te plaît."
              ],
              [
                "Ich freue mich auf die Feier.",
                "J’ai hâte d’être à la fête."
              ]
            ]
          }
        ],
        "Inviter et préciser": [
          {
            "title": "Chez moi : bei mir",
            "rule": "Dans Die Party ist bei mir, bei mir signifie chez moi : c’est le lieu de la fête. Après bei, le pronom prend la forme du datif : mir, pas ich. Pour aller chez quelqu’un, on emploie souvent zu : Komm zu mir! (Viens chez moi !)",
            "examples": [
              [
                "Die Party ist um achtzehn Uhr bei mir.",
                "La fête est à dix-huit heures chez moi."
              ]
            ]
          }
        ]
      },
      "words": [
        [
          "die Einladung",
          "l’invitation"
        ],
        [
          "die Feier",
          "la fête"
        ]
      ]
    },
    "16": {
      "intro": [],
      "topics": {
        "Lire panneaux et restrictions": [
          {
            "title": "Une permission avec dürfen",
            "rule": "Dürfen signifie avoir le droit de. Au singulier, ü devient a : ich darf, du darfst, man darf ; au pluriel : wir dürfen. Le mot man (on) utilise la forme du singulier. Avec nicht, dürfen exprime une interdiction, pas une absence d’obligation.",
            "examples": [
              [
                "ich darf · du darfst · er/sie darf",
                "j’ai le droit · tu as le droit · il/elle a le droit"
              ],
              [
                "wir dürfen · ihr dürft · sie/Sie dürfen",
                "nous avons le droit · vous avez le droit (à plusieurs, familier) · ils/elles ont le droit / vous avez le droit (politesse)"
              ],
              [
                "Darf ich fotografieren? Hier darf man nicht fotografieren.",
                "Ai-je le droit de photographier ? Ici, on n’a pas le droit de photographier."
              ]
            ]
          }
        ],
        "Horaires et annonces": [
          {
            "title": "Fällt … aus : annulation",
            "rule": "Ausfallen se sépare : aus va à la fin de la phrase (sauf après können ou müssen, « pouvoir » ou « devoir »). Avec der Zug, fallen devient fällt : a → ä, comme fahren (aller en véhicule) → fährt. La phrase signifie que le train est annulé ; aus n’indique pas ici une provenance.",
            "examples": [
              [
                "Der Zug fällt heute aus.",
                "Le train est annulé aujourd’hui."
              ]
            ]
          }
        ]
      },
      "words": [
        [
          "verboten",
          "interdit"
        ],
        [
          "erlaubt",
          "autorisé"
        ],
        [
          "nur",
          "seulement"
        ],
        [
          "ausfallen",
          "être annulé"
        ]
      ]
    },
    "17": {
      "intro": [],
      "topics": {
        "Formuler une demande": [
          {
            "title": "À qui et quoi ?",
            "rule": "Dans mir den Stift geben, mir (= à moi) désigne le destinataire au datif ; den Stift désigne l’objet donné à l’accusatif. Der Stift devient den Stift, tandis que das Buch et die Tasche gardent ici leur article. Helfen demande aussi le datif : mir helfen, pas mich helfen.",
            "examples": [
              [
                "Können Sie mir bitte den Stift geben?",
                "Pouvez-vous me donner le stylo, s’il vous plaît ?"
              ],
              [
                "Können Sie mir bitte helfen?",
                "Pouvez-vous m’aider, s’il vous plaît ?"
              ]
            ]
          }
        ]
      },
      "words": [
        [
          "nett",
          "gentil"
        ],
        [
          "natürlich",
          "bien sûr"
        ],
        [
          "der Moment",
          "l’instant"
        ]
      ]
    },
    "18": {
      "intro": [],
      "topics": {
        "Comprendre les consignes": [
          {
            "title": "Ihren Namen : votre nom comme objet",
            "rule": "Ihr est le possessif de politesse, avec une majuscule. Devant le nom masculin objet direct, il devient Ihren. Name reçoit aussi -n, comme en leçon 2 : Ihr Name → Ihren Namen. Ce n’est pas un pluriel.",
            "examples": [
              [
                "Schreiben Sie bitte Ihren Namen.",
                "Écrivez votre nom, s’il vous plaît."
              ]
            ]
          }
        ]
      },
      "words": [
        [
          "prüfen",
          "vérifier"
        ],
        [
          "vergleichen",
          "comparer"
        ],
        [
          "ankreuzen",
          "cocher"
        ],
        [
          "oder",
          "ou"
        ],
        [
          "zweimal",
          "deux fois"
        ]
      ]
    },
    "19": {
      "intro": [],
      "topics": {
        "Demander une aide médicale": [
          {
            "title": "Diese Tabletten : ces comprimés",
            "rule": "Diese signifie ces : ce mot montre une chose précise ; ce n’est pas un possessif. Tablette (comprimé) devient Tabletten au pluriel. Au pluriel, diese ne change pas, que le groupe soit sujet ou objet direct.",
            "examples": [
              [
                "Nehmen Sie diese Tabletten.",
                "Prenez ces comprimés."
              ]
            ]
          }
        ]
      },
      "words": [
        [
          "der Arm",
          "le bras"
        ],
        [
          "das Bein",
          "la jambe"
        ],
        [
          "der Bauch",
          "le ventre"
        ],
        [
          "der Rücken",
          "le dos"
        ],
        [
          "der Hals",
          "la gorge"
        ],
        [
          "helfen",
          "aider"
        ]
      ]
    },
    "20": {
      "intro": [],
      "topics": {
        "Choisir ses vêtements": [
          {
            "title": "Conseiller quoi emporter",
            "rule": "Mitnehmen se sépare. Pour donner une consigne à une personne que tu tutoies, utilise Nimm … mit. Eine warme Jacke est un groupe prêt à utiliser ; tu n’as pas besoin d’apprendre ici toutes les terminaisons des adjectifs.",
            "examples": [
              [
                "Nimm einen Regenschirm mit.",
                "Prends un parapluie avec toi."
              ],
              [
                "Bring eine warme Jacke mit.",
                "Apporte une veste chaude."
              ]
            ]
          }
        ],
        "Décrire la météo": [
          {
            "title": "Parler du temps de demain",
            "rule": "Pour une prévision simple, morgen suffit avec le présent. Tu n’as pas besoin d’un nouveau temps verbal pour cette phrase. Le verbe reste en deuxième position.",
            "examples": [
              [
                "Morgen ist es warm.",
                "Demain, il fera chaud."
              ]
            ]
          },
          {
            "title": "Es dans les expressions météo",
            "rule": "Es est le sujet grammatical de es regnet et es schneit ; il ne désigne pas une personne. Le français utilise aussi un il impersonnel : il pleut, il neige. Après Heute, le verbe passe devant es, sans changer le sens de es.",
            "examples": [
              [
                "Es regnet. → Heute regnet es.",
                "Il pleut. → Aujourd’hui, il pleut."
              ]
            ]
          }
        ]
      },
      "words": [
        [
          "mitnehmen",
          "emporter"
        ],
        [
          "warm",
          "chaud"
        ],
        [
          "der Mantel",
          "le manteau"
        ],
        [
          "das Hemd",
          "la chemise"
        ]
      ]
    },
    "21": {
      "intro": [],
      "topics": {
        "Proposer une sortie": [
          {
            "title": "Ins pour une destination",
            "rule": "Ins est la contraction de in das. Avec gehen, ins Kino, ins Museum ou ins Konzert indiquent le lieu où tu vas ; apprends-les avec le nom neutre correspondant.",
            "examples": [
              [
                "ins Kino · ins Museum · ins Konzert",
                "au cinéma · au musée · au concert"
              ]
            ]
          }
        ]
      },
      "words": [
        [
          "die Karte",
          "la carte (bancaire) ; le billet (de spectacle)"
        ],
        [
          "der Eintritt",
          "le prix d’entrée"
        ]
      ]
    },
    "22": {
      "intro": [],
      "topics": {
        "Laisser un message": [
          {
            "title": "Rappeler : ruf ou rufen Sie",
            "rule": "Avec un proche, la consigne commence par ruf, sans du. Pour une demande polie, utilise rufen Sie. La particule zurück reste à la fin.",
            "examples": [
              [
                "Ruf mich bitte zurück.",
                "Rappelle-moi, s’il te plaît."
              ],
              [
                "Rufen Sie mich bitte zurück.",
                "Rappelez-moi, s’il vous plaît."
              ]
            ]
          },
          {
            "title": "Le lieu de départ : von zu Hause",
            "rule": "Von zu Hause signifie depuis la maison. Garde l’expression zu Hause après von. Dans anrufen (appeler), an se place à la fin de la phrase.",
            "examples": [
              [
                "Ich rufe von zu Hause an.",
                "J’appelle depuis la maison."
              ]
            ]
          }
        ],
        "Écrire un SMS clair": [
          {
            "title": "Dir, Ihnen, mich et Sie",
            "rule": "Dir (= à toi) et Ihnen (= à vous, politesse) désignent le destinataire avec schicken. Avec zurückrufen, la personne rappelée est un objet direct : mich (= me) ou Sie (= vous). Le choix du pronom dépend donc à la fois de la personne et du verbe. Antworten (répondre à quelqu’un) prend aussi le datif : Antworte mir ! Comme le radical finit par -t, on garde un -e à l’impératif : antworte (mais ruf, geh).",
            "examples": [
              [
                "Ich schicke dir ein Foto.",
                "Je t’envoie une photo."
              ],
              [
                "Ich schicke Ihnen eine E-Mail.",
                "Je vous envoie un e-mail."
              ],
              [
                "Können Sie mich zurückrufen?",
                "Pouvez-vous me rappeler ?"
              ],
              [
                "Bitte antworten Sie mir.",
                "Répondez-moi, s’il vous plaît."
              ]
            ]
          }
        ]
      },
      "words": [
        [
          "anrufen",
          "appeler"
        ],
        [
          "zurückrufen",
          "rappeler"
        ],
        [
          "kaputt",
          "cassé / en panne"
        ],
        [
          "von zu Hause",
          "depuis la maison"
        ]
      ]
    },
    "23": {
      "intro": [],
      "topics": {
        "À la poste et au guichet": [
          {
            "title": "S’inscrire et remplir un formulaire",
            "rule": "sich anmelden signifie s’inscrire. Avec ich, sich devient mich : Ich möchte mich anmelden. Après möchte, l’infinitif reste entier à la fin. Ausfüllen (remplir) se sépare dans une consigne polie : aus vient à la fin.",
            "examples": [
              [
                "Ich möchte mich anmelden.",
                "Je voudrais m’inscrire."
              ],
              [
                "Füllen Sie bitte das Formular aus.",
                "Remplissez le formulaire, s’il vous plaît."
              ]
            ]
          }
        ]
      },
      "words": [
        [
          "der Umschlag",
          "l’enveloppe"
        ],
        [
          "der Ausweis",
          "la pièce d’identité"
        ],
        [
          "bekommen",
          "obtenir"
        ],
        [
          "unterschreiben",
          "signer"
        ],
        [
          "die Anmeldung",
          "l’inscription"
        ],
        [
          "übertragen",
          "reporter (une information)"
        ],
        [
          "geboren in",
          "né(e) à"
        ]
      ]
    },
    "24": {
      "intro": [],
      "topics": {},
      "words": [
        [
          "und",
          "et"
        ],
        [
          "aber",
          "mais"
        ]
      ]
    }
  }
};
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const text=value=>Array.isArray(value)?value[0]:value;
  const translations={
    "Mit dem Imperativ gibst du eine Anweisung, etwa eine Wegbeschreibung. Für die höfliche Form nimmst du die Verbform zu vous und lässt das Wort vous weg:": "The imperative gives an instruction, such as directions. For the polite form take the verb form used with vous and leave out vous:",
    ". Genauso werden aus vous tournez → Tournez und aus vous prenez → Prenez. Aller und prendre sind unregelmäßig; ihre vous-Formen lernst du deshalb mit. Die Bildung der Anweisung bleibt gleich.": ". Likewise, vous tournez → Tournez and vous prenez → Prenez. Aller and prendre are irregular, so learn their vous forms explicitly. The instruction is formed in the same way.",

    "Mit dem Imperativ gibst du eine Anweisung, etwa eine Wegbeschreibung. Für die höfliche Form nimmst du die Verbform zu vous und lässt das Wort vous weg: vous allez → Allez. Genauso werden aus vous tournez → Tournez und aus vous prenez → Prenez. Aller und prendre sind unregelmäßig; ihre vous-Formen lernst du deshalb mit. Die Bildung der Anweisung bleibt gleich.": "The imperative gives an instruction, such as directions. For the polite form take the verb form used with vous and leave out vous: vous allez → Allez. Likewise, vous tournez → Tournez and vous prenez → Prenez. Aller and prendre are irregular, so learn their vous forms explicitly. The instruction is formed in the same way.",
    'Neue Vokabeln dieser Lektion':'New lesson vocabulary',
    'Hier stehen nur Wörter, die in dieser Lektion neu hinzukommen. Den gesamten Wortschatz findest du im Vokabeltrainer.':'Only words introduced in this lesson are shown here. Find all words in the vocabulary trainer.',
    'Für den ersten Check':'For the first check',
    'Weitere Wörter':'More words',
    'Zum Nachschlagen – auch für Hörtexte und das Finale. Diese Wörter kannst du im Vokabeltrainer der Lektion üben.':'For reference, including listening tasks and the finale. Practise these words in the lesson vocabulary trainer.'
  };
  for(const lesson of Object.values(content.fr)){
    for(const rule of [...lesson.intro,...Object.values(lesson.topics).flat()]){
      for(const value of [rule.title,rule.rule])if(Array.isArray(value))translations[value[0]]=value[1];
      for(const [,meaning,en]of rule.examples)if(en)translations[meaning]=en;
    }
    for(const [,meaning,en]of lesson.words)if(en)translations[meaning]=en;
  }
  function rulesHtml(course,rules){
    return rules.map(rule=>`<section class="lesson-foundation-rule"><h4>${esc(text(rule.title))}</h4><p>${esc(text(rule.rule))}</p><div class="lesson-foundation-examples">${rule.examples.map(([target,meaning])=>`<div class="lesson-foundation-example"><strong lang="${course}" data-i18n-ignore>${esc(target)}</strong><span>${esc(meaning)}</span></div>`).join('')}</div></section>`).join('');
  }
  function render(course,id){
    const rules=content[course]?.[id]?.intro||[];if(!rules.length)return '';
    return `<section class="lesson-foundations is-intro" data-foundations="${course}-${Number(id)}"><h3>${course==='fr'?'Für den ersten Check':'Pour le premier quiz'}</h3>${rulesHtml(course,rules)}</section>`;
  }
  function enhance(course,id,topic,html,topicIndex){
    const rules=content[course]?.[id]?.topics[topic]||[];
    const vocabulary=Number.isInteger(topicIndex)?preparationHtml(course,id,'grammar:'+topicIndex):'';
    if(!rules.length&&!vocabulary)return html;
    const holder=document.createElement('div');holder.innerHTML=html;
    const body=holder.querySelector('.grammar-detail-body')||holder;
    const addition=document.createElement('div');addition.className='lesson-foundations is-topic';addition.dataset.foundationTopic=topic;
    addition.innerHTML=rulesHtml(course,rules);
    const practice=body.querySelector('.deepening-practice,.lesson1-grammar-practice');
    // When the page already has the same translated example, move that row next
    // to its explanation instead of copying it. Its existing audio button is kept.
    const normalized=s=>String(s).replace(/\s+/g,' ').trim();
    for(const example of [...addition.querySelectorAll('.lesson-foundation-example')]){
      const target=normalized(example.querySelector('strong').textContent),meaning=normalized(example.querySelector('span').textContent);
      const row=[...body.querySelectorAll('.phrase-row')].find(row=>normalized(row.querySelector('strong')?.textContent)===target&&normalized(row.querySelector('small')?.textContent)===meaning);
      if(row)example.replaceWith(row);
    }
    if(rules.length){if(practice)practice.before(addition);else body.appendChild(addition);}
    if(vocabulary){const block=document.createElement('div');block.innerHTML=vocabulary;if(practice)practice.before(block);else body.appendChild(block);}
    return holder.innerHTML;
  }
  function vocabularyBank(course){
    if(!window.A1Vocabulary)return [];
    const units=course==='fr'?window.FR_A1_DEEPENING_CONTENT:window.DE_A1_STUDY?.content;
    return window.A1Vocabulary.buildBank({course,lessons:Object.keys(content[course]||{}).map(id=>({id:Number(id)})),units:units||{}});
  }
  function wordAudioButton(course,word){
    const spoken=String(word).replace(/\s*\([^)]*\)/g,'').replace(/\s*\/\s*/g,', ').trim();
    const en=course==='fr'&&window.A1Profile?.getUiLang()==='en';
    const label=en?'Listen in French: ':course==='fr'?'Auf Französisch anhören: ':'Écouter en allemand : ';
    return `<button type="button" class="lesson-vocabulary-audio" data-vocabulary-audio="${esc(spoken)}" data-vocabulary-lang="${course==='fr'?'fr-FR':'de-DE'}" aria-label="${esc(label+word)}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m11 5-6 4H2v6h3l6 4V5Z"/><path d="M15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/></svg></button>`;
  }
  // One delegated listener also covers regenerated pages and Hard Mode preparation.
  document.addEventListener('click',event=>{
    const button=event.target.closest?.('button[data-vocabulary-audio]');
    if(!button||button.disabled||!button.closest('.lesson-extra-vocabulary'))return;
    const lang=button.dataset.vocabularyLang;
    if(!['fr-FR','de-DE'].includes(lang))return;
    event.preventDefault();
    window.A1Voice?.speak(button.dataset.vocabularyAudio,{lang});
  });
  function vocabularyRows(course,bank,targets){
    const display=value=>window.A1Vocabulary.displayText?.(course,value)??value;
    const rows=new Map();
    for(const word of bank){
      const target=word.target.normalize('NFC');if(targets&&!targets.includes(target))continue;
      const pairs=window.A1Vocabulary.displayPairs?.(course,word)||[{target:display(word.target),meaning:display(word.meaning)}];
      // German nouns show their plural next to the meaning: it cannot be guessed from the singular.
      const plural=course==='de'&&pairs.length===1&&/^die /.test(word.note||'')?word.note:'';
      for(const pair of pairs)rows.set(JSON.stringify([pair.target,pair.meaning]),{...pair,plural});
    }
    // French course: one word with several meanings is one row (terminer – beenden / aufhören).
    let list=[...rows.values()];
    if(course==='fr'){
      const merged=new Map(),base=t=>t.replace(/\s*\([^)]*\)\s*$/,'').trim();
      for(const pair of list){const key=base(pair.target),row=merged.get(key);if(!row)merged.set(key,{...pair,count:1});else{row.target=key;row.count++;if(!row.meaning.split(' / ').includes(pair.meaning))row.meaning+=' / '+pair.meaning;}}
      list=[...merged.values()];
    }
    return `<dl data-i18n-ignore>${list.map(pair=>`<div><dt lang="${course}"><span>${esc(pair.target)}</span>${wordAudioButton(course,pair.target)}</dt><dd lang="${course==='fr'?'de':'fr'}">${esc(pair.meaning)}${pair.plural?`<small class="vocabulary-plural" lang="de"> · pluriel : ${esc(pair.plural)}</small>`:''}</dd></div>`).join('')}</dl>`;
  }
  function vocabularyHtml(course,id){
    const bank=vocabularyBank(course).filter(word=>word.lessons.includes(Number(id)));
    const included=window.A1LessonVocabularyPlan?.[course]?.[id]?.regular;
    const regular=included?bank.filter(word=>included.includes(word.target.normalize('NFC'))):bank;if(!regular.length)return '';
    const en=course==='fr'&&window.A1Profile?.getUiLang()==='en';
    const title=en?'Lesson word list':course==='fr'?'Wortliste der Lektion':'Liste de mots de la leçon';
    const hint=en?'This list is for reference and orientation. You will learn the words step by step through the examples and exercises in this lesson. You do not need to memorise them in advance.':course==='fr'?'Diese Liste dient zur Orientierung und zum Nachschlagen. Du lernst die Wörter im Verlauf der Lektion Schritt für Schritt anhand von Beispielen und Übungen. Du musst sie nicht vorab auswendig lernen.':'Cette liste sert de repère et de référence. Tu apprendras les mots progressivement, avec les exemples et les exercices de la leçon. Tu n’as pas besoin de les mémoriser à l’avance.';
    return `<details class="lesson-extra-vocabulary" data-foundation-words="${course}-${Number(id)}" data-i18n-ignore><summary>${title}</summary><p class="muted">${hint}</p>${vocabularyRows(course,regular)}</details>`;
  }
  function preparationHtml(course,id,stage,{collapsed=false}={}){
    const plan=window.A1LessonVocabularyPlan?.[course]?.[id];
    const targets=stage==='hard'?plan?.hard:plan?.stages[stage];if(!targets?.length)return '';
    const bank=vocabularyBank(course),en=course==='fr'&&window.A1Profile?.getUiLang()==='en';
    const title=en?(stage==='hard'?'Additional words for the finale':'Words for this activity'):course==='fr'?(stage==='hard'?'Zusätzliche Wörter für das Finale':'Weitere Vokabeln für die Übung'):(stage==='hard'?'Mots supplémentaires pour la finale':'Mots supplémentaires de cette leçon');
    // Folded under the listening quiz: the words stay one tap away without lengthening the page.
    if(collapsed)return `<details class="lesson-extra-vocabulary lesson-vocabulary-preparation is-collapsed" data-vocabulary-stage="${esc(stage)}" data-i18n-ignore><summary>${title}</summary>${vocabularyRows(course,bank,targets)}</details>`;
    return `<section class="lesson-extra-vocabulary lesson-vocabulary-preparation" data-vocabulary-stage="${esc(stage)}" data-i18n-ignore><h4>${title}</h4>${vocabularyRows(course,bank,targets)}</section>`;
  }
  function hardInstructionsHtml(course,data){
    if(course!=='fr')return '';
    const prompts=data.listening.flatMap(block=>block.questions.map(q=>q.q)).join(' '),en=window.A1Profile?.getUiLang()==='en';
    const expressions=[[/écris/i,'Écris …','Schreibe …','Write …'],[/réponds.*chiffres/i,'Réponds en chiffres.','Antworte mit Ziffern.','Answer in digits.'],[/choisis/i,'Choisis …','Wähle …','Choose …'],[/quelle phrase est correcte/i,'Quelle phrase est correcte ?','Welcher Satz ist richtig?','Which sentence is correct?']].filter(([pattern])=>pattern.test(prompts));
    if(!expressions.length)return '';
    return `<details class="lesson-extra-vocabulary" data-hard-instructions data-i18n-ignore><summary>${en?'Understanding the instructions':'Die Aufgabenstellung verstehen'}</summary><dl>${expressions.map(([,fr,de,english])=>`<div><dt lang="fr"><span>${esc(fr)}</span>${wordAudioButton('fr',fr)}</dt><dd>${esc(en?english:de)}</dd></div>`).join('')}</dl></details>`;
  }
  window.A1LessonFoundations=Object.freeze({content,translations,render,enhance,vocabularyHtml,preparationHtml,hardInstructionsHtml});
})();
