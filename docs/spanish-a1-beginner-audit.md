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
| `app.js` `LESSON_WRITING_SUPPORT` | Schreibhilfen nur für L1–6, ab L7 kein „💡 Hilfe“ | Schreibaufgaben ab L7 ohne Wortbausteine | im Nachtrag ergänzt: Schreibhilfen für alle 24 Lektionen |
| `shared/lesson-topic-info.js` (Spanisch-Einträge) | Kurzinfos ohne Übersetzung einiger Wörter (z. B. siga todo recto in L11) | wie oben | im Nachtrag übersetzt (nur Spanisch-Einträge) |

## Befunde je Lektion

### Lektion 1: Begrüßen & vorstellen

| Fundstelle | Kat. | Problem | Warum ein Anfänger hängen bleibt | Korrektur |
|---|---|---|---|---|
| Vertiefung S. 1 · `spanisch/lesson-content.js:null` | E | Erklärung besteht aus einem einzigen Satz mit Fachwort „Personalpronomen“, ohne Beispiel, welches Wort wegfällt (yo). | Ein Anfänger weiß nicht, was ein Personalpronomen auf Spanisch ist und warum „Soy de Alemania“ ohne „ich“ auskommt. | Regel zuerst in drei kurzen Sätzen: **soy** = ich bin, **yo** = ich fällt meist weg, Endung zeigt die Person; mit Beispiel. |
| Vertiefung S. 1 · `spanisch/lesson-content.js:null` | S | „soy“ wird bis hier nur als „ich komme aus“ übersetzt; dass es „ich bin“ (Verb ser) heißt, steht nirgends. | In S. 2 und im Check fällt plötzlich „ser“ und „Estoy“ als Alternative, ohne dass das Verb bekannt ist. | soy = ich bin (Verb **ser**) explizit genannt; Hinweis auf estar in Lektion 4. |
| Vertiefung S. 1 · `spanisch/lesson-content.js:null` | S | Die umgedrehten Satzzeichen ¿ und ¡ werden im Lektionsablauf nie erklärt (die Übersicht „Fragezeichen“ in app.js wird keiner Lektion zugeordnet). | Gleich die ersten Sätze (¡Hola!, ¿Cómo te llamas?) zeigen die Zeichen; Deutschsprachige halten sie für Tippfehler. | Satz zu ¿ … ? und ¡ … ! in die Erklärung der Lektion 1 aufgenommen. |
| Vertiefung S. 2, Aufgabe 2 · `spanisch/deepening-content.js:7` | Ü | Erklärung „Die Herkunft nennst du mit ser“: ser und die Alternative „Estoy“ sind unbekannt und unübersetzt. | Die Lösung ist ohne Vorwissen über ser/estar nicht begründbar. | Erklärung: „Soy = ich bin (ser). Estoy heißt auch „ich bin“, aber für Befinden und Ort – das kommt in Lektion 4.“ |
| Vertiefung S. 2, Aufgabe 5 · `spanisch/deepening-content.js:11` | Ü | Distraktoren habla/hablas ohne Bedeutung. | Man rät, statt die Endung zu lernen. | Erklärung nennt alle drei Formen mit Übersetzung. |
| Vertiefung S. 3 · `spanisch/deepening-content.js:12` | E | Regel mit Fachjargon „Verbform der 3. Person“; usted wird nicht übersetzt; ¿De dónde es? und ¿Cómo se llama? stehen ohne Übersetzung im Regeltext. | „3. Person“ verstehen viele nicht, und der Unterschied tú/usted ist der zentrale Stolperstein. | Gegenüberstellung tú \| usted als Tabelle mit Übersetzungen; „usted = Sie“, Verb wie bei „er/sie“. |
| Quiz, Frage 8 · `spanisch/data.js:124` | Ü | Distraktor „¿Cómo estás?“ wird nicht übersetzt. | Die Wendung ist noch unbekannt; ohne Erklärung bleibt unklar, warum sie falsch ist. | Erklärung ergänzt: ¿Cómo estás? = Wie geht es dir? |
| Check, Hörfrage 7 · `spanisch/check-content.js:13` | Ü | „inglés“ wurde nie eingeführt. | Die Hörfrage hängt genau an diesem Wort. | Erklärung: inglés = Englisch, español = Spanisch. |

### Lektion 2: Aussprache, Alphabet & Buchstabieren

| Fundstelle | Kat. | Problem | Warum ein Anfänger hängen bleibt | Korrektur |
|---|---|---|---|---|
| Vertiefung S. 1 · `spanisch/lesson-content.js:null` | E | Französische Anführungszeichen « » im deutschen Text (betrifft 16 Stellen in lesson-content.js). | Ungewohnte Typografie, wirkt wie ein Fehler. | Alle « » in deutschen Texten entfernt bzw. durch Fett ersetzt. |
| Vertiefung S. 3 · `spanisch/deepening-content.js:28` | L | Regel als Fließtext; tú/usted-Paar puede/puedes nicht hervorgehoben. | Wichtigste Form geht im Satz unter. | Fett für puede/puedes, Infinitiv als „Grundform“ erklärt. |

### Lektion 3: Zahlen, Telefon & Datum

| Fundstelle | Kat. | Problem | Warum ein Anfänger hängen bleibt | Korrektur |
|---|---|---|---|---|
| Vertiefung S. 1 · `spanisch/lesson-content.js:null` | E | Erklärung nur ein Satz mit « »; Monatsnamen werden nirgends vollständig aufgelistet. | Die Schreibaufgabe verlangt drei Daten „mit ausgeschriebenen Monaten“, der Check nutzt octubre, im Kurs stehen aber nur abril, mayo, junio. | Datumsregel mit Beispiel + alle zwölf Monate als kompakte Liste. |
| Vertiefung S. 2 · `spanisch/deepening-content.js:null` | V | „männliches Nomen“ vor jeder Genus-Erklärung (kommt erst in Lektion 9/21). | Der Lerner weiß nicht, dass años männlich ist. | Konkret: „vor años (männlich: el año) wird uno zu un“. |
| Check, Aufgabe 2 · `spanisch/check-content.js:36` | Ü | Distraktor „¿Qué día es hoy?“ unübersetzt. | Man kann nicht prüfen, warum er falsch ist. | Erklärung ergänzt. |

