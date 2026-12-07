# Übergabe: Second Brain für einen CPTO (Übungsprojekt)

Stand: 2026-12-06. Diese Datei fasst alles aus der bisherigen Session zusammen, damit die Arbeit hier ohne den alten Chat weitergehen kann. Sie ist in sich vollständig.

Alter Ablageort (nicht mit umgezogen, da außerhalb von `~/Claude`): `~/Repos/second_brain_test/docs/working/01-recherche.md` und `02-interview.md`. Der Inhalt beider Dateien steht vollständig unten.

---

## 1. Auftrag

Übungsprojekt: ein Second Brain für einen CPTO (Product, Design, Data, Engineering) als lokales Markdown-Repo mit Git, das Claude Code gut nutzen kann. Kein echter Inhalt, nur Struktur und Beispielnotizen.

- **Schritt 1, Recherche:** bewährte Ansätze (Paweł Huryn „PM Second Brain“, Karpathy „LLM Wiki“, Aakash Gupta „PM OS / Team OS“), 5 Stichpunkte zu Bewährtem und typischen Fehlern, jeweils mit Quelle. **Erledigt.**
- **Schritt 2, Interview:** höchstens 8 Fragen, eine nach der anderen. Am Ende Zusammenfassung in 5 Sätzen und Bestätigung durch den Nutzer. **Fragen 1–6 beantwortet, Frage 7 gestellt und unbeantwortet, Frage 8 offen.**
- **Schritt 3, Vorschlag:** schlanke Ordnerstruktur plus `index.md`, jede Entscheidung begründet. **Offen.** Der Auftragstext brach ab bei „Begründe jede Entscheidung in einem …“. Das Ende (vermutlich „in einem Satz“) muss der Nutzer noch nachliefern.

---

## 2. Recherche: 5 Erkenntnisse

