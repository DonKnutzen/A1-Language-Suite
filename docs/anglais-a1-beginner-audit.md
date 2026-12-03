# Anglais A1 (`anglais/`): Prüfung mit den Augen eines frankophonen Anfängers

Stand: 3. Dezember 2026. Ausgangscommit: `92cc5ce`. Erklärsprache Französisch, Zielperson ohne Englischkenntnisse.

## Zusammenfassung

| Kategorie | Befunde | korrigiert |
|---|---:|---:|
| 1. Fehlende Übersetzungen (Inline-Beispiele in den Regeln, alle 24 Lektionen) | 24 Lektionen / 152 Beispiele | 24 / 142 |
| 2. Falsche Erklärsprache (deutsche Reste) | 0 | – |
| 3. Vorgriffe | 1 | 1 |
| 4. Schwache Erklärungen (Widerspruch, Jargon, Artefakte, Überladung) | 9 | 9 |
| 5. Verwirrende Übungen | 1 | 0 (begründet) |
| 6. Stolpersteine für Frankophone ohne Warnung | 3 | 3 |
| 7. Konsistenz B1 | entfällt | – |

**Einschätzung im Vergleich zu Deutsch A1:** Aufbau, Regelkürze (im Schnitt 67 → 81 Wörter pro Regelseite, Höchstwert 158 einschließlich Tabelle; Deutsch A1: etwa 280) und Hervorhebungen waren schon auf Deutsch-A1-Niveau. Die Übungen, Kontexte und Hörfragen sind vollständig französisch begleitet. Der wichtigste Unterschied war, dass die englischen Beispiele **innerhalb der Regeltexte** fast nie übersetzt waren (152 von 200). Ein echter Anfänger musste raten, was `an umbrella`, `We have two children.` oder `Can I use your phone?` heißt. Die Wörter standen zwar weiter unten unter „Nouveaux mots“, die Satzbedeutung aber nicht. Deutsch A1 übersetzt jedes Beispiel direkt. Nach der Überarbeitung bleiben 10 Inline-Stellen ohne eigene Übersetzung: reine Zahlen und Formen wie `at 9:30`, `in 2026` und `bus → buses` sowie Formen, die direkt neben der Erklärung stehen (`smaller`, `I am cold`). Der Kurs erreicht damit in den geprüften Punkten den Maßstab von Deutsch A1.

## Methode

- Geladene Dateien laut `anglais/index.html`: `content.js`, `content-2.js` … `content-4.js`, `listening-content.js`, `reading-content.js`, `feedback.js`, `course-data.js`, `vocabulary.js`, `grammar.js`, `lesson-flow.js`, `hard-mode.js`, `mastery.js`, `review-practice.js`, `app.js`.
- Alle 48 Regeltexte und ihre Beispiele wurden in App-Reihenfolge gelesen, mit dem Wissensstand der jeweiligen Lektion.
- Ein jsdom-Crawler rendert für alle 24 Lektionen: Hören, beide Vertiefungsthemen, gestartete Übung mit Feedback, Hörverstehen, Lektionstest (gestartet und beantwortet), Sprechen und Schreiben mit Mustertext, Hard Mode. Auf allen Seiten wurde der sichtbare Text Satz für Satz auf deutsche Erklärsätze, rohes `**`, `~~` und Backticks geprüft. Ergebnis: **0 Treffer** vor und nach der Überarbeitung.
- Automatische Vorgriffsprüfung über alle englischen Texte (Beispiele, Aufgaben, falsche Optionen, Situationen, Hör- und Lesetexte, Hard Mode): Past Simple vor L22, *was/were* vor L21, *going to*, Present Perfect, *will*, *-ing* vor L17, *can* vor L12, *must* vor L20, Komparativ/Superlativ.
- Playwright bei 390 px: kein horizontaler Überlauf auf allen 48 Regelseiten.

## Befunde pro Lektion

Fundstelle = Datei, Thema (`t0`/`t1`), Seite „Approfondissement“.

