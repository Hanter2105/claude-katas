---
description: Abendlicher bzw. wöchentlicher Check-out mit Review und Commit
argument-hint: "[week]"
---

Wenn $ARGUMENTS = `week`: Wochen-Check-out, sonst Tages-Check-out.

**Tag:**
1. `inbox/` leeren (wie `/ingest`).
2. Im Abschnitt „Check-out“ von `planning/daily/<heute>.md`: erledigt, offen, verschoben.
3. `planning/todos.md` abgleichen (Erledigtes nach „Erledigt“).
4. Fragen: „Gab es heute etwas, das ich falsch gemacht habe oder das du anders erwartet hast?“ Antworten als Regel unter „Gelernte Korrekturen“ in `CLAUDE.md`.
5. `index.md` „Jetzt wichtig“ aktualisieren, Eintrag in `log.md`, committen (`checkout: <Datum>`).

**Woche** (zusätzlich):
1. Summary in `planning/weekly/<JJJJ-Www>.md`: Meetings, Entscheidungen, To-dos, Ziele erreicht ja/nein.
2. Wartungscheck: Widersprüche zwischen Notizen, Entscheidungen mit überschrittenem Prüfdatum, Notizen ohne Links, Personen ohne Datei, veraltete Projekte. Ergebnis im Abschnitt „Wartungscheck“, nichts ungefragt ändern.
3. „Gelernte Korrekturen“ in `CLAUDE.md` prüfen: Doppeltes zusammenfassen.
4. Committen (`checkout: Woche <JJJJ-Www>`).
