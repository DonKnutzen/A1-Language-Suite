# Spanisch A1: Kursaudit aus Anfängersicht

Stand: 3. Dezember 2026. Ausgangsstand: `92cc5ce`. Maßstab: Deutsch A1 (`deutsch/`, `docs/german-a1-deepening-audit.md`).

## Zusammenfassung

Der Kurs ist fachlich weitgehend korrekt. Die 240 Quizfragen, 240 Vertiefungsaufgaben und 288 Check-Aufgaben haben jeweils eine eindeutige Lösung. Ich habe keine falsche Musterlösung gefunden. Ein deutschsprachiger Anfänger ohne Spanischkenntnisse bleibt trotzdem an **69 Stellen** hängen. Die Ursachen sind meist nicht falsche Inhalte, sondern fehlende Übersetzungen, zu knappe Erklärungen, doppelte Erklärungen und Fließtext an Stellen, die Tabellen brauchen.

| Kategorie | Befunde |
|---|---:|
| Ü – fehlende Übersetzung | 18 |
| V – Vorgriff | 6 |
| E – Erklärung (Floskel, Jargon, unklar, doppelt, Typografie) | 28 |
| A – verwirrende Übung | 1 |
| S – Stolperstein für Deutschsprachige | 7 |
| L – Lesbarkeit (Fließtext statt Tabelle/Liste) | 9 |
| **Summe** | **69** |

**Im Vergleich zu Deutsch A1:**

* **Erklärungstiefe.** Eine Spanisch-Vertiefungsseite hat im Mittel **65 Wörter** (Maximum 95). Deutsch A1 wurde auf etwa 280 Wörter *gestrafft*. Spanisch ist also nicht überladen, sondern oft zu dünn: Fünf Lektionen erklären ihr Hauptthema auf Seite 1 in einem einzigen Satz (L1, L3, L4, L7, L20).
* **Übersetzungen.** Deutsch A1 übersetzt in den Regeln fast jedes Zielsprachenwort in Klammern („**Wie** (comment)“). Spanisch nennt in Regeln und Begründungen häufig Formen ohne Bedeutung (usted, ¿Qué desea?, me/te/le, Querido …).
* **Hervorhebungen.** Deutsch A1 hebt Kernformen und Endungen **fett** hervor. Spanisch hatte keine einzige Hervorhebung, und der Renderer unterstützte `**…**` nicht.
* **Tabellen.** Konjugationen (tener, ir, reflexive Verben, -ar/-er/-ir) und Gegenüberstellungen (ser/estar, tú/usted, gusta/gustan) standen als Fließtext in einem Satz.
* **Typografie.** 16 Erklärungen nutzten französische Anführungszeichen « ».
* **Was gut ist:** Jede Quizfrage hat eine Begründung mit dem entscheidenden Kontrast. Die Distraktoren sind thematisch passend und lehrreich (cansado/casado, cuesta/cuestan, siga/sigue). Die Check-Aufgaben sind neu, situativ und eindeutig.

**Gesamteinschätzung:** Vor der Überarbeitung lag Spanisch A1 inhaltlich nah an Deutsch A1, didaktisch für echte Anfänger aber deutlich darunter. Ein Anfänger muss an vielen Stellen raten oder nachschlagen. Die Korrekturen werden Lektion für Lektion umgesetzt (ein Commit pro Lektion); das Ergebnis steht am Ende dieses Berichts.

## Vorgehen