### Lektion 4: Ser, estar & hay

| Fundstelle | Kat. | Problem | Warum ein Anfänger hängen bleibt | Korrektur |
|---|---|---|---|---|
| Vertiefung S. 1 · `spanisch/lesson-content.js:null` | E | Die Kernregel ser/estar/hay steht in einem einzigen Satz mit Fachwort „Identität“, ohne Beispiele und ohne Gegenüberstellung. | ser/estar ist der größte Stolperstein für Deutschsprachige („sein“ = zwei Verben). | Regel in drei Bullets mit Fett (ser = wer/was, estar = wo/wie gerade, hay = es gibt) und „Typischer Fehler: Soy cansado“. |
| Aussprache · `spanisch/lesson-content.js:null` | E | „Grundregel“ wird nicht genannt. | Unklarer Verweis. | Grundregel ausgeschrieben (Vokal, n, s → vorletzte Silbe). |
| Vertiefung S. 2 · `spanisch/deepening-content.js:53` | L | Gegenüberstellung ser/estar als Fließtext. | Schwer zu überfliegen. | Zweispaltige Tabelle ser \| estar mit Übersetzungen. |
| Vertiefung S. 3 · `spanisch/deepening-content.js:60` | S | Verneinung mit no wird nicht als Regel genannt; „kein“ und „nicht“ sind im Spanischen beide no. | Deutschsprachige suchen ein Wort für „kein“. | Merke-Zeile: no vor das Verb – auch für „kein“. |
| Check, Aufgaben 1, 2, 7 · `spanisch/check-content.js:49` | Ü | enfermo, por aquí und ahora erscheinen ohne Übersetzung. | Neue Wörter beim ersten Vorkommen. | In den Erklärungen übersetzt. |

### Lektion 5: Familie & Besitz

| Fundstelle | Kat. | Problem | Warum ein Anfänger hängen bleibt | Korrektur |
|---|---|---|---|---|
| Vertiefung S. 1 · `spanisch/lesson-content.js:null` | E | Titel und Text mit Schulgrammatik-Wort „Possessivbegleiter“, « », Tipp „pluralischen Besitz“ (unnatürliches Deutsch). | Fachwort ohne Nutzen; Satz „richten sich nach dem Besitz“ ist mehrdeutig. | „Besitzwörter mi/mis“, Regel: mi vor einem Ding, mis vor mehreren; Genus-Faustregel -o/-a ergänzt. |
| Vertiefung S. 2 · `spanisch/deepening-content.js:69` | L | Konjugation von tener als Fließtext. | Formen lassen sich nicht überfliegen. | Tabelle Person \| tener \| Bedeutung. |
| Vertiefung S. 3 · `spanisch/deepening-content.js:76` | L | Fachwort „Possessivbegleiter“, keine Übersicht. | Drei Paare plus Bedeutung gehören in eine Tabelle. | Tabelle ein Ding \| mehrere \| Bedeutung. |
| Check, Aufgaben 1, 10 · `spanisch/check-content.js:63` | V | „Madre ist feminin: esta“ – Demonstrativ esta/este kommt erst in Lektion 9; simpático unübersetzt. | Begründung setzt Unbekanntes voraus. | „esta = diese/das hier (für eine Frau)“; simpático = nett. |

### Lektion 6: Tagesablauf & reflexive Verben

| Fundstelle | Kat. | Problem | Warum ein Anfänger hängen bleibt | Korrektur |
|---|---|---|---|---|
| Vertiefung S. 1 · `spanisch/lesson-content.js:null` | E | Der Tipp wiederholt wörtlich das Beispiel darüber (inkl. « »). | Kein Lerngewinn, wirkt wie ein Fehler. | Tipp ersetzt durch typischen Fehler: *Levanto a las siete* ohne me. |
| Vertiefung S. 2 · `spanisch/deepening-content.js:85` | L | Pronomen me/te/se/nos als Fließtext; Fachwort „konjugierten Verb“; wiederholt fast wörtlich S. 1. | Doppelte Erklärung, schwer überfliegbar. | Tabelle Person \| Pronomen \| Form; Regel in einem Satz. |
| Check, Hörfragen 6, 7; Aufgabe 11 · `spanisch/check-content.js:82` | Ü | voy al trabajo, por la tarde und die wir-Endung -amos (desayunamos) unerklärt (Präsens-Regel erst in L19). | Vorgriff ohne Hilfe. | In den Erklärungen übersetzt bzw. „-amos = wir“ genannt. |

### Lektion 7: Uhrzeit, Wochentage & Termine

| Fundstelle | Kat. | Problem | Warum ein Anfänger hängen bleibt | Korrektur |
|---|---|---|---|---|
| Vertiefung S. 1 · `spanisch/lesson-content.js:null` | E | „meint diesen/am Montag“ ist unklares Deutsch; « ». | Die Regel el/los ist zentral für Termine. | el lunes = am (diesem) Montag, los lunes = jeden Montag, fett. |
| Aussprache · `spanisch/lesson-content.js:null` | E | Holpriger Satz „Y media heißt und eine halbe Stunde“. | Missverständlich (halb vs. „und halb“). | „y media = und eine halbe (Stunde): 4:30 = halb fünf“. |
| Check, Hörfrage 7 · `spanisch/check-content.js:97` | Ü | „mejor“ unübersetzt. | Die Antwort hängt an mejor = lieber. | Erklärung ergänzt. |

### Lektion 8: Essen, Trinken & gustar

