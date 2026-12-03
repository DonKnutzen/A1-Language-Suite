# Kursaudit-Prompt: Spanisch A1 (DE → ES)

Führe einen Kursaudit für den Kurs **Spanisch A1** in `spanisch/` durch. Der Kurs wurde gerade überarbeitet. Prüfe, ob er die Qualität des Kurses **Deutsch A1** (`deutsch/`) erreicht. Deutsch A1 ist der Maßstab für Erklärungen, Übersetzungen, Seitenlänge und Hervorhebungen. Lies dazu `docs/german-a1-deepening-audit.md` und vergleiche ein paar Lektionen aus `deutsch/deepening-content.js` mit Spanisch.

## Rolle: Prüfe mit den Augen eines echten Anfängers

Du bist **deutschsprachig und kannst null Spanisch**. Du arbeitest den Kurs von Lektion 1 bis 24 in der Reihenfolge durch, in der die App ihn zeigt. Du kennst nur, was der Kurs dir bis zu dieser Stelle beigebracht hat. Frag dich an jeder Stelle:

> „Verstehe ich das jetzt, ohne zu googeln? Wo bleibe ich hängen?“

Lies die Inhalte so, wie sie zur Laufzeit erscheinen, nicht nur die Rohdaten. Bestimme zuerst über `spanisch/index.html`, welche Dateien wirklich geladen werden: `data.js`, `lesson-content.js`, `deepening-content.js`, `check-content.js`, `lesson-practice.js` und `app.js`. Starte die App am besten mit Playwright und klicke dich durch. Prüfe auch auf Handybreite (390 px).

## Teil 1: Wo bleibt ein Anfänger hängen?

Suche systematisch nach diesen Problemen und notiere jedes mit Lektion, Seite, Datei und Zeile:

1. **Fehlende Übersetzungen.** Ein spanisches Wort, eine Wendung oder ein Satz erscheint ohne deutsche Bedeutung, bevor sie eingeführt wurde. Das gilt für Erklärungen, Beispielsätze, Vertiefungen, Tabellen, Quizfragen, Antwortoptionen, Hör- und Lesetexte, Schreibhilfen und Rollenspiele. Beim **ersten Vorkommen** braucht jedes neue Wort eine Übersetzung.
2. **Vorgriffe.** Eine Übung oder Erklärung setzt Grammatik oder Wortschatz voraus, der erst später kommt, zum Beispiel Vergangenheitsformen, *ser/estar* vor der Einführung oder unbekannte Verbformen.
3. **Schlechte oder KI-typische Erklärungen.** Achte besonders auf:
   - Floskeln ohne Inhalt („Dies ist ein wichtiger Aspekt…“, „Es ist zu beachten, dass…“, „Im Spanischen gibt es verschiedene Möglichkeiten…“).
   - Fachjargon, den ein Anfänger nicht kennt (Akkusativobjekt, Subjunktiv, Kopula …), wenn es nicht erklärt wird oder unnötig ist.
   - Regeln, die schwammig, falsch oder widersprüchlich sind, oder Beispiele, die nicht zur Regel passen.
   - Unklare Verweise („diese Ausdrücke“, „wie oben“), wenn nicht klar ist, was gemeint ist.
   - Doppelte Erklärungen, die dasselbe nur umformuliert wiederholen.
   - Unnatürliches Deutsch oder Spanisch, falsche Akzente (á, é, í, ó, ú, ñ, ¿, ¡) und Tippfehler.
4. **Verwirrende Übungen.** Mehrere Antworten sind richtig, die Lösung ist falsch, Distraktoren sind themenfremd oder albern, Aufgaben sind ohne Übersetzung nicht lösbar, oder die Erklärung zur Antwort fehlt. Laut `docs/spanish-a1-quality-audit.md` und `docs/a1-content-quality-audit-2026-11-01.md` waren die Quizfragen der Lektionen 2–24 noch offen. Prüfe sie jetzt inhaltlich.
5. **Typische Stolpersteine für Deutschsprachige.** Werden *ser/estar*, *tú/usted*, Genus (el/la), *gustar*, Verneinung mit *no* und Fragezeichen am Anfang (¿) klar und einfach erklärt? Werden falsche Freunde wie *embarazada* oder *Gift/regalo* erwähnt, wo sie relevant sind?