1. **Ladekette bestimmt** über `spanisch/index.html`: `data.js` (Hörbeispiele, Quiz), `lesson-content.js` (Lernziele, Aussprache, Erklärung Seite 1, Tipp, Dialog, Aufgaben), `deepening-content.js` (Vertiefungsseiten 2 und 3 mit Mini-Tests), `check-content.js` (Lektionscheck), `lesson-practice.js` (Renderer für Vertiefung und Check), `app.js` (Schreibhilfen, Grammatikübersichten). Dazu kommen die gemeinsamen Renderer `shared/lesson-flow.js`, `shared/lesson-guide.js` und `shared/pronunciation.js`. `shared/lesson-topic-info.js` liefert für 8 Lektionen zusätzliche Kurzinfos.
2. **Laufzeit-Dump** aller Inhalte in der Reihenfolge, in der die App sie zeigt (Schritt 1 Hören → Quiz → Schritt 2 Vertiefung S. 1–3 → Schritt 3 Check → Schritt 4 Anwenden). Ich habe alle 24 Lektionen in dieser Reihenfolge gelesen und dabei nur vorausgesetzt, was der Kurs bis dahin eingeführt hat.
3. **Browser-Durchgang** mit Playwright (Chromium) bei 390 px und 1280 px: alle 72 Vertiefungsseiten aufgerufen, Höhe, Wortzahl, horizontaler Überlauf und JavaScript-Fehler gemessen. Ausgangsstand: kein Überlauf, keine Fehler, höchste Seite L21 S. 1 mit 722 px bei 390 px.
4. **Quizfragen 2–24 inhaltlich geprüft** (offen laut `docs/spanish-a1-quality-audit.md`): Lösung richtig? Genau eine richtige Option? Distraktoren themennah? Begründung erklärt auch die Distraktoren? Ergebnis: Keine falsche Lösung, keine Frage mit zwei richtigen Antworten. Befunde betreffen unübersetzte Distraktoren und Fachjargon in Begründungen (siehe Tabellen).

Die Zeilenangaben beziehen sich auf den Ausgangsstand `92cc5ce`. Kategorien: **Ü** fehlende Übersetzung, **V** Vorgriff, **E** schwache Erklärung (Floskel, Jargon, unklar, doppelt, Typografie), **A** verwirrende Übung, **S** Stolperstein für Deutschsprachige, **L** Lesbarkeit.

## Querschnittsbefunde

| Fundstelle | Problem | Warum ein Anfänger hängen bleibt | Korrektur |
|---|---|---|---|
| `spanisch/lesson-practice.js` (Regel der Vertiefungsseiten), `spanisch/app.js` (Seite 1, Tipp) | Kein Renderer für `**…**`, keine Tabellen in Regeltexten | Kernformen gehen im Fließtext unter | Sicherer Renderer: erst escapen, dann nur `**…**` → `<strong>`. Zeilen mit „ \| “ werden zu einer Tabelle, Zeilen mit „- “ zu einer Liste, „Achtung:“, „Merke:“ und „Typischer Fehler:“ zum vorhandenen Hinweis-Element `.lesson-tip`. Kein HTML in den Daten |
| `lesson-content.js`, 16 Stellen | Französische Anführungszeichen « » | Wirkt fehlerhaft | entfernt |
| `app.js` `GRAMMAR_GUIDES.g6` „Fragezeichen“ | Die einzige Erklärung zu ¿ ¡ ist in keiner Lektion verlinkt | Gleich der erste Satz zeigt ¿ | Erklärung in L1 Seite 1 |
| ganzer Kurs | Falsche Freunde fehlen völlig | constipado, embarazada, firma, carta sind typische Fallen | Hinweise in L8, L16, L18 |
| ganzer Kurs | Verben werden ab L1 konjugiert, die Präsensregel kommt erst in L19 (Kursstruktur) | Formen wie -amos, voy, vas tauchen früh auf | Frühe Formen in Begründungen übersetzt, ir-Formen als Tabelle in L11 |
| `app.js` `LESSON_WRITING_SUPPORT` | Schreibhilfen nur für L1–6, ab L7 kein „💡 Hilfe“ | Schreibaufgaben ab L7 ohne Wortbausteine | **offen** (siehe unten) |
| `shared/lesson-topic-info.js` (Spanisch-Einträge) | Kurzinfos ohne Übersetzung einiger Wörter (z. B. siga todo recto in L11) | wie oben | **nicht geändert**, weil `shared/` laut Auftrag tabu ist |

## Befunde je Lektion

### Lektion 1: Begrüßen & vorstellen

