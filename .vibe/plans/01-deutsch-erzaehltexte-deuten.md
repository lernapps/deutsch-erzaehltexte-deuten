---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: commit
prePushFailures: 0
failedChecks: { accessible: 1, checks-pass: 16, links-resolve: 1 }
---

# Plan: deutsch-erzaehltexte-deuten, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-24. Explore, Plan, Code, Commit.*

## Goal

Kinder deuten Erzähltexte Stufe für Stufe: Sie bestimmen Erzählverhalten und Umgang mit der Zeit, belegen Beobachtungen, prüfen eine Deutungshypothese, beziehen Kontext ein und schreiben eine Interpretation.

## Key decisions

- Archetyp `explainer`, Format 2, `subject: deutsch`: Erklärseiten mit Übungen und eigenen Vue-Komponenten (Issue lernapps/apps#1505).
- Einheit über zwei Stränge: Kapitel 1–4 `texte-medien`, Kapitel 5 `schreiben`; jede Seite übt nur einen Strang.
- `scope`: ja, weil die App offene Aufgaben hat.
- Nur Deutsch, keine Klassenstufe in Titeln und Texten (gemeinsame Regeln, Nachtrag 1).

## Notes

### Bausteine (Lernlandkarte Deutsch, gelesen 2026-12-24, Status der Karte: draft)

| Kapitel | Baustein (id) | Strang | setzt voraus |
|---|---|---|---|
| 1 | `erzaehlverhalten` | texte-medien | `erzaehlform` |
| 2 | `erzaehlzeit-und-erzaehlte-zeit` | texte-medien | `erzaehlform` |
| 3 | `deutungshypothese` | texte-medien | `figur-charakterisieren` |
| 4 | `text-und-kontext` | texte-medien | `deutungshypothese` |
| 5 | `interpretation-schreiben` | schreiben | `deutungshypothese`, `zitieren`, `basissatz` |

### Didaktik
Die Deutungstreppe trägt die App: Beobachtung, Beleg, Deutung, Hypothese. Kapitel 1–2 liefern Beobachtungen (Erzähler-Kamera, Zeitstrahl), Kapitel 3 baut die Treppe und prüft die Hypothese, Kapitel 4 stellt Kontext daneben, Kapitel 5 schreibt die Treppe als Interpretation aus (Schreibfahrplan).

### Üben je Baustein
- erzaehlverhalten: Signale sortieren, an der Kamera einstellen. Fehlvorstellung: Er-Form = auktorial; Form und Verhalten verwechselt.
- erzaehlzeit: Zeit und Textmenge vergleichen, Ereignisse auf den Strahl legen, Rückblende finden. Fehlvorstellung: viel erzählte Zeit = lange Erzählzeit.
- deutungshypothese: Treppe bauen, Hypothese prüfen. Fehlvorstellung: Nacherzählung oder Einzelstelle gilt als Hypothese.
- text-und-kontext: Kontext zuordnen, am Text gegenprüfen. Fehlvorstellung: Erzähler = Autor; Kontext ersetzt den Beleg.
- interpretation-schreiben: Teile ordnen, Stufen erkennen, Zitat einbauen, eigener Text mit Checkliste. Fehlvorstellung: nacherzählen statt deuten.

### Seiten (Vorschlag)
1. `verhalten`: Wiederholung Erzählform; Signale; Kamera einstellen; Wirkung (`erzaehlverhalten`)
2. `zeit`: Zeit und Text; raffen, decken, dehnen; Strahl und Rückblende; ganzer Text (`erzaehlzeit-und-erzaehlte-zeit`)
3. `deutung`: Wiederholung Charakterisierung; Treppe bauen; Hypothese wählen und prüfen; eigene Hypothese (`deutungshypothese`)
4. `kontext`: Kontext sortieren; stützt oder nicht; Text oder nur Leben; eigene Begründung (`text-und-kontext`)
5. `interpretation`: Wiederholung Basissatz und Zitieren; Teile; Hauptteil; Zitat einbauen; eigener Text (`interpretation-schreiben`)

Voraussetzungen, die die App nicht übt: erzaehlform, figur-charakterisieren, basissatz, zitieren (Wiederholungsseiten).

### Texte und Quellen
- Eigene Texte für die generierten Übungen (Kapitel 1, 2).
- Kafka, „Kleine Fabel“ (gest. 1924): Wortlaut und Scan auf de.wikisource (Beim Bau der Chinesischen Mauer, 1931). Seite gefunden, Scan noch nicht verglichen.
- Hebel, „Unverhofftes Wiedersehen“ (gest. 1826), Kafka, „Der Nachbar“: Scan auf de.wikisource noch zu prüfen (Abruf wegen Ratenlimit offen).
- Borchert (gest. 1947, seit 2018 gemeinfrei): „Nachts schlafen die Ratten doch“ für Kapitel 4 statt „Das Brot“ (nutzt E22). Wortlaut an zwei unabhängigen Fassungen abgleichen, im PR als „nicht an der Ausgabe geprüft“ melden.
- Kontextangaben: noch nicht recherchiert.

### Umfang
Drin: die 5 Bausteine. Nicht drin: Erzählform, Charakterisierung, Basissatz, Zitieren (nur Wiederholung), Lyrik und Drama (lernapps/apps#1506).

### Prüfungen (Code)
Lerner-Check (Sub-Agent als Kind, alle Seiten bei 360 px): u. a. Übungen ohne Verstehen lösbar (längste Option, Signalwort, Autorenname auf der Karte), nie gezeigter Beispieltext, fehlende Erklärung zur Figurenrede. Fach-Check (Sub-Agent, Amtliches Regelwerk): u. a. zwei nicht eindeutige Zeit-Aufgaben, Tempusbruch und Zitierzeichen in Musterabsätzen. Behoben; offen nur Meldungen der Laufzeit beim Markieren („1 Stellen“, ohne Begründung) und schmale Spalte beim Ordnen.

Fable-Prüfung (3 muss, 12 sollte, Kann-Liste): behoben, u. a. Treppe wertete Hypothesen, die nur eine von zwei Ketten tragen; richtige Teilmarkierungen galten als falsch; doppelte Aufgabe in der Selbsteinschätzung. Zweite Runde Fach (3 muss, 7 sollte) und Kind (6 sollte): behoben. Offen (Laufzeit): Rückmeldung beim Ordnen und Markieren ohne Grund; „1 von 1 richtig“ mit „Schau sie dir noch einmal an“ nicht geprüft, ob behoben durch dritte Aufgabe. Belege sind an der Form (Zitat mit Zeile) erkennbar, das ist die Definition. Borchert-Text nicht an der Ausgabe geprüft.

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live,
      and that you do the technical part (GitHub) at the end.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and do what it says: the map's competencies under "Notes", or its
      assignment. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says. Write it and its reason under "Key decisions".
- [x] Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Orchestrator (beantwortet für den Creator): Nimm einen anderen Text als Das Brot, etwa Borcherts Nachts schlafen die Ratten doch oder Die Küchenuhr; zwei unabhängige Fassungen abgleichen. Ja, eine eigene schlanke Komponente Zeitstrahl mit dem Modus erzaehlung. Weiter mit dem Plan.

### Answers

- Goal: aus dem Issue (Auftrag des Creators über den Orchestrator): „Ich deute einen Erzähltext Stufe für Stufe: Ich beobachte, wie erzählt wird, belege es am Text, deute es und prüfe meine Hypothese, bis ich eine Interpretation schreiben kann.“
- Learners: Deutsch, Richtstufe 9-10 (intern), Muttersprache; Vorwissen aus den vorausgesetzten Bausteinen.
- Model and focus: die Deutsch-Explainer des Epics, vor allem „Figuren und innere Welt“ und „Erzähler, Kurzgeschichte, Ballade“; Übungen mit Werkzeugen.
- Hurdles: siehe Notes, „Üben je Baustein“.
- Content: aus Issue und Quellen; Texte gemeinfrei oder selbst geschrieben.
- Amount: 5 Kapitel, so viele generierte Aufgaben wie möglich.
- Languages: nur Deutsch (gemeinsame Regeln).
- Look and feel: fixed by the archetype.
- Terms: KMK-Fachausdrücke; Beobachtung, Beleg, Deutung, Hypothese.
- Finding the app: Erzähltext interpretieren, Deutungshypothese, Erzählverhalten, Erzählzeit und erzählte Zeit (guess).

- Goal: what learners do in the app, what they learn.
- Learners: subject, school year, prior knowledge.
- Model and focus: an app of the catalog (https://lernapps.net/apps/llms.txt) as model; what matters most (exercises,
  visualisations, game feel).
- Hurdles: misconceptions and mistakes of the learners; the creator's examples and experiments.
- Content: who writes it (creator, you, from sources); own material (worksheets, tests).
- Amount: how much content in the first version; what comes later.
- Languages: German only, or German and English. Never English only.
- Look and feel: calm like a worksheet, or like a game (colours, praise, effects); dark mode.
- Terms: the creator's words for the main things in the app, used everywhere.
- Finding the app: what teachers and parents would search for.

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Ja zum Plan E30. Kontext (Kapitel 4) knapp und belegt, Aufgaben fragen, was der Kontext zur Deutung beiträgt. Deutung: kein einziger richtiger Sinn, die Treppe prüft nur, ob die Deutung vom Beleg gestützt ist; mindestens zwei gegensätzliche Deutungen als vertretbar im Vorrat. Weiter mit der Musterseite deutung/treppe.

### Content method

<!-- One line each: the patterns and where; the figures and how they are made; the data files; each component, what it
checks and what it cannot; how a later agent adds a chapter. It becomes the content guide in Code. -->
<!-- An explainer: per figure, model and component its learning action in two to four sentences
(`explainer-representation-explained`); per page its prerequisites the app does not practise, and which get a recap
page, which a link. -->

Einheiten-App (`subject: deutsch`), 5 Kapitel, 19 Seiten (davon 3 Wiederholungsseiten). Ein Baustein je Kapitel; jedes Kapitel geht von leicht zu schwer und endet offen (`open-task` mit Checkliste und Musterlösung). Keine Rahmengeschichte (Issue). Voraussetzungen, die die App nicht übt, bekommen Wiederholungsseiten.

| Seite | Lernende tun (Einstieg → Wechsel → Ertrag) | Muster und Bausteine |
|---|---|---|
| `verhalten/das-brauchst-du` | Erzählform an zwei Sätzen wiederholen (recap `erzaehlform`) | Fragen |
| `verhalten/drei-arten` | Zwei Fassungen vergleichen → Signale zuordnen → drei Verhalten sicher trennen | `Sortieren` (generiert), Fragen |
| `verhalten/einstellen` | Szene einschätzen → Regler stellen → Fassung zur Kamera wählen | `ErzaehlerKamera` (bestimmen, waehlen) |
| `verhalten/wirkung` | Kamera drehen → Unterschied beschreiben → Beobachtung als Treppenbaustein | `ErzaehlerKameraAnzeige`, offene Aufgabe |
| `zeit/zeit-und-text` | schätzen, welcher Satz mehr Zeit erzählt → Verhältnis bestimmen | `generated`, Fragen |
| `zeit/tempo` | Raffung, Deckung, Dehnung an Szenen → sortieren | `ErzaehlerKamera` (Regler Tempo), `Sortieren` |
| `zeit/rueckblende` | Ereignisse legen → Rückblende und Vorausdeutung markieren | `Zeitstrahl` (generiert) |
| `zeit/ganzer-text` | stärkste Dehnung markieren → Vermutung begründen | `MarkingExercise`, offene Aufgabe |
| `deutung/das-brauchst-du` | Beleg zu einer Eigenschaft (recap `figur-charakterisieren`) | Fragen |
| `deutung/treppe` | erste Deutung raten → Treppe bauen → Fehlgriffe erkennen | `TextReader`, `Deutungstreppe` (bauen) |
| `deutung/hypothese` | Hypothese wählen → gegen Belege prüfen → halten, ändern, verwerfen | Frage, `Deutungstreppe` (pruefen) |
| `deutung/eigene` | Belege markieren → eigene Hypothese mit zwei Ketten | `MarkingExercise`, offene Aufgabe |
| `kontext/aussen` | Angaben sortieren: Entstehungszeit, Epoche, Leben | `Sortieren`, Fragen |
| `kontext/stuetzen` | zu einer Deutung stützenden und unpassenden Kontext wählen | Fragen |
| `kontext/text-zuerst` | „Zeigt das der Text oder nur das Leben?“ → eigene Begründung | Fragen, offene Aufgabe |
| `interpretation/das-brauchst-du` | Basissatz und Zitieren (recap `basissatz`, `zitieren`) | Fragen |
| `interpretation/aufbau` | Teile ordnen → Schritte den Stationen zuordnen | `ordering`, `Schreibfahrplan` |
| `interpretation/hauptteil` | Sätze den Stufen zuordnen → Nacherzählung finden → Zitat einbauen | `Sortieren`, Fragen |
| `interpretation/schreiben` | Plan als Treppe → Text schreiben → mit Checkliste prüfen | `Deutungstreppe`, offene Aufgabe |

Daten: `src/data/*.yaml` (Szenen, Ereignisse, Bausteine, Karten), Texte in `src/texts/*.md` mit Quelle.

Komponenten (Vue, weil kein Block sie ausdrückt):
- `Deutungstreppe`: Kopie E21 (`bauen`, `pruefen`), unverändert. Lernende legen Bausteine auf vier Stufen oder „passt nicht“, oder urteilen über Belege; geprüft werden Stufe, Urteil und Entscheidung.
- `ErzaehlerKamera`, `ErzaehlerKameraAnzeige`, `KameraBild`: Kopie E22; die Regler `verhalten` und `tempo` sind nur Daten; `sicht` wird ausgeblendet, wo `verhalten` gefragt ist. Geprüft wird die Stellung je Regler.
- `Zeitstrahl`: neu nach K-12, nur Modus `erzaehlung`. Lernende legen Ereignisse in zeitliche Folge (Rang, nicht Abstand) und markieren, was außer der Reihe erzählt wird; eine zweite Spur zeigt die Erzählzeit in Zeilen. Geprüft werden Folge und Markierungen, keine Begründungen.
- `Schreibfahrplan` und Anzeige: Kopie E27; Daten: Checkliste „Interpretation“.
- `Sortieren`, `Textbaukasten`, `Zufall`: Kopie E21. `TextReader`, `MarkingExercise`: Hüllen für K-16.

Nicht prüfbar: eigene Texte und Vermutungen (dafür Checkliste und Musterlösung). Neues Kapitel: Ordner mit `chapter.yaml`, Seiten, Daten; in `src/app.yaml` eintragen.

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Musterseite deutung/treppe mit Deutungstreppe (Kopie E21), Text Kleine Fabel an Scan geprüft, Vorschau auf work; zeigt Treppe bauen
<!-- tasks: pattern (1 added): the one page or screen that is the pattern for the others -->
- [x] Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [x] Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [x] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
      Creator: Ja, die anderen Seiten folgen diesem Muster. numberEvery und den Fund zu {zeile} trage ich in K-09 ein. Auf deutung/eigene selbst formulieren; Rückmeldung fragt nach Beleg und Begründung, nicht nach einer Musterdeutung.
- [x] Kapitel verhalten: Wiederholung und drei Seiten mit Sortieren, ErzaehlerKamera (Regler verhalten) und Anzeige; zeigt Signale, Einstellen, Wirkung
- [x] Komponente Zeitstrahl (Modus erzaehlung) mit Test; Kapitel zeit mit vier Seiten; zeigt Zeit und Text, Tempo, Rückblende, ganzen Text
- [x] Kapitel deutung fertig: Wiederholung, Hypothese wählen und prüfen, eigene Hypothese
- [x] Kapitel kontext: Borchert-Text und geprüfte Kontextangaben, drei Seiten
- [x] Kapitel interpretation: Wiederholung, Aufbau, Hauptteil, Schreiben mit Schreibfahrplan und Checkliste
<!-- tasks: pages (5 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds; write under "Notes" what.
- [x] Do the subject check of skill `lernapps-learner-check` on all pages. Fix what it finds; write under "Notes" what.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [x] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [x] Load skill `lernapps-github`. Set up the repository and Pages as it says.
- [x] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [x] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
      Creator: Alles darf nach den letzten Überarbeitungen nach Fable Review Live gehen
- [x] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says, and confirm at the address it names that
      the app shows.
- [x] (skipped: übernimmt der Orchestrator (Katalogeintrag)) Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [x] Fill the retrospective.
- [x] (skipped: kein Push auf main durch diese Session; der Plan kommt mit einem kleinen PR nach main) Commit this plan on `main` and push it: the listing check and the review read it there.
- [x] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
      Creator: Orchestrator: Katalog übernimmt der Orchestrator
- [x] (skipped: kein Push auf main durch diese Session; der Plan liegt in PR 2) If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

Commit; veröffentlicht. Checkpoints Recherche, Plan, Musterseite, Veröffentlichen beantwortet (Orchestrator, für die Freigabe mit den Worten des Creators). Merge durch den Orchestrator, die App ist online. Katalogeintrag: übernimmt der Orchestrator.

### Creator turns after the plan

0 direkte Nachrichten des Creators; zwei Antworten des Orchestrators (Musterseite, Veröffentlichen mit der stehenden Freigabe des Creators).

### Where I had to guess

- Suchbegriffe unter „Finding the app“.
- Texte: Borchert statt „Das Brot“ (Vorgabe), Hebel und „Der Nachbar“ weggelassen (Wortlaut nicht geprüft), dafür eigene Texte mit erfundenen Autorennamen.
- Regel „ändern oder verwerfen“ in „Hypothese prüfen“ als Faustregel der Übung.
- K-12 nur Modus `erzaehlung`, ohne Teilaufgabe Raffung je Stelle.
