# Deutsch A1 – Verständlichkeit für französische Anfänger

Stand: 2026-11-30. Anlass: Eine Testerin (Französin, kein Deutsch) blieb an vielen Stellen hängen.
Prüffrage: Wo weiß jemand, der kein deutsches Wort kennt, nicht, was gemeint ist oder was zu tun ist?
Bewusste Entscheidungen aus `QUESTION-QUALITY.md` und `DE-A1-QUALITAET.md` bleiben unverändert, zum Beispiel
Lückenformat, Erklärungen der Form „Satz = Kontext“ und Prüfungstexte auf Deutsch.

## Vorgehen

- **Im Browser gespielt** (Chromium, 390 × 844 px, Sprachausgabe abgefangen): Lektion 1, 2 und 3 mit Écouter,
  Quiz, allen Approfondir-Seiten samt Übungen, Compréhension und Bilan. Dabei waren absichtlich falsche Antworten
  dabei, damit auch das Fehler-Feedback sichtbar wird. Aus der Finale von L1 sind Memory und das Fadenspiel
  geprüft. Dazu kommen das Prüfungstraining (Lecture, Écoute, Écriture) und der Prüfungsmodus.
- **Alle 24 Lektionen über die Daten**: 2 837 Aufgaben (Quiz, Bilan, Vertiefung, Seitenchecks, Drills,
  Grammatik-Sets, Compréhension, Hörfragen), die gerenderten Erklärungsseiten aller Lektionen und alle Paare der
  Finale-Spiele. Geprüft wurde jeweils:
  - Pronomen-Hinweise gegen die Lösung,
  - deutsche Formulierungen in französischen Erklärungen,
  - „Écris“ bei Auswahlaufgaben,
  - Grammatikbegriffe vor ihrer Einführung,
  - deutsche Wörter in Optionen, die laut `shared/vocabulary-content.js` und den Lektionsseiten erst später oder nie
    eingeführt werden.

## Funde und Korrekturen

