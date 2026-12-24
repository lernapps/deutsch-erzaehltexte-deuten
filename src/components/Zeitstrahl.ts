// Die Logik von Zeitstrahl.vue. K-12 Zeitstrahl (lernapps/app-templates, Branch konzepte/deutsch,
// docs/konzepte/K-12-zeitstrahl.md, „Erweiterung Erzählung“). Neu gebaut in lernapps/deutsch-erzaehltexte-deuten
// (E30, lernapps/apps#1505), nur Modus `erzaehlung`; kein Code aus E03. Wer kopiert, nennt diese Herkunft.
//
// Offener Punkt 1 der Beschreibung: Die Stufen des Strahls sind der Rang in der Zeit, nicht der Abstand. Darunter
// liegt als zweite Spur die Erzählzeit in Zeilen.
//
// Eine Geschichte hat Ereignisse in zeitlicher Folge (Daten). Jeder Satz trägt seine eigene Zeitangabe, deshalb ist die
// Folge ohne die Stellung im Text lösbar. Ein Ereignis mit `rueck` kann später erzählt werden (Rückblende), eines mit
// `voraus` früher (Vorausdeutung), jeweils um mindestens zwei Stellen, damit klar ist, welches aus der Reihe fällt.
// Antwort: je Ereignis der Platz (1 = am frühesten) und unter `art:<id>` „reihe“, „rueck“ oder „voraus“; dazu unter
// `dehnt` die Kennung der Stelle mit den meisten Zeilen je Sekunde erzählter Zeit (Folgefrage zur Erzählzeit).

import { fuellen, zufall } from "./Zufall.ts";

export type Art = "reihe" | "rueck" | "voraus";

export interface Sprung {
  satz: string;
  zeilen?: number | undefined;
}

export interface Ereignis {
  /** @verbatim */
  id: string;
  /** Der Satz, wenn das Ereignis in der Reihe erzählt wird. */
  satz: string;
  /** Die erzählte Zeit der Stelle, z. B. „ein Monat“. */
  dauer: string;
  /** Die erzählte Zeit in Sekunden, ungefähr; nur für die Folgefrage. */
  sekunden: number;
  /** Die Erzählzeit der Stelle in Zeilen. */
  zeilen: number;
  /** Worauf man achten soll, ohne den Platz zu nennen. */
  hinweis: string;
  rueck?: Sprung | undefined;
  voraus?: Sprung | undefined;
}

export interface Geschichte {
  /** @verbatim */
  id: string;
  titel: string;
  /** In zeitlicher Folge, das früheste zuerst. */
  ereignisse: Ereignis[];
}

export interface Texte {
  auftrag: string;
  frueher: string;
  spaeter: string;
  strahl: string;
  erzaehlzeit: string;
  beginn: string;
  karten: string;
  /** Mit {n}. */
  karte: string;
  /** Mit {dauer}. */
  erzaehlteZeit: string;
  /** Mit {n}. */
  zeile: string;
  /** Mit {n}. */
  zeilen: string;
  /** Mit {platz}. */
  aufPlatz: string;
  nichtGelegt: string;
  /** Mit {platz}, {n}. */
  platz: string;
  leer: string;
  /** Mit {nr}. */
  belegt: string;
  artFrage: string;
  reihe: string;
  rueck: string;
  voraus: string;
  unbeantwortet: string;
  dehntFrage: string;
  /** Mit {nr}. */
  falschDehnung: string;
  /** Rückmeldungen. */
  textfolge: string;
  /** Mit {nr}, {hinweis}, {n}. */
  falschPlatz: string;
  /** Mit {nr}. */
  uebersehen: string;
  /** Mit {nr}. */
  keinSprung: string;
  /** Mit {nr}. */
  richtung: string;
}

export interface Props {
  geschichten: Geschichte[];
  /** @verbatim */
  modus: "erzaehlung";
  /** Die Geschichten dieser Übung, durch Komma getrennt; leer: alle. @verbatim */
  auswahl?: string | undefined;
  texte: Texte;
}

export interface Task {
  geschichte: string;
  /** Die Kennungen in der Reihenfolge, in der der Text sie erzählt. */
  erzaehlt: string[];
  /** Je Ereignis der Rang in der Zeit, ab 1. */
  rang: Record<string, number>;
  art: Record<string, Art>;
  /** Die Kennung der Stelle, die am stärksten dehnt. */
  dehnt: string;
}

export type Answer = Record<string, number | string>;

export const artSchluessel = (id: string) => `art:${id}`;