| Fundstelle | Kat. | Problem | Warum ein Anfänger hängen bleibt | Korrektur |
|---|---|---|---|---|
| Vertiefung S. 1 · `spanisch/lesson-content.js:10` | E | Erklärung besteht aus einem einzigen Satz mit Fachwort „Personalpronomen“, ohne Beispiel, welches Wort wegfällt (yo). | Ein Anfänger weiß nicht, was ein Personalpronomen auf Spanisch ist und warum „Soy de Alemania“ ohne „ich“ auskommt. | Regel zuerst in drei kurzen Sätzen: **soy** = ich bin, **yo** = ich fällt meist weg, Endung zeigt die Person; mit Beispiel. |
| Vertiefung S. 1 · `spanisch/lesson-content.js:10` | S | „soy“ wird bis hier nur als „ich komme aus“ übersetzt; dass es „ich bin“ (Verb ser) heißt, steht nirgends. | In S. 2 und im Check fällt plötzlich „ser“ und „Estoy“ als Alternative, ohne dass das Verb bekannt ist. | soy = ich bin (Verb **ser**) explizit genannt; Hinweis auf estar in Lektion 4. |
| Vertiefung S. 1 · `spanisch/lesson-content.js:10` | S | Die umgedrehten Satzzeichen ¿ und ¡ werden im Lektionsablauf nie erklärt (die Übersicht „Fragezeichen“ in app.js wird keiner Lektion zugeordnet). | Gleich die ersten Sätze (¡Hola!, ¿Cómo te llamas?) zeigen die Zeichen; Deutschsprachige halten sie für Tippfehler. | Satz zu ¿ … ? und ¡ … ! in die Erklärung der Lektion 1 aufgenommen. |
| Vertiefung S. 2, Aufgabe 2 · `spanisch/deepening-content.js:7` | Ü | Erklärung „Die Herkunft nennst du mit ser“: ser und die Alternative „Estoy“ sind unbekannt und unübersetzt. | Die Lösung ist ohne Vorwissen über ser/estar nicht begründbar. | Erklärung: „Soy = ich bin (ser). Estoy heißt auch „ich bin“, aber für Befinden und Ort – das kommt in Lektion 4.“ |
| Vertiefung S. 2, Aufgabe 5 · `spanisch/deepening-content.js:11` | Ü | Distraktoren habla/hablas ohne Bedeutung. | Man rät, statt die Endung zu lernen. | Erklärung nennt alle drei Formen mit Übersetzung. |
| Vertiefung S. 3 · `spanisch/deepening-content.js:12` | E | Regel mit Fachjargon „Verbform der 3. Person“; usted wird nicht übersetzt; ¿De dónde es? und ¿Cómo se llama? stehen ohne Übersetzung im Regeltext. | „3. Person“ verstehen viele nicht, und der Unterschied tú/usted ist der zentrale Stolperstein. | Gegenüberstellung tú \| usted als Tabelle mit Übersetzungen; „usted = Sie“, Verb wie bei „er/sie“. |
| Quiz, Frage 8 · `spanisch/data.js:124` | Ü | Distraktor „¿Cómo estás?“ wird nicht übersetzt. | Die Wendung ist noch unbekannt; ohne Erklärung bleibt unklar, warum sie falsch ist. | Erklärung ergänzt: ¿Cómo estás? = Wie geht es dir? |
| Check, Hörfrage 7 · `spanisch/check-content.js:13` | Ü | „inglés“ wurde nie eingeführt. | Die Hörfrage hängt genau an diesem Wort. | Erklärung: inglés = Englisch, español = Spanisch. |

### Lektion 2: Aussprache, Alphabet & Buchstabieren

| Fundstelle | Kat. | Problem | Warum ein Anfänger hängen bleibt | Korrektur |
|---|---|---|---|---|
| Vertiefung S. 1 · `spanisch/lesson-content.js:62` | E | Französische Anführungszeichen « » im deutschen Text (betrifft 16 Stellen in lesson-content.js). | Ungewohnte Typografie, wirkt wie ein Fehler. | Alle « » in deutschen Texten entfernt bzw. durch Fett ersetzt. |
| Vertiefung S. 3 · `spanisch/deepening-content.js:28` | L | Regel als Fließtext; tú/usted-Paar puede/puedes nicht hervorgehoben. | Wichtigste Form geht im Satz unter. | Fett für puede/puedes, Infinitiv als „Grundform“ erklärt. |

