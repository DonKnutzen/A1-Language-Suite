# Language Suite

Browserbasierte Sprachlern-App mit A1-, A2-, Englisch-B1- und Deutsch-C1-Kursen samt gemeinsamen Profilfunktionen.

## Kurse

| Kurs | Niveau | Verzeichnis |
|---|---:|---|
| Französisch → Deutsch | A1 | `deutsch/` |
| Deutsch → Französisch | A1 | `francais/` |
| Deutsch → Griechisch | A1 ab Schrift-Einstieg | `griechisch/` |
| Deutsch oder Französisch → Englisch | **B1** | `englisch/` |
| Französisch → Englisch | A1 | `anglais/` |
| Deutsch → Spanisch | A1 | `spanisch/` |
| Türkisch → Deutsch | **C1** | `turkisch-deutsch/` |

## Funktionen

- getrennte, niveaugerechte Lehrpläne pro Kurs
- Hören, Lesen, Schreiben und Sprechen
- Browser-Sprachausgabe mit auswählbaren Stimmen
- kursbezogener Lernfortschritt
- gemeinsame Profile, Lernserie und Rangliste
- Dark Mode
- responsive Nutzung auf Desktop und Smartphone
- Offline-Unterstützung über getrennte Service-Worker-Caches
- **Deutsch C1 · Türkçe:** 40 Lektionen mit C1-Grundlagen, berufsbezogener Sprachhandlung, Mediation sowie vollständiger aufgabenbezogener Vorbereitung auf den Deutsch-Test für den Beruf C1; Goethe-Zertifikat C1 bleibt als Zusatztraining verfügbar

## Projektstruktur

- `index.html` – Startseite und Kursauswahl
- `shared/` – gemeinsame Funktionen und UI-Bausteine
- `deutsch/` – Französisch → Deutsch A1
- `francais/` – Deutsch → Französisch A1
- `griechisch/` – Deutsch → Neugriechisch A1, 24 Lektionen, Schrifttrainer, Eingabehilfe und eigene A1-Lernstandskontrollen; siehe [Lehrplan](griechisch/LEHRPLAN-A1.md)
- `englisch/` – Englisch B1 für Erwachsene (A2 vorausgesetzt), Erklärungen auf Deutsch (`englisch/de/`) oder Französisch (`englisch/fr/`)
- `anglais-b1/` – nur noch Weiterleitung auf `englisch/?expl=fr`
- `anglais/` – Französisch → Englisch A1, 24 Lektionen mit französischen Erklärungen (wiederhergestellter früherer Englisch-A1-Kurs)
- `spanisch/` – Deutsch → Spanisch A1
- `turkisch-deutsch/` – Türkisch → Deutsch **C1**

Kursbezogene Lehrpläne oder fachliche Dokumentation liegen direkt im jeweiligen Kursordner. Für den C1-Kurs ist die vollständige Struktur in `turkisch-deutsch/LEHRPLAN-C1.md` dokumentiert.

## Veröffentlichung

Für GitHub Pages den Inhalt dieses Projektordners als zusammenhängenden Stand hochladen. `index.html`, `shared/` und die fünf Kursordner müssen auf derselben Ebene bleiben.

Die App benötigt für die vorhandenen Lernfunktionen keine kostenpflichtige API und keine zusätzlichen TTS-Modelle. Die Aussprache verwendet die im Browser bzw. Betriebssystem verfügbaren Stimmen. Der C1-Kurs nutzt für Sprachaufnahmen zusätzlich `MediaRecorder`, sofern der Browser diese Funktion unterstützt.

## Daten und Fortschritt

Fortschritt wird pro Profil und Kurs getrennt gespeichert. Der neue Türkisch→Deutsch-C1-Kurs verwendet einen eigenen Kurscode und einen eigenen lokalen Speicherstand; dadurch wird alter A1-Fortschritt nicht fälschlich als C1-Fortschritt übernommen. Wenn eine Cloud-Konfiguration vorhanden ist, kann der bestehende Sync weiterhin verwendet werden. Die Datenbanktabellen speichern Kurscodes als Text, daher ist keine Schema-Migration erforderlich.

## Englisch B1

Der bisherige Englisch-Platz enthält den neuen B1-Kurs mit 24 Lektionen, 72 Hörtexten, 480 Grammatikaufgaben, lektionsbezogenen Hard Modes und vier Arcade-Spielarten. Lehrplan, Quellen, Cambridge-Abgleich und Grenzen sind in [englisch/LEHRPLAN-B1.md](englisch/LEHRPLAN-B1.md) dokumentiert. Der B1-Kurs nutzt eine eigene lokale und Cloud-Kennung. A1-Fortschritt bleibt erhalten und wird nicht übernommen. Mit `npm run test:english` werden die B1-Integrationstests ausgeführt.

## English A1 · Français

Der frühere Englisch-A1-Kurs (vor dem Umbau zu B1) ist unter `anglais/` wiederhergestellt und vollständig auf französische Erklärungen umgestellt: Regeln, Übersetzungen, Aufgaben, Hörfragen, Vokabelbedeutungen und Oberfläche. Die Grammatikerklärungen gehen auf typische Fehlerquellen französischsprachiger Lernender ein (z. B. Alter mit be, his/her nach dem Besitzer, Adjektivstellung). Eigene Kennung `anglais-a1`, Profilcode `en-fr`, Speicherstand `anglaisA1State_v1`. Tests: `npm run test:anglais`. Den Vokabelbestand erzeugt `node anglais/tests/helpers/build-vocabulary.cjs`.

## English B1 · Erklärungssprachen

`englisch/` ist ein gemeinsamer B1-Kurs mit Erklärungen auf Deutsch oder Französisch. Die Auswahl steht auf der Kursstartseite und lässt sich per `?expl=de` bzw. `?expl=fr` vorgeben; sie wird pro Gerät gespeichert.

- **Gemeinsam:** das gesamte englische Material (Beispiele, Aufgaben, Antworten, Hörtexte, Prüfungsformate) und der Programmcode. Oberflächentexte im Code stehen als `byLang('Deutsch','Français')` nebeneinander.
- **Sprachpakete** `englisch/de/` und `englisch/fr/`: Regeln, Übersetzungen, Aufgabenstellungen, Bedeutungs-Distraktoren und die Hinweise, die Englisch mit der jeweiligen Muttersprache vergleichen (z. B. „En français, on dit « je travaille » dans les deux cas“). Diese Texte sind eigenständig formuliert, nicht wörtlich übersetzt.
- **Fortschritt** bleibt je Erklärungssprache getrennt: `englisch-b1` / `englischB1State_v1` / Profilcode `en-b1` bzw. `anglais-b1` / `anglaisB1State_v1` / `en-b1-fr`. Bestehende Lernstände werden unverändert weiterverwendet.
- `englisch/tests/b1-explanation.test.cjs` prüft, dass das englische Material in beiden Paketen identisch ist; die übrigen B1-Tests laufen für beide Sprachen (`npm run test:english`).
