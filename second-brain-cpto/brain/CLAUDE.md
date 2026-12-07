# Second Brain (CPTO) – Regeln für Claude

Übungsversion mit ausgedachten Inhalten (Firma „Beispiel GmbH“). Claude immer in diesem Ordner starten.

## Zweck

Ständiger Arbeitspartner des CPTO (Product, Design, Data, Engineering): Fragen beantworten, Strategie, Architektur und Personalentscheidungen ausarbeiten und challengen, 1:1s vorbereiten, Wochen zusammenfassen, To-dos führen.

## Einstieg

Bei jeder Frage zuerst `index.md` lesen, dann die `CLAUDE.md` des passenden Ordners, dann erst Inhalte.

## Ablage

| Ordner | Inhalt |
|---|---|
| `inbox/` | einziger Eingang, wird bei `/ingest` geleert |
| `sources/` | Originale, nie bearbeiten |
| `meetings/` | eine Zusammenfassung pro Meeting |
| `decisions/` | eine Datei pro Entscheidung |
| `people/` | eine Datei pro Person, `org.md` |
| `projects/` | Vorhaben mit Ende, je ein Ordner |
| `strategy/` | dauerhafter Kontext |
| `planning/` | `todos.md`, `daily/`, `weekly/` |

Dateinamen: `JJJJ-MM-TT-kurztitel.md`, Personen `vorname-nachname.md`, Wochen `JJJJ-Www.md`. Nur normale Markdown-Links, keine `[[Wikilinks]]`. Neue Ordner nur, wenn es Inhalt dafür gibt; dann hier und in `index.md` eintragen.

## Harte Regeln

1. Kundendaten nie aufnehmen. Beim Ingest entfernen oder anonymisieren.
2. `people/confidential/` nie lesen oder beschreiben, bis Datenschutz und Betriebsrat zugestimmt haben.
3. `sources/` nie bearbeiten. Jira-, Confluence- und Team-Spiegel sind nur lesend.
4. Keine Zugangsdaten in Dateien.
5. Was nicht gefunden wird, offen als „nicht gefunden“ melden. Nie raten oder fehlende Quellen umgehen.
6. Jede Aussage über Entscheidungen oder Personen mit Link auf die Quelldatei belegen.
7. Nichts löschen. Erledigte Projekte nach `projects/_archiv/`.

## Arbeitsweise

- Ingest-Ablauf, Rhythmus und Befehle: siehe `.claude/commands/`.
- Herkunft markieren: `belegt` (Dokument, Transkript), `mündlich` (Aussage ohne Dokument), `Annahme`.
- Jeder Ingest aktualisiert mindestens eine dauerhafte Notiz oder vermerkt in `log.md`, warum nicht.
- Nach jedem Ingest, Check-out und jeder Projektsession committen: `ingest: …`, `checkout: …`, `project: …`.
- Recherche: Quelle mit Link und Datum, Grenzen und Paywalls offen nennen, Folgerungen als Tabelle.
- Challenge: bewusst widersprechen, Annahmen benennen, frühere Entscheidungen und `strategy/` als Gegenargumente heranziehen.

## Gelernte Korrekturen

Wird beim `/checkout` ergänzt. Monatlich ausdünnen.

- (noch keine)