### Lektion 3: Zahlen, Telefon & Datum

| Fundstelle | Kat. | Problem | Warum ein Anfänger hängen bleibt | Korrektur |
|---|---|---|---|---|
| Vertiefung S. 1 · `spanisch/lesson-content.js:115` | E | Erklärung nur ein Satz mit « »; Monatsnamen werden nirgends vollständig aufgelistet. | Die Schreibaufgabe verlangt drei Daten „mit ausgeschriebenen Monaten“, der Check nutzt octubre, im Kurs stehen aber nur abril, mayo, junio. | Datumsregel mit Beispiel + alle zwölf Monate als kompakte Liste. |
| Vertiefung S. 2 · `spanisch/deepening-content.js:37` | V | „männliches Nomen“ vor jeder Genus-Erklärung (kommt erst in Lektion 9/21). | Der Lerner weiß nicht, dass años männlich ist. | Konkret: „vor años (männlich: el año) wird uno zu un“. |
| Check, Aufgabe 2 · `spanisch/check-content.js:36` | Ü | Distraktor „¿Qué día es hoy?“ unübersetzt. | Man kann nicht prüfen, warum er falsch ist. | Erklärung ergänzt. |

### Lektion 4: Ser, estar & hay

| Fundstelle | Kat. | Problem | Warum ein Anfänger hängen bleibt | Korrektur |
|---|---|---|---|---|
| Vertiefung S. 1 · `spanisch/lesson-content.js:168` | E | Die Kernregel ser/estar/hay steht in einem einzigen Satz mit Fachwort „Identität“, ohne Beispiele und ohne Gegenüberstellung. | ser/estar ist der größte Stolperstein für Deutschsprachige („sein“ = zwei Verben). | Regel in drei Bullets mit Fett (ser = wer/was, estar = wo/wie gerade, hay = es gibt) und „Typischer Fehler: Soy cansado“. |
| Aussprache · `spanisch/lesson-content.js:178` | E | „Grundregel“ wird nicht genannt. | Unklarer Verweis. | Grundregel ausgeschrieben (Vokal, n, s → vorletzte Silbe). |
| Vertiefung S. 2 · `spanisch/deepening-content.js:53` | L | Gegenüberstellung ser/estar als Fließtext. | Schwer zu überfliegen. | Zweispaltige Tabelle ser \| estar mit Übersetzungen. |
| Vertiefung S. 3 · `spanisch/deepening-content.js:60` | S | Verneinung mit no wird nicht als Regel genannt; „kein“ und „nicht“ sind im Spanischen beide no. | Deutschsprachige suchen ein Wort für „kein“. | Merke-Zeile: no vor das Verb – auch für „kein“. |
| Check, Aufgaben 1, 2, 7 · `spanisch/check-content.js:49` | Ü | enfermo, por aquí und ahora erscheinen ohne Übersetzung. | Neue Wörter beim ersten Vorkommen. | In den Erklärungen übersetzt. |

### Lektion 5: Familie & Besitz

| Fundstelle | Kat. | Problem | Warum ein Anfänger hängen bleibt | Korrektur |
|---|---|---|---|---|
| Vertiefung S. 1 · `spanisch/lesson-content.js:219` | E | Titel und Text mit Schulgrammatik-Wort „Possessivbegleiter“, « », Tipp „pluralischen Besitz“ (unnatürliches Deutsch). | Fachwort ohne Nutzen; Satz „richten sich nach dem Besitz“ ist mehrdeutig. | „Besitzwörter mi/mis“, Regel: mi vor einem Ding, mis vor mehreren; Genus-Faustregel -o/-a ergänzt. |
| Vertiefung S. 2 · `spanisch/deepening-content.js:69` | L | Konjugation von tener als Fließtext. | Formen lassen sich nicht überfliegen. | Tabelle Person \| tener \| Bedeutung. |
| Vertiefung S. 3 · `spanisch/deepening-content.js:76` | L | Fachwort „Possessivbegleiter“, keine Übersicht. | Drei Paare plus Bedeutung gehören in eine Tabelle. | Tabelle ein Ding \| mehrere \| Bedeutung. |
| Check, Aufgaben 1, 10 · `spanisch/check-content.js:63` | V | „Madre ist feminin: esta“ – Demonstrativ esta/este kommt erst in Lektion 9; simpático unübersetzt. | Begründung setzt Unbekanntes voraus. | „esta = diese/das hier (für eine Frau)“; simpático = nett. |