| Fundstelle | Kat. | Problem | Warum ein Anfänger hängen bleibt | Korrektur |
|---|---|---|---|---|
| Vertiefung S. 1 · `spanisch/lesson-content.js:null` | S | gustar wird nur über „grammatisches Subjekt“ erklärt; der naheliegende Vergleich mit „gefallen“ fehlt. | gustar ist ein Hauptstolperstein; „Subjekt“ hilft Anfängern nicht. | „Me gusta el café = wörtlich: Mir gefällt der Kaffee.“ → gusta/gustan richtet sich nach der Sache. |
| Vertiefung S. 2 · `spanisch/deepening-content.js:117` | E | Wiederholt S. 1 fast wörtlich; me, te, le, nos, les stehen ohne Bedeutung; „A mi hermana le gusta“ unerklärt. | Doppelt und trotzdem lückenhaft. | Tabelle Pronomen \| Bedeutung; Satz zu „a + Person + le“. |
| Vertiefung S. 3 · `spanisch/deepening-content.js:124` | Ü | ¿Qué desea? und ¿Algo más? im Regeltext ohne Übersetzung. | Erstes Vorkommen. | Übersetzt. |
| Quiz, Frage 9 · `spanisch/data.js:null` | E | Fachjargon „grammatisch das Subjekt“. | Unnötig schwer. | „wörtlich: Mir gefällt der Kaffee“. |
| Aussprache · `spanisch/lesson-content.js:null` | Ü | gente ohne Übersetzung; falscher Freund carta (= Speisekarte/Brief) nicht hervorgehoben. | Erstes Vorkommen / typischer Fehler. | gente (Leute) ergänzt; Tipp zu carta/cuenta. |

### Lektion 9: Einkaufen & Preise

| Fundstelle | Kat. | Problem | Warum ein Anfänger hängen bleibt | Korrektur |
|---|---|---|---|---|
| Vertiefung S. 1 · `spanisch/lesson-content.js:null` | E | „Direktes Fragewort: cuánto trägt einen Akzent.“ – Fachbegriff ohne Erklärung; Absatz mit vier Gedanken und « ». | Unklar, was „direkt“ heißt. | „Fragewörter tragen einen Akzent: ¿cuánto?, ¿dónde?, ¿qué?“; Erklärung gekürzt. |
| Aussprache · `spanisch/lesson-content.js:439` | Ü | zapatos (Hörbeispiel) ohne Übersetzung. | Erstes Vorkommen. | In der Erklärung übersetzt. |

### Lektion 10: Wohnen & Wohnung

| Fundstelle | Kat. | Problem | Warum ein Anfänger hängen bleibt | Korrektur |
|---|---|---|---|---|
| Aussprache · `spanisch/lesson-content.js:null` | Ü | silla ohne Übersetzung, „deutschen Doppellauten“ unklar. | Unklarer Fachbegriff. | silla (Stuhl); „ohne ein deutsches ai/au daraus zu machen“. |
| Vertiefung S. 1 · `spanisch/lesson-content.js:null` | Ü | « », ¿Cuánto cuesta al mes? ohne Übersetzung. | Erstes Vorkommen. | Übersetzt, Fett. |

### Lektion 11: Stadt, Weg & Verkehr

| Fundstelle | Kat. | Problem | Warum ein Anfänger hängen bleibt | Korrektur |
|---|---|---|---|---|
| Vertiefung S. 3 · `spanisch/deepening-content.js:172` | V | ir wird seit Lektion 6 benutzt (voy, vas, vamos), die Formen werden aber nie gezeigt. | Formen wie vas/vamos tauchen in Aufgaben auf, ohne dass sie gelernt wurden. | Tabelle der ir-Formen ergänzt. |
| Vertiefung S. 1 · `spanisch/lesson-content.js:null` | E | Tipp wiederholt den letzten Satz der Erklärung wörtlich. | Doppelung. | Tipp ersetzt: usted-Form an der Endung erkennen (siga ↔ sigue). |
| Vertiefung S. 2 · `spanisch/deepening-content.js:165` | L | usted- und tú-Formen als Aufzählung im Fließtext. | Klassische Gegenüberstellung. | Tabelle usted \| tú \| Bedeutung; „el primer“ erklärt. |

### Lektion 12: Arbeit & Studium

| Fundstelle | Kat. | Problem | Warum ein Anfänger hängen bleibt | Korrektur |
|---|---|---|---|---|
| Vertiefung S. 1 · `spanisch/lesson-content.js:null` | E | Tipp doppelt die Erklärung und enthält unnatürliches Deutsch („nicht normalerweise“). | Doppelung, holprig. | Tipp: „Typischer Fehler: Soy una profesora“. |
| Vertiefung S. 3 · `spanisch/deepening-content.js:188` | L | Stammwechsel als Fließtext. | Formen schwer erkennbar. | Tabelle empezar \| terminar. |

### Lektion 13: Freizeit, Sport & Wochenende

| Fundstelle | Kat. | Problem | Warum ein Anfänger hängen bleibt | Korrektur |
|---|---|---|---|---|
| Vertiefung S. 1 · `spanisch/lesson-content.js:null` | E | Dieselbe Regel steht viermal (S. 1, Tipp, S. 2, Aufgabe). | Echte Doppelung. | Tipp ersetzt durch „voy a + Infinitiv = ich werde …“. |

### Lektion 14: Wetter & Kleidung

| Fundstelle | Kat. | Problem | Warum ein Anfänger hängen bleibt | Korrektur |
|---|---|---|---|---|
| Vertiefung S. 1 · `spanisch/lesson-content.js:null` | E | Langer Absatz mit vier Themen, die S. 2 und S. 3 noch einmal erklären. | Doppelte Erklärung, lange Seite. | S. 1 als kurze Übersicht in Bullets mit Fett. |
| Quiz, Frage 3 · `spanisch/data.js:2116` | V | Verlaufsform estar + -ando/-iendo ist nicht eingeführt. | Form bleibt rätselhaft. | „Verlaufsform: gerade jetzt; einfach geht auch llueve“. |
| Check, Aufgabe 5 · `spanisch/check-content.js:193` | V | Plural azul → azules (-es nach Konsonant) erst in Lektion 21. | Begründung fehlt. | Erklärung ergänzt. |
| Vertiefung S. 3, Aufgabe 4 · `spanisch/deepening-content.js:null` | A | Distraktor „sombrero de sol“ ist unnatürliches Spanisch; bañador/sombrero unübersetzt. | Falsches Spanisch als Option. | „sombrero“ (Hut), Erklärung übersetzt alle drei. |

