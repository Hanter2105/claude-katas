---
description: Inbox abarbeiten und alles ins Second Brain einsortieren
argument-hint: "[Datei in inbox/ oder leer für alle]"
---

Arbeite `inbox/` ab ($ARGUMENTS, sonst alle Dateien außer `CLAUDE.md`). Pro Datei:

1. Art bestimmen: Meeting-Transkript, Sprachnotiz, Artikel, Notiz. Kundendaten entfernen oder anonymisieren.
2. Original per `git mv` nach `sources/` (Meetings nach `sources/meetings/`, Artikel nach `sources/articles/`). Sprachnotizen und kurze Notizen bleiben nicht als Original erhalten, sondern gehen direkt in Schritt 3.
3. Dauerhafte Notizen anlegen oder aktualisieren, nach den Vorlagen in den jeweiligen `CLAUDE.md`:
   - Meeting → `meetings/` mit Link auf das Original
   - Entscheidungen → `decisions/` (neu oder Status ändern) und Log-Tabelle in `decisions/CLAUDE.md`
   - To-dos → `planning/todos.md` mit Quelle
   - Personen → Verlauf und offene Punkte in `people/`
   - Projekt- oder Strategiebezug → betroffene Datei in `projects/` bzw. Vorschlag für `strategy/` (nur nach Freigabe ändern)
4. Herkunft markieren: belegt, mündlich, Annahme.
5. Eintrag oben in `log.md`: `## [Datum] ingest | Titel`, mit Links auf alles Neue und Geänderte. Wenn keine dauerhafte Notiz betroffen ist: Grund nennen.
6. `index.md` aktualisieren, falls sich „Jetzt wichtig“ ändert.

Danach committen (`ingest: <Titel>`) und kurz berichten: was wohin, welche Entscheidungen und To-dos, Unklarheiten.