### Lektion 6: Tagesablauf & reflexive Verben

| Fundstelle | Kat. | Problem | Warum ein Anfänger hängen bleibt | Korrektur |
|---|---|---|---|---|
| Vertiefung S. 1 · `spanisch/lesson-content.js:314` | E | Der Tipp wiederholt wörtlich das Beispiel darüber (inkl. « »). | Kein Lerngewinn, wirkt wie ein Fehler. | Tipp ersetzt durch typischen Fehler: *Levanto a las siete* ohne me. |
| Vertiefung S. 2 · `spanisch/deepening-content.js:85` | L | Pronomen me/te/se/nos als Fließtext; Fachwort „konjugierten Verb“; wiederholt fast wörtlich S. 1. | Doppelte Erklärung, schwer überfliegbar. | Tabelle Person \| Pronomen \| Form; Regel in einem Satz. |
| Check, Hörfragen 6, 7; Aufgabe 11 · `spanisch/check-content.js:82` | Ü | voy al trabajo, por la tarde und die wir-Endung -amos (desayunamos) unerklärt (Präsens-Regel erst in L19). | Vorgriff ohne Hilfe. | In den Erklärungen übersetzt bzw. „-amos = wir“ genannt. |

### Lektion 7: Uhrzeit, Wochentage & Termine

| Fundstelle | Kat. | Problem | Warum ein Anfänger hängen bleibt | Korrektur |
|---|---|---|---|---|
| Vertiefung S. 1 · `spanisch/lesson-content.js:324` | E | „meint diesen/am Montag“ ist unklares Deutsch; « ». | Die Regel el/los ist zentral für Termine. | el lunes = am (diesem) Montag, los lunes = jeden Montag, fett. |
| Aussprache · `spanisch/lesson-content.js:334` | E | Holpriger Satz „Y media heißt und eine halbe Stunde“. | Missverständlich (halb vs. „und halb“). | „y media = und eine halbe (Stunde): 4:30 = halb fünf“. |
| Check, Hörfrage 7 · `spanisch/check-content.js:97` | Ü | „mejor“ unübersetzt. | Die Antwort hängt an mejor = lieber. | Erklärung ergänzt. |

### Lektion 8: Essen, Trinken & gustar

| Fundstelle | Kat. | Problem | Warum ein Anfänger hängen bleibt | Korrektur |
|---|---|---|---|---|
| Vertiefung S. 1 · `spanisch/lesson-content.js:376` | S | gustar wird nur über „grammatisches Subjekt“ erklärt; der naheliegende Vergleich mit „gefallen“ fehlt. | gustar ist ein Hauptstolperstein; „Subjekt“ hilft Anfängern nicht. | „Me gusta el café = wörtlich: Mir gefällt der Kaffee.“ → gusta/gustan richtet sich nach der Sache. |
| Vertiefung S. 2 · `spanisch/deepening-content.js:117` | E | Wiederholt S. 1 fast wörtlich; me, te, le, nos, les stehen ohne Bedeutung; „A mi hermana le gusta“ unerklärt. | Doppelt und trotzdem lückenhaft. | Tabelle Pronomen \| Bedeutung; Satz zu „a + Person + le“. |
| Vertiefung S. 3 · `spanisch/deepening-content.js:124` | Ü | ¿Qué desea? und ¿Algo más? im Regeltext ohne Übersetzung. | Erstes Vorkommen. | Übersetzt. |
| Quiz, Frage 9 · `spanisch/data.js:1255` | E | Fachjargon „grammatisch das Subjekt“. | Unnötig schwer. | „wörtlich: Mir gefällt der Kaffee“. |
| Aussprache · `spanisch/lesson-content.js:386` | Ü | gente ohne Übersetzung; falscher Freund carta (= Speisekarte/Brief) nicht hervorgehoben. | Erstes Vorkommen / typischer Fehler. | gente (Leute) ergänzt; Tipp zu carta/cuenta. |

