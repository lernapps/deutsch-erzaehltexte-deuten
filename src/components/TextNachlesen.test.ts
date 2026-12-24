// Die Aufgaben nennen Zeilen: TextNachlesen zählt sie mit zeilen().
import { expect, test } from "vite-plus/test";
import { zeilen } from "./Deutungstreppe.ts";

test("Leerzeilen trennen Absätze und zählen nicht als Zeile", () => {
  const alle = zeilen("eins\nzwei\n\ndrei\n");
  expect(alle.map((z) => [z.nr, z.absatz, z.text])).toEqual([
    [1, 1, "eins"],
    [2, 1, "zwei"],
    [3, 2, "drei"],
  ]);
});
