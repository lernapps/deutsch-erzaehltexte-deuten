// Kopie in lernapps/deutsch-erzaehltexte-deuten aus lernapps/deutsch-erzaehler-kurzgeschichte-ballade (Commit 53e90ba).
import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import rohRegler from "../data/regler.yaml?raw";
import rohSzenen from "../data/szenen.yaml?raw";
import { naechste, stellungenVon, teile } from "./ErzaehlerKameraAnzeige.ts";
import { stufeVon, type Regler, type Szene } from "./ErzaehlerKamera.ts";

const regler = parse(rohRegler) as Regler[];
const szenen = parse(rohSzenen) as Szene[];

test("jedes Verstellen führt zu einer Fassung mit der gewählten Stufe", () => {
  for (const szene of szenen)
    for (const von of szene.fassungen)
      for (const r of regler)
        for (const s of r.stufen) {
          const neu = naechste(szene, von, r.id, s.id, regler);
          if (neu !== undefined) expect(stufeVon(neu, r.id)).toBe(s.id);
          expect(Object.keys(stellungenVon(von, regler))).toHaveLength(regler.length);
        }
});

test("nur die geänderten Wörter gelten als neu", () => {
  const t = teile("Mia zog ihr Handy heraus.", "Ich zog mein Handy heraus.");
  expect(t.filter((x) => x.neu).map((x) => x.wort)).toEqual(["Mia", "ihr"]);
});
