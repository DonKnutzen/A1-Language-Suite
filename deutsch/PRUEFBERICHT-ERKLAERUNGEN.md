# Prüfbericht Deutsch A1: Werden Wörter und Zusammenhänge gut erklärt?

Stand: 2026-11-30, Branch `claude/laughing-feynman-rq1gjn` (Basis `a33e5c5`). Prüfbericht; Umsetzung siehe „Umsetzungsstand“.
Blickwinkel: DaF-Lehrkraft für französischsprachige Erwachsene, die allein am Handy lernen.
Kennzeichnung: **[g]** = geprüft (im gerenderten Kurs gesehen oder im Code nachgewiesen), **[V]** = Vermutung oder Einschätzung.
Schwere: **kritisch** (die Aufgabe ist nur durch Raten lösbar, oder die Lernende lernt etwas Falsches) · **mittel** (das Verständnis wird erschwert) · **gering** (Verbesserung).

**Methode [g].** Ich habe die echte App (`deutsch/index.html`) in Chromium für alle 24 Lektionen gerendert und den sichtbaren Text in Lernreihenfolge ausgegeben: Écouter mit allen Audioseiten, „Mots utiles“ und „Liste de mots“, dann jede Approfondir-Seite mit „Bon à savoir“, dann Compréhension. Die Wörter vor dem Hard Mode kommen aus `A1LessonFoundations.preparationHtml(…,'hard')`. Dazu kommen alle Aufgaben mit Optionen, Lösung und Erklärung: Quiz, Seitenaufgaben, Themenpools, Compréhension, Bilan und Hard Mode (Lückentext, Hörtexte, Schreibauftrag). Die 💡-Karten (`shared/explain-de.js`) sind für alle Poolaufgaben ohne eigene Erklärung erzeugt. Ein Skript prüft für jedes deutsche Wort in Aufgaben und Hörtexten, ob es vorher in einer Wortliste, einem übersetzten Satz oder auf einer Erklärseite stand; die Treffer habe ich von Hand nachgeprüft. Oral und Écriture habe ich nicht eigens geprüft, weil sie laut `PRUEFBERICHT-A1.md` bewusst ausgeblendet sind. Die Recap-Seite „L’essentiel en un coup d’œil“ (`deutsch/recap-content.js`) ist geprüft, weil sie für jede abgeschlossene Lektion sichtbar ist (`shared/recap-sheet.js:39`).

Nicht erneut gemeldet sind Punkte, die in `DE-A1-QUALITAET.md`, `QUESTION-QUALITY.md`, `PRUEFBERICHT-A1.md` und `FR-PARITY-REVIEW.md` behoben oder bewusst entschieden sind. Dazu gehören: *haben* als Chunk in L4, Konjugationsseiten in L1, Lücken-Erklärungen in der Form „Satz = Kontext“, die Kognat-Fragen und ausgeblendetes Oral/Écrit. Ausnahmen begründe ich beim jeweiligen Fund.


**Umsetzungsstand (2026-11-30):** Alle Funde aus den Abschnitten 2, 3 und 5 sind umgesetzt. Die Glossen stehen in `shared/lesson-lexicon.js`, die DE-eigenen Anzeigen in `shared/vocabulary-trainer.js` (`germanCourseRows`, der Französischkurs bleibt unverändert) und der Plan in `shared/lesson-vocabulary-plan.js`. Neue „Bon à savoir“-Notizen in `shared/lesson-foundations.js`: Genus, Großschreibung, Tippen, *nicht*, *also*, *hier*, Dativ, Plural, *sein/ihr*, *es gibt*, *nach/zum/ins*, *wer*, *gern/möchte*, *antworten*. Die Wortlisten zeigen jetzt den Plural der Nomen (aus `dePlural`). Geändert sind außerdem Regeltexte, Aussprache und Écouter-Übersetzungen (`deepening-content.js`, `lesson-content.js`), die Seitenaufgaben (`page-checks.js`: *Der Name → er* statt *Der Tisch*, *Wir treffen uns am Montag* statt *Ich möchte dich treffen*) und die Recap-Seiten L3, L6, L9–L15, L17, L19 und L21–L23 (nur noch Stoff der Lektion). Versionen `?v=erklaerung-290`, DE-Cache angehoben. Der Test `tests/lexical-coverage.test.cjs` ignoriert die neue Pluralangabe beim Bedeutungsvergleich. Volle Suite: dieselben 23 Fehler wie vor der Änderung. Nicht ergänzt: *kennen/wissen*, das im Kurs nicht vorkommt.

---

## 1. Kurzfazit: die 10 wichtigsten Lücken

Insgesamt ist der Kurs gut erklärt. Wortlisten haben Artikel. Zahlen, Uhrzeit, Verbzweitstellung, du/ihr/Sie, sie/Sie, seit + Präsens und *bekommen ≠ devenir* sind vorbildlich. Die Lücken liegen an wenigen, aber typischen Stellen:

1. **halb = „et demie“** in der L4-Wortliste (`shared/lesson-lexicon.js:787`). Das ist genau die Falle *halb acht = 8 h 30*. Die Regelseite erklärt es richtig, die Liste lehrt es falsch. **kritisch**
2. **Genus und Neutrum werden nie als Regel erklärt.** Es fehlt der Satz: der/die/das = masculin/féminin/neutre, das Genus weicht oft vom Französischen ab, man lernt es mit. L1 fragt trotzdem „Der Tisch → er/sie/es?“ (`deutsch/page-checks.js:29`). **kritisch** für die Aufgabe, **mittel** für das Konzept.
3. **Die Recap-Seite lehrt Stoff, den die Lektion nicht hat**, und vereinfacht falsch: L13 „Passé : Perfekt“, L22 „weil“, L6 „Après la plupart des verbes … seul le masculin change“ (`deutsch/recap-content.js:27, 59, 95`). **kritisch**
4. **möchte wird in den Wortlisten als „mögen / lieben = aimer“ geführt** (`shared/lesson-lexicon.js:698`). Den Unterschied zwischen gern, mögen und möchten erklärt der Kurs nirgends. **mittel**
5. **es gibt = il y a** steht nur als Listeneintrag in L4 und wird nie erklärt. Der Hard Mode nutzt es in L8, L11, L13 und L20; L20 lehrt dazu „il y a du vent = es ist windig“. **mittel**
6. **Die Großschreibung aller Nomen wird nie als Regel gesagt**, nur für Sprachen, Tage und Monate. **mittel**
7. **Pluralbildung ist nie erklärt, die Wortlisten haben keinen Plural.** Die Compréhension L5 entscheidet über *zwei Schwestern / zwei Brüder*. **mittel**
8. **Die Stellung von *nicht* ist nie Regel**, es gibt nur Hinweise im Feedback von L14 und L24. **mittel**
9. **Faux amis ohne Warnung zur richtigen Zeit:** *hier* (L4/L5 gelistet, Warnung erst in L20), *also* (nur „donc“ in der Hard-Liste), *Karte* = „billet“ in L7, wo „mit Karte bezahlen“ geübt wird. **mittel**
10. **Zielangaben nach/zu/in werden nie gegenübergestellt.** *nach Berlin* wird ohne Regel benutzt. Dazu kommen Fachbegriffe vor ihrer Erklärung: *accusatif* in L6, erklärt erst in L8; *datif* in L5; *verbe séparable* nur im Feedback. **mittel**

