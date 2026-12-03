# Englisch B1 (`englisch/`): Prüfung mit den Augen deutschsprachiger Lernender mit A2

Stand: 3. Dezember 2026. Ausgangscommit: `92cc5ce`. Erklärsprache Deutsch.

## Geprüfter Umfang

Laut `englisch/index.html` lädt die B1-Seite nur `b1-*.js` (Kurs, Fertigkeiten, Laufzeit, Prüfung, Quiz-Show, Arcade, Distraktoren) sowie `grammar.js`, `lesson-flow.js`, `mastery.js`, `hard-mode.js`, `review-practice.js`, `guided-audio.js` und `app.js`. Die alten A1-Dateien in `englisch/` (`content*.js`, `vocabulary.js`, `course-data.js`, `listening-content.js`, `reading-content.js`, `feedback.js`) werden **nicht geladen** und wurden nicht geprüft.

- Alle 48 Regeltexte mit Beispielen, die 144 Satz-Quizfragen mit Distraktoren und alle Übungen der Lektionen 1–5 wurden vollständig gelesen. Die Übungen der Lektionen 6–24 wurden stichprobenartig gelesen.
- jsdom-Crawler über alle 24 Lektionen: Hören, Vertiefung, Übung mit Feedback, Hörverstehen, Lektionstest, Sprechen, Schreiben, Hard Mode, Arcade-Menü mit allen Spielen, Quiz-Turm, alle Prüfungspakete. Er prüft jeden sichtbaren Satz auf französische Erklärsätze und rohes Markup. Ergebnis: **0 sichtbare Treffer**.
- Datenebene: Alle 26 546 Zeichenketten wurden auf französische Reste durchsucht. 4 Treffer stammen aus dem Rückfallinhalt der Arcade-Engine (Französischkurs-Lektion 1). Für alle 24 B1-Lektionen wurde nachgewiesen, dass dieser Rückfall nie gezogen wird; er ist für Lernende unsichtbar.
- Playwright bei 390 px: kein Überlauf, im Schnitt 78 Wörter pro Regelseite (höchstens 141).

## Zusammenfassung

| Kategorie | Befunde | korrigiert |
|---|---:|---:|
| 1. Fehlende Übersetzungen (B1-Wortschatz, Kollokationen, Phrasal Verbs; unvollständige Beispielübersetzung) | 12 | 12 |
| 2. Falsche Erklärsprache | 0 sichtbar (1 unsichtbarer Rückfallinhalt) | – |
| 3. Vorgriffe über B1 | 0 | – |
| 4. Fehler / unnatürliche Sprache | 3 | 3 |
| 5. Verwirrende Übungen / Antworterklärung | 2 | 1 |
| 6. Stolpersteine für Deutschsprachige ohne Warnung | 8 | 8 |
| 7. Konsistenz zu `anglais-b1/` | 4 | 4 |

**Einschätzung im Vergleich zu Deutsch A1:** Kürze, Aufbau als Kurzliste, Hervorhebungen und Beispiele mit Übersetzung entsprachen schon dem Maßstab. Es gab drei Schwächen:
1. Neue B1-Ausdrücke standen oft nur fett im Regeltext, ohne deutsche Bedeutung (*spend money on*, *worried about*, *manage*, *refuse*, *take place*, *whereas* …).
2. Die klassischen deutschen Fallen (Perfekt, „seit“, *will*, *become*, *eventually*, „sich“) wurden nicht ausdrücklich angesprochen, obwohl der französische Parallelkurs das für seine Sprache tut.
3. Nach jeder Antwort erschien immer nur der erste Satz der Regel, bei allen 10 Aufgaben eines Themas gleich.

Alle drei Punkte sind behoben. Die ganzen Beispielsätze im Regeltext bleiben bewusst ohne Übersetzung, weil sie A2-Wortschatz verwenden; vollständig übersetzte Beispiele stehen direkt darunter unter „Beispiele“.

## Befunde pro Lektion

Dateien: L1–6 `b1-course.js`, L7–12 `b1-course-2.js`, L13–18 `b1-course-3.js`, L19–24 `b1-course-4.js`. Seite „Vertiefung“, Thema t0/t1.

