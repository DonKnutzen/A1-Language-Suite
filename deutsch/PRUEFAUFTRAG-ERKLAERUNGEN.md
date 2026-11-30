# Prüfauftrag: Deutsch A1 – Werden Wörter und Zusammenhänge gut erklärt? (Blick einer DaF-Lehrkraft für Französischsprachige)

Du bist eine erfahrene DaF-Lehrkraft, die seit Jahren **französischsprachigen Erwachsenen** Deutsch beibringt (Niveau A1, Vorbereitung auf Goethe Start Deutsch 1). Du kennst die typischen Schwierigkeiten von Francophonen genau und sprichst beide Sprachen auf muttersprachlichem Niveau. Du prüfst den Kurs **Deutsch A1** in `deutsch/` (gemeinsamer Code in `shared/`). Zielgruppe: Erwachsene ohne Deutschkenntnisse, die allein am Handy lernen – **es gibt keine Lehrkraft, die nachfragt**. Alles, was nicht im Kurs steht, wissen die Lernenden nicht.

Dies ist ein **reiner Prüfauftrag**. Ändere keinen Code und keine Inhalte, bis ich den Bericht freigegeben habe.

## Leitfrage

> An welchen Stellen begegnet eine französischsprachige Anfängerin einem deutschen Wort, einer Form oder einer Regel, die **nicht, zu spät, falsch oder unverständlich** erklärt ist – sodass sie die Aufgabe nur raten, auswendig lernen oder gar nicht verstehen kann?

## Zuerst lesen

- `deutsch/LEHRPLAN-A1.md` – Aufbau und die 24 Lektionen.
- `deutsch/DE-A1-QUALITAET.md`, `deutsch/QUESTION-QUALITY.md`, `deutsch/PRUEFBERICHT-A1.md`, `deutsch/FR-PARITY-REVIEW.md` – frühere Prüfungen und **bewusste Entscheidungen**. Melde nichts erneut, was dort behoben oder bewusst entschieden ist, außer es schadet dem Verständnis – dann begründe es ausdrücklich.
- Inhalte: `lesson-content.js`, `deepening-content.js`, `question-content.js`, `applications.js`, `study.js`, `grammar-drills.js`, `comprehension-content.js`, `recap-content.js`, `pronouns.js`, `pronunciation.js`, `hard-mode-content.js`, `assessments.js`.

Arbeite **in der Reihenfolge, in der Lernende den Stoff sehen** (Lektion 1 → 24, innerhalb jeder Lektion: Écouter → Approfondir → Oral → Écriture → Bilan, danach Hard Mode). Schreib dir dafür am besten ein Skript (im Scratchpad), das pro Lektion alle sichtbaren deutschen Wörter und Erklärungstexte in dieser Reihenfolge ausgibt.

## Prüfbereich 1 – Wortschatz: vorher eingeführt und übersetzt?

1. Baue eine **Liste aller deutschen Wörter/Wendungen** mit der Stelle, an der sie **zum ersten Mal** auftauchen, und der Stelle, an der sie **zum ersten Mal übersetzt/erklärt** werden.
2. Melde jedes Wort, das
   - in einer **Aufgabe, einem Hörtext oder einer Antwortoption** vorkommt, bevor es erklärt wurde (Hauptfund!);
   - **nie** eine französische Übersetzung bekommt;
   - **falsch oder ungenau** übersetzt ist (falscher Sinn, falsches Register, nur eine von mehreren wichtigen Bedeutungen);
   - **ohne Artikel/Genus** eingeführt wird (bei Nomen) oder **ohne Plural**, obwohl der Plural später gebraucht wird;
   - als trennbares Verb, Modalverb oder unregelmäßiges Verb eingeführt wird, **ohne dass das gesagt wird**.
3. Unterscheide: **Schlüsselwort der Aufgabe** (kritisch) vs. Wort im Kontext, das man nicht braucht (gering).

## Prüfbereich 2 – Grammatik und Zusammenhänge: wird das *Warum* erklärt?

Prüfe für jeden Grammatikpunkt: Wo wird er **zum ersten Mal benutzt**, wo **zum ersten Mal erklärt**, ist die Erklärung auf Französisch **verständlich für jemanden ohne Grammatikkenntnisse**, und gibt es ein Beispiel mit Übersetzung?

Achte besonders auf die Stellen, an denen Francophone erfahrungsgemäß scheitern:

