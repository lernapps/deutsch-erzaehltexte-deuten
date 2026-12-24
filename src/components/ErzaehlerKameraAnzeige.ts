// Kopie in lernapps/deutsch-erzaehltexte-deuten aus lernapps/deutsch-erzaehler-kurzgeschichte-ballade (Commit 53e90ba).
// Die Logik von ErzaehlerKameraAnzeige.vue (K-08, Modus „verschieben“), zuerst gebaut in E22.
import { nachbarn, stufeVon, type Fassung, type Regler, type Szene } from "./ErzaehlerKamera.ts";

export const stellungenVon = (f: Fassung, regler: Regler[]): Record<string, string> =>
  Object.fromEntries(regler.map((r) => [r.id, stufeVon(f, r.id)]));

/**
 * Die Fassung, die beim Verstellen von `regler` auf `stufe` gezeigt wird: unter denen mit dieser Stufe die mit den
 * wenigsten geänderten Reglern. `undefined`, wenn die Szene keine hat.
 */
export function naechste(
  szene: Szene,
  jetzt: Fassung,
  regler: string,
  stufe: string,
  gefragt: Regler[],
): Fassung | undefined {
  if (stufeVon(jetzt, regler) === stufe) return jetzt;
  return szene.fassungen
    .filter((f) => stufeVon(f, regler) === stufe)
    .sort((a, b) => nachbarn(jetzt, a, gefragt).length - nachbarn(jetzt, b, gefragt).length)[0];
}

/** Die Wörter eines Satzes; `neu` ist ein Wort, das im Satz davor nicht stand (ohne Satzzeichen verglichen). */
export function teile(satz: string, davor: string): { wort: string; neu: boolean }[] {
  const nackt = (w: string) => w.replace(/[^\p{L}\p{N}]/gu, "");
  const alt = new Set(davor.split(" ").map(nackt));
  return satz.split(" ").map((wort) => ({ wort, neu: !alt.has(nackt(wort)) }));
}