| Lektion | Fundstelle | Problem | Warum man hängen bleibt | Korrektur |
|---|---|---|---|---|
| alle | `b1-runtime.js`, `task()` | Erklärung nach der Antwort = immer erster Regelsatz (z. B. bei *since*: „Diese Wörter stehen typischerweise beim present perfect.“) | Man erfährt nicht, **warum** gerade diese Form richtig ist | Die Regelzeile, die die gewählte Form fett oder im Beispiel nennt, wird gezeigt: 329 von 480 Aufgaben bekommen eine gezieltere Erklärung, die übrigen behalten den ersten Satz. Der Joker-Tipp im Quiz-Turm bleibt allgemein, damit er die Lösung nicht verrät. |
| 1 | t0 | *currently* steht in L1, die Falle *actually* ≠ „aktuell“ fehlt; Satzstellung nicht thematisiert | Klassischer Fehler ~~I drink every day coffee~~ | „Achtung“-Zeile *currently/actually*; Wortstellungsregel mit Fehlform |
| 2 | t0 | Deutsches Perfekt → past simple nicht ausdrücklich; „Partizip“ ohne Erklärung | ~~I have worked yesterday~~ ist der häufigste Fehler | Achtung-Satz mit Fehlform; „Partizip (3. Form)“ |
| 2 | t1 | „seit“ wird nicht erwähnt; Beispiel „I've just finished; I clicked send …“ nur halb übersetzt | ~~I work here since 2020~~; der zweite Satzteil bleibt unklar | Eigene Achtung-Zeile zu „seit“ (eigene Zeile, damit der Tipp kurz bleibt); Übersetzung vervollständigt |
| 4 | t1 | *Eventually* ohne Hinweis | Wird als „eventuell“ verstanden | „(schließlich, nicht ‚eventuell‘)“ |
| 5 | t1 | *spend money on, pay for, save up for* unübersetzt | Neue B1-Kollokationen | Übersetzt |
| 7 | t0 | *will* ≠ „wollen“ fehlt | ~~I will go~~ für „ich will gehen“ | Achtung-Zeile |
| 7 | t1 | *as long as* unübersetzt | – | (wenn, sobald, bis, solange) |
| 8 | t0 | „made of = Material erkennbar“ (unklar), *used for* ohne Bedeutung | Regel nicht übersetzbar | „aus (Material)“, „benutzt zum“, mit Beispielübersetzung |
| 9 | t1 | *worried about, interested in, pleased with, apologise for, congratulations on* unübersetzt | Präposition ist der Lernstoff | Alle übersetzt |
| 10 | t1 | *instead of* unübersetzt | – | (statt) |
| 11 | t1 | *city centre, advantage of, problem with, on the one hand, despite* unübersetzt | – | Übersetzt |
| 12 | t0 | Verblisten (*manage, refuse, avoid, consider, mind* …) ohne Bedeutung, 12 Fettstellen in zwei Zeilen; *become* ≠ „bekommen“ fehlt, obwohl das Beispiel *become* nutzt | Neue Verben, schwer überfliegbar | Bedeutungen ergänzt, fett nur **to** / **-ing**; Achtung *become* |
| 13 | t1 | Tippfehler „Wenn du später **berichtet**“ | – | „berichtest“ |
| 13 | Satz-Quiz | „Bitte **bitte** ihn, mich zurückzurufen.“ (richtige Lösung) | Liest sich wie ein Tippfehler | „Bitte ihn bitte, mich zurückzurufen.“ |
| 14 | t1 | *whereas, therefore* unübersetzt | – | (während, wohingegen), (deshalb) |
| 17 | Übung/Beispiel t0 | *upset* = „aufgeregt“ | **Falsch**: aufgeregt = excited/nervous | „verärgert“ |
| 19 | t0 | Deutsche „sich“-Verben nicht thematisiert | ~~I relax myself~~, ~~we meet us~~ | Achtung-Zeile (wie im französischen Kurs) |
| 19 | t1 | `turn it off`, `pick her up` ohne Bedeutung | – | Übersetzt |
| 21 | t1 | Kollokationen *make a decision, take place, do research, in advance, depend on …* nur fett, ohne Bedeutung, in einer Zeile | Gerade bei „nicht Wort für Wort übersetzen“ fehlt die Übersetzung | Zweierliste Englisch = Deutsch; falsche Freunde *become*/*actually* |
| 23 | t0 | *foreground/background, seem to, perhaps* unübersetzt | – | Übersetzt |

### Übungen und Distraktoren (Kategorie 5)

- `b1-quiz-distractors.js`: Alle 144 Satz-Quizfragen wurden gelesen. Die Distraktoren sind fast immer inhaltlich nahe Fehldeutungen (Zeit, Verneinung, Richtung), nie themenfremd. Nur der unnatürliche Lösungssatz in L13 wurde korrigiert.
- L5 t1 `You ought ___ compare prices. [to | for | at]`: Die Distraktoren sind sehr leicht. Nicht geändert, weil die Aufgabe eindeutig ist; vorgemerkt.

### Stolpersteine für Deutschsprachige

| Stolperstein | vorher | nachher |
|---|---|---|
| *since/for* vs. „seit“ | nur im Beispiel | L2 t1 eigene Zeile mit Fehlform |
| Present Perfect vs. Perfekt | fehlte | L2 t0 |
| *will* ≠ „will“ | fehlte | L7 t0 |
| *become* ≠ „bekommen“ | fehlte | L12 t0, L21 t1 |
| *eventually* ≠ „eventuell“ | fehlte | L4 t1 |
| *actually* ≠ „aktuell“ | fehlte | L1 t0, L21 t1 |
| „sich“-Verben | fehlte | L19 t0 |
| Wortstellung | fehlte | L1 t0 |
| *mustn’t* ≠ „muss nicht“ | vorhanden (L5) | unverändert |

### Konsistenz zu `anglais-b1/`

Der französische Kurs hatte schon Warnungen zu „depuis“, „éventuellement“, Pronominalverben und „j’ai travaillé“. Im deutschen Kurs fehlten die Entsprechungen; sie sind jetzt ergänzt (4 Befunde). Alle neuen Übersetzungen von Kollokationen und Verben (L5, L7–L12, L14, L19, L21, L23), die Antworterklärung und die vervollständigte Beispielübersetzung in L2 sind in beiden Kursen umgesetzt. Nur die sprachspezifischen Fallen unterscheiden sich bewusst.

## Lesbarkeit

- `**…**` wird in `grammar.js` sicher umgewandelt (escapen, dann `<strong>`). Für Tipps und Erklärungen entfernt `b1-runtime.js` das Markup. Der neue Test `englisch/tests/b1-learner-audit.test.cjs` prüft alle 48 Seiten und das Feedback auf rohes `**`, `~~` und Backticks sowie jeden Satz auf französische Erklärsprache. Er ist in `b1.test.cjs` eingebunden und läuft deshalb mit `npm run test:english`.
- Kollokationen in L21 stehen jetzt als Liste „Englisch = Deutsch“, eine Zeile pro Ausdruck.

## Nichts kaputt gemacht

Schlüssel, Themen-IDs, Aufgabenanzahlen und `englischB1State_v1` sind unverändert. Cache: `b1-course*.js` und `b1-runtime.js` auf `?v=learner-audit-1`, Service-Worker-Cache neu benannt, `profile.js?v=course-percents-277` im Service Worker korrigiert. `npm run test:english` vorher 20/21, nachher **23/23**.

Gesamtsuite `npm test`: Ausgangscommit 800 Tests, 772 bestanden, 28 fehlgeschlagen; nachher 806 Tests, **781 bestanden, 25 fehlgeschlagen**. Es gibt keinen neuen Fehlschlag; die drei Cache-Tests von `anglais/`, `englisch/` und `anglais-b1/` sind behoben. Die übrigen 25 schlugen schon vorher fehl und betreffen andere Kurse (Französisch, Deutsch u. a.).

## Screenshots

`docs/assets/english-audit/englisch-L2T1-*`, `englisch-L7T0-*`, `englisch-L21T1-*` (mobile/desktop, before/after).

![L21 vorher](assets/english-audit/englisch-L21T1-mobile-before.png) ![L21 nachher](assets/english-audit/englisch-L21T1-mobile-after.png)

## Nicht geprüft / offen

- Die Übungen der Lektionen 6–24 (je 20) wurden nur stichprobenartig von Hand gelesen; automatisch geprüft sind Sprache und Markup.
- Hörszenen (`b1-skills*.js`), Lesetexte, Hard-Mode-Texte und Prüfungspakete wurden nur automatisch auf Erklärsprache und Markup geprüft, nicht inhaltlich gelesen.
- Die Arcade-Spiele zeichnen ihren Text auf ein Canvas. Geprüft wurden deshalb nur ihre Inhaltsdaten, keine gerenderten Bilder. Der tote Rückfallinhalt (Französischkurs) in `b1-arcade-engine.js` wurde nicht entfernt, weil er nie angezeigt wird und die Engine mit `anglais-b1/` geteilt ist.
- 151 der 480 Aufgaben behalten den allgemeinen ersten Regelsatz als Erklärung, weil keine Regelzeile die Antwort ausdrücklich nennt (z. B. Formen wie *is working*). Eine handgeschriebene Erklärung pro Aufgabe wäre der nächste Schritt.
- Sprachausgabe auf Geräten, Anmeldung und Cloud-Sync wurden nicht getestet.