export function geschichtenVon(props: Props): Geschichte[] {
  const nur = (props.auswahl ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  return nur.length === 0 ? props.geschichten : props.geschichten.filter((g) => nur.includes(g.id));
}

export const geschichteVon = (props: Props, task: Task): Geschichte =>
  props.geschichten.find((g) => g.id === task.geschichte) as Geschichte;

/** Satz und Zeilen, wie dieses Ereignis in der Aufgabe erzählt wird. */
export function stelle(props: Props, task: Task, id: string): { ereignis: Ereignis; satz: string; zeilen: number } {
  const ereignis = geschichteVon(props, task).ereignisse.find((e) => e.id === id) as Ereignis;
  const art = task.art[id];
  const sprung = art === "rueck" ? ereignis.rueck : art === "voraus" ? ereignis.voraus : undefined;
  return { ereignis, satz: sprung?.satz ?? ereignis.satz, zeilen: sprung?.zeilen ?? ereignis.zeilen };
}

interface Zug {
  index: number;
  art: "rueck" | "voraus";
}

/**
 * Setzt die Sprünge in die zeitliche Folge ein. `undefined`, wenn ein Sprung nicht eindeutig wäre: Vor einer Rückblende
 * müssen mindestens zwei spätere Ereignisse erzählt sein, nach einer Vorausdeutung mindestens zwei frühere folgen.
 */
function erzaehlfolge(n: number, zuege: Zug[], next: () => number): number[] | undefined {
  const folge = Array.from({ length: n }, (_, i) => i).filter((i) => !zuege.some((z) => z.index === i));
  for (const z of zuege) folge.splice(1 + Math.floor(next() * folge.length), 0, z.index);
  const eindeutig = zuege.every((z) => {
    const ort = folge.indexOf(z.index);
    const andere = (liste: number[]) => liste.filter((i) => !zuege.some((x) => x.index === i));
    return z.art === "rueck"
      ? andere(folge.slice(0, ort)).filter((i) => i > z.index).length >= 2
      : ort > 0 && andere(folge.slice(ort + 1)).filter((i) => i < z.index).length >= 2;
  });
  return eindeutig ? folge : undefined;
}

export function generate(seed: number, props: Props): Task {
  const next = zufall(seed);
  const liste = geschichtenVon(props);
  const g = liste[Math.floor(next() * liste.length)] as Geschichte;
  const n = g.ereignisse.length;
  const los = next();
  const arten: ("rueck" | "voraus")[] =
    los < 0.4 ? ["rueck"] : los < 0.65 ? ["voraus"] : los < 0.9 ? ["rueck", "voraus"] : [];
  let zuege: Zug[] = [];
  let folge = Array.from({ length: n }, (_, i) => i);
  for (let versuch = 0; versuch < 60 && arten.length > 0; versuch++) {
    const wahl: Zug[] = [];
    for (const art of arten) {
      const frei = g.ereignisse.flatMap((e, index) =>
        e[art] !== undefined && !wahl.some((z) => z.index === index) ? [index] : [],
      );
      const index = frei[Math.floor(next() * frei.length)];
      if (index !== undefined) wahl.push({ index, art });
    }
    const neu = erzaehlfolge(n, wahl, next);
    if (neu !== undefined && wahl.length === arten.length) {
      zuege = wahl;
      folge = neu;
      break;
    }
  }
  const id = (i: number) => (g.ereignisse[i] as Ereignis).id;
  const art = (i: number) => zuege.find((z) => z.index === i)?.art;
  // Zeilen je Sekunde, mit den Zeilen der Fassung, die in dieser Aufgabe erzählt wird
  const tempo = (e: Ereignis, i: number) => {
    const a = art(i);
    return ((a === undefined ? undefined : e[a]?.zeilen) ?? e.zeilen) / e.sekunden;
  };
  const werte = g.ereignisse.map(tempo);
  const dehnt = id(werte.indexOf(Math.max(...werte)));
  return {
    geschichte: g.id,
    dehnt,
    erzaehlt: folge.map(id),
    rang: Object.fromEntries(g.ereignisse.map((e, i) => [e.id, i + 1])),
    art: Object.fromEntries(g.ereignisse.map((e, i) => [e.id, zuege.find((z) => z.index === i)?.art ?? "reihe"])),
  };
}

export function check(task: Task, answer: Answer | undefined): boolean {
  if (answer === undefined || answer === null) return false;
  return (
    answer["dehnt"] === task.dehnt &&
    task.erzaehlt.every((id) => answer[id] === task.rang[id] && answer[artSchluessel(id)] === task.art[id])
  );
}

export function solution(task: Task): Answer {
  return {
    ...Object.fromEntries(
      task.erzaehlt.flatMap((id) => [
        [id, task.rang[id] as number],
        [artSchluessel(id), task.art[id] as string],
      ]),
    ),
    dehnt: task.dehnt,
  };
}

export function wrong(task: Task): Answer {
  const antwort = solution(task);
  const [a, b] = task.erzaehlt as [string, string];
  antwort[a] = task.rang[b] as number;
  antwort[b] = task.rang[a] as number;
  return antwort;
}

export function reason(task: Task, answer: Answer | undefined, props: Props, _lang?: string): string | undefined {
  if (answer === undefined || answer === null || check(task, answer)) return undefined;
  const t = props.texte;
  const nr = (id: string) => task.erzaehlt.indexOf(id) + 1;
  const falsch = task.erzaehlt.filter((id) => answer[id] !== task.rang[id]);
  const erster = falsch[0];
  if (erster !== undefined) {
    if (task.erzaehlt.every((id, i) => answer[id] === i + 1)) return t.textfolge;
    return fuellen(t.falschPlatz, {
      nr: nr(erster),
      hinweis: stelle(props, task, erster).ereignis.hinweis,
      n: falsch.length,
    });
  }
  const id = task.erzaehlt.find((x) => answer[artSchluessel(x)] !== task.art[x]);
  if (id === undefined) {
    const gewaehlt = task.erzaehlt.indexOf(String(answer["dehnt"])) + 1;
    return fuellen(t.falschDehnung, { nr: gewaehlt });
  }
  const vorlage =
    task.art[id] === "reihe" ? t.keinSprung : answer[artSchluessel(id)] === "reihe" ? t.uebersehen : t.richtung;
  return fuellen(vorlage, { nr: nr(id) });
}

export function unanswered(props: Props, _lang?: string): string {
  return props.texte.unbeantwortet;
}

export const zeilenWort = (texte: Texte, n: number) => fuellen(n === 1 ? texte.zeile : texte.zeilen, { n });

export function describe(task: Task, props: Props, _lang?: string): { task: string; solution: string } {
  const t = props.texte;
  const g = geschichteVon(props, task);
  const karte = (id: string) => {
    const s = stelle(props, task, id);
    const zeit = fuellen(t.erzaehlteZeit, { dauer: s.ereignis.dauer });
    return `${s.satz} (${zeit}; ${t.erzaehlzeit}: ${zeilenWort(t, s.zeilen)})`;
  };
  const nachZeit = [...task.erzaehlt].sort((a, b) => (task.rang[a] as number) - (task.rang[b] as number));
  return {
    task: [
      t.auftrag,
      "",
      `**${g.titel}**`,
      "",
      ...task.erzaehlt.map((id, i) => `${i + 1}. ${karte(id)}`),
      "",
      t.dehntFrage,
    ].join("\n"),
    solution: nachZeit
      .map((id) => {
        const art = task.art[id] as Art;
        return `- ${fuellen(t.karte, { n: task.erzaehlt.indexOf(id) + 1 })}: ${stelle(props, task, id).satz} – ${t[art]}`;
      })
      .concat(`- ${t.dehntFrage} ${fuellen(t.karte, { n: task.erzaehlt.indexOf(task.dehnt) + 1 })}`)
      .join("\n"),
  };
}

export const about = {
  task: "Zeitstrahl zu einer Geschichte: Die Karten stehen in der Reihenfolge, in der der Text erzählt. Das Kind legt sie auf den Strahl in der Reihenfolge, in der alles geschah, und wählt zu jeder Karte „in der Reihe“, „Rückblende“ oder „Vorausdeutung“. Darunter zeigt eine zweite Spur die Erzählzeit in Zeilen. Zuletzt wählt es die Karte, die am stärksten dehnt. Dann drückt es „Prüfen“.",
  answer: "Je Karte ein Platz auf dem Strahl und eine Art, dazu die Karte, die am stärksten dehnt.",
  correct:
    "Richtig, wenn jede Karte auf ihrem Platz liegt und genau die vorgezogenen und nachgeholten markiert sind und die stärkste Dehnung gewählt ist.",
  mistakes: [
    "Die Reihenfolge des Textes für die Reihenfolge des Geschehens halten.",
    "Eine Rückblende oder Vorausdeutung nicht markiert.",
  ],
};
