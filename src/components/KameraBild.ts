// Kopie in lernapps/deutsch-erzaehltexte-deuten aus lernapps/deutsch-erzaehler-kurzgeschichte-ballade (Commit 53e90ba).
// Wo die Kamera in der Zeichnung steht (K-08, E22): innen bei der Figur, sonst außen, nah oder fern. Ergänzt in
// lernapps/deutsch-erzaehltexte-deuten (lernapps/apps#1505) um den Regler `verhalten`: auktorial schwebt die Kamera
// über allem, personal sitzt sie auf der Schulter der Figur, neutral steht sie auf einem Stativ.
const VERHALTEN: Record<string, string> = {
  auktorial: "translate(42 -5)",
  personal: "translate(50 20)",
  neutral: "translate(20 8)",
};

export const lage = (sicht?: string, abstand?: string, verhalten?: string): string =>
  VERHALTEN[verhalten ?? ""] ??
  (sicht === "innen" ? "translate(58 8)" : abstand === "fern" ? "translate(4 2)" : "translate(34 14)");
