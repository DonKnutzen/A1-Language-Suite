# Vertiefung: eine Seite pro Thema (DE-A1)

Stand 2026-11-03, zweite Fassung. Vorbild ist die Vertiefung des Französischkurses.

Diese Fassung ersetzt zwei frühere Aufbauten:

- **2026-11-02:** eingeklappte `<details>`-Blöcke.
- **Erste Fassung vom 2026-11-03:** „Partie x sur y“-Unterseiten mit einem Kurztest „Vérifie“ nach jedem Block. Auf einer Seite standen bis zu vier grüne Testknöpfe, dazu viele kleine Kästen. Das wirkte unaufgeräumt.

## Aufbau einer Themenseite

1. Titel
2. Regel (2–3 Sätze)
3. Tabelle, wenn vorhanden
4. Beispiele: Zeilen ohne Kasten, ab 640 px zweispaltig
5. **„Bon à savoir“**: alle Hinweise des Themas (`lesson-foundations`) in einem ruhigen Streifen mit Akzentkante
6. Aussprache, wenn vorhanden
7. **„Mots utiles“**: die Übungswörter, direkt über der Übung
8. **Ein Übungsblock** „À toi de pratiquer“ mit einem Knopf

Für den Aufbau gilt:

- Nichts ist eingeklappt, und es gibt keine Unterseiten.
- Navigation wie im Französischkurs: oben die Themensegmente, unten „← Retour“ und „Suivant : … →“.
- Die frühere Referenzliste „Autres expressions“ entfällt. Sie enthielt nach dem Entfernen der Hörsätze nur noch Schreibhilfen, und die stehen in der Schreibaufgabe.

## Kurztests in der Übung

Die Fragen der früheren Kurztests (`@R`, `@H0` … und `@P` in `page-checks.js`) gehen in die eine Übung des Themas ein. Dazu kommen die bisherigen Abschlussfragen (`>`). Es geht keine Frage verloren.

- Eine Übung hat 8–12 Aufgaben (Ziel 12, siehe unten).
- Angefangene Übungen behalten ihre Aufgaben.
- Der Lernstand (`lessonGrammarPractice`) bleibt erhalten.

## Keine Wiederholung aus „Écouter & comprendre“

Unverändert gilt: `withoutListeningRepeats` in `study.js` entfernt Beispielsätze, die schon im Hörteil vorkamen. Eine Liste behält höchstens zwei davon, und das nur, wenn die Regel sonst ohne Beispiel dastünde.

## Umsetzung

- `deutsch/assessments.js`: `decorate` legt die Kurztestfragen in die Themenübung, `pageChecks` ist entfernt.
- `deutsch/study.js`: `compactPage` ordnet die Wortliste vor der Übung ein, entfernt die Hörwiederholungen und den Referenzblock und fasst die Hinweise unter „Bon à savoir“ zusammen. `splitPage`, `showPart` und `partReady` sind entfernt.
- `deutsch/lesson-flow.js`: Die Teil-Navigation ist entfernt, es gilt wieder die einfache Themennavigation.
- `deutsch/deepening.css`: Beispiele ohne Kasten, Zwei-Spalten-Raster, „Bon à savoir“-Streifen und kleine Überschrift für „Mots utiles“.

## Grenzwerte (festgehalten in `tests/deutsch-a1-page-load.test.cjs`)

Gemessen pro Seite, bis zum Übungsknopf:

| | Grenze |
|---|---|
| Wörter | **280** |
| Tabellen | 1 |
| Beispielzeilen | 8 |
| Aufgaben in der Übung | 8–12 |

Die meisten Seiten haben 60–180 Wörter. Am längsten sind Themen mit drei Hinweisen, etwa L15 T2 mit 270 Wörtern und L9 T2 mit 257.

## Kartenlayout (2026-11-29)

Jeder Block einer Themenseite ist jetzt eine eigene Karte mit demselben Titelstil (Akzentstrich + fette Überschrift + Trennlinie), wie im Französischkurs:

