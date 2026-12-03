# Anglais B1 (`anglais-b1/`): Prüfung mit den Augen frankophoner Lernender mit A2

Stand: 3. Dezember 2026. Ausgangscommit: `92cc5ce`. Erklärsprache Französisch. Aufbau und Aufgaben sind identisch mit `englisch/`; siehe auch `docs/englisch-b1-learner-audit.md`.

## Geprüfter Umfang

Geladene Dateien laut `anglais-b1/index.html`: `b1-*.js`, `grammar.js`, `lesson-flow.js`, `mastery.js`, `hard-mode.js`, `review-practice.js`, `guided-audio.js`, `app.js`.

- Alle 48 Regeltexte mit Beispielen wurden in App-Reihenfolge gelesen. Die Übungen wurden strukturell mit `englisch/` abgeglichen (gleiche Sätze, französische Kontexte).
- jsdom-Crawler über alle 24 Lektionen und alle Bereiche (Lektionsschritte, Übung mit Feedback, Lektionstest, Hard Mode, Arcade-Menü und Spiele, Quiz-Turm, Prüfungspakete). Jeder sichtbare Satz wurde auf deutsche Erklärsätze und rohes Markup geprüft. Ergebnis: **0 sichtbare Treffer**.
- Datenebene: 23 deutsche Zeichenketten in `b1-arcade-engine.js` (`QUESTIONS`, `SORTS`, Spielnamen). Das ist der Rückfallinhalt der Französischkurs-Lektion 1. Für alle 24 Lektionen wurde nachgewiesen, dass er nie verwendet wird. Spielnamen und -beschreibungen werden über die französische Spalte bzw. `FR_UI` angezeigt; das Menü ist im Crawl vollständig französisch.
- Playwright bei 390 px: kein Überlauf, im Schnitt 87 Wörter pro Regelseite (höchstens 148).

## Zusammenfassung

| Kategorie | Befunde | korrigiert |
|---|---:|---:|
| 1. Fehlende Übersetzungen (B1-Wortschatz, Kollokationen, Phrasal Verbs; unvollständige Beispielübersetzung) | 12 | 12 |
| 2. Falsche Erklärsprache | 0 sichtbar (1 unsichtbarer Rückfallinhalt) | – |
| 3. Vorgriffe über B1 | 0 | – |
| 4. Widersprüchliche oder unklare Erklärungen | 4 | 4 |
| 5. Verwirrende Übungen / Antworterklärung | 1 | 1 |
| 6. Stolpersteine für Frankophone ohne Warnung | 4 | 4 |
| 7. Konsistenz zu `englisch/` | 2 | 2 |

**Einschätzung im Vergleich zu Deutsch A1:** Der französische B1-Kurs war vor der Prüfung inhaltlich etwas weiter als der deutsche. Er warnte schon vor „depuis“, „éventuellement“, „j’ai travaillé“ und Pronominalverben und verglich Zeitformen mit dem Französischen (imparfait, plus-que-parfait, « si + imparfait »). Die Lücken waren dieselben wie im deutschen Kurs: nicht übersetzte B1-Ausdrücke, allgemeines Feedback nach der Antwort und dazu eine Beispielübersetzung, die der eigenen Regel widersprach. Nach der Überarbeitung entspricht der Kurs in Kürze, Hervorhebung und Übersetzungsdichte dem Maßstab.

## Befunde pro Lektion

Dateien: L1–6 `b1-course.js`, L7–12 `b1-course-2.js`, L13–18 `b1-course-3.js`, L19–24 `b1-course-4.js`.

