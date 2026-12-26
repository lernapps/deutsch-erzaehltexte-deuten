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

Fünf Kapitel in `src/app.yaml`: verhalten (das-brauchst-du, drei-arten, einstellen, wirkung), zeit (zeit-und-text, tempo, rueckblende, ganzer-text), deutung (das-brauchst-du, treppe, hypothese, eigene), kontext (aussen, stuetzen, text-zuerst), interpretation (das-brauchst-du, aufbau, hauptteil, schreiben). Wiederholungsseiten (`das-brauchst-du`), wo eine Voraussetzung von außen kommt. Seiten von leicht zu schwer; jedes Kapitel endet mit `open-task` mit Checkliste und Beispiellösung. Jede Seite außer einer Wiederholung braucht eine Frage oder `generated` als Pflichtübung. Jedes `chapter.yaml` hat `scope`.

## Page structure

Vorbild: Kapitel „Wandel“ in `lernapps/deutsch-sprache-und-wirkung`. Jede Seite in dieser Folge:

1. Text ohne Überschrift: knüpft an die vorige Seite an und sagt an einer Lage aus dem Leben, wozu man das braucht (nie „Ich kann …“ oder „Nach dieser Seite …“).
2. Fund: eine Frage oder ein Rätsel, an dem das Kind selbst etwas bemerkt, vor jeder Definition.
3. Eine Erklärung als Fließtext, die diesen Fund erklärt. Höchstens ein Merksatz (`**Merke: …**` im Text). `definition` nur für ein neues Fachwort. Keine Tabelle oder Box, die dasselbe noch einmal sagt.
4. Üben als Begründen und Anwenden. Eine Übung steht früh, lange Textketten vermeiden.
5. Am Kapitelende eine `open-task`: Lage mit Adressat und gedrucktem Material, die eine voreilige Behauptung prüfen lässt; drei bis vier Checkpunkte mit dem Inhalt (Zeilen), nicht der Form; welche vertretbare Deutung gewählt wird, bleibt offen; Musterlösung erfüllt genau diese Punkte.

Die fünf offenen Aufgaben: Leylas zwei Anfänge (`verhalten`), Mats’ „streichen“ (`zeit`), Noahs „die Katze ist schuld“ (`deutung`), Finjas Referatssatz (`kontext`), Elas „Die Freundschaft ist vorbei“ (`interpretation`).

Wiederholungsseiten beginnen ebenfalls mit Lage und Wozu.

## Terminology

„du“. KMK-Fachausdrücke: Erzählform (Ich, Er/Sie), Erzählverhalten (auktorial, personal, neutral), Erzählzeit, erzählte Zeit, Zeitraffung, Zeitdeckung, Zeitdehnung, Rückblende, Vorausdeutung. Treppe: Beobachtung, Beleg, Deutung, Hypothese. Zitate in „…“, Zeile als „(Z. 3)“. Deutungen: es gibt nie nur eine richtige; am Text belegte gegensätzliche Deutungen sind vertretbar.

## Exercise patterns

Komponenten in `src/components/`, Texte über Props, Daten in `src/data/`, Herkunft im Dateikopf:
- `Deutungstreppe` (K-09, aus `deutsch-figuren-und-innere-welt`; hier Prop `numberEvery`; `bauen` zieht nur Kettenpaare, für die eine Hypothese beide trägt; `pruefen`: stützt ein Beleg und widerspricht ein anderer, gilt nur „ändern“, widerspricht einer und keiner stützt, nur „verwerfen“): `bauen`, `pruefen`. Daten `deutungen-fabel.yaml`, `deutungen-hypothesen.yaml`, `deutungen-zelt.yaml`. `pruefen` braucht auch alle `bauen`-Texte (dort leere Strings).
- `ErzaehlerKamera`, `ErzaehlerKameraAnzeige`, `KameraBild` (K-08, aus E22; Bild reagiert hier auch auf `verhalten`): Regler `form`, `verhalten` in `regler.yaml` mit `szenen.yaml`; Regler `tempo` in `regler-tempo.yaml` mit `szenen-tempo.yaml`. Fassungen einer Tempo-Szene haben gleich viele Sätze.
- `Zeitstrahl` (K-12, nur Modus `erzaehlung`, hier gebaut): `zeitstrahl.yaml` (mit `sekunden` je Ereignis für die Folgefrage zur Dehnung). Drei Stellen nach Raffung ordnen: `zeit-stellen.yaml`. Neue Geschichte: Ereignisse in zeitlicher Folge, jeder Satz mit eigener absoluter Zeitangabe, `rueck` und `voraus` sind optionale Varianten.
- `Schreibfahrplan` und Anzeige (K-01, aus `deutsch-schule-und-beruf`): `schreibformen-interpretation.yaml`.
- `Sortieren` (E21): `sortieren-{verhalten,zeit,kontext,interpretation}.yaml`; jede Runde braucht Karten mit `grenzfall`. `Textbaukasten`: `textbausteine-verhalten.yaml`.
- `TextReader`, `MarkingExercise` (K-16; hier auch mit Prop `numberEvery`).
- `TextNachlesen` (hier gebaut): langer Text zum Aufklappen mit Zeilennummern, auf den Kontextseiten; markiert und speichert nichts.

