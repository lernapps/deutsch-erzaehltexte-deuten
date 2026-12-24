import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import {
  check,
  describe,
  generate,
  reason,
  satz,
  solution,
  wrong,
  zeilen,
  type Answer,
  type Baustein,
  type Props,
} from "./Deutungstreppe.ts";

const daten = import.meta.glob("../data/deutungen-*.yaml", { query: "?raw", import: "default", eager: true });
const texte_md = import.meta.glob("../texts/*.md", { query: "?raw", import: "default", eager: true });
const bausteine = parse(daten["../data/deutungen-fabel.yaml"] as string) as Baustein[];
const text = (texte_md["../texts/kleine-fabel.md"] as string).split(/^---$/m).slice(2).join("---");

const meldungen = {
  deutungAlsBeobachtung: "B1 {baustein} {stufe} {zeile}",
  obenBeobachtung: "B2 {baustein} {stufe} {zeile}",
  belegVerlegt: "B3 {baustein} {stufe} {zeile}",
  keinBeleg: "B4 {baustein} {stufe} {zeile}",
  deutungTief: "B5 {stufe}",
  hypotheseTief: "B6 {stufe}",
  zuHoch: "B7 {stufe}",
  passtDoch: "B8 {stufe} {zeile}",
  belegAnderes: "B9 {stufe} {baustein}",
  ohneGrundlage: "B10 {stufe} {baustein}",
  nacherzaehlung: "B11 {stufe}",
  hypotheseEng: "B12 {stufe}",
  fehltBeleg: "B13 {baustein}",
  paarFalsch: "B14 {baustein}",
};
const texte: Props["texte"] = {
  bauen: "Bau.",
  pruefen: "Prüfe.",
  stufen: [
    { stufe: 1, name: "Beobachtung", frage: "?" },
    { stufe: 2, name: "Beleg", frage: "?" },
    { stufe: 3, name: "Deutung", frage: "?" },
    { stufe: 4, name: "Hypothese", frage: "?" },
  ],
  passtNicht: "passt nicht",
  vorrat: "Bausteine",
  ablegen: "ablegen",
  textAufklappen: "Text",
  zeilen: "Text",
  zeilename: "Zeile {zeile}",
  zeileKurz: "Z. {zeile}",
  zeilenKurz: "Z. {von}–{bis}",
  stufe: "{stufe} {name} {n}",
  gelegt: "{karte} {ziel}",
  zurueck: "{karte}",
  unbeantwortet: "Leg alles ab.",
  meldungen,
  urteile: [
    { id: "stuetzt", name: "stützt" },
    { id: "widerspricht", name: "widerspricht" },
    { id: "nichts", name: "sagt nichts dazu" },
  ],
  entscheidungen: [
    { id: "halten", name: "halten" },
    { id: "aendern", name: "ändern" },
    { id: "verwerfen", name: "verwerfen" },
  ],
  falschUrteil: "{zeile}: {grund}",
  widerspruch: "{zeile} widerspricht.",
  unnoetig: "Nichts widerspricht.",
};

const bauen: Props = { modus: "bauen", stufen: 3, text, bausteine, texte };

test("Daten: jeder Beleg zitiert wörtlich aus den genannten Zeilen", () => {
  const alle = zeilen(text);
  for (const b of bausteine.filter((x) => x.zitat !== undefined)) {
    const stelle = (b.zeilen ?? []).map((n) => alle[n - 1]?.text).join(" ");
    expect(stelle, b.id).toContain(b.zitat!.replace(/\.$/, ""));
  }
});

test("Daten: eindeutige Kennungen, jeder Fehlgriff hat einen Typ, jede Kette hat drei Stufen", () => {
  expect(new Set(bausteine.map((b) => b.id)).size).toBe(bausteine.length);
  expect(bausteine.filter((b) => b.passt === false).every((b) => b.fehler !== undefined)).toBe(true);
  for (const kette of new Set(bausteine.flatMap((b) => (b.kette ? [b.kette] : [])))) {
    const stufen = bausteine.filter((b) => b.kette === kette).map((b) => b.stufe);
    for (const s of [1, 2, 3]) expect(stufen).toContain(s);
  }
});