---

## 2. Tabelle Wortschatz

Die meisten Wörter sind vor ihrer ersten Aufgabe übersetzt. Das Skript hat in 24 Lektionen etwa 190 Kandidaten gefunden; nach Abzug von Namen, falschen Distraktoren (*vierzigfünf*, *Fläschen*) und Wörtern mit französischem Kontextsatz blieben die unten genannten übrig [g].
Lesehilfe Spalte „erstes Auftreten / erste Erklärung“: L = Lektion, É = Écouter, A = Approfondir, C = Compréhension, B = Bilan, H = Hard Mode.

| Wort | Artikel | erstes Auftreten | erste Erklärung | Problem | Schwere | Vorschlag |
|---|---|---|---|---|---|---|
| halb | – | L4 É, Regel `deepening-content.js` (halb fünf = 4 h 30) | L4 Wortliste: „halb = et demie (heure)“ (`shared/lesson-lexicon.js:787`) [g] | Der Listeneintrag widerspricht der Regel und verleitet zu *halb acht = 8 h 30*, dem klassischen Fehler. | kritisch | Glossar ersetzen: « **halb** + heure suivante = la demie *avant* cette heure : halb acht = 7 h 30 (pas 8 h 30). » |
| möchte / mögen / lieben | – | L4 A „Ich möchte dich treffen“ (`page-checks.js:126`) | Wortliste L2, L4, L6, L7, L8: „mögen = aimer · lieben = aimer“; der Lexikoneintrag zählt *möchte, möchten* als Formen (`shared/lesson-lexicon.js:698`) [g] | Die Lernende verknüpft *möchte* mit „aimer“. *mögen* und *lieben* stehen beide als „aimer“ ohne Unterschied; *mag* kommt nie vor. | mittel | Glossar: « **ich möchte** = je voudrais (demande polie). **ich mag** = j’aime bien (goût). **Ich spiele gern** = j’aime jouer (activité). **lieben** = aimer (d’amour, très fort). » *möchte* aus den Suchformen von mögen/lieben herausnehmen. |
| die Karte | die ✓ | L7 C „Ich möchte mit Karte bezahlen.“ (`comprehension-content.js`, L7) | L7 Liste: „die Karte = le billet (de spectacle)“ (`shared/lesson-foundations.js:2577`, Lexikon `:876`) [g] | Die Liste gibt nur eine Bedeutung, und gerade die falsche für L7: Hier ist die Bankkarte gemeint. | mittel | Glossar: « die Karte = la carte (bancaire, de visite) ; le billet (concert) ; mit Karte bezahlen = payer par carte. » |
| also | – | L2 H „…M-E-I-E-R, also mit …“; L4 H „um halb fünf, also um sechzehn Uhr dreißig“ (`hard-mode-content.js:795, 963`); L11 H | erst in der Hard-Liste: „also = donc / alors“ (`shared/lesson-lexicon.js:676`) [g] | Ein klassischer faux ami. Liest die Lernende *also* als „aussi“, versteht sie zwei Uhrzeiten statt einer. | mittel | In L4 „Bon à savoir“ einfügen: « **also** ≠ aussi ! also = donc, c’est-à-dire : halb fünf, also 16 h 30. *Aussi* se dit **auch**. » |
| hier | – | L4 Liste „gestern = hier“, L5 Liste „hier = ici“, ab L5 laufend „Hallo, hier ist …“ | Die Warnung kommt erst in der Aussprache von L20: „hier (ici, pas « hier » en français)“ (`lesson-content.js:1010`) [g] | Die Warnung kommt 15 Lektionen zu spät. In L4/L5 stehen *gestern = hier* und *hier = ici* ohne Hinweis nebeneinander. | mittel | Glossar L5: « **hier** = ici (≠ français « hier ») ; « hier » se dit **gestern**. » |
| es gibt | – | L8 H „Es gibt eine Küche…, aber keinen Balkon“ (`hard-mode-content.js:1926`), L11 H, L13 H, L20 H „Es gibt viel Wind“ (`:4448`) | nur L4-Liste „es gibt ein Café = il y a un café“; Regel nur im Recap L8 (`recap-content.js:37`) [g] | Wird nie erklärt, auch nicht die Akkusativ-Form (*keinen*). L20 lehrt „Il y a du vent = Es ist windig“, der Hard Mode sagt dann „Es gibt viel Wind“, ohne Erklärung. | mittel | L8 „Bon à savoir“: « **il y a** + chose = **es gibt** + accusatif : Es gibt einen Balkon. Attention : « il y a deux ans » = **vor** zwei Jahren (L11), et la météo se dit avec **es ist** : Es ist windig. » |
| Bruder → Brüder, Schwester → Schwestern | der/die ✓ | L5 C „Ja, einen Bruder und zwei Schwestern.“ / Option „zwei Brüder und eine Schwester“ (`comprehension-content.js:212, 233`) | nie [g] | Die Lösung hängt am Plural, den der Kurs nicht zeigt. Die Zahl hilft, aber *Brüder* mit Umlaut ist neu. | mittel | Liste L5: « der Bruder, **die Brüder** · die Schwester, **die Schwestern** » und allgemein den Plural in die Wortlisten aufnehmen (siehe G9). |
| der Tisch | der ✓ | L1 A „Der Tisch, la table : quel pronom le remplace ?“ (`page-checks.js:29`) | nur in der Feedback-Erklärung („Tisch est masculin…“) [g] | Das Wort kommt in L1 sonst nicht vor, und die Regel „der = masculin“ fehlt. Schon im `PRUEFBERICHT-A1` 6.2 erwähnt und noch offen; erneut gemeldet, weil die Aufgabe ohne Raten nicht lösbar ist. | kritisch | Vor die Aufgabe die Regel G1 setzen, oder ein L1-Wort nehmen: « Der Name, le nom : quel pronom ? → er ». |
| dich | – | L4 A „Ich möchte dich treffen.“ mit Optionen *dich / du / treffen dich* (`page-checks.js:126`, Notiz `lesson-foundations.js:1681`) | nie als Form (nur „uns = nous“) [g] | Die Aufgabe prüft *dich ≠ du*, das Akkusativpronomen ist aber nicht eingeführt; *möchte* kommt erst in L6. Laut `PRUEFBERICHT-A1` 3.4 sollte der Satz gestrichen werden, ist aber noch da. | mittel | Streichen oder vorher erklären: « **dich** = te (objet direct) : Ich sehe dich = je te vois. **du** = tu (sujet). » |
| ledig | – | L5 É „Ich bin ledig.“ | Wortliste ✓ „ledig = célibataire“, aber die Regel schreibt „ledig, verheiratet (marié·e), geschieden (divorcé·e)“ ohne Übersetzung bei *ledig* (`deepening-content.js:1110`) [g] | Die Übersetzung fehlt in der Regel, die anderen beiden Wörter haben eine. | gering | « … ledig (célibataire), verheiratet (marié·e), geschieden (divorcé·e). » |
| Antwort | die ✓ | L18 A Aussprache „Frage (question), Antwort, Lösung (solution)“ (`deepening-content.js:3424` ff.) | Wortliste L18 ✓ [g] | In der Aufzählung fehlt nur bei *Antwort* die Übersetzung. | gering | « Antwort (réponse) ». |
| die Speisekarte / das Menü | ✓ | L6 É „Die Speisekarte, bitte. = Le menu, s’il vous plaît.“ | Regel: „die Speisekarte, le menu“ (`deepening-content.js:1287`); Liste: „die Speisekarte = la carte · das Menü = le menu“ (`lesson-lexicon.js:853`) [g] | Widersprüchlich. Im Französischen ist *le menu* das Festpreisgericht (= *das Menü*); die Speisekarte heißt *la carte*. | gering | Regel und Écouter: « die Speisekarte = la carte ; das Menü = le menu (formule à prix fixe). La carte, s’il vous plaît. » |
| der Bindestrich | der ✓ | L2 É „mit Bindestrich = avec trait d’union“ | Liste: „le tiret“ (`shared/vocabulary-content.js:491`) [g] | Zwei verschiedene Übersetzungen; bei Namen wie *Anna-Maria* ist *trait d’union* richtig. | gering | Liste: « der Bindestrich = le trait d’union (Anna-Maria) ». |
| um | – | L4 | Liste: „um = à (une heure) · um = autour de“ (`lesson-lexicon.js:794`) [g] | *autour de* ist auf A1 selten und verwässert die Regel „um + heure“. | gering | Nur « um + heure = à : um acht Uhr ». |
| fehlen, in Ordnung | – | L19 H „Was fehlt Ihnen?“, „mein Kopf ist in Ordnung“ (`hard-mode-content.js:4311`) | Hard-Liste: „fehlen = manquer“, „in Ordnung = en ordre / sans problème“ [g] | Die wörtliche Glosse führt bei „Was fehlt Ihnen?“ in die Irre; *en ordre* ist belgisch-schweizerisch. | gering | « Was fehlt Ihnen? = Qu’est-ce qui ne va pas ? · in Ordnung = ça va, en bon état ». |
| Regen / Schnee / Sonne | der/der/die | L20 C Feld „Météo | Regen | Schnee | Sonne“ | erst in der Hard-Liste nach der Compréhension [g] | Das Lösungswort *Regen* steht vor seiner Übersetzung; ableitbar aus *es regnet*. | gering | Liste L20: « der Regen = la pluie · der Schnee = la neige · die Sonne = le soleil ». |
| aber | – | L1 B „Ich wohne in Berlin, aber ich komme aus Kanada.“ | L6 Liste [g] | Ein Kontextwort; die Frage ist ohne *aber* lösbar. | gering | Liste L1: « aber = mais ». |
| erst | – | L12 H „Ich habe erst um elf Uhr Zeit.“; L24 B „aber erst um acht“ | nur im Feedback von L24 [g] | *erst* = „seulement / pas avant“ fehlt; die Lernende liest es leicht als „d’abord“ (*zuerst*). | gering | Liste L12: « **erst** um elf = seulement à onze heures (pas avant) ; ≠ **zuerst** = d’abord ». |
| passen | – | L7 H „Die passt.“ | L20 Hard-Liste [g] | Erklärt wird es erst 13 Lektionen später. | gering | Hard-Liste L7: « passen = aller (taille) ». |
| sollen | – | L14 Liste „sollen = devoir (demande / recommandation)“ | L15 „Soll ich … ?“ als Chunk [g] | Wird gelistet, bevor es gebraucht wird; die Formen fehlen. | gering | Aus der L14-Liste nehmen und in L15 einführen: « Soll ich … ? = Est-ce que je dois … ? / Tu veux que je … ? ». |
| legen / stellen / setzen | – | L18 Liste: alle drei „= mettre“ (`lesson-lexicon.js:1098`) [g] | – | Drei Verben ohne Unterschied; für A1 nicht nötig. | gering | Streichen oder: « legen = poser à plat · stellen = poser debout ». |
| zum Kino | – | L3 Liste „zum Kino (zu + dem) = vers le cinéma“ | – [g] | Unnatürlich, und es konkurriert mit *ins Kino = au cinéma* (L10, L12). | gering | Streichen (themenfremd, schon in `PRUEFBERICHT-A1` 6.2 erwähnt). |