## Figures

Treppe, Kamera, Zeitstrahl und Fahrplan zeichnen die Komponenten selbst; keine Bilddateien. Texte mit Zeilennummern wie in K-16.

## Sources

- Kafka, „Kleine Fabel“ (`kleine-fabel.md`): Beim Bau der Chinesischen Mauer, Berlin 1931, S. 59, Abschrift de.wikisource (gegen den Scan korrekturgelesen). Schreibung heutig, Wörter unverändert.
- Borchert, „Nachts schlafen die Ratten doch“: zwei Abschriften verglichen, nicht an der gedruckten Ausgabe und an keinem Scan geprüft; Stand im Front Matter.
- Kontextangaben (LeMO/hdg.de, Wikipedia): Links auf den Seiten.
- Eigene Texte (`unser-zelt.md` (erfundener Autor Timo Falk, mit Kette `weise` zur Erzählweise), `der-schal.md`, `zeit-der-sprung.md`, `zeit-das-fahrrad.md`, alle Szenen): CC BY 4.0, im Front Matter als `CC-BY-4.0`.

## Adding a chapter or round

1. Ordner `src/<kapitel>/` mit `chapter.yaml` und Seiten, in `src/app.yaml` eintragen. 2. Texte nach `src/texts/`, Daten nach `src/data/`. 3. Komponenten nur in `src/components/`, Texte über Props. 4. `npx vp check --fix`, `npx vp test run`, `npx --no -- lernapps check`, bei 360 px und 1280 px ansehen. 5. 1 bis 3 ihrer Übungen in `selfAssessment` im `chapter.yaml` aufnehmen, wie Skill `lernapps-explainer-self-assessment` sagt; jede muss ohne ihre Seite verständlich sein.

## Rules learned from mistakes

- Die richtige Option steht nicht immer an derselben Stelle; gleich viele Optionen; Ablenker aus demselben Text.
- In `multiple-choice` wechselt die Zahl der richtigen Antworten.
- Bei Zeilenangaben in offenen Aufgaben den Text zeilenweise nachzählen.
- Absurde Sätze nur in generierten Übungen, selten.
- Rückmeldung nach „Prüfen“ nennt nie die Lösung.
- Markieraufträge nennen das Merkmal, nie den Inhalt der Stelle.
- Ein Werkzeug erscheint erst auf der Seite, die es einführt. Komponenten speichern nichts.
- Ein `: ` oder ein Komma in ungequoteten YAML-Flow-Texten bricht den Build („is not a language code“): Texte quoten.
- `ordering`-Einträge kurz halten; bei 360 px bricht die Vorlage lange Wörter.
- Die richtige Antwort ist nicht die längste oder die einzige mit Begründung; Ablenker sind plausibel (zu eng, falscher Schluss), nicht albern.
- Kein Wort einer Angabe oder Karte verrät allein das Fach (etwa ein Autorenname, „hatte“): Gegenkarten einbauen.
- Zitierte Verben stehen im Deutungstext im Präsens; Zitate passen grammatisch in den Satz (Regelwerk § 76, § 78, § 79).
- Jede Übung zu einem Text zeigt ihn oder lässt ihn aufklappen.
- Markierstellen satzweise anlegen, damit eine richtige Teilmarkierung nicht als falsch gilt.
- Fachwörter stehen als `definition` auf der einführenden Seite und damit im Glossar.