test("viele Startwerte: je Kette ein Baustein je Stufe, ein bis zwei Fehlgriffe, Lösung richtig, falsch falsch", () => {
  for (const [stufen, ketten] of [
    [2, 1],
    [3, 1],
    [3, 2],
  ] as const) {
    const p: Props = { ...bauen, stufen, ketten };
    for (let seed = 1; seed <= 200; seed++) {
      const task = generate(seed, p);
      if (task.modus !== "bauen") throw new Error("Modus");
      const werte = Object.values(task.richtig);
      for (let s = 1; s <= stufen; s++) expect(werte.filter((w) => w === s).length).toBe(ketten);
      expect(werte.every((w) => w <= stufen)).toBe(true);
      expect([1, 2]).toContain(werte.filter((w) => w === 0).length);
      expect(check(task, solution(task))).toBe(true);
      expect(check(task, wrong(task))).toBe(false);
      expect(reason(task, wrong(task), p)).toMatch(/^B\d/);
      expect(describe(task, p).solution).toContain("→");
      expect(generate(seed, p)).toEqual(task);
    }
  }
});

const task = {
  modus: "bauen" as const,
  bausteine: ["angst-b", "angst-e", "angst-d1", "fehl-mut", "fehl-maus"],
  richtig: { "angst-b": 1, "angst-e": 2, "angst-d1": 3, "fehl-mut": 0, "fehl-maus": 0 },
};
const richtig = task.richtig as Record<string, number>;
const mit = (aenderung: Record<string, number>): Answer => ({ ...richtig, ...aenderung });

test("reason nennt Fehlertyp, Stufe und Zeile", () => {
  expect(reason(task, mit({ "angst-d1": 1 }), bauen)).toContain("B1 ");
  expect(reason(task, mit({ "angst-b": 3 }), bauen)).toContain("B2");
  expect(reason(task, mit({ "angst-e": 1 }), bauen)).toMatch(/^B3 .* B13 /);
  expect(reason(task, mit({ "angst-d1": 0 }), bauen)).toBe("B8 passt nicht 3");
  expect(reason(task, mit({ "fehl-mut": 3 }), bauen)).toContain("B10 Deutung");
  expect(reason(task, mit({ "fehl-maus": 2 }), bauen)).toContain("B9 Beleg");
  expect(reason(task, solution(task), bauen)).toBeUndefined();
});

test("eine Deutung ohne Beleg unter ihr trägt nicht", () => {
  expect(reason(task, mit({ "angst-e": 0, "angst-b": 2 }), bauen)).toContain("B13 Die Maus sucht");
});

test("gegensätzliche Deutungen sind beide vertretbar", () => {
  for (const [k, d] of [
    ["angst", "angst-d1"],
    ["falle", "falle-d1"],
  ] as const) {
    const t = {
      modus: "bauen" as const,
      bausteine: [`${k}-b`, `${k}-e`, d],
      richtig: { [`${k}-b`]: 1, [`${k}-e`]: 2, [d]: 3 },
    };
    expect(check(t, t.richtig)).toBe(true);
  }
});

test("Beleg als Satz mit Zeilenangabe", () => {
  expect(satz(bauen, "rat-e")).toContain("(Z. 8)");
});

test("vier Stufen: eine Hypothese zur Kette, Fehlgriff „zu eng“", () => {
  for (const ketten of [1, 2]) {
    const p: Props = { ...bauen, stufen: 4, ketten };
    let eng = false;
    for (let seed = 1; seed <= 200; seed++) {
      const t = generate(seed, p);
      if (t.modus !== "bauen") throw new Error("Modus");
      expect(Object.values(t.richtig).filter((w) => w === 4).length).toBe(1);
      eng ||= t.bausteine.includes("fehl-eng") || t.bausteine.includes("fehl-katze");
      expect(check(t, solution(t))).toBe(true);
      expect(check(t, wrong(t))).toBe(false);
    }
    expect(eng).toBe(true);
  }
  for (let seed = 1; seed <= 100; seed++) {
    const t = generate(seed, bauen);
    if (t.modus === "bauen") expect(t.bausteine).not.toContain("fehl-eng");
  }
});

