---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks. Never change a key or a value by hand.
# Archetype, as in the app's first plan. Allowed values: explainer, interactive, quiz.
archetype: explainer
# Current phase. Allowed values: explore, plan, code, commit.
phase: commit
# prePushFailures: failed pre-push runs of this increment, written by the hook.
prePushFailures: 0
# failedChecks: failed rules and runs, written by lernapps check and the hooks.
failedChecks: {}
---

# Increment: ueberarbeitung

<!--
For you, the assistant. One increment of a published app: new competencies, chapters, pages, rounds, questions, or a
correction. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Content method and Retrospective, in the creator's
  language. Delete the comment of a section once the section is filled.
- The first version's decisions stand: archetype, content method, content guide. Never change an earlier plan.
- Work on the branch `increment/<NN>-<short name>`. Until Commit everything is local: push nothing.
-->

*Started 2026-12-26. Explore, Plan, Code, Commit.*

## Goal

Kinder sehen auf jeder Seite, wozu sie da ist und wie ihre Teile zusammenhängen, und prüfen jede offene Aufgabe an einer Checkliste, die den Inhalt nennt (Nachtrag 7).

## Key decisions

- Branch heißt `ueberarbeitung` (Auftrag), nicht `increment/…`.
- Keine neuen Bausteine, keine neuen Komponenten: Umbau der Seiten nach Nachtrag 7, geprüfte Fakten, Texte und Quellen bleiben.
- Definitionskarten tragen die Erklärung eines neuen Fachworts; Tabellen und Kästen, die dasselbe noch einmal sagen, entfallen.

## Notes

### Bestand (19 Seiten)

- Alle: kein Anschluss und kein Wozu im ersten Absatz („Ich kann …“, „Nach dieser Seite …“, „Kannst du das schon?“).
- `verhalten`: `drei-arten` sagt die drei Verhalten viermal (Karten, Probe, Tabelle, Fehlerkasten); `einstellen`, `wirkung` doppeln mit Tabellen; offene Aufgabe ohne Adressat, Checkliste nennt Form.
- `zeit`: `zeit-und-text`, `tempo`, `rueckblende` Tabelle + Karten + Merkkasten; `ganzer-text` offene Aufgabe ohne Lage.
- `deutung`: `treppe` Tabelle + Karten + Fehlerkasten; `hypothese` Tabelle + Liste + Fehlerkasten; `eigene` ohne Adressat, Fabel nur verlinkt, Checkliste nennt Form.
- `kontext`: `aussen`, `stuetzen` beginnen mit Tabelle; `text-zuerst` offene Aufgabe ohne Lage.
- `interpretation`: `aufbau` doppelt (Tabelle, Merke, Basissatz noch einmal); `hauptteil` Beispielkasten doppelt; `schreiben` Checkliste nur Form.
- Ergebnis: 16 Seiten umbauen, 3 Wiederholungsseiten nur neuer erster Absatz, keine bleibt unverändert.

### Vorgehen und Umfang

Jede Seite: Anschluss und Wozu, Fund zum Selbstmerken, eine Erklärung im Fließtext, höchstens ein Merksatz, Üben als Begründen. Fünf offene Aufgaben mit Adressat, Material auf der Seite, 4 inhaltlichen Punkten, Musterlösung. Nicht drin: neue Bausteine. Offene Bot-PRs: keine.

Quellen: keine neuen Fakten; die bisherigen Quellen der Seiten bleiben, neue Texte sind ausgedacht (CC BY 4.0). Ungeprüft wie bisher: Borchert nicht an der gedruckten Ausgabe.

## Explore

<!--
- All content questions belong here; Plan maps the answers onto the app. Ask; write no code.
- Skip what earlier answers or the app already tell. At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Read the README of the archetype's template (its path is in skill `lernapps-app`): what the app can do now.
      Tell the creator what is new, if it matters for this increment.