### Lektion 15: Reisen, Urlaub & Hotel

| Fundstelle | Kat. | Problem | Warum ein Anfänger hängen bleibt | Korrektur |
|---|---|---|---|---|
| Aussprache · `spanisch/lesson-content.js:null` | E | Floskelhafter, vager Satz; Hörbeispiel „por dos noches“, im Kurs gilt „para“. | Unklar, was zu tun ist. | Konkrete Anweisung (para‿dos‿noches). |
| Check, Aufgabe 4 · `spanisch/check-content.js:206` | Ü | „la semana que viene“ unübersetzt. | Erstes Vorkommen. | Übersetzt. |

### Lektion 16: Körper, Gesundheit & Apotheke

| Fundstelle | Kat. | Problem | Warum ein Anfänger hängen bleibt | Korrektur |
|---|---|---|---|---|
| Vertiefung S. 1 · `spanisch/lesson-content.js:null` | S | doler wird nicht mit gustar verknüpft; S. 1 und S. 2 erklären dasselbe. | Der bekannte Mechanismus aus L8 hilft sofort. | „doler funktioniert wie gustar“, wörtlich „Mir tut der Kopf weh“. |
| Quiz, Frage 6 · `spanisch/data.js:null` | E | „el agua nur wegen des betonten a-“ ist für Anfänger kryptisch. | Widerspruch el ↔ feminin bleibt unklar. | Ausformuliert. |
| Vertiefung S. 1 · `spanisch/lesson-content.js:null` | S | Falsche Freunde constipado und embarazada fehlen, obwohl Gesundheit das Thema ist. | Klassische Peinlichkeit beim Arzt. | Tipp „Achtung, falsche Freunde“. |

### Lektion 17: Telefon, Nachrichten & E-Mail

| Fundstelle | Kat. | Problem | Warum ein Anfänger hängen bleibt | Korrektur |
|---|---|---|---|---|
| Vertiefung S. 1 · `spanisch/lesson-content.js:null` | E | „Im Dialog bittet Ana …“ verweist auf einen Dialog, der erst in Schritt 4 kommt; « ». | Unklarer Verweis. | Ohne Verweis neu formuliert. |
| Hören & Quiz, Frage 4 · `spanisch/data.js:2595` | V | Vergangenheitsform he recibido ohne Hinweis. | Unbekannte Zeitform. | Als feste Wendung „ich habe … erhalten“ markiert. |
| Anwenden, Dialog · `spanisch/lesson-content.js:null` | Ü | „Hola, soy Ana“ heißt in S. 1 „hier ist Ana“, im Dialog „ich bin Ana“. | Inkonsequent. | Angeglichen. |
| Vertiefung S. 3 · `spanisch/deepening-content.js:268` | Ü | Querido/Querida ohne Übersetzung. | Erstes Vorkommen. | Übersetzt. |

### Lektion 18: Post, Bank & öffentliche Dienste

| Fundstelle | Kat. | Problem | Warum ein Anfänger hängen bleibt | Korrektur |
|---|---|---|---|---|
| Vertiefung S. 1 · `spanisch/lesson-content.js:null` | E | „Mit Necesito … brauchst du ein Nomen“ ist doppeldeutig; falscher Freund firma fehlt. | Holprig; firma ≠ Firma. | Neu formuliert, Achtung-Hinweis firma. |

### Lektion 19: Regelmäßige Verben im Präsens

| Fundstelle | Kat. | Problem | Warum ein Anfänger hängen bleibt | Korrektur |
|---|---|---|---|---|
| Vertiefung S. 2, S. 3 · `spanisch/deepening-content.js:293` | L | Konjugationen als Fließtext. | Kern der Lektion, nicht überfliegbar. | Tabellen mit fett markierten Endungen (habl**o**). |
| Aussprache · `spanisch/lesson-content.js:null` | E | „Akzent“ statt „Betonung“ (Akzent ist im Kurs das Zeichen ´). | Begriffsverwechslung. | „Betonung“. |

### Lektion 20: Wichtige unregelmäßige Verben

| Fundstelle | Kat. | Problem | Warum ein Anfänger hängen bleibt | Korrektur |
|---|---|---|---|---|
| Vertiefung S. 1 · `spanisch/lesson-content.js:null` | E | Erklärung ein Satz. | Lektionsthema „unregelmäßige Verben“ ohne Überblick. | Kurzüberblick mit Fett: tengo, voy, hago, vengo; querer/poder + Infinitiv. |
| Anwenden, Dialog · `spanisch/lesson-content.js:1034` | S | „Sí, voy a las cinco“ = „ich komme“ – ir/venir-Perspektive unerklärt. | Deutsche sagen „ich komme“, Spanisch „voy“. | Merke-Zeile in S. 2. |
| Vertiefung S. 2 · `spanisch/deepening-content.js:309` | L | Formen von ir im Fließtext. | Nicht überfliegbar. | Tabelle. |

### Lektion 21: Artikel, Genus, Plural & Adjektive

| Fundstelle | Kat. | Problem | Warum ein Anfänger hängen bleibt | Korrektur |
|---|---|---|---|---|
| Vertiefung S. 1 · `spanisch/lesson-content.js:null` | E | Längster Absatz des Kurses (5 Gedanken), wiederholt S. 2 und S. 3; Tipp doppelt S. 3. | Doppelte Erklärung. | Kurze Übersicht als Tabelle in S. 2, S. 1 gestrafft. |
| Aussprache · `spanisch/lesson-content.js:null` | E | Jargon „grammatische Übereinstimmung“. | Unnötig. | „damit man hört, ob ein oder mehrere Dinge gemeint sind“. |