1. **Rohquellen und verdichtetes Wissen trennen.**
   Bewährt: Originale (Transkripte, Artikel, Dokumente) bleiben unverändert in einem eigenen Ordner. Das LLM pflegt daneben eine verdichtete Wiki-Schicht.
   Fehler: Nur das Destillat behalten. Verdichtete Seiten verlieren Details.
   Quellen: [Karpathy, LLM Wiki](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f) (`raw/` vs. `wiki/`); [Huryn, pm-brain](https://github.com/phuryn/pm-brain) (`source/` mit unberührten Originalen).

2. **Schlanker Einstieg (`index.md` / `CLAUDE.md`) statt überladener Root-Datei.**
   Bewährt: Die Root-Datei umfasst höchstens etwa eine Seite (Index, Konventionen, Verweise). Größere Ordner bekommen ein eigenes kleines Index-File, Claude lädt den Kontext stufenweise.
   Fehler: Flaches Repo oder eine Root-Datei mit allem. Das verbrennt Kontext.
   Quellen: [Aakash Gupta / Hannah Stulberg, Team OS](https://www.news.aakashg.com/p/claude-code-team-os); [Karpathy](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f).

3. **Fester Ingest-Ablauf: Eingang → verdichten → in dauerhafte Notizen einarbeiten → Herkunft markieren.**
   Bewährt: Jede neue Quelle aktualisiert die betroffenen dauerhaften Seiten (oft 4 bis 15 Dateien). Gute Antworten werden als neue Seiten zurückgeschrieben. Ein `log.md` protokolliert chronologisch.
   Fehler: Wissen nur ablegen und nie einarbeiten, dann entsteht ein Archiv statt eines Gehirns. Ohne Herkunftsmarkierung vermischen sich Belege, Flurfunk und Bauchgefühl.
   Quellen: [Huryn](https://github.com/phuryn/pm-brain) (`/ingest`, Provenienz-Tags); [Karpathy](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f).

4. **Feste, kurze Pflegeroutine.**
   Bewährt: Ein wöchentlicher Review oder Lint (bei Huryn freitags, sechs Checks) prüft Widersprüche, veraltete Aussagen, verwaiste Seiten und fehlende Links.
   Fehler: „Context rot“. Das Repo veraltet, Claude antwortet überzeugt mit altem Stand.
   Quellen: [Huryn](https://github.com/phuryn/pm-brain); [Karpathy](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f); [Gupta, Team OS](https://www.news.aakashg.com/p/claude-code-team-os).

5. **Klein anfangen, Zusammenfassungen statt Volltext im Arbeitskontext, kein Backfill.**
   Bewährt: Mit dem aktuellen Stand starten, Skills erst übernehmen, wenn man sie versteht.
   Fehler: Hunderte alte Dokumente importieren („verschwendet ein Wochenende und verstopft die dauerhafte Schicht“, Huryn). Fremde Skills ungeprüft kopieren. Ungeprüfte Analytics-Playbooks liefern selbstbewusst falsche Ergebnisse.
   Quellen: [Huryn](https://github.com/phuryn/pm-brain); [Gupta, Team OS](https://www.news.aakashg.com/p/claude-code-team-os).

**Einschränkungen der Recherche:** Guptas [PM OS](https://www.news.aakashg.com/p/pm-os) sowie große Teile von Team OS und Company OS stehen hinter einer Paywall, ausgewertet wurde nur der freie Teil. Den Lenny's-Artikel ([How to build your PM second brain](https://www.lennysnewsletter.com/p/how-to-build-your-pm-second-brain), Amir Klein, ChatGPT Projects) gab es ebenfalls nur bis zur Paywall. Die Kommentare unter Karpathys Gist sind nur über eine Zusammenfassung ausgewertet.

---

## 3. Hintergrundwissen zu den Ansätzen

### Paweł Huryn: PM Brain
- Claude-Code-Skill (`.claude/skills/pm-brain/`), Start mit `/pm-brain` im Projektordner. Plain Markdown, Git, keine Vektordatenbank, keine Cloud. Status: Research Preview.
- Ordner: `knowledge/`, `hypotheses/`, `decisions/`, `stakeholders/`, `ingestion/`, `source/` (unberührte Originale), dazu `CLAUDE.md` und `AGENTS.md` im Root.
- Befehle: `/ingest`, `/prep`, `/review` (wöchentlich, freitags, sechs Checks), `/ideate`, `/risk`, `/plan`.
- Prinzip: Claude liest vor jeder Antwort, schreibt danach zurück, räumt freitags auf. Änderungen werden lokal committet und nie gepusht. Provenienz-Tags trennen dokumentierte Belege von mündlichen Aussagen und Intuition.
- Verwandt: sein PM-Skills-Marketplace (100+ Skills für Claude Code). Die Sternzahlen auf GitHub widersprechen sich je nach Quelle (11K vs. 26K) und sind unzuverlässig.
- Quelle: [github.com/phuryn/pm-brain](https://github.com/phuryn/pm-brain)

### Andrej Karpathy: LLM Wiki (Gist vom 4. April 2026)
- Drei Schichten: `raw/` (unveränderliche Quellen), `wiki/` (vom LLM geschrieben: `index.md`, `log.md`, Übersichts-, Entitäts-, Konzept- und Quellenseiten), dazu eine Schema-Datei (`CLAUDE.md` / `AGENTS.md`) mit den Konventionen.
- Arbeitsteilung: Das LLM schreibt und pflegt das Wiki, der Mensch liefert Quellen und Fragen. Bild: „Obsidian ist die IDE, das LLM der Programmierer, das Wiki die Codebase.“
- Ablauf: Quellen einzeln einspielen und dabei mitlesen, eine Quelle kann 10–15 Seiten berühren. Gute Antworten auf Fragen als Seite zurückschreiben. Regelmäßiger Lint auf Widersprüche, veraltete Aussagen, verwaiste Seiten, fehlende Querverweise. `log.md` mit parsebarem Präfix, z. B. `## [Datum] ingest | Titel`.
- Wissen wird einmal kompiliert und aktuell gehalten statt bei jeder Frage neu hergeleitet.
- Quelle: [gist.github.com/karpathy/442a6bf555914893e9891c11519de94f](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f)

### Aakash Gupta: PM OS, Team OS, Company OS
- **PM OS** (Februar 2026, kostenpflichtig): Starter-Kit, um PM-Arbeit über Claude Code zu steuern. [news.aakashg.com/p/pm-os](https://www.news.aakashg.com/p/pm-os)
- **Team OS** (Mai 2026, mit Hannah Stulberg, PM bei DoorDash): ein gemeinsames Git-Repo, in das jede Funktion ihre Arbeit eincheckt und das jeder Coding-Agent durchsuchen kann, damit sich alle selbst bedienen.
  - Root-`CLAUDE.md` enthält nur Doku-Index, Team-Roster mit Handles und Channel-Map, unter einer Seite.
  - Ordner: `.claude/` (gemeinsame Agents, Commands, Skills), `product/`, `analytics/` (`metrics.md`, `queries/`, `schemas/`, Playbooks), `engineering/`, `team/`. Jeder größere Ordner hat eine eigene `CLAUDE.md` als Index.
  - Arbeitsweise: Kontext stufenweise laden. Kundengespräche mit einem gemeinsamen Skill zusammenfassen. Erst Plan oder Vorschlag, dann umsetzen. Parallele Agent-Ergebnisse in temporäre Dateien schreiben und dann zusammenführen. Plan-Dateien im Repo speichern. Ein Launch gilt erst als fertig, wenn das Repo aktualisiert ist (Metriken, geprüftes SQL, Schemas, Dashboards, Playbooks). Review durch die fachlichen Owner.
  - Fehler: flaches Repo, überladene Root-Datei, Volltranskripte statt Zusammenfassungen, Skills ohne Verständnis kopieren, Kontext nicht leeren, Context rot, ungeprüfte Analytics-Playbooks.
  - [news.aakashg.com/p/claude-code-team-os](https://www.news.aakashg.com/p/claude-code-team-os), [news.aakashg.com/p/team-os-cc](https://www.news.aakashg.com/p/team-os-cc)
- **Company OS** (Oktober 2026): erweitert den Stack auf das ganze Unternehmen. Founding-Mitglieder (250 $) bekommen Company OS, Team OS und PM OS. [news.aakashg.com/p/company-os](https://www.news.aakashg.com/p/company-os)
- Hierarchie: Company OS → Team OS → persönliches OS bzw. Second Brain.

---

## 4. Interview: Fragen und Antworten

### Frage 1: Welche Arten von Wissen fallen an?
**Antwort:** Entscheidungen und Meetings.

**Vertiefung (1a, Entscheidungen):**
- Alle Arten von Entscheidungen festhalten, keine Einschränkung.
- Meetings am liebsten als Volltranskripte einspielen.
- Claude soll Zugriff auf Jira, Confluence und Notion bekommen, damit möglichst alles Wissen verfügbar ist.
- Die Struktur soll mitwachsen: Bei jedem Upload prüfen, ob es schon einen passenden Platz gibt oder die Struktur angepasst werden muss, und zwar kontinuierlich.

**Konsequenzen:** Volltranskripte kommen unverändert in den Rohquellen-Ordner, die dauerhaften Notizen sind Zusammenfassungen. Die mitwachsende Struktur entspricht Karpathys Schema-Datei, die mit dem Wiki weiterentwickelt wird.

### Frage 2: Wofür soll das Second Brain genutzt werden?
**Antwort:** Fragen stellen (Hauptzweck).

**Konsequenzen:** Jede Notiz bekommt Datum, eindeutigen Namen und Links zu verwandten Notizen, `index.md` wird immer aktuell gehalten. Gute Antworten werden als Notiz zurückgeschrieben.

### Frage 3: Wie und wo kommt neues Wissen herein?
**Antwort (Sprachnachricht, sinngemäß):**
- Meeting-Transkripte: Das Tool ist noch offen. Zu prüfen ist ein Meeting-Notetaker (vermutlich Granola, von der Spracherkennung als „Grafana“ erkannt) oder Google Meet.
- Sprachnotizen jederzeit, vor allem am Handy. Auf dem Diensthandy gibt es eine Lizenz (vermutlich Claude, von der Spracherkennung als „Chrome“ erkannt). Eingehende Nachrichten sollen automatisch einsortiert werden.
- Wunsch: Wochen- und Tagesplanung mit klaren To-dos.

**Konsequenzen:** Ein einziger Eingang (`inbox/`) für alles, Claude sortiert ein. Die Struktur ist unabhängig vom Transkript-Tool. Tages- und Wochenplanung wird ein eigener Bereich.

**Offen:** Bestätigung, ob „Granola“ und „Claude-Lizenz“ gemeint sind.

### Frage 4: Was soll bewusst NICHT hinein?
**Antwort:**
- **Jira und Confluence:** sollen komplett mit rein. Das ist die Entscheidung des Nutzers, abweichend von der Empfehlung, sie nur per Connector abzufragen.
- **Kundendaten:** immer raus, ohne Ausnahme.
- **Private Notizen:** dürfen mit rein.
- **People-Themen:** Organigramm, offene Stellen und eine Übersicht über das People-Team sollen rein. Performance-Matrizen und Leistungsbewertungen nur, wenn das datenschutzrechtlich okay ist. Gehälter und Kündigungen sind noch zu besprechen.

**Konsequenzen:**
- Jira und Confluence liegen als Spiegel in einem eigenen Ordner (z. B. `sources/jira/`, `sources/confluence/`). Sie werden nie von Hand bearbeitet, nur per Sync überschrieben, und tragen das Sync-Datum. Die Quellsysteme bleiben führend.
- Kundendaten: harte Regel in `CLAUDE.md`. Beim Ingest werden sie entfernt oder anonymisiert.
- HR-Daten (Leistung, Gehalt, Kündigung) sind besonders schutzwürdig: DSGVO, in Deutschland § 26 BDSG, ggf. Mitbestimmung des Betriebsrats. Vor der Aufnahme mit Datenschutzbeauftragtem bzw. People-Team klären (keine Rechtsberatung). Bis dahin ein abtrennbarer Bereich (`people/confidential/`), der aus Git ausgeschlossen werden kann. Im Übungsprojekt nur Platzhalter.

### Frage 5: Wie oft soll gepflegt werden?
**Antwort:** Ständig. Input soll jederzeit möglich sein, eigentlich nach jedem Meeting. Zu prüfen: täglicher und wöchentlicher Check-in und Check-out, jeweils mit Review der To-dos.

**Konsequenzen:** drei Rhythmen.
- **Laufend:** Nach jedem Meeting in den Eingang, Claude sortiert sofort ein.
- **Täglich:** Check-in morgens (Tagesplan, To-dos), Check-out abends (Eingang leer, offene Punkte).
- **Wöchentlich:** Check-in Montag (Wochenplan), Check-out Freitag (To-do-Review plus Wartungscheck nach Huryn/Karpathy).

Jeder Rhythmus bekommt eine Vorlage, später einen Claude-Befehl. Tages- und Wochenplanung gehört damit fest in V1.

### Frage 6: Für wen ist das Second Brain gedacht?
**Antwort:** Ausschließlich für den Nutzer selbst. Später eventuell einzelne Artefakte teilen. Langfristige Idee: eine Hierarchie aus Company OS, Team OS und persönlichem Second Brain. Die Teams pflegen ihre Team OS, der Nutzer bekommt von dort Updates und sieht, was die Teams machen.

**Konsequenzen:**
- Ein privates, lokales Repo, kein Remote bzw. nur ein privates Backup.
- Team- und Company-Wissen fließt nur lesend herein (Spiegel oder Updates im Eingang). Aus dem Second Brain fließt nichts automatisch zurück.
- Teilen geschieht bewusst und einzeln über einen Ausgangsordner (`outbox/`).
- Company OS und Team OS sind nicht Teil von V1. Die Struktur lässt aber Platz für ihre Updates (z. B. `sources/teams/`).

### Frage 7: Womit schaust du auf die Notizen?
**Antwort (2026-12-07):** Am liebsten alles über Claude. Für den Überblick über die Ordnerstruktur wahrscheinlich zusätzlich Obsidian, noch nicht endgültig. Folgt der Empfehlung.

**Konsequenzen:**
- Claude ist der Hauptzugang: Erfassen, Fragen, Check-ins.
- Obsidian ist optional und nur zum Lesen, Stöbern und für kleine Korrekturen. Die Struktur funktioniert auch ohne Obsidian.
- Links als normale Markdown-Links (`[Titel](pfad.md)`), nicht `[[Notiz]]`. Sie funktionieren in Obsidian, auf GitHub und in jedem Editor. In Obsidian die Einstellung „Wikilinks verwenden“ ausschalten.
- Damit der Überblick auch ohne Obsidian da ist, hält `index.md` die Ordnerstruktur und die wichtigsten Notizen aktuell. Claude kann sie auf Nachfrage jederzeit zeigen.

### Frage 8: Welche typischen Fragen und Aufgaben?
**Antwort (2026-12-07, Sprachnachricht, sinngemäß):** Das Second Brain soll ständiger Arbeitspartner sein, weil es den kompletten Kontext kennt. Nicht nur Fragen beantworten, sondern auch Neues ausarbeiten:
- Neues ausarbeiten: Architektur, Strategie, Personalentscheidungen
- Vorbereiten: 1:1s („Was wurde im letzten 1:1 besprochen?“), Entwicklungsgespräche
- Challengen: Teamstrukturen und Strategie kritisch hinterfragen, Entscheidungen prüfen
- Zusammenfassen: Wochen-Summary
- Organisieren: To-dos verwalten, Erinnerungen

**Konsequenzen:**
- Ergänzt Frage 2: Neben „Fragen stellen“ ist **Ausarbeiten und Sparring** ein Hauptzweck. Das Second Brain braucht deshalb Strategie- und Architektur-Kontext (z. B. `strategy/`) und nicht nur Entscheidungen und Meetings.
- **Challenge-Modus:** eine Regel bzw. ein Befehl, mit dem Claude bewusst widerspricht, Annahmen prüft und frühere Entscheidungen als Gegenargumente heranzieht.
- **1:1- und Entwicklungsgespräche** brauchen Notizen pro Person. Für Entwicklungsgespräche gilt die offene Datenschutzfrage aus Frage 4 (Leistungsdaten).
- **Erinnerungen:** Claude Code meldet sich nicht von selbst. Dafür braucht es geplante Aufgaben (z. B. ein täglicher Check-in zu fester Zeit) oder eine Anbindung an Kalender bzw. Erinnerungen. In Schritt 3 klären.

**Testfälle für die Struktur** (aus der Antwort abgeleitet, Beispielinhalte):
1. „Bereite mein 1:1 mit Person X vor: Was wurde zuletzt besprochen, was ist offen?“
2. „Was ist wichtig für das Entwicklungsgespräch mit Person X?“ (nur mit Platzhalterdaten)
3. „Challenge unsere aktuelle Teamstruktur in Engineering.“
4. „Fasse meine Woche zusammen: Entscheidungen, Meetings, offene To-dos.“
5. „Hilf mir, eine Architektur-Entscheidung zu X auszuarbeiten. Was haben wir früher dazu entschieden?“

### Zusammenfassung in 5 Sätzen (vom Nutzer bestätigt am 2026-12-07)

1. Das Second Brain ist ein privates, lokales Markdown-Repo nur für dich. Es hält vor allem Entscheidungen und Meetings fest (Transkripte als Original) und spiegelt Jira und Confluence nur lesend; Kundendaten bleiben immer draußen, Leistungsdaten von Mitarbeitern erst nach Klärung des Datenschutzes.
2. Es ist dein ständiger Arbeitspartner, weil es deinen ganzen Kontext kennt: Fragen beantworten, Strategie, Architektur und Personalentscheidungen ausarbeiten und kritisch challengen, 1:1s und Entwicklungsgespräche vorbereiten.
3. Neues kommt jederzeit über einen einzigen Eingang herein, nach jedem Meeting, per Sprachnotiz vom Handy oder als Text, und Claude sortiert es ein und passt die Struktur bei Bedarf an.
4. Gepflegt wird laufend sowie mit einem täglichen und wöchentlichen Check-in und Check-out, inklusive To-do-Review, Wochen-Summary, Wartungscheck und Erinnerungen.
5. Du arbeitest vor allem über Claude und nutzt Obsidian optional für den Überblick; Team OS und Company OS docken später nur lesend an, und geteilt wird bewusst und einzeln.

---

## 5. Offene Punkte

1. Frage 7 beantworten, Frage 8 stellen.
2. Zusammenfassung der Antworten in 5 Sätzen schreiben und vom Nutzer bestätigen lassen.
3. Bestätigen: Granola als Meeting-Tool? Claude-Lizenz auf dem Diensthandy?
4. Ende des Auftrags zu Schritt 3 nachliefern („Begründe jede Entscheidung in einem …“).
5. Datenschutz für HR-Daten klären (Datenschutzbeauftragter, People-Team, Betriebsrat).
6. **Konflikt mit den Regeln dieses Rechners:** Die globale `CLAUDE.md` verbietet Arbeitsdaten und Arbeits-Connectoren auf diesem privaten Rechner. Jira, Confluence, Notion (Arbeit), Meeting-Transkripte und People-Daten gehören deshalb **nicht** hierher. Hier bleibt es ein Übungsprojekt mit ausgedachten Beispielinhalten. Das echte Second Brain gehört auf den Arbeitsrechner.

7. **Recherche-Skill (entschieden 2026-12-07):** vorerst kein eigener Skill. Die Recherche-Regeln (Quelle mit Link, Datum, Grenzen offen nennen, Paywalls vermerken, Tabelle mit Folgerungen) kommen in Schritt 3 als Abschnitt in die `CLAUDE.md` des Second Brain. Für reine Recherche den vorhandenen Skill `deep-research` nutzen. Beim dritten manuellen Durchlauf daraus einen Ingest-Skill bauen, der Recherchen wie Meetings ins Second Brain einarbeitet.

## 6. Nächster Schritt

Am 2026-12-07 ergänzt: **Recherche 2** in `recherche-2.md`. Sie enthält öffentliche GitHub-Vorlagen (u. a. Hannah Stulbergs Team-OS-Vorlage), Expertenmeinungen, Kritik und 13 Konsequenzen (K-1 bis K-13) für die Struktur. Der Team-OS-Artikel war dabei vollständig lesbar, die Einschränkung in Abschnitt 2 ist damit für diesen Artikel überholt.

Interview mit Frage 7 fortsetzen, dann Frage 8 und die Zusammenfassung, danach Schritt 3: Ordnerstruktur plus `index.md`.

Arbeitsentwurf der Struktur aus den bisherigen Antworten. Noch nicht vorgeschlagen und noch nicht bestätigt:

```
CLAUDE.md          # Regeln, Ablage-Schema, max. 1 Seite
index.md           # Inhaltsverzeichnis
log.md             # chronologisches Protokoll (Ingest, Review)
inbox/             # einziger Eingang: Transkripte, Sprachnotizen, Text
sources/           # Rohquellen, unverändert (meetings/, jira/, confluence/, teams/)
decisions/         # Entscheidungen mit Begründung und Herkunft
meetings/          # Meeting-Zusammenfassungen
people/            # Organigramm, offene Stellen; confidential/ abtrennbar
planning/          # daily/ und weekly/ Check-in/Check-out, To-dos
outbox/            # bewusst geteilte Artefakte
```
