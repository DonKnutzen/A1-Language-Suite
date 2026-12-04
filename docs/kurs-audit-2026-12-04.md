# Kursaudit: Spanisch A1, Englisch A1 und Englisch B1 (Lernersicht)

Stand: 4. Dezember 2026, Commit `86cc0c2`. Grundlage sind die früheren Audits ab Commit `92cc5ce`.
Dieser Bericht ändert keine Kurs- oder Codedatei.

## Zusammenfassung

### Befunde nach Kurs und Kategorie

Kategorien: **Ü** fehlende Übersetzung · **E** schwache Erklärung · **V** Vorgriff · **S** Stolperstelle ohne Warnung · **A** verwirrende Übung · **L** Lesbarkeit · **F** Sach- oder Sprachfehler · **Sp** falsche Erklärsprache

| Kurs | Ü | E | V | S | A | L | F | Sp | Summe |
|---|---|---|---|---|---|---|---|---|---|
| Spanisch A1 (`spanisch/`) | 3 | 2 | 4 | 0 | 5 | 0 | 1 | 0 | **15** |
| Englisch A1 (`anglais/`) | 4 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | **5** |
| Englisch B1 Deutsch (`?expl=de`) | 1 | 12 | 0 | 4 | 2 | 0 | 0 | 0 | **19** |
| Englisch B1 Französisch (`?expl=fr`) | 0 | 12 | 0 | 3 | 2 | 0 | 0 | 0 | **17** |

Bei Englisch B1 betreffen 17 Befunde beide Sprachpakete gleich. Sie stehen in der Tabelle einmal pro Paket. EN-18 und EN-19 betreffen nur das deutsche Paket.
Priorität über alle Kurse: 5 × hoch, 13 × mittel, 21 × niedrig (39 Befunde). Jeder B1-Befund zählt dabei nur einmal.

### Einschätzung je Kurs

**Spanisch A1.** Die Lektionen, Quizfragen und Erklärungen sind klar und gut übersetzt. Die Korrekturen aus den früheren Audits sind noch da. Die neuen Teile fallen ab. Im Finale sehen Lernende nach einem Fehler nur „Richtig ist: …“ und keinen Grund. „Satz bauen“ zeigt spanische Wörter ohne deutsche Bedeutung. Prüfung, Lesen und Hören sind komplett auf Spanisch, auch die Fragen. Das ist für echte Anfänger die größte Hürde.

**Englisch A1 (anglais).** Der Kurs ist in gutem Zustand. Die Hard-Mode-Texte, Hörszenen, Lesetexte und Vokabeln sind passend zum Lernstand. Ich habe keinen Vorgriff gefunden. Alle Vokabeln haben eine französische Bedeutung. Lücken gibt es vor allem beim Training „Lecture“: Nach der Antwort gibt es weder eine Übersetzung noch einen Grund. Die 10 offenen Inline-Formen aus dem letzten Audit sind ausreichend begründet.

**Englisch B1 (de und fr).** Die Inhalte sind sprachlich sauber und für Lernende mit A2 passend. Die beiden Sprachpakete sind fast gleichwertig. Das Hauptproblem ist technisch: Bei 151 (de) bzw. 152 (fr) Aufgaben zeigt die Rückmeldung nur den ersten Satz der Regel. Bei etwa 40 davon passt dieser Satz nicht zur Aufgabe oder führt sogar in die Irre. Im Prüfungsteil „Listening 2“ steht bei allen sechs Fragen dieselbe leere Erklärung.

### Testlauf

`npm ci && npm test`: 819 Tests, 795 bestanden, **24 fehlgeschlagen**, Exit-Code 1.
Die Fehler betreffen andere Kurse (Deutsch, Français, Français A2, Startseite) und zwei kursübergreifende Tests (Nr. 298 „reporting module“, Nr. 535 Startseite Griechisch). Kein Test für `spanisch/`, `anglais/` oder `englisch/` schlägt fehl. Das frühere Audit nennt ebenfalls 24 bekannte Fehler.

## Die 10 dringendsten Befunde

