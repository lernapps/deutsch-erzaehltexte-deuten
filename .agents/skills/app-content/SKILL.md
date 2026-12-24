---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

## Curriculum

Kein Lehrplan: die Lernlandkarte Deutsch gibt die Reihenfolge (deutsch.json). Vorlage: Issue lernapps/apps#1505 und die gemeinsamen Regeln des Epics (Spiegel in `lernapps/app-templates`, Branch `konzepte/deutsch`, `docs/konzepte/epic/`). Keine Klassenstufe in Texten der App.

## Competencies

| Kapitel (Ordner) | Baustein | Strang | Ich kann … |
|---|---|---|---|
| `verhalten` | erzaehlverhalten | texte-medien | auktoriales, personales und neutrales Erzählverhalten unterscheiden. |
| `zeit` | erzaehlzeit-und-erzaehlte-zeit | texte-medien | Erzählzeit und erzählte Zeit unterscheiden und Raffung, Dehnung und Rückblende erkennen. |
| `deutung` | deutungshypothese | texte-medien | zu einem literarischen Text eine Deutungshypothese formulieren und am Text überprüfen. |
| `kontext` | text-und-kontext | texte-medien | einen Text mit Entstehungszeit und Leben der Autorin oder des Autors in Beziehung setzen. |
| `interpretation` | interpretation-schreiben | schreiben | zu einem kurzen Text eine Interpretation mit Einleitung, Hauptteil und Schluss schreiben. |

Wiederholt (nicht geübt): erzaehlform, figur-charakterisieren, basissatz, zitieren.

## Content structure

Kapitel: Wiederholungsseite (`das-brauchst-du`), wo eine Voraussetzung von außen kommt; dann Seiten von leicht zu schwer; am Ende eine offene Aufgabe (`open-task`) mit Checkliste und Musterlösung. Seitenliste im Plan (`.vibe/plans/01-*.md`, „Content method“). Seite: `prinzip` (Ich-Satz, Modell), `text` (Text lesen), Übungsabschnitte, `eigene` (offen). Jede Seite außer einer Wiederholung braucht eine Frage oder `generated` als Pflichtübung.

## Terminology

„du“. KMK-Fachausdrücke: Erzählform (Ich, Er/Sie), Erzählverhalten (auktorial, personal, neutral), Erzählzeit, erzählte Zeit, Zeitraffung, Zeitdeckung, Zeitdehnung, Rückblende, Vorausdeutung. Treppe: Beobachtung, Beleg, Deutung, Hypothese. Zitate in „…“, Zeile als „(Z. 3)“. Deutungen: es gibt nie nur eine richtige; am Text belegte gegensätzliche Deutungen sind vertretbar.

## Exercise patterns

Komponenten in `src/components/`, Texte über Props, Daten in `src/data/`, Herkunft im Dateikopf:
- `Deutungstreppe` (K-09, Kopie aus `deutsch-figuren-und-innere-welt`): `bauen`, `pruefen`, vier Stufen. Bausteine je Text in `src/data/deutungen-<text>.yaml`.
- `ErzaehlerKamera`, `ErzaehlerKameraAnzeige`, `KameraBild` (K-08, Kopie aus `deutsch-erzaehler-kurzgeschichte-ballade`): Regler `verhalten` und `tempo` sind Daten.
- `Zeitstrahl` (K-12, Modus `erzaehlung`, hier gebaut).
- `Schreibfahrplan` und Anzeige (K-01, Kopie aus `deutsch-schule-und-beruf`); `Sortieren`, `Textbaukasten`, `Zufall` (Kopie aus E21); `TextReader`, `MarkingExercise` (K-16).

## Figures

Treppe, Kamera, Zeitstrahl und Fahrplan zeichnen die Komponenten selbst; keine Bilddateien. Texte mit Zeilennummern wie in K-16.

## Sources

- Kafka, „Kleine Fabel“: Beim Bau der Chinesischen Mauer, Berlin 1931, S. 59, Abschrift de.wikisource (zweimal gegen den Scan gelesen). Schreibung heutig, Wörter unverändert.
- Übrige Quellen: Front Matter der Dateien in `src/texts/`; Kontextangaben mit Quelle auf der Seite.
- Eigene Texte: CC BY 4.0.

## Adding a chapter or round

1. Ordner `src/<kapitel>/` mit `chapter.yaml` und Seiten, in `src/app.yaml` eintragen. 2. Texte nach `src/texts/`, Daten nach `src/data/`. 3. Komponenten nur in `src/components/`, Texte über Props. 4. `npx vp check --fix`, `npx vp test run`, `npx --no -- lernapps check`, bei 360 px und 1280 px ansehen. 5. 1 bis 3 Übungen in `selfAssessment` im `chapter.yaml` aufnehmen.

## Rules learned from mistakes

- Die richtige Option steht nicht immer an derselben Stelle; gleich viele Optionen; Ablenker aus demselben Text.
- Absurde Sätze nur in generierten Übungen, selten.
- Rückmeldung nach „Prüfen“ nennt nie die Lösung.
- Markieraufträge nennen das Merkmal, nie den Inhalt der Stelle.
- Ein Werkzeug erscheint erst auf der Seite, die es einführt. Komponenten speichern nichts.