### Lektion 9: Einkaufen & Preise

| Fundstelle | Kat. | Problem | Warum ein Anfänger hängen bleibt | Korrektur |
|---|---|---|---|---|
| Vertiefung S. 1 · `spanisch/lesson-content.js:470` | E | „Direktes Fragewort: cuánto trägt einen Akzent.“ – Fachbegriff ohne Erklärung; Absatz mit vier Gedanken und « ». | Unklar, was „direkt“ heißt. | „Fragewörter tragen einen Akzent: ¿cuánto?, ¿dónde?, ¿qué?“; Erklärung gekürzt. |
| Aussprache · `spanisch/lesson-content.js:439` | Ü | zapatos (Hörbeispiel) ohne Übersetzung. | Erstes Vorkommen. | In der Erklärung übersetzt. |

### Lektion 10: Wohnen & Wohnung

| Fundstelle | Kat. | Problem | Warum ein Anfänger hängen bleibt | Korrektur |
|---|---|---|---|---|
| Aussprache · `spanisch/lesson-content.js:490` | Ü | silla ohne Übersetzung, „deutschen Doppellauten“ unklar. | Unklarer Fachbegriff. | silla (Stuhl); „ohne ein deutsches ai/au daraus zu machen“. |
| Vertiefung S. 1 · `spanisch/lesson-content.js:480` | Ü | « », ¿Cuánto cuesta al mes? ohne Übersetzung. | Erstes Vorkommen. | Übersetzt, Fett. |

### Lektion 11: Stadt, Weg & Verkehr

| Fundstelle | Kat. | Problem | Warum ein Anfänger hängen bleibt | Korrektur |
|---|---|---|---|---|
| Vertiefung S. 3 · `spanisch/deepening-content.js:172` | V | ir wird seit Lektion 6 benutzt (voy, vas, vamos), die Formen werden aber nie gezeigt. | Formen wie vas/vamos tauchen in Aufgaben auf, ohne dass sie gelernt wurden. | Tabelle der ir-Formen ergänzt. |
| Vertiefung S. 1 · `spanisch/lesson-content.js:574` | E | Tipp wiederholt den letzten Satz der Erklärung wörtlich. | Doppelung. | Tipp ersetzt: usted-Form an der Endung erkennen (siga ↔ sigue). |
| Vertiefung S. 2 · `spanisch/deepening-content.js:165` | L | usted- und tú-Formen als Aufzählung im Fließtext. | Klassische Gegenüberstellung. | Tabelle usted \| tú \| Bedeutung; „el primer“ erklärt. |

### Lektion 12: Arbeit & Studium

| Fundstelle | Kat. | Problem | Warum ein Anfänger hängen bleibt | Korrektur |
|---|---|---|---|---|
| Vertiefung S. 1 · `spanisch/lesson-content.js:626` | E | Tipp doppelt die Erklärung und enthält unnatürliches Deutsch („nicht normalerweise“). | Doppelung, holprig. | Tipp: „Typischer Fehler: Soy una profesora“. |
| Vertiefung S. 3 · `spanisch/deepening-content.js:188` | L | Stammwechsel als Fließtext. | Formen schwer erkennbar. | Tabelle empezar \| terminar. |

### Lektion 13: Freizeit, Sport & Wochenende

| Fundstelle | Kat. | Problem | Warum ein Anfänger hängen bleibt | Korrektur |
|---|---|---|---|---|
| Vertiefung S. 1 · `spanisch/lesson-content.js:678` | E | Dieselbe Regel steht viermal (S. 1, Tipp, S. 2, Aufgabe). | Echte Doppelung. | Tipp ersetzt durch „voy a + Infinitiv = ich werde …“. |

### Lektion 14: Wetter & Kleidung