**Artikel, Genus und Verbtyp beim Einführen [g]:** Alle Nomen in den Wortlisten haben einen Artikel ✅. Kein Eintrag hat einen Plural ❌ (G9). Unregelmäßige Verben sind gekennzeichnet: *sein, haben, sprechen, können, fahren, nehmen/nimm, lesen, müssen, dürfen, fallen* ✅. *sehen* (L5-Liste) hat keinen Hinweis; *sieht* steht in L8 nur als Distraktor (gering). Trennbare Verben sind beim ersten Gebrauch erklärt: L9 *mitbringen*, L13 *abfahren/ankommen* ✅. Das Wort „verbe séparable“ steht aber nur im Feedback (G11).

---

## 3. Tabelle Grammatik und Zusammenhänge

| # | Punkt | zuerst benutzt | zuerst erklärt | Problem | Schwere | Vorschlag (französischer Text, Ort) |
|---|---|---|---|---|---|---|
| G1 | **Genus der/die/das, Neutrum** | L1 A „das Kind → es“ in der Tabelle (`study.js:245`), „Der Tisch → er“ (`page-checks.js:29`) | nie als Regel. Nur Tabellenköpfe masculin/féminin/neutre (L8), Recap L5 „Trois genres“ (`recap-content.js:23`), L21 „se mémorisent avec leur article“ [g] | Die Begriffe fehlen: dass es ein drittes Geschlecht gibt, dass *das Mädchen* sächlich ist, dass *die Sonne* weiblich und *der Mond* männlich ist und Endungen wie *-ung* helfen. Die Lernende kann „Der Tisch → er“ nur raten. | kritisch | **L1, Seite „Pronoms et verbe sein“, vor der Tabelle einfügen:** « Chaque nom allemand a un genre : **der** = masculin, **die** = féminin, **das** = neutre (ni masculin ni féminin — ce genre n’existe pas en français). Le genre allemand ne suit pas le français : *die Sonne* (le soleil), *der Tisch* (la table), *das Mädchen* (la fille). Apprends toujours le nom avec son article. Aide : les noms en **-ung, -heit, -keit** sont féminins (*die Wohnung*), les noms en **-chen** sont neutres (*das Mädchen*). » |
| G2 | **Recap „L’essentiel“ ≠ Lektion** | – | – | (a) **L13: „Passé : Perfekt“** mit *gebucht, gefahren* (`recap-content.js:59`); der Kurs lehrt nirgends das Perfekt [g]. (b) **L22: „weil – le verbe va à la fin“** (`:95`), nicht gelehrt. (c) **L6: „Après la plupart des verbes (nehmen, möchten, haben, essen…), seul le masculin change“** (`:27`): Das ist falsch vereinfacht, denn nach *sein* steht kein Akkusativ (*Das ist ein Kaffee*). (d) Die L3-Recap hat eine *haben*-Tabelle (`:15`); die Lektion bringt *haben* erst in L5. (e) Die L11-Recap hat die Modaltabelle mit *wollen/müssen* (`:51`), die Lektionen erst in L12/L15. (f) Die L12-Recap nennt *sehen, essen, treffen* (`:55`), nicht gelehrt. (g) L19 „Mir tut der Kopf weh“ (`:82`), L14 „Mir tut der Rücken weh“, L17 „Könnten Sie“: Konstruktionen, die die Lektion nicht verwendet (sie lehrt *Mein Kopf tut weh*). | kritisch | **Recap ersetzen** (nur Stoff der Lektion). L13: « Verbes séparables : Der Zug fährt um 8 Uhr **ab** ; er kommt um 10 Uhr **an**. · für zwei Nächte. » L22: « zurückrufen : Ich rufe Sie morgen **zurück**. · dir / Ihnen (à qui ?) · mich / Sie (qui ?) ». L6: « Le **produit commandé** est l’objet direct (accusatif) : ein → **einen** au masculin seulement (einen Kaffee, eine Suppe, ein Wasser). Après **sein**, pas de changement : Das ist ein Kaffee. » L19: « Mein Kopf **tut** weh · Meine Beine **tun** weh ». |
| G3 | **Akkusativ: Begriff** | L2 „den Namen“ („l’accusatif sera expliqué plus tard“), L5 „Après haben, le masculin devient einen“ | L6 benutzt „à l’accusatif“ (`deepening-content.js:1195`); erklärt wird der Begriff erst in L8 (`shared/grammar-ui.js:37`: „L’accusatif marque souvent l’objet direct“) [g] | Der Fachbegriff steht zwei Lektionen vor seiner Erklärung. Die Regel „warum einen Kaffee, aber eine Suppe“ ist in L6 selbst gut erklärt ✅. | mittel | **L6, Regel, nach „à l’accusatif“:** « (accusatif = la forme du nom qui subit l’action, l’**objet direct** : *je prends **quoi** ? → einen Kaffee*). » |
| G4 | **Dativ: Begriff** | L2 „mit einem Punkt“, L5 „mit meiner Frau (c’est le datif)“ | Nie als Begriff erklärt. Chunks mit kurzer Begründung in L9 (*mit dem/der*), L10 (*im/in der*), L11 (*seit*), L14 (*beim*), L15 (*bei mir*), L17 (*mir*) ✅ [g] | „datif“ fällt ohne Erklärung; die Lernende weiß nicht, was das ist. Kein Gesamtüberblick (schon B7 im `PRUEFBERICHT-A1`). | mittel | **L5 „Bon à savoir“ ergänzen:** « Le **datif** est une autre forme des petits mots devant le nom. Il vient après certaines prépositions comme **mit, bei, seit, zu, von** : mit **dem** Bus, mit **der** Bahn, mit **meiner** Frau. Pour l’instant, apprends ces groupes entiers. » |
| G5 | **Ziel: nach / zu / in(s)** | L1 Kontrast „Ich fahre nach Kanada“ (Distraktor); L4 B „Im November komme ich nach Berlin“ | *zum/zur* L9, *ins* L12, *nach Hause* L12; *nach* + Stadt/Land nie [g] | Für „aller à“ gibt es drei deutsche Wege; nie nebeneinander erklärt. | mittel | **L9 „Bon à savoir“:** « Pour dire où l’on va (« à ») : **nach** + ville ou pays (nach Berlin, nach Kanada) ; **zum / zur** + lieu ou personne (zum Bahnhof, zur Post) ; **ins** + bâtiment neutre (ins Kino, L12). Pour l’endroit où l’on est : **in** Berlin, **im** Kino. » |
| G6 | **Stellung von *nicht*** | L1 „Ich wohne nicht in Paris“, L4 „Ich kann nicht kommen“, L12 „nicht gern“, L16 „steigen Sie nicht aus“ | Nie als Regel. Nur im Feedback: L14 „nicht avant l’infinitif final“, L24 „nicht vient en fin de phrase“ (`page-checks.js:527`) [g] | Francophone setzen *nicht* gern direkt hinter das Verb wie „ne … pas“ (*Ich verstehe nicht das*). | mittel | **L4 „Dire que l’on n’est pas disponible“ ergänzen:** « **nicht** n’entoure pas le verbe comme « ne … pas ». Il se place **à la fin** de la phrase simple (Ich verstehe das **nicht**), mais **devant** l’infinitif final, un lieu ou un adjectif : Ich kann **nicht** kommen · Ich wohne **nicht** in Paris · Das ist **nicht** teuer. » |
| G7 | **Großschreibung aller Nomen** | L1 | Nur Einzelregeln: Sprachen (L1), Tage, Monate (L4), *Ihr* (L18) [g] | Die allgemeine Regel fehlt, obwohl getippte Nomen (*Bindestrich, Geburtsort, Kopfschmerzen*) vorkommen. | mittel | **L1, Regel „Dire qui on est“:** « En allemand, **tous les noms** prennent une majuscule, pas seulement les noms propres : der **N**ame, die **S**prache, das **H**obby. » |
| G8 | ***es gibt* ↔ il y a** | L4-Liste | Recap L8 [g] | siehe Wortschatztabelle | mittel | siehe dort (L8). |
| G9 | **Plural der Nomen** | L5 *Kinder, Eltern*; L7 *Äpfel, Flaschen*; L13 *Nächte*; L19 *Beine, Tabletten* | Nur einzelne Formen an der Stelle des Gebrauchs ✅. Keine allgemeine Regel; der Plural fehlt in den Listen; Recap L7 (`recap-content.js`) [g] | Die Lernende weiß nicht, dass der Plural nicht vorhersagbar ist und mitgelernt werden muss. Im Bilan wird er getippt (*Flaschen, Nächte, Tagen*). | mittel | **L7, Regel „Prix et quantités“, ergänzen:** « Le pluriel allemand ne se forme pas avec un simple -s : der Apfel → die **Ä**pfel, die Flasche → die Flasche**n**, das Kind → die Kind**er**. Apprends chaque nom avec son article **et** son pluriel. Au pluriel, l’article est toujours **die**. » Dazu Wortlisten: « der Apfel, *die Äpfel* ». |
| G10 | **Possessiv sein/ihr nach dem Besitzer** | L5 | L5 Tabelle: „ihr = son / sa / ses (à elle) … sein = son / sa (à lui)“ (`study.js:304`) und gute Seitenaufgaben („Le possesseur est Anna : ihr“) [g] | Inhaltlich richtig, aber die Brücke zum Französischen fehlt: Im Französischen richtet sich *son/sa* nach dem Besitz, im Deutschen *sein/ihr* nach dem Besitzer. Das ist der häufigste Fehler (*Anna und sein Bruder*). | mittel | **L5, „Possessifs utiles“, vor der Tabelle:** « Attention : en français, **son / sa** dépend de l’objet possédé (son frère, sa sœur). En allemand, on regarde d’abord **le possesseur** : à lui → **sein**, à elle → **ihr**. *Anna und **ihr** Bruder* = Anna et son frère. *Paul und **seine** Schwester* = Paul et sa sœur. » |
| G11 | **Trennbare Verben: Begriff** | L9 *umsteigen, mitbringen* | L9 „mit reste à la fin“, L13 „se séparent au présent“ ✅; das Wort „verbe séparable“ nur im Feedback (`question-content.js:934`) [g] | Die Lernende kennt den Begriff aus dem Feedback, aber nicht die Erkennungshilfe (betonte Vorsilbe, L23). | gering | **L13, Regel:** « On les appelle **verbes séparables** : la petite partie accentuée (**ab**, **an**, **mit**, **zurück**) va à la fin de la phrase. Avec können/möchte, le verbe reste entier : Ich möchte **abfahren**. » |
| G12 | ***also*, *hier*, *wer* als faux amis** | L2/L4/L5 | teilweise [g] | *bekommen* (L23) ✅ und *hier* (L20) sind gewarnt, aber spät; *also* und *wer ≠ où* nicht. | mittel | **Glossar/Bon à savoir L1 und L5:** « **wo** = où · **wer** = qui (piège : *wer* ressemble à « où »). » Weitere Texte siehe Wortschatztabelle. |
| G13 | **gern / mögen / möchten** | L4 (möchte), L6 *gern = avec plaisir*, L12 *gern = aimer faire* | Nie gegenübergestellt [g] | siehe Wortschatztabelle | mittel | **L12, „Bon à savoir“:** « **Ich spiele gern** Tennis = j’aime jouer au tennis (verbe + gern). **Ich möchte** einen Kaffee = je voudrais (demande). Ne dis pas *Ich möchte Tennis* pour « j’aime le tennis ». » |
| G14 | ***antworten* + mir, Imperativ *antworte*** | L22 É „Bitte antworte mir.“; Bilan „Bitte antworten Sie ___.“ → *mir* (`question-content.js:701`) | Nie. L22 „Bon à savoir“ erklärt nur *schicken* (dir/Ihnen) und *zurückrufen* (mich) [g] | Die getippte Lösung *mir* ist nur als Chunk ableitbar. Warum *antworte* mit -e (*ruf*, *geh* ohne -e) wird nicht gesagt. | gering | **L22 „Bon à savoir“ ergänzen:** « **antworten** (répondre **à** quelqu’un) prend aussi le datif : Antworte **mir** ! Comme le radical finit par -t, on garde un -e à l’impératif : antwort**e**. » |
| G15 | ***zwei Tage* ohne *seit*** | L14 É „Ich bin zwei Tage krank. = Je suis malade pour deux jours.“ (`deepening-content.js:2794`) | L14 „Sans seit, zwei Tage indique une durée à venir“ (`lesson-foundations.js:2213`) [g] | Zu stark vereinfacht: *zwei Tage* ist eine Dauer, nicht automatisch Zukunft. Die französische Übersetzung ist ungewöhnlich. [V] Spätere Fehler wie *Ich war zwei Tage krank* = „durée à venir“? | gering | « Sans seit, **zwei Tage** indique seulement une durée (pendant deux jours) : Ich kann zwei Tage nicht kommen = je ne peux pas venir pendant deux jours. » Écouter-Satz ersetzen durch « Ich bin seit zwei Tagen krank. » |
| G16 | **Aussprache: r, Auslautverhärtung, s vor Vokal, äu, Wortakzent** | ab L1 | *r*: nur L22 „R varie selon les régions“ (`lesson-content.js:1115`); die anderen nie [g] | Auslautverhärtung (*Tag* [k], *Abend* [t], *Hund*) und stimmhaftes *s* (*Sonntag, sie, sieben*) sind typische Akzentquellen bei Francophonen. Den Wortakzent auf der ersten Silbe erwähnen nur L10 und L23. | mittel | **L1 Aussprache:** « **s** devant une voyelle se prononce [z] : **S**ie, **s**ieben, **S**onntag. » · **L4:** « En fin de mot, **b, d, g** se prononcent **p, t, k** : Ta**g** [k], Aben**d** [t]. » · **L3:** « L’accent tombe en général sur la **première syllabe** : **Mon**tag, **Va**ter (≠ français, accent à la fin). » · **L10:** « **äu** se prononce comme **eu** : « oï » dans Verk**äu**fer. » · **L1/L2:** « Le **r** allemand se prononce au fond de la gorge, proche du r français ; en fin de mot (**-er**), il devient presque un « a » : Lehr**er**. » |
| G17 | **Umlaut/ß tippen (AZERTY, Handy)** | L2, getippte Bilan-Lücken ab L1 | Sonderzeichen-Knöpfe in Übung und Hard Mode ✅ (`shared/exercise-engine.js:8`, `deutsch/hard-mode.js:264`) [g] | Nirgends steht, dass *ae/oe/ue/ss* im Bilan zählen (`question-content.js:809`), Umlaute im Hard Mode aber streng sind (`hard-mode.js:11`). Auch der Hinweis „lange drücken auf u → ü“ fehlt. | gering | **L2, Regel „Lettres et signes“:** « Pour taper ä, ö, ü, ß : utilise les boutons sous le champ, ou garde le doigt appuyé sur **a, o, u, s** sur le clavier du téléphone. Dans le bilan, **ae, oe, ue, ss** sont acceptés ; dans le mode difficile, écris le vrai **ä, ö, ü**. » |