test("pruefen: Urteile und eine Entscheidung, die zu ihnen passt", () => {
  const p: Props = {
    ...bauen,
    modus: "pruefen",
    hypothesen: [
      {
        id: "h1",
        text: "Die Maus ist frei.",
        belege: [
          { beleg: "enge-e", urteil: "widerspricht", grund: "Es wird enger." },
          { beleg: "angst-e", urteil: "nichts", grund: "Es geht um Mauern." },
          { beleg: "fehl-maus", urteil: "nichts", grund: "Nur wer spricht." },
        ],
      },
      {
        id: "h2",
        text: "Die Welt wird eng.",
        belege: [{ beleg: "enge-e", urteil: "stuetzt", grund: "Sie sagt es." }],
      },
    ],
  };
  for (let seed = 1; seed <= 50; seed++) {
    const t = generate(seed, p);
    expect(check(t, solution(t))).toBe(true);
    expect(check(t, wrong(t))).toBe(false);
    expect(reason(t, wrong(t), p)).toBeDefined();
    expect(describe(t, p).solution).toContain("→");
  }
  const t = generate(1, p);
  if (t.modus !== "pruefen") throw new Error("Modus");
  expect(check(t, { urteile: t.urteile, entscheidung: "verwerfen" })).toBe(true);
  expect(reason(t, { urteile: t.urteile, entscheidung: "halten" }, p)).toBe("Z. 1 widerspricht.");
});

test("zwei Ketten: zu jeder Deutung gehört ihr Beleg", () => {
  const p: Props = { ...bauen, ketten: 2 };
  for (let seed = 1; seed <= 100; seed++) {
    const t = generate(seed, p);
    if (t.modus !== "bauen" || !t.paare) throw new Error("Paare");
    const [a, b] = Object.keys(t.paare) as [string, string];
    const richtig = solution(t) as Record<string, number | string>;
    expect(check(t, richtig)).toBe(true);
    // der eigene Beleg steht vorn; die eigenen Belege zu vertauschen ist mindestens einmal falsch
    const vertauscht = { ...richtig, [`paar:${a}`]: richtig[`paar:${b}`]!, [`paar:${b}`]: richtig[`paar:${a}`]! };
    // vertretbare Belege (auchBelege) dürfen tauschen
    if (
      !t.paare[a]!.includes(String(vertauscht[`paar:${a}`])) ||
      !t.paare[b]!.includes(String(vertauscht[`paar:${b}`]))
    ) {
      expect(check(t, vertauscht)).toBe(false);
      expect(reason(t, vertauscht, p)).toMatch(/^B14 /);
    }
    expect(check(t, t.richtig)).toBe(false);
    expect(describe(t, p).solution).toContain("– Beleg: ");
  }
  const eine = generate(1, bauen);
  expect(eine.modus === "bauen" && eine.paare).toBeFalsy();
});

test("die Hypothese deckt alle Ketten der Aufgabe, bei jedem Startwert und allen Daten", () => {
  for (const [datei, roh] of Object.entries(daten)) {
    if (datei.endsWith("hypothesen.yaml")) continue;
    const alle = parse(roh as string) as Baustein[];
    for (const ketten of [1, 2]) {
      const p: Props = { ...bauen, bausteine: alle, stufen: 4, ketten };
      for (let seed = 1; seed <= 500; seed++) {
        const t = generate(seed, p);
        if (t.modus !== "bauen") throw new Error("Modus");
        const gewaehlt = t.bausteine.map((id) => alle.find((b) => b.id === id) as Baustein);
        const paare = new Set(gewaehlt.filter((b) => t.richtig[b.id] === 2).map((b) => b.kette));
        const hypothesen = gewaehlt.filter((b) => t.richtig[b.id] === 4);
        expect(paare.size, `${datei} ${seed}`).toBe(ketten);
        expect(hypothesen, `${datei} ${seed}`).toHaveLength(1);
        for (const k of paare) expect(hypothesen[0]?.ketten, `${datei} ${seed}`).toContain(k);
      }
    }
  }
});

test("pruefen: ändern, wenn auch etwas stützt, sonst verwerfen", () => {
  const t = {
    modus: "pruefen" as const,
    hypothese: "h",
    belege: ["angst-e", "frass-e"],
    urteile: { "angst-e": "stuetzt" as const, "frass-e": "widerspricht" as const },
  };
  expect(check(t, { urteile: t.urteile, entscheidung: "aendern" })).toBe(true);
  expect(check(t, { urteile: t.urteile, entscheidung: "verwerfen" })).toBe(false);
  const nur = { ...t, belege: ["frass-e"], urteile: { "frass-e": "widerspricht" as const } };
  expect(check(nur, { urteile: nur.urteile, entscheidung: "verwerfen" })).toBe(true);
  expect(check(nur, { urteile: nur.urteile, entscheidung: "aendern" })).toBe(false);
});