1. Regelkarte(n): in Lektion 1 die Unterthemen, sonst eine Karte „La règle“ (`compactPage` in `study.js`)
2. „Bon à savoir“: normale Karte statt Seitenstreifen, Hinweise nummeriert und durch Linien getrennt
3. Aussprache, „Mots utiles“ und „À toi de pratiquer“: gleiche Karte

## Seitenzahl und Übungsmenge (Audit 2026-11-29)

- **Lektion 4 und 5** hatten vier Themenseiten, davon zwei sehr kurze. Wie in Lektion 1 teilen sich zwei Themen jetzt eine Seite (`pageGroups` in `study.js`): L4 „L’heure et les jours“, L5 „Possessifs et verbe haben“. Jede Lektion hat damit höchstens drei Seiten. Eine zusammengelegte Seite steht an der Stelle ihres ersten Themas (`mergePages` in `lesson-flow.js`).
- **Übungsmenge:** Jeder Übungsblock zielt auf 12 Aufgaben (`PRACTICE_TARGET` in `assessments.js`). Die für die Seite geschriebenen Fragen (frühere Kurztests und Abschlussfragen) bleiben immer vollständig; die Auswahl aus dem allgemeinen Themenpool füllt bis 12 auf, mindestens eine Aufgabe. Nicht ausgewählte Pool-Aufgaben bleiben in der Wiederholung (`review-practice.js`) erhalten.
- Vorher fielen in Lektion 1 durch die Kappung auf 14 elf seitenspezifische Fragen weg; jetzt sind alle enthalten.


## Kursaudit „Zusammenfassen“ (2026-11-29, zweite Runde)

Ziel: Was sich wiederholt oder zusammengehört, steht einmal und an einer Stelle. Gemessen wurde jede Themenseite in Chromium bei 390 px Breite (Seitenhöhe in px bis zum Seitenende, Summe pro Lektion).

### Zusammengelegt

- **L1 Pronomen + sein:** Pronomentabelle und sein-Tabelle listeten dieselben sechs Personen. Jetzt eine Tabelle *Pronom | sein | français* (`joinPronounsWithSein` in `study.js`), Audio pro Form („er ist, sie ist, es ist“, „sie sind“). Der Kasten „sie ou Sie ?“ behält nur den Satz zur Großschreibung am Satzanfang; seine drei Beispielzeilen stehen jetzt als Tabellenzeilen. Kein „Forme de base“-Kasten mehr.
- **L1 Präsens:** Statt zwei Tabellen (wohnen/kommen/arbeiten und heißen/sprechen) mit zwei „Forme de base“-Kästen eine Tabelle *wohnen | arbeiten | sprechen* mit der Bedeutung unter dem Verb (`joinPresentTables`). kommen folgt genau wohnen und steht in der Regel; heißen weicht nur bei du heißt ab und steht als eine Zeile mit Audio unter der Tabelle. Eine vierte Verbspalte passt nicht auf 360–390 px.
- **Referenzseiten, die ein Thema derselben Lektion wiederholten** (`pageGroups` in `study.js`):
  - L8: „Articles à l’accusatif“ steht auf der Seite „Décrire un logement“ (hat einen Balkon / keinen Balkon).
  - L10: Die vollständige Präsenstabelle aus L1 entfällt; auf „Métier et horaires“ steht ein einzeiliger Rappel, die arbeiten-Formen bleiben in „Bon à savoir“.
  - L20: Die Akkusativtabelle aus L8 entfällt; „Choisir ses vêtements“ (brauchen + Akkusativ) hat einen einzeiligen Rappel.
  - L24: „Ordre des mots“ steht auf der Seite mit den Fragen. Jedes Beispiel steht einmal in der Tabelle, die Übersetzung darunter (vorher zusätzlich im Regeltext).
  - Diese vier Lektionen haben jetzt zwei statt drei Seiten. Alle Übungsfragen bleiben; die zusammengelegte Übung hat 12 Aufgaben (`pageTasks`: Bringen beide Themen zusammen schon 12 eigene Seitenfragen mit, kommt keine Poolfrage dazu).
