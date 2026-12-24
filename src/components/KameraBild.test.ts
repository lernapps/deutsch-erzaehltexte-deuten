// Kopie in lernapps/deutsch-erzaehltexte-deuten aus lernapps/deutsch-erzaehler-kurzgeschichte-ballade (Commit 53e90ba).
import { expect, test } from "vite-plus/test";
import { lage } from "./KameraBild.ts";

test("innen, fern und nah stehen an verschiedenen Stellen", () => {
  expect(new Set([lage("innen", "nah"), lage("aussen", "fern"), lage("aussen", "nah")]).size).toBe(3);
});

test("jedes Erzählverhalten hat seine eigene Stelle, ohne Wahl steht die Kamera wie vorher", () => {
  const stellen = ["auktorial", "personal", "neutral"].map((v) => lage("", "", v));
  expect(new Set(stellen).size).toBe(3);
  expect(lage("", "", "")).toBe(lage());
});