## Teil 2: Lesbarkeit erhöhen

Ziel: Ein Lernender kann eine Seite **schnell überfliegen**, und das Wichtige **springt sofort ins Auge**.

- **Fett** (im Stil von Deutsch A1, z. B. `**2e position**`) sind die Kernregel, die neue Form, das Schlüsselwort und Endungen (z. B. habl**o**, habl**as**). Fett ist nicht ganze Sätze und nicht mehr als 2–4 Stellen pro Absatz.
- Prüfe, wie der Spanischkurs Text rendert. Wird `**…**` dort schon unterstützt? Wenn nicht, ergänze eine sichere Darstellung (escapen, dann nur `**` → `<strong>`) in `spanisch/app.js` beziehungsweise im Renderer, statt HTML in die Daten zu schreiben.
- **Kurze Sätze**, ein Gedanke pro Satz. Lange Absätze teilst du in 2–3 kurze Absätze oder in eine kurze Liste.
- **Regel zuerst, dann Beispiel.** Vorne steht die Kernaussage in einem Satz, danach das Beispiel mit Übersetzung.
- Konjugationen und Gegenüberstellungen (ser vs. estar, tú vs. usted) gehören in **Tabellen oder Zweierlisten**, nicht in Fließtext.
- Hinweise wie „Achtung“, „Merke“ oder „Typischer Fehler“ hebst du sichtbar ab, wenn der Kurs dafür schon ein Element hat. Erfinde kein neues Design.
- Seitenlast: Eine Erklärungsseite soll auf dem Handy nicht endlos scrollen. Orientiere dich an Deutsch A1, dort wurden Seiten auf etwa 280 Wörter gestrafft.

## Vorgehen und Regeln

1. **Erst inventarisieren, dann ändern.** Erstelle `docs/spanish-a1-beginner-audit.md` mit einer Tabelle pro Lektion: *Fundstelle | Problem | Warum ein Anfänger hängen bleibt | Korrektur*. Gib am Anfang eine kurze Zusammenfassung: Anzahl der Befunde je Kategorie und die Gesamteinschätzung im Vergleich zu Deutsch A1.
2. **Dann korrigieren**, Lektion für Lektion, mit **einem Commit pro Lektion** (Stil wie bei Deutsch A1: „Spanisch A1 L5: estar übersetzt, Regel zu …“).
3. **Nichts kaputt machen.** Lektions-, Seiten- und Übungsschlüssel, IDs, Aufgabenanzahlen, Fortschritts- und Speicherkennungen (`spanischA1DeleState_v1`) bleiben gleich. Ändere keine Dateien in `shared/` und keine anderen Kurse.
4. **Inhalt bleibt erhalten.** Du kürzt keine Lernziele und streichst keine Übungen. Du präzisierst, übersetzt, strukturierst und hebst hervor. Wenn du doch etwas entfernst (echte Dopplung), begründe es im Bericht.
5. Erhöhe die Cache-Versionen (`?v=…` in `spanisch/index.html` und `spanisch/service-worker.js`) für geänderte Dateien.
6. Führe `node --test tests/spanish-a1-quality.test.cjs` und `node spanisch/check-content.js` aus (falls sinnvoll) und danach `npm test`. Ergänze einen Test, der prüft, dass die neuen Hervorhebungen gerendert werden und kein rohes `**` sichtbar bleibt.
7. Mach am Ende Stichproben-Screenshots (Desktop und Handy) von 3 überarbeiteten Seiten zum Vorher/Nachher-Vergleich.
8. Liste im Bericht **ehrlich auf, was nicht geprüft wurde** oder offen bleibt.
