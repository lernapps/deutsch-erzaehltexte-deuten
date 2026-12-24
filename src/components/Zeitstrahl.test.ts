import { describe, expect, it } from "vite-plus/test";
import { parse } from "yaml";
import {
  artSchluessel,
  check,
  describe as beschreibe,
  generate,
  reason,
  solution,
  stelle,
  wrong,
  type Geschichte,
  type Props,
} from "./Zeitstrahl.ts";

const daten = import.meta.glob("../data/zeitstrahl.yaml", { query: "?raw", import: "default", eager: true });
const geschichten = parse(daten["../data/zeitstrahl.yaml"] as string) as Geschichte[];

const texte = {
  textfolge: "Textfolge",
  falschPlatz: "Platz {nr}: {hinweis}",
  uebersehen: "Übersehen {nr}",
  keinSprung: "Kein Sprung {nr}",
  richtung: "Richtung {nr}",
  reihe: "Reihe",
  rueck: "Rückblende",
  voraus: "Vorausdeutung",
  karte: "Nr. {n}",
  erzaehlteZeit: "{dauer}",
  zeile: "{n} Zeile",
  zeilen: "{n} Zeilen",
  dehntFrage: "Dehnt?",
  falschDehnung: "Dehnung {nr}",
} as Props["texte"];
const props: Props = { geschichten, modus: "erzaehlung", texte };
const seeds = Array.from({ length: 500 }, (_, i) => i + 1);

const sortiert = (liste: number[]) => liste.every((x, i) => i === 0 || (liste[i - 1] as number) < x);
/** Eine Aufgabe mit genau dieser Art von Sprung. */
const mit = (art: "rueck" | "voraus") => {
  const seed = seeds.find((s) => Object.values(generate(s, props).art).includes(art)) as number;
  return generate(seed, props);
};

describe("Zeitstrahl", () => {
  it("jede Aufgabe ist lösbar, Lösung wird akzeptiert, falsche Antwort mit Grund abgelehnt", () => {
    for (const seed of seeds) {
      const task = generate(seed, props);
      expect(task).toEqual(generate(seed, props));
      expect(check(task, solution(task))).toBe(true);
      expect(check(task, wrong(task))).toBe(false);
      expect(reason(task, wrong(task), props)).toBeTruthy();
      expect(reason(task, solution(task), props)).toBeUndefined();
    }
  });

  it("Sprünge sind eindeutig: ohne die markierten Karten erzählt der Text in zeitlicher Folge", () => {
    for (const seed of seeds) {
      const task = generate(seed, props);
      const ohne = task.erzaehlt.filter((id) => task.art[id] === "reihe");
      expect(sortiert(ohne.map((id) => task.rang[id] as number))).toBe(true);
      task.erzaehlt.forEach((id, ort) => {
        const rang = task.rang[id] as number;
        const inReihe = (x: string) => task.art[x] === "reihe";
        if (task.art[id] === "rueck")
          expect(
            task.erzaehlt.slice(0, ort).filter((x) => inReihe(x) && (task.rang[x] as number) > rang).length,
          ).toBeGreaterThanOrEqual(2);
        if (task.art[id] === "voraus") {
          expect(ort).toBeGreaterThan(0);
          expect(
            task.erzaehlt.slice(ort + 1).filter((x) => inReihe(x) && (task.rang[x] as number) < rang).length,
          ).toBeGreaterThanOrEqual(2);
        }
      });
    }
  });

  it("alle Geschichten und alle Arten von Aufgaben kommen vor", () => {
    const aufgaben = seeds.map((s) => generate(s, props));
    expect(new Set(aufgaben.map((a) => a.geschichte)).size).toBe(geschichten.length);
    const arten = new Set(
      aufgaben.map((a) =>
        Object.values(a.art)
          .filter((x) => x !== "reihe")
          .sort()
          .join("+"),
      ),
    );
    expect(arten).toEqual(new Set(["", "rueck", "voraus", "rueck+voraus"]));
  });

  it("erzählt den Sprung mit dem passenden Satz", () => {
    const task = mit("rueck");
    const id = task.erzaehlt.find((x) => task.art[x] === "rueck") as string;
    expect(stelle(props, task, id).satz).toBe(stelle(props, task, id).ereignis.rueck?.satz);
  });

  it("nennt die Folge des Textes als Fehler", () => {
    const task = mit("rueck");
    const antwort = solution(task);
    task.erzaehlt.forEach((id, i) => (antwort[id] = i + 1));
    expect(reason(task, antwort, props)).toBe("Textfolge");
  });

  it("unterscheidet übersehen, falsche Richtung und zu viel markiert", () => {
    const task = mit("voraus");
    const vor = task.erzaehlt.find((x) => task.art[x] === "voraus") as string;
    const reihe = task.erzaehlt.find((x) => task.art[x] === "reihe") as string;
    const nr = (id: string) => task.erzaehlt.indexOf(id) + 1;
    const mitArt = (id: string, art: string) => ({ ...solution(task), [artSchluessel(id)]: art });
    expect(reason(task, mitArt(vor, "reihe"), props)).toBe(`Übersehen ${nr(vor)}`);
    expect(reason(task, mitArt(vor, "rueck"), props)).toBe(`Richtung ${nr(vor)}`);
    expect(reason(task, mitArt(reihe, "rueck"), props)).toBe(`Kein Sprung ${nr(reihe)}`);
  });

  it("fragt nach der Stelle, die eindeutig am stärksten dehnt", () => {
    for (const seed of seeds) {
      const task = generate(seed, props);
      const tempo = task.erzaehlt
        .map((id) => ({ id, wert: stelle(props, task, id).zeilen / stelle(props, task, id).ereignis.sekunden }))
        .sort((a, b) => b.wert - a.wert);
      expect(tempo[0]?.id).toBe(task.dehnt);
      expect(tempo[0]!.wert).toBeGreaterThan(2 * tempo[1]!.wert);
    }
    const task = generate(1, props);
    const andere = task.erzaehlt.find((id) => id !== task.dehnt) as string;
    const antwort = { ...solution(task), dehnt: andere };
    expect(check(task, antwort)).toBe(false);
    expect(reason(task, antwort, props)).toBe(`Dehnung ${task.erzaehlt.indexOf(andere) + 1}`);
  });

  it("beschreibt die Aufgabe in der Folge des Textes", () => {
    const task = generate(1, props);
    const text = beschreibe(task, props).task;
    const orte = task.erzaehlt.map((id) => text.indexOf(stelle(props, task, id).satz));
    expect(orte.every((o) => o >= 0)).toBe(true);
    expect(sortiert(orte)).toBe(true);
  });
});