| Rang | ID | Kurs | Problem in einem Satz | Priorität |
|---|---|---|---|---|
| 1 | ES-03 | Spanisch | Prüfung, Lesen und Hören sind vollständig auf Spanisch. Absolute Anfänger verstehen weder Frage noch Antworten. | hoch |
| 2 | ES-01 | Spanisch | Im Finale erklärt nach einem Fehler nichts, warum die Antwort falsch war. `answer-explain.js` wird nicht geladen. | hoch |
| 3 | EN-01 | Englisch B1 | Etwa 40 Aufgaben zeigen als Rückmeldung einen Regelsatz, der nicht zur Aufgabe passt. | hoch |
| 4 | EN-02 | Englisch B1 | `I'm used to reading`: Die Rückmeldung sagt „used to + Grundform = früher“. Das widerspricht der richtigen Antwort. | hoch |
| 5 | ES-02 | Spanisch | „Satz bauen“ zeigt gemischte spanische Wörter ohne deutsche Bedeutung des Satzes. | hoch |
| 6 | AN-01 | Englisch A1 | Training „Lecture“: Nach der Antwort gibt es weder Übersetzung noch Grund. | mittel |
| 7 | EN-16 | Englisch B1 | Prüfung „Listening 2“: Alle 6 Erklärungen lauten nur „Die Aussage ergibt sich aus dem jeweiligen Hörtext.“ | mittel |
| 8 | ES-04 | Spanisch | Lückentexte und Hörtexte im Hard Mode haben keine deutsche Übersetzung, auch nicht nach dem Abgeben. | mittel |
| 9 | EN-09 | Englisch B1 | L22: `How about meeting`, `whether`, `should try` werden mit Sätzen über den Aufbau einer E-Mail „erklärt“. | mittel |
| 10 | ES-05 | Spanisch | „Adónde“ steht im Hörteil, im Lückentext gilt aber nur „A dónde“. | mittel |

## Befunde Spanisch A1 (`spanisch/`)