| Lektion | Fundstelle | Problem | Warum man hängen bleibt | Korrektur |
|---|---|---|---|---|
| alle | `b1-runtime.js`, `task()` | Erklärung nach der Antwort = immer erster Regelsatz | Keine Begründung für die konkrete Form | Passende Regelzeile (329 von 480 Aufgaben); Joker-Tipp unverändert, damit er nichts verrät |
| 1 | t0 | *currently* = actuellement eingeführt, Faux ami *actually* nicht erwähnt; Wortstellung fehlt | ~~I like very much coffee~~, *actually* = « actuellement » | Attention-Zeile und Ordre-des-mots-Zeile mit Fehlform |
| 2 | t0 | „j’ai travaillé se traduit souvent par le past simple“ ohne Beispiel; „participe“ ohne Hinweis | ~~I have worked yesterday~~ | Konkretes Beispiel mit Fehlform; « participe (3e forme) » |
| 2 | t1 | „depuis“ erwähnt, aber ohne Fehlform; Beispiel „I clicked send a moment ago“ nicht übersetzt | ~~I work here since 2020~~ | Eigene Attention-Zeile mit Fehlform; Übersetzung vervollständigt |
| 5 | t1 | *spend money on, pay for, save up for* unübersetzt | – | Übersetzt |
| 7 | t1 | *when, as soon as, until, as long as* unübersetzt | – | (quand, dès que, jusqu’à ce que, tant que) |
| 8 | t0 | „made of = matière visible“ unklar | Regel nicht anwendbar | « en (matière) », « sert à » mit Beispielen |
| 9 | t1 | Adjektiv + Präposition unübersetzt | – | Übersetzt |
| 10 | t0, Beispiel/Übung | `I will carry it for you.` = « Je **vais** te le porter » | Widerspricht der Regel (*will* = spontan, *going to* = Absicht) | « Je te le porte. » |
| 10 | t1 | *instead of* unübersetzt | – | (au lieu de) |
| 11 | t1 | *city centre, advantage of, problem with, on the one hand, despite* unübersetzt | – | Übersetzt |
| 12 | t0 | Verblisten ohne Bedeutung, 12 Fettstellen | Neue Verben; schwer überfliegbar | Bedeutungen (décider de, réussir à …), fett nur **to** / **-ing** |
| 12 | t1, Titel | « But et descriptions précises »: *but* ist zugleich das englische Wort für „mais“ | Titel wird als „But and …“ gelesen | « Le but et les descriptions précises » (Schlüssel `t1` unverändert) |
| 14 | t1 | *Therefore* unübersetzt | – | (donc, par conséquent) |
| 19 | t1 | `turn it off`, `pick her up` ohne Bedeutung | – | Übersetzt |
| 21 | t1 | Kollokationen *make progress, do research, in advance, depend on …* teils unübersetzt; *library* ≠ librairie fehlte, obwohl *library* in L21-Übungen vorkommt | Faux ami | Zweierliste Englisch = Französisch; Faux-amis-Zeile *library*/*actually* |
| 23 | t0 | *foreground/background, seem to, perhaps* unübersetzt | – | Übersetzt |

### Stolpersteine für Frankophone

| Stolperstein | vorher | nachher |
|---|---|---|
| *since/for* vs. « depuis » | Hinweis ohne Fehlform (L2), gut in L15 | Fehlform ~~I work here since 2020~~ ergänzt |
| *actually* ≠ « actuellement » | fehlte | L1 t0, L21 t1 |
| *library* ≠ « librairie » | fehlte | L21 t1 |
| passé composé → past simple | ohne Beispiel | L2 t0 mit Fehlform |
| *-ing* nach Präpositionen, *do/does*-Fragen | vorhanden (L12, L1, L16, L24) | unverändert |
| *eventually* ≠ « éventuellement », Pronominalverben | vorhanden (L4, L19) | unverändert |
| keine Adjektivendungen | A1-Stoff, im B1 nicht nötig | – |

### Konsistenz zu `englisch/`

- Alle Übersetzungsergänzungen, die vervollständigte Beispielübersetzung in L2 und die Antworterklärung in `b1-runtime.js` sind in beiden Kursen gleich umgesetzt.
- Die Warnungen, die nur der französische Kurs hatte („depuis“, „éventuellement“, Pronominalverben), haben jetzt deutsche Gegenstücke in `englisch/` (siehe dortiger Bericht). Umgekehrt war die Beispielübersetzung zu *upset* nur im deutschen Kurs falsch; hier lautet sie korrekt „contrariée“.

## Lesbarkeit

`grammar.js` wandelt `**…**` sicher in `<strong>` um. Neu ist der Test `anglais-b1/tests/b1-learner-audit.test.cjs`: kein rohes `**`, `~~` oder Backtick auf allen 48 Seiten und im Feedback, keine deutschen Erklärsätze (Prüfung Satz für Satz).

## Nichts kaputt gemacht

Schlüssel, Aufgabenanzahlen und `anglaisB1State_v1` sind unverändert. Nur ein Thementitel wurde umbenannt; der Fortschritt hängt am Schlüssel, nicht am Titel. Cache: `b1-course*.js`, `b1-runtime.js` auf `?v=learner-audit-1`, Service-Worker-Cache neu benannt, `profile.js?v=course-percents-277` ergänzt. `npm run test:anglais-b1` vorher 27/28, nachher **30/30**.

Gesamtsuite `npm test`: Ausgangscommit 800 Tests, 772 bestanden, 28 fehlgeschlagen; nachher 806 Tests, **781 bestanden, 25 fehlgeschlagen**. Es gibt keinen neuen Fehlschlag; die drei Cache-Tests von `anglais/`, `englisch/` und `anglais-b1/` sind behoben. Die übrigen 25 schlugen schon vorher fehl und betreffen andere Kurse (Französisch, Deutsch u. a.).

## Screenshots

`docs/assets/english-audit/anglais-b1-L2T1-*`, `anglais-b1-L10T0-*`, `anglais-b1-L21T1-*`.

![L21 vorher](assets/english-audit/anglais-b1-L21T1-mobile-before.png) ![L21 nachher](assets/english-audit/anglais-b1-L21T1-mobile-after.png)

## Nicht geprüft / offen

- Übungen, Hörszenen, Lesetexte, Hard Mode und Prüfungspakete wurden nicht Satz für Satz von Hand gelesen, nur automatisch (Sprache, Markup) und im Abgleich mit `englisch/` geprüft.
- Die Arcade-Spiele (Canvas) wurden nur über ihre Inhaltsdaten geprüft. Der deutschsprachige Rückfallinhalt in `b1-arcade-engine.js` bleibt im Code, weil er nie angezeigt wird.
- 151 Aufgaben behalten den allgemeinen ersten Regelsatz als Erklärung.
- Sprachausgabe auf Geräten, Anmeldung und Cloud-Sync wurden nicht getestet.