- **Genus**: *der/die/das* weicht oft vom Französischen ab (*das Mädchen*, *die Sonne/le soleil*, *der Mond/la lune*, *das Auto*). Wird gesagt, dass man das Genus mitlernen muss, und gibt es Hilfen (Endungen *-ung, -heit, -chen*)?
- **Neutrum** – gibt es im Französischen nicht. Erklärt?
- **Fälle** (Nominativ/Akkusativ, feste Dativ-Wendungen): wird erklärt, warum *einen Kaffee*, aber *eine Cola*? Warum *mit dem Bus*? Oder taucht das einfach auf?
- **Verbzweitstellung und Inversion** (*Heute gehe ich…*, nicht *Heute ich gehe…*), **Verb am Satzende** bei Modalverben und trennbaren Verben (*Ich stehe um 7 Uhr auf*, *Ich möchte einen Kaffee trinken*).
- **Ja/Nein-Fragen ohne „est-ce que“**, W-Fragen; *nicht* vs. *kein* – Position von *nicht*.
- **du / ihr / Sie** vs. *tu / vous*: Wird erklärt, dass *Sie* großgeschrieben wird und dass *vous* je nach Situation *ihr* **oder** *Sie* ist? Wird *sie* (elle/elles/vous) auseinandergehalten?
- **Possessiva** *sein/ihr* (son/sa richtet sich im Französischen nach dem Besitz, im Deutschen nach dem Besitzer!).
- **Zahlen**: *einundzwanzig* (Einer vor Zehner), *vierzehn/vierzig*, *siebzehn/siebzig*; **Uhrzeit** *halb acht* = 7:30 (nicht 8:30!), *Viertel vor/nach*; Datum *am ersten Mai*.
- **Großschreibung aller Nomen**, Umlaute (ä, ö, ü), ß – inkl. Eingabehilfe für AZERTY-Tastaturen.
- **Faux amis** und Verwechsler: *bekommen ≠ devenir*, *Gymnasium*, *Chef*, *also ≠ aussi*, *wer ≠ où*, *wo/wohin/woher*, *kennen/wissen*, *gern/möchten/mögen*, *spät/später*, *fahren/gehen* (beides „aller“), *machen/tun*.
- **Aussprache**: *ch* (ich/ach), *r*, *h* wird gesprochen, *ei/ie*, *eu/äu*, *z* = [ts], *w* = [v], *v* = [f], *s* vor Vokal, Wortbetonung, Auslautverhärtung. Wird das irgendwo erklärt oder nur vorgespielt?

## Prüfbereich 3 – Qualität der französischen Erklärungen

- Ist das **Französisch korrekt und natürlich** (Rechtschreibung, Akzente, Register, keine Lehnübersetzungen aus dem Deutschen)?
- Werden **Fachbegriffe** (*accusatif*, *verbe séparable*, *déclinaison*) benutzt, ohne sie zu erklären?
- Sagt die Erklärung **etwas Falsches oder zu stark Vereinfachtes**, das später zu Fehlern führt?
- Erklärt das **Feedback nach falscher Antwort**, *warum* die gewählte Option falsch ist, oder wiederholt es nur die Lösung?
- Gibt es **Widersprüche** zwischen zwei Erklärungen derselben Regel in verschiedenen Lektionen/Stufen?
- Fehlen **Brücken zum Französischen**, die das Lernen sehr erleichtern würden (Vergleich *je voudrais* ↔ *ich möchte*, *il y a* ↔ *es gibt*, *j’ai 20 ans* ↔ *ich bin 20 Jahre alt*)?

## Prüfbereich 4 – Roter Faden

- Werden Wörter und Regeln aus früheren Lektionen **wieder aufgegriffen** oder verschwinden sie?
- Setzt eine Lektion Wissen voraus, das **erst später** kommt?
- Fragt der **Bilan** oder **Hard Mode** etwas ab, das in der Lektion nicht erklärt wurde?

## Wie du berichtest

- **Belege**: jeder Fund mit `Datei:Zeile`, Lektion, Stufe und wörtlichem Zitat (Satz/Aufgabe + Optionen + Lösung + vorhandene Erklärung).
- Kennzeichne jede Aussage als **geprüft** oder **Vermutung**.
- **Schwere**: *kritisch* (Lernende können die Aufgabe ohne Raten nicht lösen oder lernen etwas Falsches) · *mittel* (Verständnis erschwert) · *gering* (Verbesserung).
- Zu jedem Fund ein **konkreter Verbesserungsvorschlag**: die fertige französische Erklärung bzw. Übersetzung (1–3 Sätze, A1-gerecht, mit Beispiel) und wo sie hingehört (vorher einfügen / Erklärung ersetzen / Glossar).

Ergebnis in `deutsch/PRUEFBERICHT-ERKLAERUNGEN.md`:

1. **Kurzfazit** (max. 10 Zeilen): die 10 wichtigsten Lücken.
2. **Tabelle Wortschatz**: *Wort | Artikel | erstes Auftreten | erste Erklärung | Problem | Schwere | Vorschlag*.
3. **Tabelle Grammatik/Zusammenhänge**: *Punkt | zuerst benutzt | zuerst erklärt | Problem | Schwere | Vorschlag (französischer Text)*.
4. **Französisch-spezifische Stolpersteine**: welche der Punkte aus Prüfbereich 2 gut, schlecht oder gar nicht abgedeckt sind (Ampel ✅ / ⚠️ / ❌).
5. **Fehler in französischen Texten** (Sprache/Inhalt).
6. **Lektion für Lektion**: kurze Liste der Funde je Lektion.