| ID | Kategorie | Datei:Zeile | Was Lernende sehen (Zitat) | Problem | Vorschlag mit fertigem Ersatztext | Priorität |
|---|---|---|---|---|---|---|
| ES-01 | A | `shared/game-hard-mode.js:287`, `spanisch/index.html:19` | „💪 Das üben wir noch einmal. Richtig ist: **…**“ | Nach einem Fehler in „Lücke füllen“, „Satz bauen“ oder Hörquiz gibt es keinen Grund. Die `data-explain`-Angaben bleiben wirkungslos, weil Spanisch nur `answer-explain.css` lädt, nicht `answer-explain.js`. Deutsch und Französisch laden beides. | In `spanisch/index.html` nach `game-hard-mode.js` ergänzen: `<script src="../shared/answer-explain.js?v=es-finale-games-289"></script>`. Danach prüfen, ob für jede Lücke der Hinweis als Grund erscheint, z. B. „Grund: Nach *ir a* steht der Infinitiv.“ | hoch |
| ES-02 | Ü | `shared/game-hard-mode.js:187–189` | Waggons wie „¿ / deletrearlo / Puede / otra / vez …“ | Der Satz kommt aus dem Lückentext. Er enthält oft Wörter, die nie erklärt wurden. Lernende sollen ihn ordnen, ohne zu wissen, was er bedeutet. | Über den Waggons die deutsche Bedeutung zeigen: „Bedeutung: Können Sie es bitte noch einmal buchstabieren?“ Dafür im Hard-Mode-Inhalt je Satz ein Feld `de` ergänzen. | hoch |
| ES-03 | Ü | `spanisch/data.js:3766`, `spanisch/data.js:3862`, `spanisch/app.js:300`, `spanisch/app.js:322` | „¿Adónde va la persona?“ mit drei spanischen Antworten | Prüfung, Lesen und Hören (Teile 1–4) zeigen Fragen, Antworten und Texte nur auf Spanisch. Nach der Leseantwort fehlt jede Erklärung. Das widerspricht dem Maßstab Deutsch A1 (Fragen in der Ausgangssprache). | Fragen auf Deutsch stellen, Antworten auf Spanisch lassen: „Wohin geht die Person?“ Nach der Antwort einen Satz zeigen: „Im Text steht: *Voy al mercado* = Ich gehe zum Markt.“ | hoch |
| ES-04 | Ü | `spanisch/hard-mode-content.js:219` (Beispiel L2), alle 24 Lektionen | „¿{{2}} deletrearlo otra vez, por favor?“ | Lückentexte, Hörtexte (Transkript nach dem Abgeben) und Mustertexte gibt es nur auf Spanisch. *otra vez* und das angehängte *lo* sind in L2 nicht erklärt. | Nach dem Abgeben unter dem Transkript eine Zeile „Auf Deutsch:“ zeigen, z. B. „Können Sie es bitte noch einmal buchstabieren?“ | mittel |
| ES-05 | A | `spanisch/hard-mode-content.js:4343` gegen `spanisch/data.js:3766` | Lücke L22: nur „A dónde“ gilt als richtig | Im Hörteil steht „Adónde“. Wer diese Schreibung übernimmt, bekommt im Lückentext einen Fehler. | `answers` erweitern: `["A dónde", "Adónde"]`. Hinweis ergänzen: „Beide Schreibungen sind richtig: *adónde* oder *a dónde*.“ | mittel |
| ES-06 | V | `spanisch/hard-mode-content.js:1553` | „Me gusta mucho la fruta, sobre todo las manzanas.“ – Frage: „Welches Obst mag die Frau besonders?“ | *sobre todo* (vor allem) kommt im Kurs sonst nicht vor. Genau davon hängt die Antwort ab. | *sobre todo* in L8 mit Bedeutung einführen: „**sobre todo** = vor allem“. Oder den Hörtext ändern: „Me gustan mucho las manzanas.“ | mittel |
| ES-07 | E | `spanisch/game-strings.js:69` | „Possessivbegleiter: mi/tu/su vor einem Wort …“ | Fachwort. Das frühere Audit hat es im Kurs durch „Besitzwörter“ ersetzt. | „Besitzwörter: **mi/tu/su** vor einem Wort, **mis/tus/sus** vor mehreren. *Su* heißt sein, ihr oder Ihr.“ | niedrig |
| ES-08 | F | `spanisch/game-strings.js:22` | „¿Qué tal la comida? \| Está muy rico.“ | *la comida* ist weiblich. Als Antwort darauf wirkt *rico* falsch. Lernende lernen gerade die Angleichung. | „¿Qué tal la comida? \| Está muy rica.“ | niedrig |
| ES-09 | E | `spanisch/hard-mode-content.js:4571` | Hinweis „zu (vermieten)“ für die Lücke *Se* | Unklar, was gesucht ist. | Hinweis: „*Se alquila* = zu vermieten (1 Wort)“. | niedrig |
| ES-10 | V | `spanisch/hard-mode-content.js:2227` | Mustertext L11: „… o vaya a pie.“ | *vaya* (Befehlsform von *ir*) wird nie erklärt. | „… o puede ir a pie.“ | niedrig |
| ES-11 | V | `spanisch/hard-mode-content.js:947` | „Nuestros hijos tienen cinco y ocho años.“ (L5) | *nuestro* kommt erst später. Die Frage hängt nicht daran, aber der Satz bleibt unverstanden. | „Mis hijos tienen cinco y ocho años.“ | niedrig |
| ES-12 | V | `spanisch/data.js:611`, `spanisch/data.js:622` | „Hay steht nicht mit dem bestimmten Artikel el.“ (L4) | Der Begriff „bestimmter Artikel“ wird erst in L21 eingeführt. | „Hay steht nicht mit *el* oder *la* (der/die/das).“ | niedrig |
| ES-13 | A | `spanisch/es-arcade-engine.js:55` | „Hör genau hin und platz den Ballon mit dem, was du hörst – richtig geschrieben …“ | b/v, ll/y, stummes h und s/z klingen gleich. Hören allein reicht nicht. | „… Vorsicht: b und v, ll und y klingen gleich, und h hört man nicht. Achte auf das Schriftbild.“ | niedrig |
| ES-14 | A | `spanisch/es-arcade-engine.js:290` | „… triff die richtige Verbform“ | In Spanisch sind auch *en*, *de*, *mi* gesucht. Die Regel passt nicht. | „Triff das Wort, das in die Lücke passt.“ | niedrig |
| ES-15 | A | `spanisch/game-strings.js:31` | Paare „ir \| al gimnasio“, „salir \| con amigos“ | Andere Paare sind auch richtig (*ir al fútbol*, *jugar con amigos*), werden aber als Fehler gewertet. | Eindeutige Paare wählen, z. B. „escuchar \| música“, „leer \| un libro“, „ver \| una película“, „hacer \| deporte“. | niedrig |

Geprüft und in Ordnung: Die Geschlechter der Sprecher passen zu allen Fragen nach Mann oder Frau. *Nací*, *Esta es*, *Quisiera*, *Prefiero*, *bufanda/guantes* und *a veces* werden vor ihrer Verwendung eingeführt. Die 240 Quiz-Erklärungen in `data.js` sind klar. Ablenker sind fast immer übersetzt. Die Sortierung „el oder la?“ nimmt den Artikel aus der Vokabel (auch *el agua* richtig). `review-practice.js` zeigt nur bereits gelernte Aufgaben.

## Befunde Englisch A1 (`anglais/`)