| Lektion | Fundstelle | Problem | Warum man hängen bleibt | Korrektur |
|---|---|---|---|---|
| 1 | `content.js` t0/t1 | 7 Beispiele ohne Übersetzung (`They are Tom and Emma.`, `Anna is in Canada.` …); `My name is Anna.` nur teilweise erklärt | Satzbedeutung muss geraten werden | Alle übersetzt; `My name is Anna.` = je m’appelle Anna (mot à mot …) |
| 2 | `content.js` t0 | `What is your name?` / `Where are you from?` stehen in t0, *what/where* werden erst in t1 eingeführt (Vorgriff); Kurzantworten unübersetzt | Fragewörter unbekannt | Übersetzung direkt am Beispiel |
| 3 | `content.js` t0/t1 | `a book`, `an umbrella`, `city → cities`, `child → children` … unübersetzt; „le son décide“ ohne Abgrenzung zur Schreibung | Wörter unbekannt, Regel missverständlich | Übersetzt; „pas la lettre“ ergänzt |
| 4 | `content.js` t0/t1 | `We have two children.`, `She has a daughter.` / `She is a mother.` ohne Übersetzung; Possessivliste ohne Bedeutungen | Gerade der has/is-Kontrast bleibt unklar | Übersetzt; jede Possessivform mit Bedeutung |
| 5 | `content.js` t0/t1 | `I live`, `we study`, `I like coffee, but I drink tea.` unübersetzt | – | Übersetzt |
| 6 | `content.js` t0/t1 | Beispiele unübersetzt; der häufigste Fehler ~~She work~~ fehlte | Typischer Fehler wird nicht vorgeführt | Übersetzt; „Oubli fréquent“ ergänzt |
| 7 | `content-2.js` t0/t1 | `Do you work here?`, `Is she here?`, Kurzantworten unübersetzt | do/does-Fragen ohne Sinn | Übersetzt |
| 8 | `content-2.js` t0/t1 | `That is your chair.` … unübersetzt; keine Fehlerform für Adjektiv-Plural | Frankophone hängen ein -s an das Adjektiv | Übersetzt; ~~blues bags~~ ergänzt |
| 9 | `content-2.js` t0/t1 | Beispiele unübersetzt; *between* nur mit „and“ | – | Übersetzt; *between* + Plural ergänzt |
| 10 | `content-2.js` t0/t1 | `seven thirty`, `at night`, `in the morning` unübersetzt | – | Übersetzt |
| 11 | `content-2.js` t0/t1 | Fünf fett gesetzte Adverbien in einer Zeile; Fachwort „pronoms compléments“ | Schwer zu überfliegen; Jargon | Zwei kurze Listen (Bedeutung / Stellung); „pronoms après le verbe“ |
| 12 | `content-2.js` t0/t1 | `She can drive.`, `Can I use your phone?` … unübersetzt | – | Übersetzt |
| 13 | `content-3.js` t1, Beispiel | `We have some eggs.` = „quelques œufs“, die Regel sagt aber *some* = du/des | Widerspruch zwischen Regel und Beispiel | „Nous avons des œufs.“; alle Inline-Beispiele übersetzt |
| 14 | `content-3.js` t0/t1 | Beispiele unübersetzt | – | Übersetzt |
| 15 | `content-3.js` t0/t1 | „Voyelle courte + consonne“ (Fachbegriff, ungenau); t1 vermischt Formen und Vokabeln | Regel nicht anwendbar | Regel beschreibend formuliert; zwei Listen (Formen / Mots utiles) |
| 16 | `content-3.js` t0/t1 | `Go straight on.`, `wait at the station` … unübersetzt | – | Übersetzt |
| 17 | `content-3.js` t0/t1 | Beispiele und Verben (`sit → sitting`) unübersetzt | – | Übersetzt |
| 18 | `content-3.js` t0/t1 | Gegenüberstellung Simple/Continuous nur im Fließtext; *know*/*need* ohne Bedeutung | Kernkontrast schwer zu überblicken | Zweizeilige Tabelle „Habitude ou en ce moment ?“; Verben übersetzt |
| 19 | `content-4.js` t0, Beispiel | Übersetzung endete mit Artefakt „… dans le ciel. Sky = ciel.“ | Wirkt wie ein Fehler | „… dans le ciel (sky = ciel).“; Beispiele übersetzt |
| 20 | `content-4.js` t0/t1 | *have got* ohne Hinweis auf britisch/amerikanisch; *mustn’t* nur negativ definiert | BE/AE gemischt ohne Hinweis | AE-Hinweis `I have`; *mustn’t* = ne pas avoir le droit |
| 21 | `content-4.js` t0 | „sans autre auxiliaire“ (Jargon); Zeitwörter unübersetzt | Fachwort nie erklärt | „was/were devant le sujet, sans do“; yesterday/last week/ago übersetzt |
| 22 | `content-4.js` t0 | Sechs Fettstellen in einer Zeile mit unregelmäßigen Verben | Nicht überfliegbar | Drei Zweierzeilen, fett nur die neue Form (**went**, **had** …) |
| 23 | `content-4.js` t0/t1 | Beispiele unübersetzt | – | Übersetzt |
| 24 | `content-4.js` t0/t1 | Wiederholung der Zeitformen nur als Liste ohne Übersetzung | Zeitformen-Überblick fehlt | Tabelle „Quel moment ? Quelle forme ?“ (5 Zeilen); Beispiele übersetzt |

### Übungen (Kategorie 5)

| Fundstelle | Beobachtung | Entscheidung |
|---|---|---|
| L6 t0, falsche Optionen „He going to work.“ / „Mia going to school.“ | Die Distraktoren sehen aus wie *going to*-Futur, sind aber als Fehlform von *goes to work* gedacht. | Nicht geändert: Die Option ist eindeutig falsch, und der Kontext ist übersetzt. Für eine spätere Runde vorgemerkt. |

Die vorhandenen Qualitätstests (`anglais/tests/quality-audit.test.cjs`) sichern Vokabelreihenfolge, eindeutige Lösungen, verratene Hörantworten und Distraktorschreibungen schon ab. Darüber hinaus wurden keine neuen Mehrdeutigkeiten gefunden.

### Stolpersteine für Frankophone

| Stolperstein | Status |
|---|---|
| *do/does*-Fragen | L7 vorhanden („un peu comme est-ce que“) |
| *-ing*-Formen | L17/L18 vorhanden; Tabelle in L18 ergänzt |
| keine Adjektivendungen | L8 vorhanden; Fehlform ~~blues bags~~ ergänzt |
| -s bei he/she/it | Fehlform ~~She work~~ in L6 ergänzt |
| *mustn’t* ≠ « pas obligé » | L20 präzisiert |
| *since/for* vs. *depuis*, *actually*, *library* | Nicht A1-Stoff (kein Present Perfect, Wörter kommen nicht vor). Behandelt in `anglais-b1/` |

## Lesbarkeit

- Fett (`**…**`) wird von `anglais/grammar.js` schon sicher umgewandelt: erst escapen, dann nur `**` → `<strong>`. Daran war keine Änderung nötig. Neu ist ein Test, der das für alle 48 Seiten und das Antwort-Feedback prüft.
- Neue Tabellen nutzen das vorhandene Element `formTable` (wie bei *be* in L1): L18 t0 und L24 t1. Kein neues Design.
- Übersetzungen stehen in Klammern direkt hinter dem Beispiel, wie in Deutsch A1 („Regel zuerst, dann Beispiel mit Übersetzung“).

## Nichts kaputt gemacht

Lektions-, Themen- und Aufgabenschlüssel, Aufgabenanzahlen und `anglaisA1State_v1` sind unverändert. Geändert sind nur Regeltexte, zwei Beispielübersetzungen und zwei ergänzte Tabellen. Cache: `content*.js?v=learner-audit-1`. Im Service Worker ist außerdem `profile.js?v=course-percents-277` korrigiert; das behebt den vorher fehlschlagenden Cache-Test.

Tests: `npm run test:anglais` vorher 32/33, nachher **35/35** (zwei neue Tests in `anglais/tests/learner-audit.test.cjs`). Beide Tests wurden mit absichtlich eingebautem deutschem Satz bzw. unvollständigem `**` gegengeprüft und schlagen dann wie erwartet fehl.

Gesamtsuite `npm test`: Ausgangscommit 800 Tests, 772 bestanden, 28 fehlgeschlagen; nachher 806 Tests, **781 bestanden, 25 fehlgeschlagen**. Es gibt keinen neuen Fehlschlag; die drei Cache-Tests von `anglais/`, `englisch/` und `anglais-b1/` sind behoben. Die übrigen 25 schlugen schon vorher fehl und betreffen andere Kurse (Französisch, Deutsch u. a.).

## Screenshots (vorher / nachher, 390 px und 1280 px)

`docs/assets/english-audit/anglais-L3T0-*`, `anglais-L7T0-*`, `anglais-L13T1-*` (jeweils `mobile`/`desktop`, `before`/`after`).

![L3 vorher](assets/english-audit/anglais-L3T0-mobile-before.png) ![L3 nachher](assets/english-audit/anglais-L3T0-mobile-after.png)

## Nicht geprüft / offen

- Hör- und Lesetexte, Hard-Mode-Texte und Vokabellisten wurden nur automatisch geprüft (Sprache, Vorgriffe, Markup), nicht Satz für Satz von Hand.
- Die 768 Grammatikaufgaben wurden nicht einzeln neu gelesen. Grundlage sind der frühere Audit-Bericht und die bestehenden Qualitätstests.
- Hörbare Sprachausgabe auf echten Geräten und Anmeldung/Cloud-Sync wurden nicht getestet. Für Screenshots wurde das Anmeldefenster ausgeblendet. Es erschien in der Testumgebung auf Englisch („Learning profile“), weil keine UI-Sprache gesetzt war. Es stammt aus `shared/profile.js` und wurde nicht verändert.
- 10 kurze Inline-Formen bleiben ohne eigene Klammerübersetzung (siehe Zusammenfassung).
- `anglais/LEHRPLAN-A1.md` und `anglais/audit-report.md` sind wortgleiche Kopien der deutschsprachigen Fassung für `englisch/` (Erklärsprache Deutsch). Sie wurden nicht angepasst, weil sie Entwicklerdokumente und für Lernende nicht sichtbar sind.
- Dies ist eine begründete Inhaltsprüfung, keine Studie mit echten Lernenden.