---

## 4. Französisch-spezifische Stolpersteine (Ampel)

✅ gut abgedeckt · ⚠️ teilweise, spät oder widersprüchlich · ❌ fehlt oder ist falsch

| Stolperstein | Ampel | Beleg / Befund |
|---|---|---|
| Genus weicht vom Französischen ab, mit Artikel lernen | ⚠️ | Artikel in allen Listen; Feedback „même si table est féminin en français“ (L1, L8, L20). Keine Regel, keine Endungshilfe (G1). |
| Neutrum | ❌ | Nur „es : nom neutre (das Kind → es)“ in der Tabelle (`study.js:245`); *das Mädchen* ohne Kommentar (G1). |
| Akkusativ (einen Kaffee / eine Cola) | ✅ | L6 Regel und Feedback, L8 Tabelle; der Begriff kommt zu früh (G3). |
| Feste Dativ-Wendungen (mit dem Bus) | ✅ | L9 „Après mit, l’article prend la forme du datif“; der Begriff selbst fehlt (G4). |
| Verbzweitstellung, Inversion | ✅ | L1 „In Berlin wohne ich“, L10/L12/L20, L24-Tabelle (sehr gut). |
| Verb am Satzende (Modal, trennbar) | ✅ | L2 „le deuxième verbe reste à l’infinitif à la fin“, L9, L13, L15. |
| Ja/Nein-Frage ohne „est-ce que“, W-Fragen | ✅ | L1 „Sans mot interrogatif, le verbe vient en premier“, L24-Tabelle. |
| nicht vs. kein | ✅ | L4, L8, L16 (eher zu oft wiederholt, siehe `PRUEFBERICHT-A1`). |
| Stellung von nicht | ⚠️ | Nur Feedback-Splitter (G6). |
| du / ihr / Sie, vous → ihr oder Sie, Sie groß | ✅ | L1-Tabelle, Pronomen-Pool („Tu parles à Anna et Léa → ihr“, „poliment à deux clients → Sie“). |
| sie (elle / elles / vous) | ✅ | L1 „sie ou Sie ?“ (`pronouns.js:25`), Aufgabe „Anna und Paul? Sie wohnen…“. |
| sein / ihr nach dem Besitzer | ⚠️ | Richtig erklärt, die französische Brücke fehlt (G10). |
| Zahlen: einundzwanzig, vierzehn/vierzig, siebzehn/siebzig | ✅ | L3 Regel, Aussprache *vierzehn/vierzig*, Bilan-Erklärungen. |
| Uhrzeit: halb, Viertel vor/nach | ⚠️ | Regel und Aufgaben vorbildlich; die Wortliste sagt „halb = et demie“ (kritisch, Wortschatztabelle). |
| Datum: am ersten Mai | ✅ | L3 Ordinalregel inkl. *erste, dritte, siebte, achte*. |
| Großschreibung aller Nomen | ⚠️ | Nur Sprachen, Tage, Monate (G7). |
| Umlaute, ß | ✅ | L2 Buchstabennamen, Eszett, Aufgaben *Weiß/Weiss*. |
| Eingabehilfe AZERTY / Handy | ⚠️ | Knöpfe vorhanden, keine Anleitung (G17). |
| bekommen ≠ devenir | ✅ | L23 „ce n’est pas « devenir »“ (`deepening-content.js:4407`). |
| Gymnasium, Chef | ✅ (n/a) | *Gymnasium* kommt nicht vor; *Chef* = chef (Vorgesetzter) ist im Französischen gleich. |
| also ≠ aussi | ⚠️ | Nur „donc / alors“ in der Hard-Liste, keine Warnung. |
| wer ≠ où, wo / wohin / woher | ⚠️ | wo/woher L1, wohin L12 ✅; *wer* ohne Warnung. |
| kennen / wissen | ❌ | Nicht im Kurs. [V] Für Start Deutsch 1 ist „Ich weiß nicht“ nützlich; geringe Priorität. |
| gern / möchten / mögen | ❌ | Fehlglosse „mögen / lieben“ für *möchte*; keine Gegenüberstellung (G13). |
| spät / später | ✅ | L4 Liste; L10 „Ich komme später“. |
| fahren / gehen (beides „aller“) | ✅ | L1 Liste „gehen = aller à pied / fahren = aller en véhicule“, L9. |
| machen / tun | ✅ (n/a) | *tun* nur in *wehtun* (L19, erklärt). |
| hier ≠ hier | ⚠️ | Warnung erst in L20. |
| il y a ↔ es gibt / vor | ⚠️ | *vor = il y a* (L11) ✅; *es gibt* nie erklärt. |
| je voudrais ↔ ich möchte / hätte gern | ✅ | L6 „mot à mot « j’aurais volontiers »“. |
| j’ai 20 ans ↔ ich bin 20 Jahre alt | ✅ | L1 „pas avec haben“, Bilan. |
| seit + Präsens wie im Französischen | ✅ | L11 „le français utilise aussi le présent“. |
| Futur mit Präsens (Morgen ist es warm) | ✅ | L20 „Tu n’as pas besoin d’un nouveau temps verbal“. |
| j’ai mal à… ↔ Mein Kopf tut weh / Ich habe Kopfschmerzen | ✅ | L14, L19. |
| Aussprache ch (ich/ach) | ✅ | L5 *ich*, L11 *sprechen*, L13 *Nacht*. |
| Aussprache r | ⚠️ | Ein Satz in L22. |
| Aussprache h | ✅ | L14 „h est un souffle audible“. |
| ei / ie | ✅ | L1, L19, L20. |
| eu / äu | ⚠️ | *eu* L7, L11 ✅; *äu* nie. |
| z = [ts], w = [v], v = [f] | ✅ | L3, L8, L22. |
| s vor Vokal [z] | ❌ | Nie. |
| Wortbetonung | ⚠️ | L10, L23 (Vorsilbe), L24 (Satz); keine Grundregel. |
| Auslautverhärtung | ❌ | Nie. |
| ö / ü | ✅ | L6, L16. |
| sch, st, sp | ✅ | L9, L12. |

