# Schritt 3: Vorschlag für Struktur und Arbeitsweise

Stand: 2026-12-07. Grundlage: Interview (bestätigte Zusammenfassung in `UEBERGABE.md`), Recherche 1 und 2 (`recherche-2.md`, Folgerungen K-1 bis K-13). Jede Entscheidung ist in einem Satz begründet.

Status: **freigegeben am 2026-12-07, gebaut in `brain/`.** Offene Punkte 1 und 2 (Erinnerungen, Sprachnotizen) sind noch nicht entschieden.

## 1. Ordnerstruktur

```
second-brain/
├── CLAUDE.md        # Regeln und Ablage-Schema, höchstens eine Seite
├── index.md         # Überblick: Ordner, aktuelle Prioritäten, wichtigste Notizen
├── log.md           # chronologisches Protokoll aller Ingests und Check-outs
├── inbox/           # einziger Eingang für alles Neue
├── sources/         # Originale, unverändert: meetings/, articles/, jira/, confluence/, teams/
├── meetings/        # eine Zusammenfassung pro Meeting
├── decisions/       # eine Datei pro Entscheidung, mit Prüfdatum
├── people/          # eine Datei pro Person, org.md, confidential/ (leer, gesperrt)
├── projects/        # zeitlich begrenzte Vorhaben, je ein Unterordner; _archiv/
├── strategy/        # dauerhafter Kontext: Strategie, Ziele, Org-Design, Architektur-Überblick
├── planning/        # todos.md, daily/, weekly/
└── .claude/         # settings.json (Schreib- und Leseschutz), commands/
```

| Element | Begründung |
|---|---|
| `CLAUDE.md` kurz, plus je eine Mini-`CLAUDE.md` pro Ordner | Gestufte Wegweiser sparen Kontext und halten Claude bei längeren Sessions präzise (K-13, Team OS). |
| `index.md` | Gibt dir den Überblick ohne Obsidian und ist Claudes erster Einstieg bei jeder Frage (Frage 7). |
| `log.md` | Macht nachvollziehbar, was wann eingearbeitet wurde, und ist die Grundlage für die Wochen-Summary (Karpathy). |
| `inbox/` | Ein einziger Eingang, damit du beim Erfassen nie über den Ablageort nachdenken musst (Frage 3). |
| `sources/` getrennt und schreibgeschützt | Transkripte und Spiegel bleiben als Beleg erhalten, während die Notizen kurz bleiben (K-2, Frage 1 und 4). |
| `meetings/` | Meetings sind neben Entscheidungen deine wichtigste Wissensart (Frage 1). |
| `decisions/` mit Prüfdatum | Entscheidungen sind dein Kern und veralten, deshalb bekommt jede eine Herkunft und ein Datum zur Überprüfung (K-5, Bauer). |
| `people/` | 1:1- und Entwicklungsgespräche brauchen den Verlauf pro Person an einem Ort (Frage 8). |
| `people/confidential/` leer und gesperrt | Leistungsdaten kommen erst nach Klärung von Datenschutz und Betriebsrat hinein (Frage 4, K-10). |
| `projects/` | Architektur, Reorganisation oder Hiring sind Vorhaben mit Anfang und Ende, die eigenen Arbeitsraum brauchen und danach archiviert werden (deine Frage zu Projekten). |
| `strategy/` getrennt von `projects/` | Strategie und Org-Design gelten dauerhaft und sind der Kontext, gegen den Claude challengt (Frage 8). |
| `planning/` | Tages- und Wochen-Check-ins und To-dos brauchen einen festen Ort (Frage 5). |
| `.claude/settings.json` | Text in `CLAUDE.md` setzt nichts durch, Schutz braucht Berechtigungsregeln (K-6). |
| Kein `outbox/`, kein `knowledge/` | Erst anlegen, wenn es Inhalt dafür gibt (K-8, deine Regel „Neue Ordner erst bei Inhalt“). |

Abweichung: Mit 8 Inhaltsordnern liegen wir knapp über der Empfehlung von 5–7 (K-8). Grund ist die Trennung von `projects/` und `strategy/`, die für das Ausarbeiten und Challengen wichtig ist.

## 2. Dateien und Namen

| Was | Name | Pflichtfelder (Kopfbereich) |
|---|---|---|
| Meeting | `meetings/2026-12-07-1on1-person-x.md` | Datum, Teilnehmer, Quelle (Link auf `sources/`), Entscheidungen, To-dos |
| Entscheidung | `decisions/2026-12-07-kurztitel.md` | Datum, Status, Kontext, Optionen, Entscheidung, Begründung, Quelle, Prüfdatum, Herkunft (belegt / mündlich / Annahme) |
| Person | `people/vorname-nachname.md` | Rolle, Team, offene Punkte, 1:1-Verlauf (Links auf Meetings) |
| Projekt | `projects/kurztitel/README.md` | Ziel, Stand, nächste Schritte, zugehörige Entscheidungen |
| Tag | `planning/daily/2026-12-07.md` | Plan, erledigt, offen |
| Woche | `planning/weekly/2026-W50.md` | Ziele, Review, Summary, Korrekturen für Claude |

Links immer als normale Markdown-Links (Frage 7).

## 3. Arbeitsweise: wo kommt was hin, und wann wird committet

