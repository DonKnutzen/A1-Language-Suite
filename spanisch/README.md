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

## Finale als Spielwelt

Schritt 4 jeder Lektion („Finale & Arcade“) nutzt dieselbe Spiel-Engine wie Français A1 (`shared/game-hard-mode.js`):

- Aufwärmspiel: 🔤 Buchstabier-Box (L2), 🔐 Zahlen-Tresor (L3), ⏰ Uhr-Stellen (L7), sonst 🃏 Vokabel-Memory
- 🧵 Fadenspiel mit sechs Paaren pro Runde – Paare und 💡-Erklärungen in `game-strings.js`
- 🚂 Wörter-Zug, 🪄 Zauber-Lücken (höchstens 4 Freitext-Lücken auf 2 Blättern)
- 🎧 Radio-Quiz: höchstens 3 Fragen pro Hörtext, 3× anhören, kein Freitext – Zahlen, Preise und Uhrzeiten werden über ein Nummernpad eingegeben
- Wer alle Spiele schafft, öffnet die Spielhalle (Millionen-Turm und Action-Spiele). Der bisherige Prüfungs-Test bleibt über „Bisherigen Abschlusstest öffnen“ erreichbar.

Tests: `node --test tests/spanish-game-finale.test.cjs`