| Fundstelle | Kat. | Problem | Warum ein Anfänger hängen bleibt | Korrektur |
|---|---|---|---|---|
| Vertiefung S. 1 · `spanisch/lesson-content.js:688` | E | Langer Absatz mit vier Themen, die S. 2 und S. 3 noch einmal erklären. | Doppelte Erklärung, lange Seite. | S. 1 als kurze Übersicht in Bullets mit Fett. |
| Quiz, Frage 3 · `spanisch/data.js:2116` | V | Verlaufsform estar + -ando/-iendo ist nicht eingeführt. | Form bleibt rätselhaft. | „Verlaufsform: gerade jetzt; einfach geht auch llueve“. |
| Check, Aufgabe 5 · `spanisch/check-content.js:193` | V | Plural azul → azules (-es nach Konsonant) erst in Lektion 21. | Begründung fehlt. | Erklärung ergänzt. |
| Vertiefung S. 3, Aufgabe 4 · `spanisch/deepening-content.js:225` | A | Distraktor „sombrero de sol“ ist unnatürliches Spanisch; bañador/sombrero unübersetzt. | Falsches Spanisch als Option. | „sombrero“ (Hut), Erklärung übersetzt alle drei. |

### Lektion 15: Reisen, Urlaub & Hotel

| Fundstelle | Kat. | Problem | Warum ein Anfänger hängen bleibt | Korrektur |
|---|---|---|---|---|
| Aussprache · `spanisch/lesson-content.js:751` | E | Floskelhafter, vager Satz; Hörbeispiel „por dos noches“, im Kurs gilt „para“. | Unklar, was zu tun ist. | Konkrete Anweisung (para‿dos‿noches). |
| Check, Aufgabe 4 · `spanisch/check-content.js:206` | Ü | „la semana que viene“ unübersetzt. | Erstes Vorkommen. | Übersetzt. |

### Lektion 16: Körper, Gesundheit & Apotheke

| Fundstelle | Kat. | Problem | Warum ein Anfänger hängen bleibt | Korrektur |
|---|---|---|---|---|
| Vertiefung S. 1 · `spanisch/lesson-content.js:793` | S | doler wird nicht mit gustar verknüpft; S. 1 und S. 2 erklären dasselbe. | Der bekannte Mechanismus aus L8 hilft sofort. | „doler funktioniert wie gustar“, wörtlich „Mir tut der Kopf weh“. |
| Quiz, Frage 6 · `spanisch/data.js:2469` | E | „el agua nur wegen des betonten a-“ ist für Anfänger kryptisch. | Widerspruch el ↔ feminin bleibt unklar. | Ausformuliert. |
| Vertiefung S. 1 · `spanisch/lesson-content.js:835` | S | Falsche Freunde constipado und embarazada fehlen, obwohl Gesundheit das Thema ist. | Klassische Peinlichkeit beim Arzt. | Tipp „Achtung, falsche Freunde“. |

### Lektion 17: Telefon, Nachrichten & E-Mail

| Fundstelle | Kat. | Problem | Warum ein Anfänger hängen bleibt | Korrektur |
|---|---|---|---|---|
| Vertiefung S. 1 · `spanisch/lesson-content.js:845` | E | „Im Dialog bittet Ana …“ verweist auf einen Dialog, der erst in Schritt 4 kommt; « ». | Unklarer Verweis. | Ohne Verweis neu formuliert. |
| Hören & Quiz, Frage 4 · `spanisch/data.js:2595` | V | Vergangenheitsform he recibido ohne Hinweis. | Unbekannte Zeitform. | Als feste Wendung „ich habe … erhalten“ markiert. |
| Anwenden, Dialog · `spanisch/lesson-content.js:864` | Ü | „Hola, soy Ana“ heißt in S. 1 „hier ist Ana“, im Dialog „ich bin Ana“. | Inkonsequent. | Angeglichen. |
| Vertiefung S. 3 · `spanisch/deepening-content.js:268` | Ü | Querido/Querida ohne Übersetzung. | Erstes Vorkommen. | Übersetzt. |

### Lektion 18: Post, Bank & öffentliche Dienste

| Fundstelle | Kat. | Problem | Warum ein Anfänger hängen bleibt | Korrektur |
|---|---|---|---|---|
| Vertiefung S. 1 · `spanisch/lesson-content.js:897` | E | „Mit Necesito … brauchst du ein Nomen“ ist doppeldeutig; falscher Freund firma fehlt. | Holprig; firma ≠ Firma. | Neu formuliert, Achtung-Hinweis firma. |