### Lektion 22: Fragewörter & Präpositionen

| Fundstelle | Kat. | Problem | Warum ein Anfänger hängen bleibt | Korrektur |
|---|---|---|---|---|
| Vertiefung S. 1 · `spanisch/lesson-content.js:null` | E | Erklärt dónde/a dónde/de dónde, S. 2 wiederholt es wörtlich. | Doppelung. | S. 1 als Tabelle-freie Kurzfassung; S. 2 als Tabelle. |

### Lektion 23: DELE Schreiben: Formular & Anzeige

| Fundstelle | Kat. | Problem | Warum ein Anfänger hängen bleibt | Korrektur |
|---|---|---|---|---|
| Vertiefung S. 1 · `spanisch/lesson-content.js:1160` | E | „Y verbindet Informationen, pero einen Gegensatz.“ – y/pero ohne Übersetzung, verkürzt. | Unvollständiger Satz. | y = und, pero = aber, porque = weil, fett. |
| Check, Hörfrage 6 · `spanisch/check-content.js:320` | Ü | piso compartido (WG) unübersetzt. | Erstes Vorkommen. | Übersetzt. |

### Lektion 24: DELE A1 Strategie & Wiederholung

| Fundstelle | Kat. | Problem | Warum ein Anfänger hängen bleibt | Korrektur |
|---|---|---|---|---|
| Vertiefung S. 1 · `spanisch/lesson-content.js:null` | E | Floskelhafter Einstieg, Prüfliste als Fließtext. | Schwer abzuhaken. | Prüfliste als kurze Bullets. |
| Check, Hörfrage 6 · `spanisch/check-content.js:334` | Ü | veo (ver) unübersetzt. | Erstes Vorkommen. | Übersetzt. |

## Ergebnis der Überarbeitung

Alle 69 Befunde aus den Tabellen oben sind umgesetzt. Jede Lektion hat einen eigenen Commit (L4 und L19 haben je einen kleinen Nachtrag). Dazu kommen ein Commit für den Renderer und einer für den Test.

### Renderer (`57fd458`)

* `spanisch/lesson-practice.js`: Neue Funktionen `inline` und `rich`. Sie escapen zuerst und wandeln danach nur `**…**` in `<strong>` um. In den Regeln der Vertiefungsseiten werden außerdem Zeilen mit „ | “ zu einer Tabelle (`.grammar-table`, wie in den Grammatikübersichten), Zeilen mit „- “ zu einer Liste und Zeilen mit „Achtung:“, „Merke:“ oder „Typischer Fehler:“ zum vorhandenen Hinweis-Element `.lesson-tip`. Die Daten enthalten kein HTML.
* `spanisch/app.js`: Seite 1 und der Tipp („Merke dir:“) laufen über `richEsc` (gleiche Regel).
* `spanisch/styles.css`: Nur Abstände, Fettfarbe und eine Tabellenbreite für 390 px. Es gibt kein neues Design.
* **Wo `**` bewusst nicht benutzt wird:** Quizbegründungen (`data.js`), Lernziele, Ausspracheerklärungen und Situationstexte im Check. Diese Texte rendern gemeinsame Dateien in `shared/` mit eigenem Escape, die laut Auftrag tabu sind. Dort steht deshalb Klartext ohne Sternchen.

### Je Lektion

| Lektion | Commit | Wichtigste Änderungen |
|---|---|---|
| 1 | `3100210` | Seite 1: Me llamo / Soy de / Vivo en übersetzt, soy = ich bin (ser), ¿ … ? und ¡ … ! erklärt. Tabellen: Vorstellungsmuster, tú/usted. |
| 2 | `e3e5e48` | « » entfernt. Tipp zum stummen h. Hinweis ge/jota. puede/puedes und Grundform (Infinitiv). |
| 3 | `821b130` | Datum mit allen zwölf Monaten. Alter mit tener (wörtlich „ich habe … Jahre“). Zahlenbildung als Tabelle. un vor años begründet. |
| 4 | `dc1a47c`, `2148890` | ser/estar/hay auf Seite 1 erklärt. Tabelle ser ↔ estar. Typischer Fehler *Soy cansado*. Verneinung mit no. Betonungsregel ausgeschrieben. |
| 5 | `33a9f41` | Titel „Besitzwörter“ statt „Possessivbegleiter“. Tabellen für tener und mi/tu/su. Faustregel -o/-a. esta es, simpático übersetzt. |
| 6 | `f9e4238` | Reflexive Verben über das deutsche „sich“ erklärt. Pronomen-Tabelle. Tipp: typischer Fehler ohne me. |
| 7 | `3372d8b` | Uhrzeitregel (es la una / son las / a las) auf Seite 1. Tabelle Viertel/halb. Stolperstein „halb fünf = las cuatro y media“. |
| 8 | `6c2cfb8` | gustar über „gefallen“ erklärt (auch in Quizfrage 9 ohne „Subjekt“). me/te/le/nos/les als Tabelle. ¿Qué desea? und ¿Algo más? übersetzt. Falscher Freund carta. |
| 9 | `07d0d32` | Preisfrage übersetzt. este/esta/estos/estas als Tabelle. Akzent der Fragewörter. |
| 10 | `dd241f8` | hay/estar/ser als Fragetabelle. al mes übersetzt. ll konkret beschrieben. Quiz-Begründung ohne „Subjekt“. |
| 11 | `0b933a4` | usted/tú-Aufforderungen und ir als Tabellen. primer erklärt. Merkregel -ar → -e. Perdone übersetzt. |
| 12 | `059e8ab` | Typischer Fehler *Soy una profesora*. empezar/terminar als Tabelle. |
| 13 | `ea25565` | jugar/hacer/ir als Tabelle. Tipp zu ir a + Grundform. Aussprache ue/ie konkret. |
| 14 | `f7359b0` | Wetter-Muster als Tabelle mit Jahreszeiten. tengo frío ↔ hace frío. azules begründet. Verlaufsform in der Quizfrage erklärt. Distraktor „sombrero de sol“ → „sombrero“ (natürlicheres Spanisch, Aufgabe bleibt). |
| 15 | `d687d7b` | Reservierung übersetzt. salir/llegar als Tabelle. -ción ist weiblich. la semana que viene übersetzt. |
| 16 | `4ae66b4` | doler funktioniert wie gustar. duele/duelen als Tabelle. Falsche Freunde constipado und embarazada. agua/mucha klar formuliert. |
| 17 | `e60c96f` | Seite 1 ohne Verweis auf den späteren Dialog. Pronomenstellung als Tabelle. Querido/Querida, Un abrazo übersetzt. he recibido als feste Wendung. Dialog „hier ist Ana“. |
| 18 | `c5e517c` | necesito/quiero als Tabelle. abrir/cerrar. Falscher Freund firma. |
| 19 | `30017ce`, `3ea6811` | -ar und -er/-ir als Tabellen mit fetten Endungen (habl**o**). vosotros im Tipp. „Betonung“ statt „Akzent“. |
| 20 | `8c66532` | Seite 1 von einem Satz auf eine echte Erklärung erweitert. Tabellen tener/ir/hacer/venir und querer/poder. Hinweis *¡Voy!* = Ich komme! |
| 21 | `d9c0d73` | Seite 1 gekürzt (vorher höchste Seite). Artikel und Adjektivformen als Tabellen. Tipp -dad/-ción statt Wiederholung von Seite 3. |
| 22 | `3278c84` | Seite 1 gekürzt. wo/wohin/woher als Tabelle. Fragewörter als Liste. por qué ↔ porque. |
| 23 | `37e2069` | y/pero/porque übersetzt und als Tabelle. Wortstellung nach porque. Falscher Freund dirección. piso compartido übersetzt. |
| 24 | `1683e8c` | Seite 1 als Prüfliste. Prüfungsanweisungen und Frage→Antwort als Tabellen. veo übersetzt. |