- **L1 Wortlisten unter dem Hörquiz:** „Mots supplémentaires de cette leçon“ und „Liste de mots de la leçon“ waren zwei Klappen mit überlappenden Wörtern. Jetzt eine Klappe; die Quizwörter sind ihr letzter Block und stehen nicht doppelt (`listenWordLists` in `lesson-flow.js`).

### Doppelungen gekürzt

- **L5 Possessive:** „sie (elle)“ und „sie (ils / elles)“ hatten dieselben Formen in zwei Zeilen (die zweite überlappte auf dem Handy); jetzt eine Zeile „sie – elle · ils / elles“, Audio nur „sie“ (vorher wurde „(elle)“ mitgesprochen). Der Regeltext nennt nicht mehr die Formen der letzten Spalte. Der Hinweis „Le possesseur et le nom …“ wiederholte die Regel der Familienseite und entfällt. haben: Bedeutung im Kartentitel statt eigener Kasten.
- **L10:** Zwei Hinweise zeigten denselben Beispielsatz („Bitte informieren Sie meinen Kollegen.“); jetzt ein Hinweis.
- **L2:** Umlaut und Eszett werden im Ausspracheblock derselben Seite erklärt; der Satz im Regeltext entfällt.
- **Aussprache (alle Lektionen):** Die feste Zeile „Écoute chaque exemple, puis répète à voix haute.“ stand als eigener Absatz unter jeder Notiz. Sie entfällt, wenn die Notiz schon „répète“ sagt, sonst hängt sie am Erklärsatz (`deutsch/pronunciation.js`).

### Handy-Layout

Die Themenseite ist eine Karte mit Karten darin. Unter 560 px sind die verschachtelten Innenabstände, Zeilenabstände und Beispielzeilen etwas enger (`deepening.css`, Abschnitt „Phones“). Der Text bekommt mehr Breite und braucht weniger Zeilen. Es wird nichts ausgeblendet. Zeilenköpfe wie „négation“ passen jetzt auch bei 360 px in ihre Spalte.

Ein Nebenbefund wurde behoben: Auf zusammengelegten Seiten zählte eine Tabelle in der Nachbarkarte als „Stütze“, sodass einer Regelkarte alle Beispielsätze fehlten (L4 Uhrzeit, L8). Die Regel „höchstens zwei Hörsätze behalten, wenn sonst kein Beispiel bleibt“ gilt jetzt pro Karte.

### Messung (390 px, alle Themenseiten einer Lektion)

| Lektion | Seiten | Höhe in px | Änderung |
|---|---:|---:|---:|
| 1 | 3 → 3 | 7784 → 6210 | −20 % |
| 5 | 3 → 3 | 6305 → 5274 | −16 % |
| 8 | 3 → 2 | 4971 → 4001 | −20 % |
| 10 | 3 → 2 | 5991 → 4137 | −31 % |
| 20 | 3 → 2 | 5127 → 3841 | −25 % |
| 24 | 3 → 2 | 4534 → 3439 | −24 % |
| übrige 18 Lektionen | 37 → 37 | je −3 bis −9 % | |
| **Kurs** | **55 → 51** | **106 757 → 95 511** | **−11 %** |

L1 einzeln: Seite 2 (Pronomen + sein) 2865 → 2145 px, Seite 3 (Präsens) 2810 → 2090 px.

### Geprüft, nicht geändert

- Wiederholungen **zwischen** Lektionen, die ausdrücklich als Wiederholung angelegt sind (ins Kino L12 → ins Museum L21, lesen L11 → L21, Ihren Namen L18 → L2), bleiben: Sie sind kurz und verweisen auf die frühere Lektion.
- L1 Seite 1 (Se présenter / Poser des questions) und die übrigen Zwei-Seiten-Lektionen: zwei verschiedene Themen mit eigener Übung; eine weitere Zusammenlegung würde Übungsfragen kürzen.
- Kopfbereich der Lektion (Schritte, Themensegmente) und die Schritte „Compréhension orale“ und „Bilan“ wurden nicht verändert.