- [x] Load the content guide `.agents/skills/app-content/SKILL.md` and read the earlier plans in `.vibe/plans/`: what
      the app teaches, how its content is made, what is open.
- [x] Interview, one topic per question, the creator's words under "Answers": which competencies, chapters or rounds,
      for which school years; hurdles and examples; the amount; any change of look and feel or of terms. No answer:
      ask once more, then write your assumption with "(guess)".
- [x] Load skill `lernapps-content-research`. Research what the content guide does not cover. Write under "Notes":
      the new competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" the didactic approach per competency and the scope (in, out, data range).
- [x] (skipped: keine neue Art von Inhalt: Umbau mit den Mustern des Leitfadens) The increment needs a kind of content the guide does not cover (a new page structure, screen, component or kind
      of exercise): load skills `lernapps-explainer-design` and `lernapps-exercise-patterns`. Else skip this task.
- [x] **Checkpoint:** research. Show in plain words: the new competencies by chapter, the didactic approach, the
      scope, every "(guess)", the sources and what is unchecked. Stop and wait. Changes: change them, then ask again.
      Creator: Orchestrator (beantwortet für den Creator): Ja zu Bestand, Recherche und Plan. Die offenen Aufgaben widerlegen jeweils eine voreilige Deutung, das passt genau. Bei 3 (Kafka) und 5 gilt weiter: Die Checkliste prüft, ob die Antwort sich auf Zeilen stützt, nicht, welche vertretbare Deutung gewählt wird. Weiter bis „Fertig“ ohne Zwischenstopp.

### Answers

- Auftrag (Orchestrator für den Creator): „Überarbeite ‚Erzähltexte deuten‘ … nach Nachtrag 7 der gemeinsamen Regeln.“
- Nachtrag 7 (Creator): „Ich verstehe den Aufbau vieler Kapitel nicht, es wird wenig hergeleitet, warum man etwas lernt.“ Zu offenen Aufgaben: „sie sind wiederum zu unkonkret.“

## Plan

<!--
- Map the new content onto the app with the guide's patterns. The creator confirms the plan in one read.
- After the yes you work on your own.
-->

### Tasks

- [x] Load skill `lernapps-content-growth`. Add the tasks of Code as slices, one per competency, in the guide's
      order, one call each: `npx --no -- lernapps plan add --at slices "<task>"`. Say in each which sub-agent may
      write it in parallel, if any.
- [x] Write "Content method": the guide's patterns, figures and components per slice. Anything new: map it as skill
      `lernapps-explainer-design` says, and say why the guide's patterns do not fit.
- [x] Draw a sketch of each new component or interactive exercise, in `.vibe/sketches/`.
- [x] Show the creator, short: goal, new competencies by chapter, slices; in plain words what learners see and do and
      what is new. At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Orchestrator: Ja zu Bestand, Recherche und Plan.

### Content method

- Seitenaufbau (Vorbild „Wandel“): Text mit Anschluss und Wozu, Fund mit Frage, Erklärung im Fließtext (Definitionen nur für neue Fachwörter, höchstens ein Merksatz), Übung, am Kapitelende `open-task`.
- Bausteine, Komponenten und Daten bleiben die des Leitfadens; nichts Neues, daher keine Skizzen.
- Voraussetzungen wie bisher als Wiederholungsseiten.

## Code

<!--
- Build locally on the branch, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first.
-->

### Tasks

- [x] `git switch -c increment/<NN>-<short name>` from `main`. Commit this plan on it.
- [x] Load skill `lernapps-cli`. Update the app as its section "Update" says. Commit the update alone and fix its
      findings before any content. The update replaces the `lernapps-*` skills: read again those you use.
