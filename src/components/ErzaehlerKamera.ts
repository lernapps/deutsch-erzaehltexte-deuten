// Kopie in lernapps/deutsch-erzaehltexte-deuten aus lernapps/deutsch-erzaehler-kurzgeschichte-ballade (Commit 53e90ba).
// Die Logik von ErzaehlerKamera.vue (K-08 Erzähler-Kamera, lernapps/app-templates, Branch konzepte/deutsch,
// docs/konzepte/K-08-erzaehlerkamera.md). Zuerst gebaut in lernapps/deutsch-erzaehler-kurzgeschichte-ballade (E22,
// lernapps/apps#1497). Wer kopiert, nennt diese Herkunft, darf Regler, Stufen und Szenen (Daten) ergänzen, aber den
// Kern nicht umbauen.
//
// Modi (Kern):
// - bestimmen: eine Szene in einer Fassung, die Regler stehen leer. Antwort: je gefragtem Regler eine Stufe.
//   Ein Regler, den die Fassung nicht entscheidet (`offen`), nimmt jede Stufe an.
// - waehlen: die Regler stehen fest, zwei bis vier Fassungen. Jede falsche unterscheidet sich von der richtigen in genau
//   einem Regler. Antwort: die Kennung der Fassung.
// Der Modus „verschieben“ gibt keine Antwort aus und steht deshalb in ErzaehlerKameraAnzeige.vue.
// Ergänzt in lernapps/deutsch-erzaehltexte-deuten: Kamerabild auch für den Regler `verhalten`; `about.mistakes` nennt die
// Verwechslung von Erzählform und Erzählverhalten.

import { fuellen, mischen, zufall } from "./Zufall.ts";

export const OFFEN = "offen";

export interface Regler {
  /** @verbatim */
  id: string;
  name: string;
  stufen: {
    /** @verbatim */
    id: string;
    wort: string;
  }[];
}

export interface Stellung {
  /** @verbatim */
  regler: string;
  /** @verbatim */
  stufe: string;
  /** Das Signal im Text als Frage oder Hinweis, ohne die Stufe zu nennen. Pflicht, wenn die Stufe nicht „offen“ ist. */
  hinweis?: string | undefined;
}

export interface Fassung {
  /** @verbatim */
  id: string;
  /** Ein Satz je Zeile; die Zeilennummern zählen die Sätze. */
  saetze: string[];
  stellungen: Stellung[];
}

export interface Szene {
  /** @verbatim */
  id: string;
  titel: string;
  fassungen: Fassung[];
}

export interface Texte {
  /** bestimmen: der Auftrag. */
  bestimmen: string;
  /** waehlen: der Auftrag. */
  waehlen: string;
  /** Beschriftung einer Fassung, mit {n}. */
  fassung: string;
  /** bestimmen falsch, mit {regler}, {gewaehlt}, {hinweis}. */
  falschBestimmen: string;
  /** waehlen falsch, mit {regler}, {hinweis}. */
  falschWaehlen: string;
  /** Zusatz bei mehreren falschen Reglern, mit {n}. */
  weitere: string;
  unbeantwortet: string;
}

export interface Props {
  regler: Regler[];
  szenen: Szene[];
  modus: "bestimmen" | "waehlen";
  /** Die gefragten Regler, durch Komma getrennt. @verbatim */
  fragen: string;
  /** Die Szenen dieser Übung, durch Komma getrennt; leer: alle. @verbatim */
  auswahl?: string | undefined;
  texte: Texte;
}

export interface Task {
  modus: "bestimmen" | "waehlen";
  szene: string;
  fragen: string[];
  /** bestimmen: die gezeigte Fassung; waehlen: die richtige. */
  fassung: string;
  /** waehlen: die Fassungen zur Wahl, gemischt. */
  wahl: string[];
  /** Die Stellung je gefragtem Regler. */
  einstellung: Record<string, string>;
}

/** bestimmen: Stufe je Regler; waehlen: { fassung: Kennung }. */
export type Answer = Record<string, string>;