| ID | Kategorie | Datei:Zeile | Was Lernende sehen (Zitat) | Problem | Vorschlag mit fertigem Ersatztext | Priorität |
|---|---|---|---|---|---|---|
| AN-01 | Ü | `anglais/app.js:97–98`, `anglais/app.js:79`, Texte in `anglais/reading-content.js:4–27` | „Menu: soup £5; salad £7 … Prix de la salade“ → nach der Antwort nur richtig/falsch | Die Aufgaben haben kein Feld `explanation`. Der Lesetext bleibt ohne Übersetzung. Wer falsch liegt, erfährt nicht, wo die Antwort im Text steht. | Je Lesetext ein Feld `fr` ergänzen und als Erklärung zeigen, z. B. „Carte : soupe 5 £ ; salade 7 £ ; sandwich 4 £ …“ Dazu ein Satz: „La réponse est dans : *salad £7*.“ | mittel |
| AN-02 | Ü | `anglais/app.js:91–92`, `shared/exercise-engine.js:272` | Training „Écoute“: nach der Antwort keine Erklärung | Die Erklärung wird aus `lesson.phrases` geholt. Das Training übergibt aber eine leere Lektion (`id:0`). Ergebnis laut Code: kein Satz auf Französisch, kein Grund. | Im Training die Erklärung direkt mitgeben: „On entend : *I work at home.* = Je travaille à la maison.“ | niedrig |
| AN-03 | Ü | `anglais/hard-mode.js:247` | „Transcription“ – nur englischer Text | Nach dem Abgeben gibt es das Transkript nur auf Englisch. Für A1 ist eine französische Zeile darunter hilfreich. | Unter dem Transkript: „En français : Bonjour ! Je suis Ben. Je viens du Canada …“ | niedrig |
| AN-04 | E | `anglais/content-3.js:32` | „There ___ some bananas. – Il y a quelques bananes.“ | Die Regel sagt *some* = du / des. Dieser Widerspruch wurde in der Regel schon behoben (früherer Befund 13), in dieser Aufgabe aber nicht. | „Il y a des bananes.“ | niedrig |
| AN-05 | Ü | `anglais/content-3.js:339` | „Our daughter ___ an email now. – Elle est en train d’écrire, à l’instant même.“ | Die Übersetzung lässt *Our daughter* und *an email* weg. | „Notre fille est en train d’écrire un e-mail.“ | niedrig |

Geprüft und in Ordnung:
- **Hard Mode, alle 24 Lektionen.** Lückentexte, Hinweise, je 2 Hörtexte mit Fragen und die Schreibaufgaben sind passend. Alle Hinweise sind auf Französisch.
- **Hörszenen** (`A1_COMPREHENSION_CONTENT`) und **Lesetexte**, Satz für Satz gelesen. Es gibt keinen Vorgriff. Geprüft habe ich z. B. *beach* (L19), *opposite* (L9), *get off* (L16), *wearing* (L17) und *sounds good* (L23).
- **Vokabeln.** Alle 521 Einträge haben eine französische Bedeutung. Keine Bedeutung ist auf Deutsch. 25 Wörter haben dieselbe Form auf Englisch und Französisch (z. B. *bus*, *table*). Das ist korrekt.
- **10 Inline-Formen ohne Übersetzung.** Die Begründung reicht. Es sind Zahlen (`at 9:30`, `in 2026`), Formen (`bus → buses`, `work → worked`) oder Beispiele direkt neben einer Erklärung (`I am cold`, `better`).
- **Grammatikaufgaben.** Stichprobe von 6–9 Aufgaben je Lektion, zusammen etwa 130. Bis auf AN-04 und AN-05 sind sie korrekt übersetzt.

## Befunde Englisch B1 (`englisch/`, Pakete `de/` und `fr/`)

Die Zeilennummern gelten für `de/` und `fr/` gleich, wenn nichts anderes steht. Die Ersatztexte stehen auf Deutsch. Für `fr/` sind sie sinngemäß zu übernehmen.

