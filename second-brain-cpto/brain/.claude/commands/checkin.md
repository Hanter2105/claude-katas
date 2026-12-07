---
description: Morgendlicher bzw. wöchentlicher Check-in
argument-hint: "[week]"
---

Wenn $ARGUMENTS = `week`: Wochen-Check-in, sonst Tages-Check-in.

**Tag:** Lege `planning/daily/<heute>.md` an (falls fehlt) mit Abschnitt „Check-in“:
- offene Einträge in `inbox/` (Anzahl, ggf. `/ingest` vorschlagen)
- fällige oder überfällige To-dos aus `planning/todos.md`
- heutige 1:1s und Meetings, falls bekannt; je 1–2 Sätze Vorbereitung aus `people/`
- ein Vorschlag für den Tagesfokus

**Woche:** Lege `planning/weekly/<JJJJ-Www>.md` an mit:
- 3 Wochenziele (als Vorschlag, der Nutzer bestätigt)
- Entscheidungen, deren Prüfdatum in diese Woche oder die nächsten 14 Tage fällt
- To-dos mit Fälligkeit diese Woche

Nichts committen, bis der Nutzer den Plan bestätigt hat.