### Entfernte Dopplungen (mit Begründung)

Kein Lernziel und keine Übung wurde gestrichen. Die Zahl der Aufgaben ist gleich geblieben: 10 Quizfragen, 2 × 5 Vertiefungsaufgaben und 12 Check-Aufgaben je Lektion. Ersetzt habe ich nur Tipps, die Seite 2 oder 3 wörtlich wiederholten:

* **L6** Tipp „« Me levanto a las siete » = …“ wiederholte das erste Beispiel. Er ist jetzt der typische Fehler ohne me.
* **L11** Tipp „a + el wird al“ stand fast gleich auf Seite 1 und Seite 3. Er ist jetzt eine Merkregel für die höfliche Aufforderung.
* **L13** Tipp „Nach me gusta steht der Infinitiv“ stand auch auf Seite 2. Er ist jetzt der Tipp zu ir a + Grundform.
* **L21** Tipp zu Adjektiven auf -e wiederholte Seite 3. Er ist jetzt die Regel -dad/-ción = weiblich.
* **L7** Seite 1 wiederholte nur die el lunes/los lunes-Regel von Seite 3. Sie erklärt jetzt zuerst die Uhrzeit, das Hauptthema der Lektion.

### Messung vorher → nachher (Playwright, alle 72 Vertiefungsseiten)

| Wert | vorher | nachher |
|---|---:|---:|
| Wörter je Seite, Mittel | 65 | 88 |
| Wörter je Seite, Maximum | 95 | 120 |
| höchste Seite bei 390 px | 722 px (L21 S. 1) | 784 px (L8 S. 2) |
| höchste Seite bei 1280 px | 535 px | 710 px |
| sichtbare `**` | – | 0 |
| horizontaler Überlauf (390 px / 1280 px) | 0 / 0 | 0 / 0 |
| JavaScript-Fehler | 0 | 0 |

Die Seiten sind etwas länger, weil Tabellen mehr Platz brauchen und fehlende Übersetzungen ergänzt wurden. Sie liegen weiter deutlich unter Deutsch A1 (etwa 280 Wörter). Die höchste Seite passt bei 390 px in knapp eine Bildschirmhöhe plus Beispiele.

**Screenshots** (vorher/nachher, je 390 px und 1280 px) liegen in `docs/assets/spanish-a1-audit/`:

* L4 Seite 1: `before-L4S1-390.png` → `after-L4S1-390.png` (ser/estar/hay mit Fett statt eines einzelnen Satzes)
* L8 Seite 1: `before-L8S1-390.png` → `after-L8S1-390.png` (gustar über „gefallen“)
* L19 Seite 2: `before-L19S2-390.png` → `after-L19S2-390.png` (Konjugationstabelle mit fetten Endungen statt Fließtext)

### Tests