| # | Lektion / Ort | Datei:Zeile | Wörtlich (vorher) | Problem | Korrektur |
|---|---|---|---|---|---|
| 1 | L1 Approfondir „Pronoms“, Seitencheck | `deutsch/page-checks.js:28`, Regel `deutsch/pronouns.js:9` | Hinweis „elle · une femme“ über « Dans « Woher kommen Sie? », Sie signifie : » (Lösung: vous) | Der Hinweis widerspricht der Lösung. Er wurde aus der Erklärung („Elle se dit sie“) abgeleitet. | Kein Hinweis, wenn die Frage selbst nach der Bedeutung von sie/Sie fragt. Die Erklärung zählt nicht mehr für den Hinweis. |
| 2 | L1 Abschlussübung „Pronoms“ | `deutsch/page-checks.js:30` | „elle · une femme“ über « Anna und Paul? Sie wohnen in Bonn. » Ici, Sie signifie : (Lösung: ils) | wie #1 | wie #1 |
| 3 | L1 Bilan | `deutsch/question-content.js:387` | „vous · forme de politesse“ über „Anna et Paul sont à la maison. Choisis la phrase qui parle d’eux.“ (Lösung: Sie sind …) | Der Hinweis sagt „vous“, gemeint ist „ils“. | „eux“ zählt als Plural-Signal (`deutsch/pronouns.js`). Der Hinweis lautet jetzt „ils/elles · plusieurs personnes“. |
| 4 | L1 Bilan-Sperre, alle Lektionen | `deutsch/lesson-flow.js:361` | „Termine les exercices de vocabulaire et la compréhension orale pour commencer le bilan.“ | Gesperrt ist der Bilan wegen < 70 % im Quiz von Schritt 1. „Exercices de vocabulaire“ gibt es nicht, und 70 % wird nirgends genannt. | „Pour commencer le bilan : obtiens au moins 70 % au quiz de l’étape 1 (Écouter & comprendre) et termine la compréhension orale (étape 3).“ |
| 5 | Quizergebnis Schritt 1, alle Lektionen | `deutsch/lesson-flow.js:358` | „Meilleur résultat : 50 %“ + „✓ 10 questions terminées“ | Häkchen ohne Hinweis, dass 50 % nicht reicht. | Unter 70 % kommt hinzu: „· il faut au moins 70 % pour débloquer le bilan.“ |
| 6 | L1 Approfondir, Tabelle sein | `deutsch/study.js:245` | „es : nom neutre (das Kind → es)“ | „das Kind“ ist nicht übersetzt. Die direkt folgende Aufgabe „Der Tisch, la table : quel pronom le remplace ?“ (`page-checks.js:29`) verlangt ein Wissen über das Genus, das nie gezeigt wurde. | „der Tisch (la table) → er · das Kind (l’enfant) → es“ |
| 7 | L2 Approfondir „Lettres et signes“ | `shared/lesson-foundations.js:1527` | „l’article prend la forme du datif : ein Punkt devient einem Punkt“ | Der Begriff „datif“ ist unerklärt, und die Abschlussübung (`page-checks.js:61`) begründet damit. | „l’article change de forme : ein Punkt devient einem Punkt (cette forme s’appelle le datif).“ |
| 8 | L1 Bilan, Feedback | `deutsch/question-content.js:858` | „Im Text steht « Ich spreche … » : Anna parle …“ | Deutscher Satzanfang in der französischen Erklärung. | „Le texte dit « … »“ |
| 9 | L5 Bilan, Feedback (3 Aufgaben) | `deutsch/question-content.js:884, 885, 888` | „au nominatif, le possessif prend -e“, „mein Bruder est le nominatif“, „unsere au nominatif“ | „Nominatif“ wird im Kurs nie erklärt. | „après Das ist …“ bzw. „la forme de base (Das ist mein Bruder)“; „meinen sert pour un nom masculin après haben (accusatif)“ |
| 10 | L11 Bilan, Feedback | `deutsch/question-content.js:922` | „Après le modal können …“ | „Modal“ wird nicht erklärt. | „Après können …“ |
| 11 | L3 Approfondir „Construire les nombres“ (6 Aufgaben) | `deutsch/question-content.js:46–51` | « Écris le nombre indiqué. » — Complète : 16 = ___ (Auswahl aus 3) | Die Aufgabe sagt „schreiben“, man muss aber antippen. | „Choisis ce nombre écrit en lettres.“ |
| 12 | L3 Approfondir „Dates“ | `deutsch/question-content.js:54` | « Écris l’année en lettres. » — 2000 schreibt man ___. (Auswahl) | wie #11 | „Choisis l’année écrite en lettres.“ |
| 13 | L2 Bilan | `deutsch/question-content.js:395` | „Tu as besoin d’entendre la phrase encore une fois.“ + 3 deutsche Sätze | Es fehlt, was zu tun ist (erste Aufgabe dieses Typs). | „… Que dis-tu ?“ |
| 14 | Lückenaufgaben, alle Lektionen (Bilan, Vertiefung) | `shared/exercise-engine.js:5` | „Phrase: Demande de parler plus lentement.“ / „Phrase: Nomme le signe entre Anna et Maria.“ | Das Etikett „Phrase“ steht auch vor Anweisungen. Dann wirkt die Anweisung wie ein zu übersetzender Satz. | Etikett „Indice“. Es passt zu Übersetzung und Anweisung und gilt für alle Kurse mit französischer Oberfläche. |
| 15 | L2 Compréhension | `deutsch/comprehension-content.js:99, 101` | Feld „Demande“, Option „lauter sprechen“ | „lauter“ wird nie eingeführt. „Demande“ sagt nicht, wessen Bitte gemeint ist. | „Ce que B demande“; „das wiederholen“ |
| 16 | L4 Compréhension | `deutsch/comprehension-content.js:202` | „vor dem Bahnhof“ | „Bahnhof“ kommt erst in L8/L9. | „vor dem Kino“ |
| 17 | L6 Compréhension | `deutsch/comprehension-content.js:282` | „ein Brötchen“ | „Brötchen“ kommt erst in L8. | „ein Brot“ |
| 18 | L11 Compréhension | `deutsch/comprehension-content.js:545` | „Hausaufgaben machen und fernsehen“ | „fernsehen“ kommt erst in L12. | „… und arbeiten“ |
| 19 | L17 Compréhension | `deutsch/comprehension-content.js:830, 837, 839` | „das Licht einschalten“, „sofort gehen“, „morgen wiederkommen“ | „Licht“, „einschalten“, „sofort“ und „wiederkommen“ werden nie eingeführt. | „die Tür öffnen“, „jetzt gehen“, „morgen kommen“ |
| 20 | L18 Compréhension | `deutsch/comprehension-content.js:886` | „den Text vorlesen“ | „vorlesen“ wird nie eingeführt. | „den Text schreiben“ |
| 21 | L22 Compréhension | `deutsch/comprehension-content.js:1066` | „Telefon verloren“ | „verloren“ wird nie eingeführt. | „Drucker kaputt“ |
| 22 | L23 Compréhension | `deutsch/comprehension-content.js:1114` | „ein Konto schließen“ | „Konto“ wird nie eingeführt. | „ein Paket schicken“ |
| 23 | L1 Finale, Fadenspiel | `shared/game-hard-mode.js:120`, Notiz `shared/game-strings-notes.js:136` | „Was bist du von Beruf? – Ich bin Lehrerin.“ | Stoff aus L10 | „Wie geht es Ihnen? – Gut, danke.“ |
| 24 | L6 Finale | `game-hard-mode.js:125`, Notiz `:154` | „Zusammen oder getrennt?“, „Sonst noch etwas?“, „Schmeckt es Ihnen?“, „Was macht das?“ | Diese Wendungen werden im Kurs nie eingeführt; beide Seiten sind deutsch. | Paare aus L6: „Mit Milch? – Nein, ohne Milch, bitte.“, „Noch ein Wasser? – Ja, noch ein Wasser, bitte.“, „Was ist Ihr Lieblingsessen? – Suppe.“, „Möchten Sie bezahlen? – Ja, die Rechnung, bitte.“ |
| 25 | L8 Finale, Etagen | `game-hard-mode.js:127`, Notiz `:158` | „DG – das Dachgeschoss“, „UG – der Keller“ | Beide Wörter werden nie eingeführt. | „4. OG – der vierte Stock“, „5. OG – der fünfte Stock“ |
| 26 | L11 Finale | `game-hard-mode.js:130`, Notiz `:170` | „immer / oft / manchmal / selten / nie“; „Wie oft …? – Zweimal pro Woche.“, „Im Raum 12.“, „Wie lange dauert …?“ | Häufigkeitswörter, „pro“, „Raum“ und „dauert“ sind bis L11 nicht eingeführt. | Dauern „6 Monate – sechs Monate“ usw.; Fragen aus L11: „Seit wann lernen Sie Deutsch?“, „Wer ist Ihr Lehrer?“, „Was machen Sie am Abend?“ |
| 27 | L12 Finale | `game-hard-mode.js:131`, Notiz `:174` | „Das liebe ich / mag ich / ist okay / hasse ich“; „Rad fahren“, „Musik hören“, „im See schwimmen“ | L12 lehrt gern / nicht gern / lieber. „mögen“, „hassen“, „Rad“, „See“ und „hören“ fehlen. | „Ich spiele (nicht) gern Fußball.“, „Ich schwimme (nicht) gern.“, „Ich gehe lieber ins Kino.“; „Freunde treffen“, „einen Film sehen“, „einen Ausflug machen“ |
| 28 | L13 Finale | `game-hard-mode.js:132`, Notiz `:178` | „auschecken“, „Aufzug“, „Kreditkarte“ | Diese Wörter werden nie eingeführt. | „Wie lange dauert die Fahrt? – Zwei Stunden.“, „Für wie viele Personen?“, „Wo machen Sie Urlaub? – Am Meer.“ |
| 29 | L15 Finale | `game-hard-mode.js:134`, Notiz `:182` | „Wann fängt sie an?“, „Gute Idee!“ | „anfangen“ und „Idee“ fehlen. | „Wann ist die Party?“, „Ja, gern!“ |
| 30 | L20 Finale | `game-hard-mode.js:139`, Notiz `:192` | „Die Sonne scheint.“, „der Schal“, „die Handschuhe“, „die Turnschuhe“ | „scheinen“, „Schal“, „Handschuhe“ und „Turnschuhe“ fehlen. | „Es ist sonnig.“, „der Regenschirm“, „das Hemd“ |
| 31 | L22 Finale | `game-hard-mode.js:141`, Notiz `:198` | „ich verbinde“, „am Apparat“, „hinterlassen“, „schlecht … gleich zurück“ | Diese Wendungen werden nie eingeführt. | „Einen Moment, bitte.“, „Wer spricht da?“, „Haben Sie meine E-Mail bekommen?“, „Können Sie mich zurückrufen?“ |
| 32 | Prüfungstraining Lecture / Écoute / Écriture / Oral | `deutsch/app.js:1960–2045` | „← Lesen“, „← Hören“, „Audio abspielen“, „Teil 1“, „Leseverstehen“, „Partie 2 · Demander des informations finden“, „Teil 3 · Schilder & Hinweise“, „0 Wörter“, „3 Inhaltspunkte“, „Selbsteinschätzung · 10 Punkte“, „Beispiel:“, Knopf „Sprechen“ | Deutsche Bedienelemente; eine Überschrift ist halb französisch, halb deutsch. | Französisch, wie das Menü Écoute: „← Lecture“, „Écouter l’audio“, „Partie 1“, „Partie 2 · Trouver une information“, „0 mots“, „3 points de contenu“, „Auto-évaluation · 10 points“, „Exemple :“, „Oral“ … |
| 33 | Prüfungstraining Richtig/Falsch (Écoute 2, Lecture 1 und 3) | `deutsch/app.js:1968, 1990, 1992` | Nur „Richtig“ / „Falsch“ ohne Anweisung | Man weiß nicht, was zu tun ist. | Zeile „La phrase est-elle juste (Richtig) ou fausse (Falsch) ?“ |
| 34 | Lecture Partie 2 | `deutsch/app.js:1991` | „Wo finden Sie die passende Information?“ | Deutsche Anweisung | „Où trouves-tu l’information qui convient : A ou B ?“ |