---

## 5. Fehler in französischen Texten (Sprache und Inhalt)

| # | Stelle | Zitat | Problem | Vorschlag | Schwere |
|---|---|---|---|---|---|
| F1 | L4 Liste, `shared/lesson-lexicon.js:787` | „halb = et demie (heure)“ | Inhaltlich falsch (Wortschatztabelle). | siehe dort | kritisch |
| F2 | Recap L6, `deutsch/recap-content.js:27` | „Après la plupart des verbes (nehmen, möchten, haben, essen…), seul le masculin change.“ | Zu stark vereinfacht; führt zu *Das ist einen Kaffee*. | siehe G2 | kritisch |
| F3 | L6 Regel, `deutsch/deepening-content.js:1287`; Écouter `deutsch/app.js` (L6) | „die Speisekarte, le menu“ / „Die Speisekarte, bitte. = Le menu, s’il vous plaît.“ | In Frankreich heißt das *la carte*; *le menu* ist die Formel. Widerspricht der Liste. | « La carte, s’il vous plaît. » | gering |
| F4 | L15, `shared/lesson-foundations.js:2295`; Seitenaufgabe L15 | „Ich freue mich auf die Feier. = Je me réjouis de la fête.“ | Lehnübersetzung; in Frankreich unüblich (belgisch-schweizerisch). | « J’ai hâte d’être à la fête. » | gering |
| F5 | L15 Aussprache, `deutsch/lesson-content.js:749` | „comme à la fin de l’anglais sing“ | Setzt Englischkenntnisse voraus. | « comme à la fin de **parking** en français ». | gering |
| F6 | L14 Écouter, `deutsch/deepening-content.js:2704` | „Ich habe seit heute Husten. = Je tousse depuis aujourd’hui.“ | In beiden Sprachen unnatürlich (schon als GERING bekannt, hier aber als Lernsatz). | « Ich habe seit heute Morgen Husten. = Je tousse depuis ce matin. » | gering |
| F7 | L14 Écouter, `deutsch/deepening-content.js:2794` | „Je suis malade pour deux jours.“ | Holprig; siehe G15. | « Je suis malade depuis deux jours » (mit *seit*-Satz). | gering |
| F8 | L19 Hard-Liste | „in Ordnung = en ordre“ | Belgizismus. | « ça va, en bon état » | gering |
| F9 | L2 Liste, `shared/vocabulary-content.js:491` | „der Bindestrich = le tiret“ | Widerspricht „avec trait d’union“. | « le trait d’union » | gering |
| F10 | L1 Bilan und weitere, `deutsch/question-content.js:858` | „Im Text steht « … » : Anna parle …“ | Deutsch mitten in der französischen Erklärung (R12 im `PRUEFBERICHT-A1`, weiterhin offen). | « Le texte dit « … » : … » | gering |
| F11 | Typografie: fehlendes Leerzeichen vor « ; » | L3 „au nombre; les exceptions“, L6 „einen Kaffee; avec“, L9 „forme de base; umsteigen“ und „consigne ici; les autres“, L10 „der Schule; in der“, L11 „continue; le français“, L12 „groupe; la même“ und „à la fin; il ne“, L13 „pluriel; les nombres“, L14 „médecin; il ne“, L17 „au datif; den Stift“, L20 „es schneit; il ne“, L15/L9-Liste „sur; auf jemanden“ (Quellen: `deepening-content.js`, `lesson-foundations.js`) | Sonst überall « ; » mit Leerzeichen. | Leerzeichen (geschützt) einfügen. | gering |
| F12 | L9 Écouter | „Gehen Sie zurück. = Revenez en arrière.“ | Leicht pleonastisch. | « Retournez sur vos pas. » oder « Faites demi-tour. » | gering |
| F13 | L6 Regel vs. Seitenaufgabe, `lesson-foundations.js:1778` und `page-checks.js:167` | „Wir hätten gern zwei Kaffees.“ / „Wir ___ gern zwei Kaffee.“ | Beides korrekt, aber unkommentiert nebeneinander. | In „Bon à savoir“: « On dit aussi *zwei Kaffee* en commandant. » | gering |