- [x] Load skill `lernapps-explainer` and the content guide.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] verhalten: vier Seiten nach Nachtrag 7, Musterseite drei-arten zuerst, offene Aufgabe mit Mira
- [x] zeit: vier Seiten nach Nachtrag 7, offene Aufgabe zu Der Sprung
- [x] deutung: vier Seiten nach Nachtrag 7, offene Aufgabe mit Jonas
- [x] kontext: drei Seiten nach Nachtrag 7, offene Aufgabe Referatsentwurf
- [x] interpretation: vier Seiten nach Nachtrag 7, offene Aufgabe Lesemappe
<!-- tasks: slices (5 added): one per competency, as written in Plan -->
- [x] A new pattern: load skill `lernapps-learner-check`, do its learner check on the page. Fix what it finds.
- [x] Do the learner check of skill `lernapps-learner-check` on each new or changed chapter or round, with its
      whole-app brief. Fix what it finds.
- [x] A new pattern: do the subject check of skill `lernapps-learner-check` on the page. Fix what it finds.
- [x] **Checkpoint:** the pattern page, after the first slice. Show it to the creator. A new pattern: ask whether
      the others may follow it, and wait.
      Creator: Orchestrator: Weiter bis Fertig ohne Zwischenstopp.
- [x] Update the content guide so that it describes the app as it is now (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every changed screen, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.

## Commit

<!--
- Publish with the creator's yes. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
-->

### Tasks

- [x] (skipped: Selbsteinschätzung bleibt: alle genannten Übungen gibt es weiter, jede ist ohne ihre Seite verständlich) If pages or exercises changed, load skill `lernapps-explainer-self-assessment` and update the self-assessment
      as it says. Commit.
- [x] Load skill `lernapps-github`. Push the branch, open the preview pull request and see its checks to green, as it
      says.
- [x] **Checkpoint:** publish. Show what the increment adds and the preview link. Ask whether it may go online. Stop
      and wait for the yes.
      Creator: Creator, weitergegeben vom Orchestrator: „guck Dir die PRs an und merge, wenn es für Dich schlüssig ist“. PR #4 ist gemergt.
- [x] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: the pull request squash-merged into
      `main`, the run of `Pages` watched to its end.
- [x] Open the address the job `deploy` printed and confirm the new content. Never use a derived address.
- [x] (skipped: Katalogeintrag macht der Orchestrator; Titel und Zusammenfassung unverändert) The app is listed and its entry changes (school years, summary): load skill `lernapps-listing` and write the
      changed entry. Else skip this task.
- [x] Fill the retrospective.
- [x] (skipped: Plan kommt mit dem Abschluss-PR nach main; main pushe ich nicht) Commit this plan on `main` and push it. A push of only `.vibe/` publishes nothing.
- [x] (skipped: entry unchanged) The entry changed: open the pull request to the catalog as skill `lernapps-listing` says, without asking first,
      and see it to "bestanden". Else skip this task: `npx --no -- lernapps plan skip "entry unchanged"`.
- [x] **Checkpoint:** list. Tell the creator the result: the pull request and its result, or, when the entry did not
      change, that the catalog takes over the app by itself. Tick it with their reply.
      Creator: Orchestrator: „Melde Link und CI.“
- [x] (skipped: Plan ist im Abschluss-PR; main pushe ich nicht) If the plan changed since its last push, commit it on `main` and push again.

## Retrospective

<!-- At the end of Commit. Facts, short, no names. Read by review and evals. -->

### Phases reached

Commit; Recherche und Plan bestätigt, veröffentlicht (PR #4 gemergt, Seite online geprüft). Danach Abschluss-PR: Beleg für „Parabel“, eindeutige Figurennamen.

### Creator turns after the plan

0 direkte. Die Freigabe zum Mergen kam über den Orchestrator.

### Where I had to guess

- Branch `ueberarbeitung` statt `increment/…` (Auftrag); Abschluss auf eigenem Branch.
- Kein Halt an der Musterseite („bis Fertig ohne Zwischenstopp“).
- DWDS belegt nur, was eine Parabel ist, nicht die Einordnung der Fabel; der Satz sagt deshalb „So kann man auch diese lesen“.
