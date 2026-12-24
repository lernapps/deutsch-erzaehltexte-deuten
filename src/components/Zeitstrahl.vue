<script setup lang="ts">
// K-12 Zeitstrahl (lernapps/app-templates, Branch konzepte/deutsch, docs/konzepte/K-12-zeitstrahl.md), Modus
// `erzaehlung`, neu gebaut in lernapps/deutsch-erzaehltexte-deuten (E30). Die Logik steht in Zeitstrahl.ts.
//
// Oben der Strahl mit nummerierten Plätzen (Rang, nicht Abstand) und darunter die Erzählzeit als Balken mit Zahl. Unten
// die Karten in der Reihenfolge des Textes. Karte antippen, dann Platz antippen; ein belegter Platz ohne gewählte Karte
// nimmt seine Karte zurück. Kein Ziehen. „Prüfen“ zeichnet der Explainer.
import { computed, nextTick, ref, useId, watch } from "vue";
import { artSchluessel, generate, geschichteVon, stelle, zeilenWort, type Answer, type Art } from "./Zeitstrahl.ts";
import { fuellen } from "./Zufall.ts";

const props = defineProps<{
  geschichten: {
    /** @verbatim */
    id: string;
    titel: string;
    ereignisse: {
      /** @verbatim */
      id: string;
      satz: string;
      dauer: string;
      sekunden: number;
      zeilen: number;
      hinweis: string;
      rueck?: { satz: string; zeilen?: number };
      voraus?: { satz: string; zeilen?: number };
    }[];
  }[];
  /** @verbatim */
  modus: "erzaehlung";
  /** @verbatim */
  auswahl?: string;
  texte: {
    auftrag: string;
    frueher: string;
    spaeter: string;
    strahl: string;
    erzaehlzeit: string;
    beginn: string;
    karten: string;
    karte: string;
    erzaehlteZeit: string;
    zeile: string;
    zeilen: string;
    aufPlatz: string;
    nichtGelegt: string;
    platz: string;
    leer: string;
    belegt: string;
    artFrage: string;
    reihe: string;
    rueck: string;
    voraus: string;
    unbeantwortet: string;
    dehntFrage: string;
    falschDehnung: string;
    textfolge: string;
    falschPlatz: string;
    uebersehen: string;
    keinSprung: string;
    richtung: string;
  };
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();

const name = useId();
const task = computed(() => generate(props.seed, props));
const karten = computed(() =>
  task.value.erzaehlt.map((id, i) => ({ id, nr: i + 1, ...stelle(props, task.value, id) })),
);
const plaetze = computed(() => karten.value.map((_, i) => i + 1));
const laengste = computed(() => Math.max(...karten.value.map((k) => k.zeilen)));
const titel = computed(() => geschichteVon(props, task.value).titel);
const arten: Art[] = ["reihe", "rueck", "voraus"];

const gelegt = ref<Record<string, number>>({});
const art = ref<Record<string, Art>>({});
const gewaehlt = ref<string | undefined>(undefined);
const dehnt = ref<string | undefined>(undefined);
const meldung = ref("");
const wurzel = ref<HTMLElement | null>(null);

watch(
  () => props.seed,
  () => {
    gelegt.value = {};
    art.value = {};
    gewaehlt.value = undefined;
    dehnt.value = undefined;
    meldung.value = "";
    emit("answer", undefined);
  },
);
watch(
  () => props.checked,
  (geprueft) => {
    if (geprueft) meldung.value = "";
  },
);

const aufPlatz = (platz: number) => karten.value.find((k) => gelegt.value[k.id] === platz);

function melden(): void {
  const fertig =
    dehnt.value !== undefined &&
    karten.value.every((k) => gelegt.value[k.id] !== undefined && art.value[k.id] !== undefined);
  emit(
    "answer",
    fertig
      ? {
          ...Object.fromEntries(
            karten.value.flatMap((k) => [
              [k.id, gelegt.value[k.id] as number],
              [artSchluessel(k.id), art.value[k.id] as string],
            ]),
          ),
          dehnt: dehnt.value as string,
        }
      : undefined,
  );
}

function fokus(selektor: string): void {
  void nextTick(() => wurzel.value?.querySelector<HTMLElement>(selektor)?.focus());
}

function tippe(platz: number): void {
  const belegt = aufPlatz(platz);
  const id = gewaehlt.value;
  const neu = { ...gelegt.value };
  if (belegt !== undefined) delete neu[belegt.id];
  if (id !== undefined) {
    neu[id] = platz;
    gewaehlt.value = undefined;
    meldung.value = fuellen(props.texte.aufPlatz, { platz });
    // weiter zur nächsten Karte ohne Platz
    const frei = karten.value.find((k) => neu[k.id] === undefined);
    if (frei !== undefined) fokus(`[data-karte="${CSS.escape(frei.id)}"]`);
  } else if (belegt !== undefined) {
    meldung.value = props.texte.nichtGelegt;
  }
  gelegt.value = neu;
  melden();
}

function waehleDehnung(id: string): void {
  dehnt.value = id;
  melden();
}

function markiere(id: string, wert: Art): void {
  art.value = { ...art.value, [id]: wert };
  melden();
}
</script>

<template>
  <div ref="wurzel" class="zs" @keydown.escape="gewaehlt = undefined">
    <p class="zs-auftrag">{{ texte.auftrag }}</p>
    <p class="zs-titel">{{ titel }}</p>

    <div class="zs-bild zs-kopf" role="group" :aria-label="texte.strahl">
      <div class="zs-enden" aria-hidden="true">
        <span>{{ texte.frueher }}</span
        ><span>{{ texte.spaeter }} →</span>
      </div>
      <div class="zs-reihe zs-strahl" :style="{ '--n': plaetze.length }">
        <button
          v-for="p in plaetze"
          :key="p"
          type="button"
          class="zs-platz"
          :class="{ 'zs-belegt': aufPlatz(p) !== undefined, 'zs-offen': gewaehlt !== undefined }"
          :aria-label="
            fuellen(texte.platz, { platz: p, n: plaetze.length }) +
            ': ' +
            (aufPlatz(p)
              ? fuellen(texte.belegt, { nr: aufPlatz(p)!.nr }) + (aufPlatz(p)!.nr === 1 ? ', ' + texte.beginn : '')
              : texte.leer)
          "
          @click="tippe(p)"
        >
          <span class="zs-beginn" aria-hidden="true">{{ aufPlatz(p)?.nr === 1 ? "▼" : "" }}</span>
          <span class="zs-nr">{{ aufPlatz(p)?.nr ?? "–" }}</span>
        </button>
      </div>
    </div>
    <div class="zs-bild zs-unten">
      <p class="zs-spurname">{{ texte.erzaehlzeit }}</p>
      <div class="zs-reihe zs-spur" :style="{ '--n': plaetze.length }" aria-hidden="true">
        <div v-for="p in plaetze" :key="p" class="zs-saeule">
          <template v-if="aufPlatz(p)">
            <div class="zs-balken" :style="{ height: `${(aufPlatz(p)!.zeilen / laengste) * 4}rem` }"></div>
            <span>{{ aufPlatz(p)!.zeilen }}</span>
          </template>
        </div>
      </div>
      <p class="zs-legende">▼ {{ texte.beginn }}</p>
    </div>

    <p class="zs-label">{{ texte.karten }}</p>
    <ol class="zs-karten">
      <li v-for="k in karten" :key="k.id" class="zs-karte">
        <button
          type="button"
          class="zs-satz"
          :data-karte="k.id"
          :aria-pressed="gewaehlt === k.id"
          @click="gewaehlt = gewaehlt === k.id ? undefined : k.id"
        >
          <span class="zs-nummer">{{ fuellen(texte.karte, { n: k.nr }) }}</span>
          <span>{{ k.satz }}</span>
          <span class="zs-info"
            >{{ fuellen(texte.erzaehlteZeit, { dauer: k.ereignis.dauer }) }} · {{ texte.erzaehlzeit }}:
            {{ zeilenWort(texte, k.zeilen) }}</span
          >
          <span class="zs-wo">{{
            gelegt[k.id] === undefined ? texte.nichtGelegt : fuellen(texte.aufPlatz, { platz: gelegt[k.id]! })
          }}</span>
        </button>
        <fieldset class="zs-art">
          <legend class="zs-sr">{{ fuellen(texte.karte, { n: k.nr }) }}: {{ texte.artFrage }}</legend>
          <label v-for="a in arten" :key="a" class="zs-wahl" :class="{ 'zs-an': art[k.id] === a }">
            <input type="radio" :name="`${name}-${k.id}`" :checked="art[k.id] === a" @change="markiere(k.id, a)" />
            {{ texte[a] }}
          </label>
        </fieldset>
      </li>
    </ol>
    <fieldset class="zs-art zs-folge">
      <legend>{{ texte.dehntFrage }}</legend>
      <label v-for="k in karten" :key="k.id" class="zs-wahl" :class="{ 'zs-an': dehnt === k.id }">
        <input type="radio" :name="`${name}-dehnt`" :checked="dehnt === k.id" @change="waehleDehnung(k.id)" />
        {{ fuellen(texte.karte, { n: k.nr }) }}
      </label>
    </fieldset>
    <p class="zs-meldung" aria-live="polite">{{ meldung }}</p>
  </div>
</template>

<style scoped>
.zs-auftrag,
.zs-titel,
.zs-label,
.zs-nummer,
.zs-spurname {
  font-weight: 700;
}
.zs-bild {
  border: 2px solid var(--page-border);
  border-radius: 0.5rem;
  background: var(--page-surface);
  padding: 0.5rem;
}
/* Bei schmalen Bildschirmen liegen die Karten weit unter dem Strahl, deshalb läuft er mit. */
.zs-kopf {
  position: sticky;
  top: 0.5rem;
  z-index: 2;
}
.zs-unten {
  margin-top: 0.4rem;
}
.zs-folge {
  margin-top: 0.75rem;
}
.zs-folge legend {
  font-weight: 700;
}
.zs-enden {
  display: flex;
  justify-content: space-between;
  font-size: 0.85rem;
  color: var(--page-muted);
}
.zs-reihe {
  display: grid;
  grid-template-columns: repeat(var(--n), minmax(0, 1fr));
  gap: 0.25rem;
}
.zs-strahl {
  border-bottom: 3px solid var(--page-text);
  padding-bottom: 0.25rem;
}
.zs-platz {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 0;
  min-height: 3.25rem;
  padding: 0.1rem 0;
  border: 2px dashed var(--page-border);
  border-radius: 0.4rem;
  background: var(--page-background);
  color: var(--page-text);
  font: inherit;
  cursor: pointer;
}
.zs-offen {
  border-color: var(--page-accent);
}
.zs-belegt {
  border-style: solid;
}
.zs-beginn {
  font-size: 0.75rem;
  min-height: 1rem;
  line-height: 1rem;
}
.zs-nr {
  font-weight: 700;
  font-size: 1.2rem;
}
.zs-spurname,
.zs-legende {
  margin: 0.4rem 0 0.2rem;
  font-size: 0.85rem;
}
.zs-spur {
  min-height: 5.5rem;
  align-items: start;
  text-align: center;
  font-weight: 700;
}
.zs-saeule {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.zs-balken {
  width: 70%;
  min-height: 0.25rem;
  border: 2px solid var(--page-text);
  background: repeating-linear-gradient(45deg, var(--page-border) 0 4px, transparent 4px 8px);
}
.zs-karten {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0.75rem;
}
.zs-karte {
  border-left: 4px solid var(--page-border);
  padding-left: 0.5rem;
}
.zs-satz {
  display: flex;
  flex-direction: column;
  width: 100%;
  min-height: 2.75rem;
  padding: 0.4rem 0.75rem;
  border: 2px solid var(--page-border);
  border-radius: 0.4rem;
  background: var(--page-surface);
  color: var(--page-text);
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.zs-satz[aria-pressed="true"] {
  border: 3px solid var(--page-accent);
  outline: 2px solid var(--page-accent);
}
.zs-satz[aria-pressed="true"] .zs-nummer::before {
  content: "➜ ";
}
.zs-info,
.zs-wo {
  font-size: 0.85rem;
  color: var(--page-muted);
}
.zs-art {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin: 0.4rem 0 0;
  padding: 0;
  border: 0;
  min-width: 0;
}
.zs-wahl {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  min-height: 2.75rem;
  padding: 0 0.6rem;
  border: 2px solid var(--page-border);
  border-radius: 0.4rem;
  cursor: pointer;
}
.zs-an {
  border: 3px solid var(--page-accent);
  font-weight: 700;
}
.zs-wahl:focus-within {
  outline: 3px solid var(--page-text);
  outline-offset: 2px;
}
.zs-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.zs-meldung {
  min-height: 1.5rem;
  color: var(--page-muted);
}
</style>