| ID | Kategorie | Datei:Zeile | Was Lernende sehen (Zitat) | Problem | Vorschlag mit fertigem Ersatztext | Priorität |
|---|---|---|---|---|---|---|
| EN-01 | A | `englisch/b1-runtime.js:38–48` (`ruleLine`, `task`) | Rückmeldung = Übersetzung + **erster Regelsatz** | Die passende Regelzeile wird nur über das Lösungswort gesucht. Bei Antworten wie *interrupting*, *has*, *to* passt keine Zeile oder die erste. Bei Gleichstand gewinnt ebenfalls die erste Zeile. Ergebnis: 151 (de) / 152 (fr) Aufgaben zeigen den ersten Regelsatz. Bei etwa 40 passt er nicht (EN-02 bis EN-15). | `ruleLine` zusätzlich mit den Wörtern der Aufgabe (`prompt`) suchen lassen, z. B. *avoid*, *thank you for*, *each*. Bei Gleichstand die Zeile mit mehr Treffern wählen. Wo keine Zeile passt, eine eigene Erklärung als 6. Feld der Zeile erlauben. | hoch |
| EN-02 | A | `de/b1-course-3.js:16`, `fr/b1-course-3.js:16` | „I'm used to reading on a small screen now. = … **used to + Grundform = früher war es so, heute nicht mehr.**“ | Die Rückmeldung beschreibt das Gegenteil der Lösung. Die richtige Regel (*be used to* + -ing) steht in der Regel ganz unten. | Eigene Erklärung: „**be used to + -ing** = an etwas gewöhnt sein: *I'm used to reading* = Ich bin ans Lesen gewöhnt. Nicht verwechseln mit *used to + Grundform* (früher).“ | hoch |
| EN-03 | E | `de/b1-course-2.js:105` | „Thank you for supporting me … **-ed beschreibt, wie sich jemand fühlt …**“ | *supporting* ist kein Gefühlsadjektiv. Die passende Zeile „thank you for + -ing“ steht in der Regel, wird aber nicht gezeigt. | „**thank you for + -ing**: *Thank you for supporting me.*“ | mittel |
| EN-04 | E | `de/b1-course-2.js:195` (und L12 t0-3, -6, -9) | „He avoided interrupting … **Manche Verben verlangen to + Grundform, andere -ing. Lerne sie in Gruppen.**“ | Lernende erfahren nicht, zu welcher Gruppe *avoid*, *manage*, *consider*, *promise* gehören. | „*avoid* gehört zur Gruppe **-ing**: avoid, enjoy, consider, finish, mind.“ bzw. „*manage* gehört zur Gruppe **to + Grundform**: decide, hope, plan, manage, promise.“ | mittel |
| EN-05 | E | `de/b1-course-3.js:89`, `de/b1-course-3.js:92` | „You shouldn't ignore the instructions. = … **Rat geben:**“ | Die Rückmeldung endet mit einer Überschrift und einem Doppelpunkt. Es folgt nichts. | „**should / shouldn't** + Grundform: *You shouldn't ignore …*“ bzw. „**had better not** + Grundform (ohne to): *He'd better not drive.*“ | mittel |
| EN-06 | E | `de/b1-course-2.js:212` | „I wrote it down so that I wouldn't forget. = … **Zweck angeben (um … zu / damit):**“ | Wie EN-05: nur eine Überschrift. | „**so that** + Subjekt + **could / would (not)**: *so that I wouldn't forget* = damit ich es nicht vergesse.“ | mittel |
| EN-07 | E | `de/b1-course-4.js:195` (und L24 t0-5, t0-7, t0-9, t1-9) | „I was speaking when the connection failed. = … **Wiederholung: Erst die Bedeutung klären, dann die Form wählen.**“ | Ein Arbeitsauftrag statt einer Erklärung. Fünf Aufgaben in L24 betroffen. | „Unterbrochene Handlung: **was/were + -ing**, das Ereignis im **past simple**: *the connection failed*.“ | mittel |
| EN-08 | S | `de/b1-course.js:204` (Regel), Aufgaben `de/b1-course.js:211–212` | „Cycling is ___ expensive than taking taxis. [less / least / little]“ | *less* und *least* kommen in der Regel nicht vor. Die Rückmeldung spricht nur über -er/-est und more/most. | In die Regel einfügen: „• Weniger: **less** + Adjektiv + than – `Cycling is less expensive than taking taxis.` Am wenigsten: **the least** – `the least crowded time`“ | mittel |
| EN-09 | S | `de/b1-course-4.js:128`, `:129`, `:133` | „How about meeting on Saturday instead? = … **Eine gute E-Mail beantwortet alle Punkte …**“ | *How about + -ing*, *whether* und *should + Grundform* kommen in den Regeln von L22 nicht vor. Die Rückmeldung handelt vom Aufbau einer E-Mail. | Zeile in der E-Mail-Regel ergänzen: „• Vorschlag: **How about + -ing?** – `How about meeting on Saturday?` • Ob: **whether** – `Let me know whether breakfast is included.`“ | mittel |
| EN-10 | S | `de/b1-course-4.js:174`, `:176`, `:177` | „That sounds ___. [reasonable / reasonably / reason]“ → „**In einer Diskussion machst du Vorschläge …**“ | Typischer Fehler: Adverb nach *sound*. Die Regel warnt nicht. Auch *consider + -ing* und *suit* fehlen. | In die Regel einfügen: „• Nach **sound, look, seem** steht ein Adjektiv: `That sounds reasonable.`, nicht ~~sounds reasonably~~ • **consider + -ing**: `We should consider going by bus.`“ | mittel |
| EN-11 | E | `de/b1-course-4.js:63`, `:67` (und L20 t1-6) | „I apologise for keeping you waiting. = … **Eine sachliche Beschwerde nennt was gekauft wurde …**“ | Die passende Zeile „apologise for + -ing“ steht in der Regel, wird aber nicht gezeigt. *arrived damaged* (Adjektiv nach dem Verb) ist nicht erklärt. | „**apologise for + -ing**: *I apologise for keeping you waiting.*“ bzw. „*damaged* ist hier ein Adjektiv: Der Artikel kam beschädigt an.“ | niedrig |
| EN-12 | E | `de/b1-course-3.js:209`, `:213` | „Each bottle has a deposit. = … **Mengenwörter für zwei Dinge oder für alle einzeln.**“ | Die passende Zeile „each / every + Singular + Verb mit -s“ steht in der Regel, wird aber nicht gezeigt. | „**each / every** + Singular + Verb mit -s: *Each bottle has …*, *Every house has …*“ | niedrig |
| EN-13 | E | `de/b1-course-3.js:61` | „Despite being expensive, … **Verbindungswörter machen Argumente klar.**“ | Die Stolperstelle *despite + -ing* (nicht *despite it is*) wird nicht gezeigt, obwohl sie in der Regel steht. | „**despite** + Nomen oder -ing: *Despite being expensive …*, nicht ~~despite it is~~“ | niedrig |
| EN-14 | E | `de/b1-course-2.js:123` (L10 t0-2, -4, -5, -6), `de/b1-course-2.js:139` | „We are meeting Jo at eight … **Für die Zukunft gibt es je nach Situation verschiedene Formen.**“ / „Could you confirm …“ → „**Bei Terminen kommt es auf die richtige Präposition an.**“ | Allgemeiner Satz ohne Hinweis auf die gesuchte Form. Bei *confirm* passt der Satz gar nicht. | „Feste Verabredung: **present continuous** – *We're meeting Jo at eight.*“ / „**Could you** + Grundform: *Could you confirm …?*“ | niedrig |
| EN-15 | E | `de/b1-course-3.js:173`, `:177` | „According to the report … **Bitten und Anweisungen gibst du mit Verb + Person + to + Grundform weiter.**“ | *according to* und *said that* haben mit dieser Zeile nichts zu tun. | „Quelle nennen: **according to** – *According to the report, …*“ / „**say (that)** + Satz, ohne Person: *They said that the road was closed.*“ | niedrig |
| EN-16 | E | `de/b1-exam-content.js:92`, `fr/b1-exam-content.js:92` | „Die Aussage ergibt sich aus dem jeweiligen Hörtext.“ / „La réponse découle de l’enregistrement correspondant.“ (bei allen 6 Fragen) | Keine Erklärung. Wer falsch liegt, weiß nicht, welche Stelle im Hörtext entscheidet. | Je Frage die Schlüsselstelle nennen, z. B. Frage 6: „Im Text: *Both parks will get recycling bins next month.* – also beide Parks, aber nicht diese Woche.“ | mittel |
| EN-17 | E | `de/b1-exam-content.js:11` (Reading 1, Frage 4) | „Separat buchen bedeutet nicht automatisch einen bestimmten Zusatzpreis.“ | Die Erklärung begründet nicht, warum die Lösung stimmt. | „*Guided tours must be booked separately* = Führungen muss man extra buchen. Das Online-Ticket enthält nur den Garten.“ | niedrig |
| EN-18 | S | `de/b1-course-2.js:203` (nur `de/`) | „**to** / **in order to** + Grundform: `I moved abroad to improve my English.`“ | Das französische Paket warnt vor ~~for improve~~, das deutsche nicht. Deutschsprachige machen den Fehler auch („für zu verbessern“). | Anhängen: „(nicht ~~for improve~~ oder ~~for to improve~~)“ | niedrig |
| EN-19 | Ü | `de/b1-course-2.js:192` (nur `de/`) | „decide (beschließen), hope, plan, manage (schaffen) … finish, mind …“ | *hope*, *plan* und *finish* haben im deutschen Paket keine Bedeutung. Das französische Paket übersetzt alle. | „decide (beschließen), hope (hoffen), plan (planen), manage (schaffen) … finish (beenden), mind (etwas dagegen haben)“ | niedrig |