* `node --test tests/spanish-a1-quality.test.cjs`: 11 von 11 bestanden. Neu ist der Test „Spanish explanation markup renders bold safely and no raw ** stays visible“. Er prüft `inline`/`rich` direkt (auch, dass `<script>` escaped bleibt) und rendert alle Grammatikseiten aller 24 Lektionen. Kein `**` darf sichtbar bleiben, und jede Lektion muss mindestens 3 Hervorhebungen haben (`HIGHLIGHT_MIN=3`).
* `node --test tests/explanation-fidelity.test.cjs` (Spanisch-Teile): bestanden.
* `npm test`: 801 Tests, 774 bestanden, 27 fehlgeschlagen. Vorher waren es 800 Tests mit 28 Fehlschlägen. **Kein neuer Fehlschlag.** Behoben ist „Spanish lessons require the lesson check before completion and offline cache covers the new files“: Die Version von `profile.js` im Service Worker passte nicht zu `index.html`. Die übrigen 27 Fehlschläge betreffen andere Kurse (Deutsch, Französisch, Griechisch usw.) und bestanden schon im Ausgangsstand nicht.
* `node spanisch/check-content.js` ist nicht sinnvoll ausführbar. Die Datei ist ein Datenmodul für den Browser (`window.ES_A1_CHECK_CONTENT`) und bricht unter Node mit `window is not defined` ab. Ihre Inhalte prüfen der Qualitätstest und der Playwright-Durchgang.
* Cache-Versionen: alle Spanisch-Dateien in `index.html` und `service-worker.js` auf `?v=es-beginner-278`, Cache `spanisch-a1-es-beginner-278`.
* Unverändert: Lektions-, Seiten- und Aufgabenschlüssel, IDs, Aufgabenzahlen und `spanischA1DeleState_v1`. Keine Datei in `shared/` und keine anderen Kurse geändert (nur `tests/` und `docs/`).

## Nachtrag: offene Punkte umgesetzt

Nach dem ersten Merge habe ich die zuvor offenen Punkte ebenfalls umgesetzt.

| Punkt | Umsetzung |
|---|---|
| Schreibhilfen ab L7 fehlten | `LESSON_WRITING_SUPPORT` in `spanisch/app.js` hat jetzt Einträge für alle 24 Lektionen. Jeder Eintrag hat eine kurze Anleitung, 3–5 Bausteine mit deutscher Übersetzung und einen Mustertext, der zur Schreibaufgabe in Schritt 4 passt. L3 hat einen dritten Baustein (Tengo … años). Screenshot: `docs/assets/spanish-a1-audit/after-L10-writing-390.png`. |
| `shared/lesson-topic-info.js` ohne Übersetzungen | Nur die Spanisch-Einträge übersetzt (L2, L3, L7, L9, L11, L14, L23), z. B. siga todo recto (gehen Sie geradeaus). Die Einträge anderer Kurse sind unverändert. |
| Kein Fett in Quiz und Aussprache | `shared/exercise-engine.js` (Rückmeldung zur Quizfrage) und `shared/pronunciation.js` (Ausspracheerklärung) escapen weiterhin zuerst und wandeln danach nur `**…**` in `<strong>` um. Kein anderer Kurs hat `**` in `data.js` oder `lesson-content.js`. Für andere Kurse ändert sich die Anzeige also nicht. Alle 24 Ausspracheerklärungen heben jetzt den geübten Laut hervor (**ll**, **rr**, **G vor e oder i** usw.). Dabei habe ich L15 (doppelter Satz) und L12 („Infinitiv“ → „Grundform“) neu formuliert und fehlende Übersetzungen ergänzt (hola, hermano, chaqueta, quince …). |
| Satzaufteilung bei fettem Satzanfang | `shared/lesson-guide.js` erkennt jetzt auch `**Wort` als Satzanfang. Auf Seite 1 bekommt so jeder Satz einen eigenen Punkt (z. B. L4: „Ser sagt …“, „Estar sagt …“). Für Texte ohne `**`, also alle anderen Kurse, bleibt die Aufteilung gleich. |
| Präsens erst in L19 | Die Lektionsreihenfolge bleibt, denn eine Umstellung würde Schlüssel und Fortschritt brechen. Stattdessen sind die vorhandenen Grammatikübersichten jetzt früher verlinkt: „Endungen im Präsens“ in L6 (bisher L1, L12, L19), „tener – Präsens“ in L3, „ir – Präsens“ in L11 und die bisher nirgends verlinkte Übersicht „Fragezeichen“ in L1. |
| « » in `data.js` Zeile 7233 | Durch „…“ ersetzt. Zeile 5866 ist eine spanische Musterantwort; dort sind « » korrekt und bleiben. |

**Cache:** Alle Spanisch-Dateien laufen jetzt auf `?v=es-beginner-279`, die von Spanisch genutzten geänderten `shared/`-Dateien auf `?v=es-bold-279`. Der Cache heißt `spanisch-a1-es-beginner-279`. Die anderen Kurse laden die `shared/`-Dateien mit ihren bisherigen Versionsangaben. Weil ihr Service Worker zuerst das Netz fragt, bekommen sie die neue Fassung trotzdem.

**Tests nach dem Nachtrag:**

* `node --test tests/spanish-a1-quality.test.cjs`: 12 von 12 bestanden. Ein neuer Test prüft drei Dinge: Schreibhilfen für L1–24 mit übersetzten Bausteinen, Fett ohne HTML-Lücke in der Ausspracheerklärung und in der Quiz-Rückmeldung, und dass ein fett beginnender Satz einen eigenen Punkt bekommt.
* `npm test`: 808 Tests, 784 bestanden, 24 fehlgeschlagen. Das sind dieselben 24 Fehlschläge wie auf `main` vor dem Nachtrag; sie betreffen andere Kurse. **Kein neuer Fehlschlag**, auch nicht in den Kursen, die die geänderten `shared/`-Dateien laden.
* Playwright bei 390 px: In allen 24 Lektionen ist die Schreibhilfe vorhanden. Die Ausspracheerklärung zeigt Fett ohne sichtbare `**`. Es gibt keinen Überlauf und keine JavaScript-Fehler. Die 72 Vertiefungsseiten sind unverändert (höchste 784 px, keine `**`).

## Nachtrag 2: Finale & Arcade statt „Sprechen & Schreiben“

Schritt 4 jeder Lektion hieß bisher „Sprechen & Schreiben“. Das war noch der alte Aufbau. Die anderen Kurse haben an dieser Stelle schon länger **Finale & Arcade**. Spanisch hat jetzt denselben Aufbau.