const liste = (s: string | undefined) =>
  (s ?? "")
    .split(",")
    .map((x) => x.trim())
    .filter(Boolean);

export const stufeVon = (f: Fassung, regler: string): string =>
  f.stellungen.find((s) => s.regler === regler)?.stufe ?? OFFEN;

/** Unterscheiden sich zwei Fassungen in genau einem der Regler? Ein offener Regler zählt nicht als Unterschied. */
export function nachbarn(a: Fassung, b: Fassung, regler: Regler[]): string[] {
  return regler
    .map((r) => r.id)
    .filter((r) => {
      const x = stufeVon(a, r);
      const y = stufeVon(b, r);
      return x !== y;
    });
}

/** Die Fassungen, die zu `f` als falsche Wahl passen: genau ein gefragter Regler anders, sonst gleich. */
export function falscheFassungen(szene: Szene, f: Fassung, props: Props): Fassung[] {
  const fragen = liste(props.fragen);
  return szene.fassungen.filter((g) => {
    if (g.id === f.id) return false;
    const anders = nachbarn(f, g, props.regler);
    const [erster] = anders;
    return (
      anders.length === 1 &&
      fragen.includes(erster as string) &&
      stufeVon(f, erster as string) !== OFFEN &&
      stufeVon(g, erster as string) !== OFFEN
    );
  });
}

interface Paar {
  szene: Szene;
  fassung: Fassung;
}

export function paare(props: Props): Paar[] {
  const nur = liste(props.auswahl);
  const fragen = liste(props.fragen);
  const szenen = nur.length === 0 ? props.szenen : props.szenen.filter((s) => nur.includes(s.id));
  return szenen.flatMap((szene) =>
    szene.fassungen
      .filter((f) =>
        props.modus === "waehlen"
          ? fragen.every((r) => stufeVon(f, r) !== OFFEN) && falscheFassungen(szene, f, props).length > 0
          : fragen.some((r) => stufeVon(f, r) !== OFFEN),
      )
      .map((fassung) => ({ szene, fassung })),
  );
}

export function generate(seed: number, props: Props): Task {
  const next = zufall(seed);
  const alle = paare(props);
  // Erst die Szene, dann die Fassung: Jede Szene kommt gleich oft dran.
  const szenen = [...new Set(alle.map((p) => p.szene))];
  const szene = szenen[Math.floor(next() * szenen.length)] as Szene;
  const eigene = alle.filter((p) => p.szene === szene);
  const fassung = (eigene[Math.floor(next() * eigene.length)] as Paar).fassung;
  const fragen = liste(props.fragen);
  const falsch = props.modus === "waehlen" ? mischen(falscheFassungen(szene, fassung, props), next).slice(0, 3) : [];
  const wahl = props.modus === "waehlen" ? mischen([fassung, ...falsch], next).map((f) => f.id) : [];
  return {
    modus: props.modus,
    szene: szene.id,
    fragen,
    fassung: fassung.id,
    wahl,
    einstellung: Object.fromEntries(fragen.map((r) => [r, stufeVon(fassung, r)])),
  };
}

export function check(task: Task, answer: Answer | undefined): boolean {
  if (answer === undefined || answer === null) return false;
  if (task.modus === "waehlen") return answer["fassung"] === task.fassung;
  return task.fragen.every((r) => {
    const soll = task.einstellung[r];
    return answer[r] !== undefined && (soll === OFFEN || answer[r] === soll);
  });
}

export function solution(task: Task): Answer {
  if (task.modus === "waehlen") return { fassung: task.fassung };
  return { ...task.einstellung };
}

export function wrong(task: Task): Answer {
  if (task.modus === "waehlen") return { fassung: task.wahl.find((f) => f !== task.fassung) ?? "" };
  const antwort = solution(task);
  const regler = task.fragen.find((r) => task.einstellung[r] !== OFFEN) as string;
  antwort[regler] = `nicht-${task.einstellung[regler]}`;
  return antwort;
}

