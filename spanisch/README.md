> Archivhinweis: Diese Datei beschreibt einen früheren Zwischenstand. Aktuell ist README.md im Hauptverzeichnis.

# Español A1 - neues Modul

Neu hinzugefuegt: `spanisch/` (Deutsch -> Spanisch, DELE A1).

## Umfang

- 24 Lektionen, je 10 Quizfragen
- 192 Kernphrasen mit spanischer Sprachausgabe
- 8 Grammatiksets mit je 10 Fragen
- 57 Hoeraufgaben in 4 DELE-nahen Aufgabentypen
- 57 Leseaufgaben in 4 DELE-nahen Aufgabentypen
- 10 Formulartrainings
- 15 Schreibaufgaben (30-40 Woerter)
- 30 persoenliche Sprechfragen
- 60 Sprechkarten
- 18 Rollenspiel-/Alltagssituationen
- DELE-A1-Pruefungssimulation mit offizieller Aufgabenanzahl und Zeitstruktur
- Audio, Mikrofonaufnahme, Fortschritt, Profil-Sync und Bestenliste

## Technische Kennungen

- Kurs-ID: `spanisch-a1`
- Cloud-Kurscode: `es`
- State-Key: `spanischA1DeleState_v1`
- Audio: `es-ES`
- Bestenlisten-Flagge: 🇪🇸

Die bestehende `shared/profile.js` wurde fuer `es` erweitert und die Startseite enthaelt jetzt die dritte Kurskarte.

## Funktionsstand (Angleichung an Français A1)

| Funktion | Dateien |
|---|---|
| Lektionsschritte Hören & Verstehen → Vertiefung → Hörverstehen → Lektions-Check → Sprechen & Schreiben | `shared/lesson-flow.js`, `lesson-practice.js`, `comprehension-content.js` |
| Zurückblättern, Antwort-Audio (nie deutsche Antworten mit spanischer Stimme), 💡-Erklärungen | `shared/exercise-review.js`, `answer-audio.js`, `shared/explain-es.js` |
| Fehlersammlung, tägliche Wiederholung | `review-practice.js`, `shared/daily-review.js`, `shared/review-audio.js` |
| Modultests (4 × 6 Lektionen) | `mastery-specs.js`, `mastery.js` |
| Vokabeltrainer mit Fehlerstapeln | `vocabulary.js`, `shared/vocabulary-trainer.js` |
| Gelerntes auf einen Blick, Schreibprüfung DELE A1 | `recap-content.js`, `shared/recap-sheet.js`, `shared/writing-exam.js` |
| Abkürzungen, Fortschritt je Bereich, Audio-Guide | `shared/lesson-shortcuts.js`, `shared/practice-progress.js`, `shared/lesson-audio-guide.js` |
| Finale & Arcade, Millionen-Turm | `hard-mode-content.js`, `hard-mode.js`, `shared/game-hard-mode.js`, `../francais/hard-mode-arcade.js`, `shared/quiz-show.js` |
| Lern-Baum, Schriftgröße, Fehler melden, Rollenstimmen | `shared/learning-oak.js`, `shared/text-size.js`, `shared/bug-reports.js`, `shared/dialogue-voices.js` |

Neue State-Felder (mit Defaults, bestehender Fortschritt bleibt erhalten): `reviewPractice`, `moduleTests`,
`vocabularyTrainer`, `writingExam`, `practiceDone`, `lessonWork[id].comprehension`, `lessonWork[id].hardMode`.

Neue Inhalte verwenden nur Spanisch aus der jeweiligen oder einer früheren Lektion; das prüfen die Tests
`tests/spanish-a1-*.test.cjs` (Hilfsdateien `tests/spanish-a1-vocab.cjs`, `tests/spanish-a1-page.cjs`).
Nach Änderungen an `index.html`: `node tools/bump-spanisch.cjs` gleicht Cache-Name und `ASSETS` im Service Worker an.
