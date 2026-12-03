# Kursaudit-Prompt: Englisch A1 + B1

Führe einen Kursaudit für die gerade überarbeiteten **Englischkurse** durch:

| Kurs | Verzeichnis | Erklärsprache | Lernende Person |
|---|---|---|---|
| Englisch A1 | `anglais/` | **Französisch** | frankophon, kann null Englisch |
| Englisch B1 | `englisch/` | **Deutsch** | deutschsprachig, hat A2 |
| Englisch B1 | `anglais-b1/` | **Französisch** | frankophon, hat A2 |

Prüfe, ob die Kurse die Qualität von **Deutsch A1** (`deutsch/`) erreichen. Deutsch A1 ist der Maßstab für Erklärungen, Übersetzungen, Seitenlänge und Hervorhebungen. Lies dazu `docs/german-a1-deepening-audit.md` und vergleiche ein paar Lektionen aus `deutsch/deepening-content.js`. Lies auch `anglais/LEHRPLAN-A1.md`, `englisch/LEHRPLAN-B1.md`, `anglais-b1/LEHRPLAN-B1.md` und die vorhandenen `audit-report.md`.

**Wichtig:** Bestimme über die jeweilige `index.html`, welche Dateien wirklich geladen werden. `englisch/` enthält noch alte A1-Dateien (`content*.js`, `vocabulary.js` …), die die B1-Seite nicht lädt. Prüfe nur, was der Lernende tatsächlich sieht.

## Rolle: Prüfe mit den Augen der echten Zielperson

Arbeite jeden Kurs von Lektion 1 bis 24 in der Reihenfolge der App durch. Kenne nur, was der Kurs dir bis zu dieser Stelle beigebracht hat (bei B1: plus solides A2). Frag dich an jeder Stelle:

> „Verstehe ich das jetzt, ohne nachzuschlagen? Wo bleibe ich hängen?“

- **A1 (`anglais/`):** Du bist **echter Anfänger** und liest die Erklärungen **auf Französisch**. Jedes englische Wort braucht beim ersten Vorkommen eine französische Übersetzung.
- **B1 (`englisch/`, `anglais-b1/`):** Du kannst A2. Bekannte Grundwörter brauchen keine Übersetzung, aber **neuer B1-Wortschatz, Redewendungen, Phrasal Verbs und Kollokationen** brauchen sie beim ersten Vorkommen. Sie stehen auf Deutsch bzw. Französisch.

Starte die Apps am besten mit Playwright und klicke dich durch, auch auf Handybreite (390 px).

## Teil 1: Wo bleibt man hängen?

Notiere jedes Problem mit Kurs, Lektion, Seite, Datei und Zeile:

1. **Fehlende Übersetzungen.** Das gilt für Erklärungen, Beispielsätze, Vertiefungen, Tabellen, Quizfragen und Antwortoptionen, Hör- und Lesetexte, Arcade/Quiz-Show, Schreibhilfen und Prüfungsteile.
2. **Falsche Erklärsprache.** Deutsche Reste in `anglais/` oder `anglais-b1/` und französische Reste in `englisch/` (Kopierfehler zwischen den Kursen). Das gilt auch für UI-Texte, Feedback und Erklärungen zu Antworten.
3. **Vorgriffe.** Grammatik oder Wortschatz wird verwendet, bevor er eingeführt ist. Bei A1 zum Beispiel Past Simple, Present Perfect oder *going to* zu früh. Bei B1: Stoff über B1 (C1-Wortschatz, seltene Zeiten).
4. **Schlechte oder KI-typische Erklärungen.** Achte besonders auf:
   - Floskeln ohne Inhalt („Il est important de noter que…“, „Dies ist ein zentraler Aspekt…“, „In English, there are many ways to…“).
   - Unnötigen Fachjargon (*auxiliaire modal*, *Partizip Perfekt*), wenn er nicht erklärt wird.
   - Schwammige, falsche oder widersprüchliche Regeln und Beispiele, die nicht zur Regel passen.
   - Unklare Verweise und doppelte Erklärungen in anderen Worten.
   - Unnatürliches Englisch, Deutsch oder Französisch, BE/AE gemischt ohne Hinweis, und Tippfehler.
5. **Verwirrende Übungen.** Mehrere Antworten sind richtig, die Lösung ist falsch, Distraktoren sind zu offensichtlich oder themenfremd (prüfe `b1-quiz-distractors.js`), Aufgaben sind ohne Übersetzung nicht lösbar, oder die Erklärung zur Antwort fehlt oder ist falsch.
6. **Typische Stolpersteine** der jeweiligen Muttersprache. Werden sie gezielt erklärt?
   - Deutsch: *since/for* vs. „seit“, *become* ≠ „bekommen“, *will* ≠ „will“, Present Perfect vs. Perfekt, Wortstellung.
   - Französisch: *since/for* vs. „depuis“, *actually* ≠ „actuellement“, *library* ≠ „librairie“, *-ing*-Formen, *do/does*-Fragen, keine Adjektivendungen.