Geprüft und in Ordnung:
- **de/fr-Gleichwertigkeit**, automatisch über alle 24 Lektionen. Englische Sätze, Lösungen, Ablenker, Lückentexte, Mustertexte, Hörszenen und Lesetexte sind in beiden Paketen gleich. Jede Aufgabenzeile hat eine Bedeutung. Fehlende Warnungen und Übersetzungen gibt es nur bei EN-18 und EN-19. Dass L12 nur im deutschen Paket die Warnung *become ≠ bekommen* hat, ist richtig so: Der Fehler betrifft nur deutschsprachige Lernende.
- **Erklärsprache.** In keiner Regel, Vokabel oder Aufgabenbedeutung steht die falsche Sprache. Die automatischen Treffer bei „des“ sind deutsche Genitive.
- **Hörszenen.** 72 Szenen mit je 4 Fragen. Die Geschlechter der Sprecher passen zu den Pronomen in den Fragen. Die Ablenker kommen aus derselben Situation.
- **Prüfungspakete.** Reading 1–6 und Listening 1, 3 und 4 haben passende, kurze Begründungen in beiden Sprachen.

## Umsetzung (2026-12-04)

Alle 39 Befunde sind behoben. Neue Tests sichern die Änderungen ab.

### Spanisch A1

| ID | Umsetzung |
|---|---|
| ES-01 | Das Finale (`shared/game-hard-mode.js`, Konfiguration `es` mit `reasons:true`) zeigt nach dem Prüfen unter jeder Aufgabe einen Grund: den gesuchten Hinweis, die deutsche Bedeutung des Satzes und bei Höraufgaben den Schlüsselsatz. `answer-explain.js` wird nicht geladen, weil es für Spanisch keine Regeln hat. |
| ES-02 | „Satz bauen“ zeigt die deutsche Bedeutung des Satzes („💬 Bedeutung“). |
| ES-03 | Neue Datei `spanisch/exam-translations.js`: Alle 114 Hör- und Leseaufgaben haben eine deutsche Frage. Nach der Antwort steht der Text auf Deutsch (`spanisch/app.js`). |
| ES-04 | Neue Datei `spanisch/hard-mode-translations.js`: Jeder Satz, jeder Hörtext und jeder Mustertext der 24 Lektionen hat eine deutsche Bedeutung. Sie erscheint im Finale und nach dem Abgeben im Hard Mode. |
| ES-05 | Lücke L22: „A dónde“ und „Adónde“ zählen beide. Der Hinweis nennt beide Formen. |
| ES-06 | L8-Aufnahme: „Me gusta la fruta y me gustan mucho las manzanas.“ |
| ES-07 | „Besitzwörter“ statt „Possessivbegleiter“. |
| ES-08 | „Está muy rica.“ |
| ES-09 | Hinweis: „Se alquila = zu vermieten (1 Wort)“. |
| ES-10 | Mustertext L11: „… o puede ir a pie.“ |
| ES-11 | L5: „Mis hijos tienen cinco y ocho años.“ |
| ES-12 | „nicht mit el oder la (der/die/das)“ statt „bestimmter Artikel“. |
| ES-13 | Die Ballon-Regel erklärt gleich klingende Buchstaben (b/v, ll/y, h). |
| ES-14 | Wurf-Regel: „triff das Wort, das in die Lücke passt“. |
| ES-15 | Die L13-Paare sind jetzt eindeutig: jugar al fútbol, hacer yoga, escuchar música, leer un libro, ver una película, ir a la piscina. |

