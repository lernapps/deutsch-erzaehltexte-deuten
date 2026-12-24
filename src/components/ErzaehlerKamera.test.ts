// Kopie in lernapps/deutsch-erzaehltexte-deuten aus lernapps/deutsch-erzaehler-kurzgeschichte-ballade (Commit 53e90ba).
import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import rohRegler from "../data/regler.yaml?raw";
import rohSzenen from "../data/szenen.yaml?raw";
import {
  check,
  describe,
  generate,
  nachbarn,
  paare,
  reason,
  solution,
  stufeVon,
  wrong,
  type Props,
  type Regler,
  type Szene,
} from "./ErzaehlerKamera.ts";

const regler = parse(rohRegler) as Regler[];
const szenen = parse(rohSzenen) as Szene[];
const texte = {
  bestimmen: "Stell die Kamera ein.",
  waehlen: "Wähle die Fassung.",
  fassung: "Fassung {n}",
  falschBestimmen: "{regler}: „{gewaehlt}“ passt nicht. {hinweis}",
  falschWaehlen: "Regler {regler}. {hinweis}",
  weitere: "{n} Regler.",
  unbeantwortet: "Stell ein.",
};
const props = (modus: "bestimmen" | "waehlen", fragen: string): Props => ({ regler, szenen, modus, fragen, texte });
const alle: Props[] = [
  props("bestimmen", "verhalten"),
  props("bestimmen", "form,verhalten"),
  { ...props("waehlen", "verhalten"), auswahl: "kuchen,haltestelle,nachricht" },
];
test("Daten: jede gesetzte Stellung nennt einen Hinweis, jeder Regler und jede Stufe ist bekannt", () => {
  for (const szene of szenen)
    for (const f of szene.fassungen)
      for (const s of f.stellungen) {
        expect(s.hinweis, `${szene.id}/${f.id}/${s.regler}`).toBeTruthy();
        expect(regler.find((r) => r.id === s.regler)?.stufen.map((x) => x.id)).toContain(s.stufe);
      }
});

test("viele Startwerte: Lösung gilt, falsche Antwort gilt nicht und bekommt eine Begründung", () => {
  for (const p of alle)
    for (let seed = 1; seed <= 300; seed++) {
      const task = generate(seed, p);
      expect(check(task, solution(task))).toBe(true);
      expect(check(task, wrong(task))).toBe(false);
      expect(reason(task, wrong(task), p)).toBeTruthy();
      expect(describe(task, p).task).toBeTruthy();
      expect(generate(seed, p)).toEqual(task);
    }
});

test("wählen: immer drei Fassungen, jede falsche anders in genau einem Regler, die Lösung wechselt den Platz", () => {
  const p = alle[2]!;
  const stellen = new Set<number>();
  for (let seed = 1; seed <= 300; seed++) {
    const task = generate(seed, p);
    const szene = szenen.find((s) => s.id === task.szene)!;
    const richtig = szene.fassungen.find((f) => f.id === task.fassung)!;
    expect(task.wahl).toHaveLength(3);
    for (const id of task.wahl.filter((x) => x !== task.fassung))
      expect(
        nachbarn(
          richtig,
          szene.fassungen.find((f) => f.id === id)!,
          regler,
        ),
      ).toEqual(["verhalten"]);
    stellen.add(task.wahl.indexOf(task.fassung));
  }
  expect(stellen.size).toBe(3);
});

test("bestimmen: kein Erzählverhalten und keine Erzählform lässt sich blind raten, jede Szene wird gestellt", () => {
  const p = props("bestimmen", "form,verhalten");
  const zahl: Record<string, number> = {};
  const gesehen = new Set<string>();
  for (let seed = 1; seed <= 600; seed++) {
    const task = generate(seed, p);
    for (const wert of Object.values(task.einstellung)) zahl[wert] = (zahl[wert] ?? 0) + 1;
    gesehen.add(task.szene);
  }
  for (const v of ["auktorial", "personal", "neutral"]) {
    expect(zahl[v]).toBeGreaterThan(600 * 0.18);
    expect(zahl[v]).toBeLessThan(600 * 0.45);
  }
  expect(zahl["ich"]).toBeGreaterThan(600 * 0.25);
  expect(gesehen.size).toBe(szenen.length);
});

test("Er-Form kommt mit allen drei Erzählverhalten vor, Ich-Form mit zweien", () => {
  const paarungen = new Set(
    paare(props("bestimmen", "form,verhalten")).map(
      ({ fassung }) => `${stufeVon(fassung, "form")}-${stufeVon(fassung, "verhalten")}`,
    ),
  );
  expect([...paarungen].sort()).toEqual(["er-auktorial", "er-neutral", "er-personal", "ich-auktorial", "ich-personal"]);
});

test("die Szenen haben die Stellungen ihrer Sätze: außerhalb der wörtlichen Rede steht „ich“ nur in der Ich-Form", () => {
  for (const { szene, fassung } of paare(props("bestimmen", "form"))) {
    const erzaehlt = fassung.saetze.join(" ").replace(/„[^“]*“/g, "");
    const hatIch = /(?<![\p{L}])(ich|mich|mir|mein[a-z]*)(?![\p{L}])/iu.test(erzaehlt);
    expect(hatIch, `${szene.id}/${fassung.id}`).toBe(stufeVon(fassung, "form") === "ich");
  }
});