### Lektion 19: Regelmäßige Verben im Präsens

| Fundstelle | Kat. | Problem | Warum ein Anfänger hängen bleibt | Korrektur |
|---|---|---|---|---|
| Vertiefung S. 2, S. 3 · `spanisch/deepening-content.js:293` | L | Konjugationen als Fließtext. | Kern der Lektion, nicht überfliegbar. | Tabellen mit fett markierten Endungen (habl**o**). |
| Aussprache · `spanisch/lesson-content.js:959` | E | „Akzent“ statt „Betonung“ (Akzent ist im Kurs das Zeichen ´). | Begriffsverwechslung. | „Betonung“. |

### Lektion 20: Wichtige unregelmäßige Verben

| Fundstelle | Kat. | Problem | Warum ein Anfänger hängen bleibt | Korrektur |
|---|---|---|---|---|
| Vertiefung S. 1 · `spanisch/lesson-content.js:1001` | E | Erklärung ein Satz. | Lektionsthema „unregelmäßige Verben“ ohne Überblick. | Kurzüberblick mit Fett: tengo, voy, hago, vengo; querer/poder + Infinitiv. |
| Anwenden, Dialog · `spanisch/lesson-content.js:1034` | S | „Sí, voy a las cinco“ = „ich komme“ – ir/venir-Perspektive unerklärt. | Deutsche sagen „ich komme“, Spanisch „voy“. | Merke-Zeile in S. 2. |
| Vertiefung S. 2 · `spanisch/deepening-content.js:309` | L | Formen von ir im Fließtext. | Nicht überfliegbar. | Tabelle. |

### Lektion 21: Artikel, Genus, Plural & Adjektive

| Fundstelle | Kat. | Problem | Warum ein Anfänger hängen bleibt | Korrektur |
|---|---|---|---|---|
| Vertiefung S. 1 · `spanisch/lesson-content.js:1055` | E | Längster Absatz des Kurses (5 Gedanken), wiederholt S. 2 und S. 3; Tipp doppelt S. 3. | Doppelte Erklärung. | Kurze Übersicht als Tabelle in S. 2, S. 1 gestrafft. |
| Aussprache · `spanisch/lesson-content.js:1065` | E | Jargon „grammatische Übereinstimmung“. | Unnötig. | „damit man hört, ob ein oder mehrere Dinge gemeint sind“. |

### Lektion 22: Fragewörter & Präpositionen

| Fundstelle | Kat. | Problem | Warum ein Anfänger hängen bleibt | Korrektur |
|---|---|---|---|---|
| Vertiefung S. 1 · `spanisch/lesson-content.js:1108` | E | Erklärt dónde/a dónde/de dónde, S. 2 wiederholt es wörtlich. | Doppelung. | S. 1 als Tabelle-freie Kurzfassung; S. 2 als Tabelle. |

### Lektion 23: DELE Schreiben: Formular & Anzeige

| Fundstelle | Kat. | Problem | Warum ein Anfänger hängen bleibt | Korrektur |
|---|---|---|---|---|
| Vertiefung S. 1 · `spanisch/lesson-content.js:1160` | E | „Y verbindet Informationen, pero einen Gegensatz.“ – y/pero ohne Übersetzung, verkürzt. | Unvollständiger Satz. | y = und, pero = aber, porque = weil, fett. |
| Check, Hörfrage 6 · `spanisch/check-content.js:320` | Ü | piso compartido (WG) unübersetzt. | Erstes Vorkommen. | Übersetzt. |

### Lektion 24: DELE A1 Strategie & Wiederholung

| Fundstelle | Kat. | Problem | Warum ein Anfänger hängen bleibt | Korrektur |
|---|---|---|---|---|
| Vertiefung S. 1 · `spanisch/lesson-content.js:1212` | E | Floskelhafter Einstieg, Prüfliste als Fließtext. | Schwer abzuhaken. | Prüfliste als kurze Bullets. |
| Check, Hörfrage 6 · `spanisch/check-content.js:334` | Ü | veo (ver) unübersetzt. | Erstes Vorkommen. | Übersetzt. |