### Englisch A1 (anglais)

| ID | Umsetzung |
|---|---|
| AN-01 | Lese-Training und Abschlusstest zeigen nach der Antwort den Satz mit der Lösung („La réponse est dans : …“) und den Text auf Französisch (`anglais/comprehension-fr.js`). |
| AN-02 | Hör-Training: „On entend : …“ und die französische Übersetzung. |
| AN-03 | Das Transkript im Hard Mode enthält die französische Übersetzung. |
| AN-04 | „Il y a des bananes.“ |
| AN-05 | „Notre fille est en train d’écrire un e-mail.“ |

### Englisch B1

| ID | Umsetzung |
|---|---|
| EN-01 | `ruleLine` in `englisch/b1-runtime.js` wählt die Regelzeile, die zur Antwort und zur Aufgabe passt, statt der ersten. Endet die Zeile mit einem Doppelpunkt, kommt die nächste Zeile dazu. Aufgaben können eine eigene Erklärung haben (6. Feld). |
| EN-02 – EN-07, EN-11 – EN-15 | Eigene Erklärungen für die genannten Aufgaben (de und fr), zum Beispiel „be used to + -ing“, „thank you for + -ing“, „avoid gehört zur Gruppe -ing“, „despite + Nomen oder -ing“, „unless = wenn nicht“. Wo Regelzeilen schon passen, wählt `ruleLine` sie jetzt richtig aus. |
| EN-08 | Regel L6 ergänzt: „less + Adjektiv + than“ und „the least“ (de und fr). |
| EN-09 | Regel L22 ergänzt: „How about + -ing“ und „whether“ (de und fr). |
| EN-10 | Regel L23 ergänzt: „sound/look/seem + Adjektiv“ und „consider + -ing“ (de und fr). |
| EN-16 | Listening 2 erklärt jede der sechs Fragen mit dem Schlüsselsatz aus dem Hörtext und seiner Übersetzung. |
| EN-17 | Reading 1, Frage 4: „Guided tours must be booked separately“ = Führungen muss man extra buchen. |
| EN-18 | `de/`: Warnung „nicht for improve oder for to improve“. |
| EN-19 | `de/`: Bedeutungen für hope (hoffen), plan (planen) und finish (beenden). |