7. **Konsistenz zwischen `englisch/` und `anglais-b1/`.** Beide B1-Kurse haben denselben Aufbau. Was in dem einen korrigiert ist, aber im anderen noch fehlt, ist ein Befund.

## Teil 2: Lesbarkeit erhöhen

Ziel: Eine Seite lässt sich **schnell überfliegen**, und das Wichtige **springt sofort ins Auge**.

- **Fett** (im Stil von Deutsch A1, `**…**`) sind die Kernregel, die neue Form, das Signalwort und Endungen (z. B. work**s**, play**ed**, **have** + Partizip). Fett ist nicht ganze Sätze und nicht mehr als 2–4 Stellen pro Absatz.
- Prüfe, ob die Renderer der drei Kurse `**…**` schon sicher in `<strong>` umwandeln. Falls nicht, ergänze es (escapen, dann nur `**` → `<strong>`) und schreibe kein rohes HTML in die Daten.
- **Kurze Sätze**, ein Gedanke pro Satz. Lange Absätze werden zu 2–3 kurzen Absätzen oder einer kurzen Liste.
- **Regel zuerst, dann Beispiel** mit Übersetzung.
- Zeitformen, Gegenüberstellungen (*since/for*, *will/going to*, Past Simple vs. Present Perfect) und Signalwörter gehören in **Tabellen oder Zweierlisten**, nicht in Fließtext.
- „Achtung“, „Merke“ und „Typischer Fehler“ hebst du sichtbar ab, wenn der Kurs dafür schon ein Element hat. Erfinde kein neues Design.
- Seitenlast: Auf dem Handy darf eine Seite nicht endlos scrollen. Orientiere dich an Deutsch A1 (etwa 280 Wörter pro Erklärungsseite).

## Vorgehen und Regeln

1. **Erst inventarisieren, dann ändern.** Lege **pro Kurs einen Bericht** an:
   - `docs/anglais-a1-beginner-audit.md`
   - `docs/englisch-b1-learner-audit.md`
   - `docs/anglais-b1-learner-audit.md`

   Jeder Bericht enthält eine Tabelle pro Lektion: *Fundstelle | Problem | Warum man hängen bleibt | Korrektur*. Gib am Anfang eine Zusammenfassung: Anzahl der Befunde je Kategorie und die Einschätzung im Vergleich zu Deutsch A1.
2. **Dann korrigieren**, mit **einem Commit pro Kurs und Lektion** (z. B. „Anglais A1 L7 : do/does traduit, règle raccourcie“ oder „Englisch B1 L12: since/for als Tabelle, Phrasal Verbs übersetzt“). Reihenfolge: zuerst `anglais/` (Anfänger, größtes Risiko), dann `englisch/`, dann `anglais-b1/`. Inhaltliche Korrekturen am einen B1-Kurs überträgst du in der passenden Sprache auf den anderen.
3. **Nichts kaputt machen.** Lektions-, Seiten- und Übungsschlüssel, IDs, Aufgabenanzahlen sowie Fortschritts- und Speicherkennungen (`englischB1State_v1` usw.) bleiben gleich. Ändere keine Dateien in `shared/` und keine anderen Kurse.
4. **Inhalt bleibt erhalten.** Du kürzt keine Lernziele und streichst keine Übungen. Du präzisierst, übersetzt, strukturierst und hebst hervor. Wenn du doch etwas entfernst (echte Dopplung), begründe es im Bericht.
5. Erhöhe die Cache-Versionen (`?v=…` in `index.html` und `service-worker.js`) der geänderten Dateien.
6. Führe `npm run test:anglais`, `npm run test:english` und `npm run test:anglais-b1` aus, danach `npm test`. Ergänze Tests, die prüfen:
   - Hervorhebungen werden gerendert, und kein rohes `**` bleibt sichtbar.
   - In `anglais/` und `anglais-b1/` stehen keine deutschen Erklärsätze und in `englisch/` keine französischen.
7. Mach am Ende pro Kurs Stichproben-Screenshots (Desktop und Handy) von 2–3 überarbeiteten Seiten zum Vorher/Nachher-Vergleich.
8. Liste in jedem Bericht **ehrlich auf, was nicht geprüft wurde** oder offen bleibt.