| Teil | Umsetzung |
|---|---|
| Schritt 4 | Heißt jetzt **Finale & Arcade**. Intern heißt der Schritt weiter `apply`, damit gespeicherte Fortschritte weiter funktionieren. Er zeigt den Zugang zum Finale und den Button „🎮 Arcade dieser Lektion“. |
| Freischaltung | Finale und Arcade öffnen sich ab **80 % im Lektions-Check**. Vorher zeigt der Schritt ein Schloss mit Hinweis (`finale-L2-locked-390.png`). |
| Finale (`spanisch/hard-mode.js`, `hard-mode-content.js`) | Für **jede der 24 Lektionen** gibt es eigene Aufgaben: <br>• ein Lückentext mit 6–10 Lücken und deutschen Hinweisen <br>• zwei Hörtexte (Dialog und Nachricht), dazu je 3 Fragen auf Deutsch, vorgelesen mit spanischer Browserstimme, je Text dreimal abspielbar <br>• eine eigene kurze Nachricht mit 4 Inhaltspunkten und einem spanischen Mustertext <br>Die Aufgaben nutzen nur Wörter und Formen bis zur jeweiligen Lektion. Beispiel: L1 verwendet „y“ statt „e inglés“, weil y → e erst in L24 kommt. |
| Bewertung | Bestanden ist das Finale mit: <br>• mindestens 80 % im Lückentext <br>• mindestens 80 % im Hörverstehen <br>• der Mindestwortzahl (A1: 12–30 Wörter) <br>• mindestens 8/10 Punkten in der Selbstbewertung, kein Kriterium mit 0 <br>Die Noten gehen von A+ bis D. A+ zeigt ein goldenes Abzeichen, sonst gibt es ein Abzeichen in den Farben Spaniens (`finale-L7-result-390.png`). **Akzente zählen** (está ≠ esta). Eine Leiste mit á é í ó ú ñ ü ¿ ¡ erleichtert das Tippen auf deutschen Tastaturen. |
| Arcade (`es-arcade.js`, `es-arcade-engine.js`, `es-quiz-show.js`) | 💎 Millionen-Turm (12 Fragen, 3 Antworten, Joker) und vier Actionspiele: Wurf-Arena, Ballon-Jagd, Wort-Fänger, Blitz-Sortierer. Die Inhalte kommen nur aus der jeweiligen Lektion: Lückensätze der Vertiefung, Situationen aus dem Lektions-Check, Kernphrasen und Beispielpaare. Die Rekorde stehen in `lessonWork[id].arcade`. Die Oberfläche ist komplett deutsch. |
| Lektionsabschluss | Für den Abschluss zählen jetzt **Übungen (ab 70 %) und Lektions-Check (ab 80 %)**. Das Finale ist ein Bonus mit Note, wie in den anderen Kursen. Die Lektionsliste zeigt statt „Praxis 0/2“ die Finale-Note. |
| Gemeinsame Datei | Die Änderungen in `shared/lesson-flow.js` greifen nur, wenn ein Kurs ein Finale-Modul anmeldet (`practice.finale`). Das tut nur Spanisch. Für die anderen fünf Kurse bleibt der Ablauf gleich. |
| Unverändert | Lektions-, Seiten- und Aufgabenschlüssel, Aufgabenanzahlen und `spanischA1DeleState_v1`. Die freien Bereiche „Schreiben“ und „Sprechen“ im Übungsmenü bleiben. Die Schreibhilfen aus Nachtrag 1 werden im Lektionsablauf nicht mehr angezeigt, bleiben aber in `app.js`. |

**Cache:** Alle Spanisch-Dateien und `shared/lesson-flow.js` laufen auf `?v=es-finale-280`. Die neuen Dateien sind im Service Worker vorgeladen.

**Tests:**

* `node --test tests/spanish-a1-quality.test.cjs`: 13 von 13 bestanden. Zwei Tests prüften die alte Bezeichnung von Schritt 4; sie prüfen jetzt die neue. Ein neuer Test prüft drei Dinge: <br>• die Inhalte aller 24 Finale-Aufgaben <br>• das Laden vor `app.js` <br>• den gesperrten Zustand, die strenge Akzentprüfung und den Fragenpool des Turms
* `npm test`: 809 Tests, 785 bestanden. Es gibt dieselben **24 alten Fehlschläge** in anderen Kursen und keinen neuen.
* Playwright bei 390 px: <br>• Ein komplettes Finale in L7 mit richtigen Antworten ergibt 100 %, „bestanden“ und die Note A+. <br>• Alle fünf Arcade-Spiele starten mit spanischen Inhalten. <br>• Es gibt keine JavaScript-Fehler.

Screenshots: `finale-L1-step4-390.png`, `finale-L1-cloze-390.png`, `finale-L1-arcade-390.png`, `finale-L1-tower-390.png`, `finale-L2-locked-390.png` und `finale-L7-result-390.png` in `docs/assets/spanish-a1-audit/`.

**Nicht geprüft:** Die Hörtexte laufen über die Sprachausgabe des Browsers. Wie natürlich die Stimmen klingen, hängt vom Gerät ab. Aufgenommene Audiodateien wie im Französischkurs gibt es für Spanisch nicht. Die Actionspiele habe ich gestartet und die Inhalte geprüft, aber nicht bis zum Ende durchgespielt.

## Weiterhin nicht geprüft

* **Audio:** Ob die Sprachausgabe jedes Wort richtig betont, habe ich nicht beurteilt.
* **Muttersprachler:** Alle spanischen Sätze, auch die neuen Mustertexte der Schreibhilfen, habe ich selbst geprüft. Gegengelesen hat sie keine zweite Person.
* **Außerhalb der 24 Lektionen:** Prüfungsmodus, Lese- und Hörtexte, Anmeldung und Cloud-Synchronisierung habe ich nicht durchgearbeitet.
* **Andere Browser:** Getestet habe ich nur mit Chromium.
* **Quizbegründungen:** Sie können jetzt Fett zeigen. Die 240 Begründungen selbst habe ich nicht nachträglich mit Hervorhebungen versehen, weil sie kurz sind und den Kontrast bereits im Text nennen.