**Feedback nach falscher Antwort [g]:** Seitenaufgaben, Transfer- und Lese-Bilanfragen begründen, warum die Distraktoren falsch sind ✅ (Beispiel L5: „La terminaison dépend du nom Vater, masculin, pas de Lena qui parle“). Für Poolaufgaben liefert die 💡-Karte Regel und Paradigma ✅. Getippte Bilan-Lücken wiederholen nur die Lösung; das ist bewusst so entschieden (`DE-A1-QUALITAET.md`, „Offen“). Es schadet dort, wo die Regel nirgends steht: G14 (*antworten + mir*) und G5 (*nach Berlin*). Dort ist die Regel auf der Seite nachzutragen, nicht das Feedback.

**Widersprüche zwischen Stufen [g]:** halb (Regel ↔ Liste), Speisekarte/Menü (Regel ↔ Liste), Bindestrich (Écouter ↔ Liste), „Il y a du vent = es ist windig“ (L20) ↔ „Es gibt viel Wind“ (L20 Hard), *Mein Kopf tut weh* (L19) ↔ *Mir tut der Kopf weh* (Recap L19), und die Recap-Seiten L3, L6, L11, L12, L13, L22 (G2).

---

## 6. Lektion für Lektion

- **L1:** G1 „Der Tisch → er“ ohne Genusregel (**kritisch**) · G7 Großschreibung · G12 *wer/wo* · G16 *s* [z] · *aber* im Bilan vor seiner Glosse (gering) · F10.
- **L2:** *also* im Hard Mode ohne faux-ami-Warnung · F9 Bindestrich · G17 Tipphilfe · „datif“-Vorgriff über *mit einem Punkt* (als Chunk erklärt ✅).
- **L3:** Recap mit *haben* (G2d) · *zum Kino = vers le cinéma* (gering) · Typografie F11 · G16 Wortakzent.
- **L4:** **halb = et demie** (**kritisch**) · *möchte* → „mögen / lieben“ · *Ich möchte dich treffen* (*dich*, *möchte* zu früh) · *also* im Hard-Text als Uhrzeit-Umrechnung · *gestern = hier* ohne Warnung · *um = autour de* · G6 Stellung von *nicht* · G16 Auslautverhärtung.
- **L5:** G10 sein/ihr ohne französische Brücke · Plural *Brüder/Schwestern* in der Compréhension (G9) · „datif“ ohne Begriff (G4) · *ledig* ohne Übersetzung in der Regel · *hier = ici* ohne Warnung · *das Mädchen* (G1).
- **L6:** „accusatif“ vor der Definition (G3) · Speisekarte/Menü (F3) · Recap L6 (G2c, **kritisch**) · *zwei Kaffee(s)* (F13) · *gern = avec plaisir*, ohne Bezug zu L12 (G13).
- **L7:** *Karte* = „billet“, wo „mit Karte bezahlen“ geübt wird · *passen* ungeklärt (H) · G9 Plural (Regel hier verankern).
- **L8:** *es gibt* nie erklärt, Hard Mode „Es gibt … keinen Balkon“ · Recap „Es gibt“ erst danach.
- **L9:** G5 nach/zu/ins · Typografie F11 · F12.
- **L10:** G16 *äu* (*Verkäufer*) · Typografie F11.
- **L11:** *also* im Hard Mode · Recap mit *wollen/müssen* (G2e) · Typografie F11.
- **L12:** G13 gern/möchten/mögen · *erst* ungeklärt · Recap *sehen/essen/treffen* (G2f) · Typografie F11.
- **L13:** Recap „Perfekt“ (G2a, **kritisch**) · G11 Begriff *verbe séparable* · Typografie F11.
- **L14:** G15 *zwei Tage* „durée à venir“ · F6, F7 · *sollen* in der Liste ohne Gebrauch · Recap „Mir tut der Rücken weh“.
- **L15:** F4 *se réjouir de* · F5 *sing* · Typografie in der Liste („sur; auf …“).
- **L16:** ohne nennenswerte Erklärungslücke; *nicht*-Stellung in „steigen Sie nicht aus“ (G6).
- **L17:** Recap „Könnten Sie“ (G2g) · Typografie F11.
- **L18:** *Antwort* ohne Glosse in der Aufzählung · *legen/stellen/setzen = mettre*.
- **L19:** Recap „Mir tut der Kopf weh“ ↔ Lektion „Mein Kopf tut weh“ (G2g) · F8 · *Was fehlt Ihnen = manquer*.
- **L20:** *Regen/Schnee/Sonne* als Lösungswörter der Compréhension erst danach glossiert · Widerspruch „il y a du vent = es ist windig“ ↔ Hard Mode „Es gibt viel Wind“ · Warnung *hier ≠ hier* kommt hier zu spät · Typografie F11.
- **L21:** keine neuen Lücken.
- **L22:** G14 *antworten + mir*, *antworte* · Recap „weil“ (G2b, **kritisch**).
- **L23:** vorbildlich (*bekommen ≠ devenir*, betonte Vorsilbe).
- **L24:** Die Stellung von *nicht* steht nur im Feedback (G6). Die Wortstellungstabelle ist gut, als Zusammenfassung von G6 ideal.

**Roter Faden [g]:** Der Bilan und der Hard Mode fragen nur Stoff der eigenen Lektion ab; Ausnahmen sind Kontextwörter (Wortschatztabelle). Wissen aus späteren Lektionen setzen voraus: L4 (*möchte*, *dich*), L7 (*passen*), L5 (Plural). Das größte Risiko für den roten Faden ist die Recap-Seite, die Perfekt und *weil* als Kern von L13/L22 ausgibt. Gut wieder aufgegriffen werden Verbzweitstellung (L1 → L24), seit (L11 → L14 → L19), den Namen (L2 → L10 → L18) und das Akkusativ-Maskulinum (L5 → L6 → L8 → L20).