export const szeneVon = (props: Props, task: Task): Szene => props.szenen.find((s) => s.id === task.szene) as Szene;
export const fassungVon = (szene: Szene, id: string | undefined): Fassung | undefined =>
  szene.fassungen.find((f) => f.id === id);

const reglerName = (props: Props, id: string) => props.regler.find((r) => r.id === id)?.name ?? id;
export const stufenWort = (props: Props, regler: string, stufe: string | undefined) =>
  props.regler.find((r) => r.id === regler)?.stufen.find((s) => s.id === stufe)?.wort ?? "";

export function reason(task: Task, answer: Answer | undefined, props: Props, _lang?: string): string | undefined {
  if (answer === undefined || answer === null || check(task, answer)) return undefined;
  const szene = szeneVon(props, task);
  const richtig = fassungVon(szene, task.fassung);
  if (richtig === undefined) return undefined;
  if (task.modus === "waehlen") {
    const gewaehlt = fassungVon(szene, answer["fassung"]);
    if (gewaehlt === undefined) return undefined;
    const [regler] = nachbarn(richtig, gewaehlt, props.regler);
    if (regler === undefined) return undefined;
    const hinweis = gewaehlt.stellungen.find((s) => s.regler === regler)?.hinweis ?? "";
    return fuellen(props.texte.falschWaehlen, { regler: reglerName(props, regler), hinweis });
  }
  const falsche = task.fragen.filter((r) => task.einstellung[r] !== OFFEN && answer[r] !== task.einstellung[r]);
  const regler = falsche[0];
  if (regler === undefined) return undefined;
  const text = fuellen(props.texte.falschBestimmen, {
    regler: reglerName(props, regler),
    gewaehlt: stufenWort(props, regler, answer[regler]),
    hinweis: richtig.stellungen.find((s) => s.regler === regler)?.hinweis ?? "",
  });
  return falsche.length > 1 ? `${text} ${fuellen(props.texte.weitere, { n: falsche.length })}` : text;
}

export function unanswered(props: Props, _lang?: string): string {
  return props.texte.unbeantwortet;
}

const alsText = (f: Fassung) => f.saetze.map((s, i) => `${i + 1}. ${s}`).join("\n");

export function describe(task: Task, props: Props, _lang?: string): { task: string; solution: string } {
  const szene = szeneVon(props, task);
  const einstellung = task.fragen
    .map(
      (r) =>
        `${reglerName(props, r)}: ${task.einstellung[r] === OFFEN ? "offen" : stufenWort(props, r, task.einstellung[r])}`,
    )
    .join(", ");
  if (task.modus === "waehlen") {
    const fassungen = task.wahl.map(
      (id, i) => `**${fuellen(props.texte.fassung, { n: i + 1 })}**\n\n${alsText(fassungVon(szene, id) as Fassung)}`,
    );
    return {
      task: [props.texte.waehlen, einstellung, ...fassungen].join("\n\n"),
      solution: fuellen(props.texte.fassung, { n: task.wahl.indexOf(task.fassung) + 1 }),
    };
  }
  return {
    task: [props.texte.bestimmen, `**${szene.titel}**`, alsText(fassungVon(szene, task.fassung) as Fassung)].join(
      "\n\n",
    ),
    solution: einstellung,
  };
}

export const about = {
  task: "Eine kurze Szene und die Erzähler-Kamera mit Reglern. Das Kind stellt die Regler zum Text ein (bestimmen) oder wählt zu festen Reglern die passende Fassung (wählen).",
  answer: "Je Regler eine Stufe oder eine Fassung.",
  correct: "Richtig, wenn jeder entschiedene Regler zum Text passt.",
  mistakes: [
    "Ein „ich“ in wörtlicher Rede für einen Ich-Erzähler halten.",
    "Die Er-Form für auktorial halten oder Erzählform und Erzählverhalten verwechseln.",
  ],
};