Die Cache-Versionen sind angehoben: Spanisch `es-audit-1`, Anglais `learner-audit-2`, Englisch `audit-1`.

Neue oder erweiterte Tests:
- `tests/spanish-beginner-help.test.cjs`
- `anglais/tests/learner-audit.test.cjs` (prüft, dass alle Texte übersetzt sind)
- `englisch/tests/b1-suite.cjs` (prüft Listening 2 und Reading 1)

## Automatische Prüfungen und Ansicht bei 390 px

- **Falsche Erklärsprache.** Geprüft wurden Regeln, Vokabeln, Aufgabenbedeutungen und Hinweise in allen vier Kursvarianten. Ergebnis: kein Fund.
- **Rohes Markup.** `**`, `~~` und Backticks werden in den Regeln gerendert. Die Hinweise in B1 entfernen das Markup (`b1-runtime.js:35`). Auf den geprüften Seiten habe ich kein sichtbares Markup gefunden.
- **Vorgriffe.** Ich habe einen Wortindex nach erster Lektion gebildet und die Treffer von Hand nachgeprüft. Funde: ES-06, ES-10, ES-11 und ES-12. Für Englisch A1 gab es keinen Fund.
- **Playwright (Chromium, 390 × 844 px).** Geprüft wurden die Startseiten von Spanisch, Englisch A1, Englisch B1 de und Englisch B1 fr, die Spanisch-Kursübersicht, die Spanisch-Prüfung, der Lektionsstart Englisch A1 und B1 fr sowie der Englisch-A1-Bilan. Ergebnis: 0 JavaScript-Fehler, keine waagerechte Überbreite (`scrollWidth` = 390).

## Nicht geprüft

- **Spielfluss am Bildschirm.** Arcade (Wurf-Arena, Ballon-Jagd, Wort-Fänger, Blitz-Sortierer, Millionen-Turm) und die Finale-Spiele habe ich nur als Daten und Code gelesen. Ich habe sie nicht im Browser durchgespielt. Ob die Aufgaben im Spiel klar sind, beruht auf den Regeltexten und den Daten.
- **Playwright** lief nur auf den oben genannten Seiten. Tiefe Schritte (einzelne Übungen, Hard Mode, Finale, Wiederholung, Vokabeltrainer) habe ich bei 390 px nicht geöffnet.
- **Spanisch Hard Mode** (`hard-mode-content.js`, etwa 4 900 Zeilen): Lückentexte, Hinweise und Hörtexte habe ich im Dump gelesen. Die Mustertexte zum Schreiben habe ich nur stichprobenartig gelesen (L5, L8, L11, L22, L23).
- **Englisch A1, 768 Grammatikaufgaben:** nur eine Stichprobe von etwa 130 (jede sechste Aufgabe, in jeder Lektion mindestens 6).
- **Englisch B1, Übungen L6–24:** Alle 151 bzw. 152 Aufgaben mit dem ersten Regelsatz als Rückmeldung habe ich einzeln bewertet. Die übrigen Aufgaben habe ich automatisch geprüft (Bedeutung vorhanden, de = fr). Von Hand gelesen habe ich nur die Stichprobe im Dump.
- **Englisch B1, Lesetexte (`EN_B1_SKILLS.reading`) und Hard-Mode-Lückentexte:** automatisch auf Gleichheit zwischen de und fr geprüft. Von Hand habe ich nur L1–L4 und L18 gelesen.
- **Quiz-Show (`es-quiz-show.js`, `b1-quiz-show.js`) und B1-Arcade (`b1-arcade*.js`):** nur Ladefehler geprüft (keine), Inhalte nicht.
- **Audio:** Aussprache und Tempo der Sprachausgabe habe ich nicht angehört.
- Dies ist eine begründete Inhaltsprüfung, keine Studie mit echten Lernenden.

## Methode und Hilfsskripte

- Ladekette je Kurs aus `index.html` ermittelt. Nur geladene Dateien geprüft (z. B. lädt Spanisch `shared/answer-explain.js` nicht, siehe ES-01).
- jsdom-Lader führt die Skripte in derselben Reihenfolge aus wie die Seite (auch die Sprachpakete per `document.write`). Alle vier Varianten laden ohne Fehler.
- Die Dumps liegen nur im Scratchpad und nicht im Repository: Spanisch je Lektion mit Quellzeilen, Englisch A1 (Hard Mode, Hören, Lesen, Vokabeln, Quiz), Englisch B1 de/fr (Regeln, Aufgaben mit Rückmeldung, Szenen, Prüfungen) und ein de/fr-Vergleich.
