# Recherche 2: Öffentliche Vorlagen und Expertenmeinungen

Stand: 2026-12-07. Ergänzt die erste Recherche in `UEBERGABE.md`, Abschnitt 2 und 3.

Fragen: Welche öffentlichen GitHub-Vorlagen gibt es für ein Second Brain bzw. PM OS mit Claude Code? Was sagen Praktiker und Kritiker?

## 1. GitHub-Vorlagen im Vergleich

Sterne und Lizenz laut Repo-Seite am 2026-12-07. Datum des letzten Commits war auf keiner Seite sichtbar. Sternzahlen schwanken je nach Quelle stark (Astro-Han: 563, 2,0k und 2,9k), deshalb nur als grobe Größenordnung lesen.

| Repo | Sterne | Lizenz | Kern | Passt zu uns |
|---|---|---|---|---|
| [in-the-weeds-hannah-stulberg/team-os-example-repo](https://github.com/in-the-weeds-hannah-stulberg/team-os-example-repo) | 180 | CC BY-NC 4.0 (nur nicht-kommerziell) | **Hannah Stulbergs Team-OS-Vorlage** zum Artikel von Aakash Gupta. Root-`CLAUDE.md` (62 Zeilen): Roster, Slack-Kanäle, Doc-Index. Verschachtelte `CLAUDE.md` pro Bereich (Produkt, PRDs, Kunden, Strategie, Analytics, Engineering, Meetings). `feature-index.yaml` als erster Einstieg. `.claude/` mit agents, commands, Skill `customer-call-summary` | Für ein Team gebaut. Übernehmenswert: **gestufte Indizes** (Root-Index → Ordner-`CLAUDE.md` → Inhalt) und das Skill-Muster für Gesprächszusammenfassungen, angepasst auf Meetings. Roster und Slack-Tabellen entfallen |
| [IdeaMfa/MySecondBrain](https://github.com/IdeaMfa/MySecondBrain) | 3 | MIT | `vault/` mit Notes, Meetings, People, Daily, Inbox. Skills: `capture`, `recall`, `plan-day`, `ingest-meeting` (erzeugt Entscheidungen und Action Items), `weekly-review`, `wrap-up`. Session-Start-Hook mit Statusübersicht, Librarian-Subagent zum Suchen, Lösch-Schutz | **Am nächsten dran:** Meetings, Tages- und Wochenrhythmus, Fragen stellen. Es fehlt ein Entscheidungslog im ADR-Stil. Sehr klein, kaum genutzt |
| [phuryn/pm-brain](https://github.com/phuryn/pm-brain) | – | – | `decisions/`, `stakeholders/`, `source/`, Provenienz-Tags, `/ingest`, wöchentliches `/review` | Stärkste Vorlage für **Entscheidungen und Herkunft**. Kein Tagesrhythmus (siehe Recherche 1) |
| [phuryn/pm-skills](https://github.com/phuryn/pm-skills) | 28,6k | MIT | 72 PM-Skills in 9 Plugins, u. a. `/meeting-notes` (Transkript → Entscheidungen und Action Items) | Kein Second Brain, aber `/meeting-notes` ist als **Baustein** für den Meeting-Ingest brauchbar |
| [benhuds/pm-os](https://github.com/benhuds/pm-os) | 0 | nicht sichtbar | Skills `brief`, `weekly`, `actions`, `friction`; Wochen-Tracker, Vorlage für Wochenreflexion | Beste Vorlage für **Tages- und Wochen-Check-ins**. Setzt Linear, Glean und Slack voraus. Kein Entscheidungslog |
| [carlvellotti/carls-product-os](https://github.com/carlvellotti/carls-product-os) | 228 | nicht sichtbar | `CLAUDE.md`, `GOALS.md`, `Tasks/`, `Projects/`, `Meetings/` (nach Meeting-Typ), `Knowledge/`, `Templates/`; leere und gefüllte Variante | Gute **Strukturvorlage**, `GOALS.md` als Anker. Kein Entscheidungslog, keine Check-ins |
| [goelparul-cyber/AI-PM-OS](https://github.com/goelparul-cyber/AI-PM-OS) | 3 | MIT | `primer.md` als Sitzungsgedächtnis, `context-library/` inkl. `decisions.md`, Skills `startsession`/`endsession` | Das **Übergabe-Muster** (Start/Ende einer Session) ist übernehmenswert. Sonst auf PRDs und Exec-Updates ausgerichtet |
| [Astro-Han/karpathy-llm-wiki](https://github.com/Astro-Han/karpathy-llm-wiki) | 2,9k (unsicher) | MIT | Agent-Skill für Karpathys LLM Wiki: Ingest, Query mit Quellenangaben, Lint. Läuft in Claude Code, Cursor, Codex | Bekannteste **Wiki-Mechanik**. Generisch, keine Entscheidungs- oder Meeting-Typen |
| [MehmetGoekce/llm-wiki](https://github.com/MehmetGoekce/llm-wiki) | 175 | MIT | Claude-Plugin: `setup`, `ingest`, `query`, `prune`, `lint`, `status`. Trennung in immer geladene Regeln und bei Bedarf geladenes Wiki | Gute Lint- und Prune-Logik. Schwer (8 Namespaces, 5 Seitentypen), auf Logseq ausgerichtet |
| [ddenzu/karpathy-llm-wiki-second-brain](https://github.com/ddenzu/karpathy-llm-wiki-second-brain) | 7 | MIT | `raw/`, `wiki/`, `index.md` mit 4 Achsen (Work, Learning, **Decisions**, Thinking), Entscheidungen append-only im ADR-Stil | Interessante **Entscheidungsachse**. Regeln teils auf Koreanisch, kein Meeting-Ablauf |
| [loek-tonnaer/second-brain-template](https://github.com/loek-tonnaer/second-brain-template) | 0 | MIT | Projekte, Aufgaben, Tages- und Wochenreview, Obsidian-Git-Autocommit | Aufgabenorientiert, Windows-lastig. Passt nicht |

Weitere, nicht im Detail geprüft: [Nikthegod/AI-second-brain-template](https://github.com/Nikthegod/AI-second-brain-template), [Nowhitestar/second-brain-template](https://github.com/Nowhitestar/second-brain-template), [lucascarvalho7th/Second-Brain](https://github.com/lucascarvalho7th/Second-Brain), [feamando/pmos](https://github.com/feamando/pmos), [jordantcarlisle/personal-os](https://jordantcarlisle.github.io/personal-os), Aakash Guptas `pm-claude-code-setup` (kostenpflichtig, 49 $).

### Nachtrag: Aakash Gupta / Hannah Stulberg, Team OS

Neu gelesen am 2026-12-07 ([Artikel](https://www.news.aakashg.com/p/claude-code-team-os?open=false)). Anders als in Recherche 1 angenommen, kam der Artikel diesmal vollständig zurück. Ob Nicht-Abonnenten im Browser alles sehen, ist nicht geprüft.

- **Drei Kontextstufen:** Stufe 1 ist die Root-`CLAUDE.md` (unter ca. 500 Tokens), Stufe 2 sind die `CLAUDE.md` pro Ordner als Navigationskarte, Stufe 3 sind Inhaltsdateien, die nur bei Bedarf geladen werden.
- **Zusammenfassungen statt Volltranskripte** im Arbeitskontext.
- **Arbeitsweise:** Bei unklaren Dokumenten im Plan-Modus arbeiten, parallele Agents schreiben in Temp-Dateien und werden dann zusammengeführt, Plan-Dateien kommen ins Repo. Ein Launch gilt erst als fertig, wenn das Repo aktualisiert ist.
- **Fehler:** flaches Repo ohne verschachtelte `CLAUDE.md`, überladene Root-Datei, Volltranskripte, Kontext zwischen Aufgaben nicht leeren, veralteter Repo-Inhalt („Context rot“), Skills ohne Verständnis kopieren, Claude Code nur als Coding-Tool sehen.
- Weitere Quellen von Hannah Stulberg: [Substack „In The Weeds“](https://hannahstulberg.substack.com/).

**Ergebnis:** Keine Vorlage deckt Entscheidungen, Meetings und Tages-/Wochenrhythmus zusammen ab. Alle sind jung, die meisten kaum genutzt. Empfehlung: **keine Vorlage komplett übernehmen**, sondern eine eigene schlanke Struktur bauen und gezielt Muster ausleihen (siehe Abschnitt 4).

## 2. Expertenmeinungen und Erfahrungsberichte

1. **Dr. Raphael Bauer, Interim- und Fractional-CTO** ([Second Brain for Managers](https://www.raphaelbauer.com/posts/second-brain-for-managers/)). Am nächsten an unserer Rolle.
   - Ein Markdown-Ordner mit etwa sieben Top-Level-Einträgen, Claude Code als Agent.
   - Firmensysteme **nur lesend** anbinden.
   - Entscheidungsdateien mit **Review-Datum**.
   - Eine Lernschleife: Korrekturen aus Sessions werden zu Regeldateien. Die Regeln monatlich ausdünnen.
   - Notizen über Personen von Hand schreiben, mit datierten Beobachtungen.
   - Fehler: „Nicht gefunden“ ist nicht „gibt es nicht“. Agenten, die eine fehlende Quelle umgehen, liefern überzeugte, falsche Berichte.
   - Erwartung: Die ersten zwei Wochen gehen fürs Korrigieren des Agenten drauf.
   - Recht: Betriebsrat und Auftragsverarbeitung klären, **bevor** eine KI Mitarbeiternotizen liest.
   - Technik: Claude Code löscht alte Transkripte standardmäßig nach etwa 30 Tagen. Wichtiges also regelmäßig herausziehen.

2. **Karthik Kamalakannan, Gründer und CEO von Skcript** ([How I Manage My Second Brain](https://imkarthikk.com/blog/how-i-manage-my-second-brain))
   - Ein Repo pro „Hut“: Privat und Arbeit getrennt, jeweils mit eigener `CLAUDE.md`. Ein gemischtes Repo hat falschen Kontext in Sessions getragen.
   - Ordner mit Substantiv-Namen, unveränderliches `raw/`, dünnes `wiki/` für Querverweise, `index.md`.
   - Nach jeder Session schreibt das Modell eine Notiz und committet.
   - Keine Zeremonien (Rundgänge, Quarantäne-Ordner) einführen, bevor ein echtes Problem auftritt.

3. **Praxisberichte aus der Suche** (nur Suchauszüge, nicht vollständig gelesen)
   - `CLAUDE.md` ist Kontext, keine Durchsetzung. Schreibschutz für Ordner braucht **Berechtigungsregeln** in den Einstellungen ([secondbrainn.substack.com](https://secondbrainn.substack.com/p/the-second-brain-guide-how-to-stop)).
   - Ein Manager hat seine geplanten Ordner von 10 auf 4 reduziert: Struktur erst, wenn der Bedarf echt ist ([Thierry Pierrain, Medium](https://medium.com/@tpierrain/my-second-brain-pivoted-twice-in-3-days-0e6a723faf34); Seite blockiert, nur Suchauszug).
   - Wer drei Tage keine Meetings erfasst, arbeitet mit veraltetem Kontext ([productpeak.substack.com](https://productpeak.substack.com/p/i-stopped-running-parallel-claude)).

4. **Tiago Forte, Begründer von „Building a Second Brain“**
   - Laut Suchauszug hat er aufgehört, BASB in der alten Form zu lehren, weil KI zu viel verändert hat. Neue Kernthese: Der Engpass ist **Kontext**. Die KI kennt deine Projekte, Standards und früheren Entscheidungen nicht ([Forte Labs](https://optin.fortelabs.co/posts/will-ai-replace-the-need-for-second-brains)). Der Artikeltext selbst war nicht abrufbar.

## 3. Kritische Stimmen

- **Collector's Fallacy** (Begriff von Christian Tietze): Sammeln wird mit Verstehen verwechselt. Mit KI wird das schlimmer, weil Ablegen nichts mehr kostet ([curtismchale.ca](https://curtismchale.ca/2022/07/30/building-a-second-brain-gives-you-permission-to-fall-into-collectors-fallacy), [rjroy.github.io](https://rjroy.github.io/ideas/llm-integrated-pkm/research/critique-results)).
- „Ein Second Brain, das nur sammelt, ist ein zweiter Posteingang“ ([dsebastien.net, PKM Anti-Patterns](https://www.dsebastien.net/ai-wiki-pkm-pkm-anti-patterns/)).
- Die meisten Notizen werden nie wieder gelesen ([toolsforhumans.ai](https://www.toolsforhumans.ai/blog/your-second-brain-is-write-only-heres-why-most-notes-never-get-revisited)).

Für uns heißt das: Der Nutzen entsteht beim **Fragen stellen und Entscheiden**, nicht beim Ablegen. Dein Hauptzweck „Fragen stellen“ (Interview, Frage 2) ist damit genau der richtige Maßstab.

## 4. Konsequenzen für unser Second Brain

| # | Erkenntnis | Quelle | Wirkung auf unsere Struktur |
|---|---|---|---|
| K-1 | Keine Vorlage passt komplett | Abschnitt 1 | Eigene schlanke Struktur, Muster gezielt ausleihen |
| K-2 | Entscheidungen mit Herkunft und Review-Datum | pm-brain, Bauer, ddenzu | `decisions/` mit Feldern: Datum, Kontext, Optionen, Entscheidung, Quelle, Review-Datum |
| K-3 | Meeting-Ingest erzeugt Entscheidungen und To-dos | MySecondBrain, pm-skills `/meeting-notes` | Ein Ablauf: Transkript in `inbox/` → Zusammenfassung in `meetings/` → Entscheidungen nach `decisions/`, To-dos nach `planning/` |
| K-4 | Tages- und Wochen-Check-ins als eigene Befehle | benhuds/pm-os, MySecondBrain, AI-PM-OS | Befehle für Check-in und Check-out, täglich und wöchentlich (bestätigt Interview, Frage 5) |
| K-5 | Firmensysteme nur lesend; „nicht gefunden“ offen melden | Bauer | Regel in `CLAUDE.md`; Jira- und Confluence-Spiegel schreibgeschützt (bestätigt Frage 4) |
| K-6 | `CLAUDE.md` setzt nichts durch | secondbrainn | Schreibschutz für `sources/` und `people/confidential/` per Berechtigungsregel, nicht nur per Text |
| K-7 | Privat und Arbeit in getrennten Repos | Karthik, deine Regeln | Das echte CPTO-Brain gehört auf den Arbeitsrechner. Hier bleibt es eine Übung mit Beispielinhalten |
| K-8 | Klein anfangen, Struktur erst bei echtem Bedarf | Pierrain, Karthik, Huryn | Mit 5–7 Ordnern starten, die mitwachsende Struktur (Frage 1) ist der Weg zum Ausbau |
| K-9 | Lernschleife: Korrekturen werden Regeln | Bauer, AI-PM-OS | Beim Check-out fragt Claude nach Korrekturen und trägt sie in `CLAUDE.md` ein |
| K-10 | Leistungsdaten von Mitarbeitern: erst rechtlich klären | Bauer | Bestätigt Frage 4: `people/confidential/` bleibt leer, bis Datenschutz und Betriebsrat zugestimmt haben |
| K-11 | Sammeln ist nicht Verstehen | Kritiker | Jeder Ingest muss mindestens eine dauerhafte Notiz aktualisieren oder bewusst verworfen werden |
| K-12 | Claude Code löscht Transkripte nach etwa 30 Tagen | Bauer | Wichtiges sofort in Dateien schreiben (bestätigt unsere Arbeitsweise). Gilt auch für den Verlaufsexport vom Umzug |
| K-13 | Gestufte Indizes statt einer großen Root-Datei | Team OS (Stulberg/Gupta) | Root-`CLAUDE.md` unter ca. 500 Tokens, je eine kurze `CLAUDE.md` in `decisions/`, `meetings/` usw. |

## Grenzen dieser Recherche

- Sterne und Beschreibungen stammen von den Repo-Seiten bzw. aus Suchauszügen. Code wurde nicht ausgeführt und nicht auf Qualität geprüft.
- Pierrains Artikel (403) und Fortes Artikel (nur Newsletter-Hülle) waren nicht lesbar. Die Aussagen stammen aus Suchauszügen.
- Bezahlinhalte (Gupta PM OS und Team OS, Lenny's) sind weiterhin nicht ausgewertet.
- Die meisten Quellen sind einzelne Blogs ohne unabhängige Prüfung. Zahlen wie „doppelte Produktivität“ sind Selbstauskünfte.