Die Prüfungstexte selbst (Nachrichten, Ansagen, Aussagen) bleiben deutsch, wie im Goethe-Format.

## Bewusst nicht geändert

- **Finale L10, L14, L17, L19, L21, L23, L24**: Einige Wörter sind vorher nicht eingeführt, zum Beispiel
  „Bäcker/Bäckerei“, „Zahnschmerzen“, „Gib mir das Salz!“, „Knie“, „Krimi“ und „PLZ“. Die Paare lassen sich aber
  über gemeinsame Wortteile, Emojis oder Kognaten zuordnen, und der 💡-Knopf übersetzt jedes Paar
  (`shared/game-strings-notes.js`).
- **Situationsfragen im Bilan ohne Fragezeichen** wie „Tu demandes comment aller à la poste.“ mit drei deutschen
  Sätzen: Ab dem zweiten Vorkommen ist das Muster eingeführt. Nur das erste (L2, #13) hat eine Frage bekommen.
- **Buchstabennamen**: Auf der Seite steht „V · Vau“, „W · We“ (deutsche Schreibweise), in den Regeln und im Quiz
  „faou“, „vé“ (französische Lautschrift). Der Regeltext erklärt beides.
- **Pronomen-Hinweis, der die Lösung vorwegnimmt**: Ein Beispiel ist „vous · forme de politesse“ über einer Hörfrage
  zu „Und Sie?“. Das hilft Anfängern und verwirrt nicht; geändert wurden nur widersprüchliche Hinweise.

## Versionen und Tests

Die geänderten Dateien haben in `deutsch/index.html` und `deutsch/service-worker.js` die Version
`?v=verstaendnis-287`; an den DE-Cache-Namen ist `-verstaendnis-287` angehängt.
`tests/didactic-examples.test.cjs` prüft das umbenannte Compréhension-Feld jetzt unter „Ce que B demande“.

Volle Suite (`npm test`): 800 Tests, 777 bestanden, 23 fehlgeschlagen. Das sind dieselben 23 Tests mit denselben
Fehlermeldungen wie vor der Änderung.