### Grundregel

**Du legst alles in die Inbox oder sagst es Claude. Claude sortiert ein, du sortierst nie selbst.** Einzige Ausnahme: Wenn du mit Claude gerade an einem Projekt arbeitest, schreibt Claude direkt in den Projektordner.

### Eingangswege

| Situation | Was du tust | Was Claude daraus macht |
|---|---|---|
| Nach einem Meeting | Transkript (z. B. Export aus Granola oder Google Meet) nach `inbox/` legen oder Claude sagen „Ingest das letzte Meeting“ | Original nach `sources/meetings/`, Zusammenfassung nach `meetings/`, Entscheidungen nach `decisions/`, To-dos nach `planning/todos.md`, Personennotiz aktualisieren, Eintrag in `log.md` |
| Unterwegs, Sprachnotiz | Per Remote Control mit der Claude-Code-Session auf dem Mac sprechen, oder per Kurzbefehl am Handy diktieren und als Textdatei in `inbox/` speichern | Wie oben, je nach Inhalt |
| Artikel, Idee, Notiz | Link oder Text nach `inbox/` oder in den Chat | Original nach `sources/articles/`, Kernaussagen in das passende Projekt oder nach `strategy/` |
| Jira, Confluence | Nichts, läuft per Sync | Spiegel in `sources/jira/` bzw. `sources/confluence/`, nur lesend |
| Updates aus Team OS | Später, nichts | Spiegel in `sources/teams/` |

### Projekte

- Ein neues Vorhaben (z. B. „Plattform-Architektur 2027“, „Reorg Data“) wird ein Ordner in `projects/`. Claude legt ihn an, wenn du sagst „Neues Projekt: …“.
- Im Projekt entstehen Entwürfe und Arbeitsdokumente. **Entscheidungen** daraus wandern trotzdem nach `decisions/`, damit sie projektübergreifend auffindbar sind. Das Projekt verlinkt sie.
- Ist ein Projekt fertig, verschiebt Claude es nach `projects/_archiv/`. Was dauerhaft gilt, landet vorher in `strategy/`.

### Commits

- **Du committest nie selbst.** Claude committet automatisch, und zwar nach jedem Ingest, nach jedem Check-out und nach einer Arbeitssession an einem Projekt.
- Eine Änderung, ein Commit, mit einer sprechenden Nachricht, z. B. `ingest: 1:1 mit Person X (2026-12-07)`.
- Gepusht wird nur in ein privates Backup, falls überhaupt (Frage 6).

### Rhythmus

| Wann | Befehl (Arbeitsname) | Was passiert |
|---|---|---|
| Laufend | `/ingest` | Inbox abarbeiten wie oben |
| Morgens | `/checkin` | Tagesplan aus To-dos, Kalender und offenen Punkten; heutige 1:1s vorbereiten |
| Abends | `/checkout` | Inbox leeren, Erledigtes abhaken, offene Punkte festhalten, Korrekturen an Claude als Regel speichern, committen |
| Montag | `/checkin week` | Wochenziele, anstehende Prüfdaten von Entscheidungen |
| Freitag | `/checkout week` | Wochen-Summary, To-do-Review, Wartungscheck (Widersprüche, veraltete Notizen, fehlende Links) |
| Bei Bedarf | `/prep-1on1 <Person>`, `/challenge <Thema>` | 1:1-Vorbereitung; kritisches Sparring gegen Strategie und frühere Entscheidungen |

## 4. Entwurf `index.md`

```markdown
# Index

Stand: <Datum> · gepflegt von Claude bei jedem Check-out

## Jetzt wichtig
- Aktive Projekte: [Plattform-Architektur 2027](projects/plattform-architektur-2027/README.md), …
- Offene Entscheidungen: [Datenplattform: Build vs. Buy](decisions/2026-12-03-datenplattform-build-vs-buy.md)
- Prüfdatum diese Woche: …

## Bereiche
| Ordner | Inhalt | Einstieg |
|---|---|---|
| strategy/ | Strategie, Ziele, Org-Design, Architektur | [Strategie](strategy/strategie.md) |
| projects/ | laufende Vorhaben | Liste oben |
| decisions/ | alle Entscheidungen | [Entscheidungslog](decisions/CLAUDE.md) |
| meetings/ | Meeting-Zusammenfassungen | neueste zuerst |
| people/ | Personen, Organigramm | [Organigramm](people/org.md) |
| planning/ | To-dos, Tag, Woche | [To-dos](planning/todos.md) |
| sources/ | Originale (nur lesen) | – |
| inbox/ | Eingang | Anzahl offener Einträge: … |

## Zuletzt
Die letzten fünf Einträge aus [log.md](log.md).
```

## 5. Offene Entscheidungen für Schritt 4

1. **Erinnerungen:** geplante Aufgabe (z. B. Check-in jeden Morgen zur festen Zeit) oder Anbindung an Kalender und Erinnerungen?
2. **Sprachnotizen vom Handy:** Remote Control, Kurzbefehl in die Inbox oder beides?
3. **Ort der Übung:** Vorschlag `claude-katas/second-brain-cpto/brain/` mit ausgedachten Beispielinhalten. Das echte Second Brain gehört auf den Arbeitsrechner.
