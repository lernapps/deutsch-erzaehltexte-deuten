<!-- Kopie in lernapps/deutsch-erzaehltexte-deuten aus lernapps/deutsch-erzaehler-kurzgeschichte-ballade (Commit 53e90ba). -->
<script setup lang="ts">
// Die Erzähler-Kamera (K-08, E22, lernapps/apps#1497). Zuerst gebaut in diesem Repo; die Logik steht in
// ErzaehlerKamera.ts. Links der Text mit Zeilennummern, rechts die Kamera. Gewählt heißt: Rahmen und „➜“, nie ein
// Häkchen (Regel des Epics: Kinder lesen ein Häkchen als „richtig“).
import { computed, ref, useId, watch } from "vue";
import { fassungVon, generate, szeneVon, OFFEN, type Answer } from "./ErzaehlerKamera.ts";
import KameraBild from "./KameraBild.vue";

const props = defineProps<{
  regler: {
    /** @verbatim */
    id: string;
    name: string;
    stufen: {
      /** @verbatim */
      id: string;
      wort: string;
    }[];
  }[];
  szenen: {
    /** @verbatim */
    id: string;
    titel: string;
    fassungen: {
      /** @verbatim */
      id: string;
      saetze: string[];
      stellungen: {
        /** @verbatim */
        regler: string;
        /** @verbatim */
        stufe: string;
        hinweis?: string;
      }[];
    }[];
  }[];
  modus: "bestimmen" | "waehlen";
  /** @verbatim */
  fragen: string;
  /** @verbatim */
  auswahl?: string;
  texte: {
    bestimmen: string;
    waehlen: string;
    fassung: string;
    falschBestimmen: string;
    falschWaehlen: string;
    weitere: string;
    unbeantwortet: string;
  };
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();

const name = useId();
const task = computed(() => generate(props.seed, props));
const szene = computed(() => szeneVon(props, task.value));
const gefragt = computed(() => props.regler.filter((r) => task.value.fragen.includes(r.id)));
const gewaehlt = ref<Answer>({});

watch(
  () => props.seed,
  () => {
    gewaehlt.value = {};
    emit("answer", undefined);
  },
);

function stelle(schluessel: string, wert: string): void {
  gewaehlt.value = { ...gewaehlt.value, [schluessel]: wert };
  const noetig = task.value.modus === "waehlen" ? ["fassung"] : task.value.fragen;
  emit("answer", noetig.every((k) => gewaehlt.value[k] !== undefined) ? { ...gewaehlt.value } : undefined);
}

const stufe = (regler: string) =>
  task.value.modus === "waehlen" ? task.value.einstellung[regler] : gewaehlt.value[regler];
const fassung = (id: string) => fassungVon(szene.value, id);
</script>

<template>
  <div class="ek">
    <p class="ek-auftrag">{{ modus === "waehlen" ? texte.waehlen : texte.bestimmen }}</p>

    <div class="ek-raster" :class="{ 'ek-nebeneinander': task.modus === 'bestimmen' }">
      <div v-if="task.modus === 'bestimmen'" class="ek-szene">
        <p class="ek-titel">{{ szene.titel }}</p>
        <ol class="ek-text">
          <li v-for="(satz, i) in fassung(task.fassung)?.saetze" :key="i">{{ satz }}</li>
        </ol>
      </div>

      <div class="ek-kamera">
        <KameraBild
          v-if="/sicht|abstand|verhalten/.test(fragen)"
          :sicht="stufe('sicht') ?? ''"
          :abstand="stufe('abstand') ?? ''"
          :verhalten="stufe('verhalten') ?? ''"
        />
        <fieldset v-for="r in gefragt" :key="r.id" class="ek-regler" :disabled="task.modus === 'waehlen'">
          <legend>{{ r.name }}</legend>
          <div class="ek-stufen">
            <label v-for="s in r.stufen" :key="s.id" class="ek-stufe" :class="{ 'ek-an': stufe(r.id) === s.id }">
              <input
                type="radio"
                :name="`${name}-${r.id}`"
                :checked="stufe(r.id) === s.id"
                @change="stelle(r.id, s.id)"
              />
              <span aria-hidden="true" class="ek-pfeil">➜</span>
              {{ s.wort }}
            </label>
          </div>
          <p v-if="task.modus === 'waehlen' && task.einstellung[r.id] === OFFEN" class="ek-offen">–</p>
        </fieldset>
      </div>
    </div>

    <div v-if="task.modus === 'waehlen'" class="ek-fassungen">
      <label v-for="(id, n) in task.wahl" :key="id" class="ek-fassung" :class="{ 'ek-an': gewaehlt['fassung'] === id }">
        <input
          type="radio"
          :name="`${name}-fassung`"
          :checked="gewaehlt['fassung'] === id"
          @change="stelle('fassung', id)"
        />
        <span class="ek-titel">
          <span aria-hidden="true" class="ek-pfeil">➜</span>
          {{ texte.fassung.replace("{n}", String(n + 1)) }}
        </span>
        <ol class="ek-text">
          <li v-for="(satz, i) in fassung(id)?.saetze" :key="i">{{ satz }}</li>
        </ol>
      </label>
    </div>
  </div>
</template>

<style scoped>
.ek-auftrag,
.ek-titel {
  font-weight: 700;
}
.ek-raster {
  display: grid;
  gap: 1rem;
}
@media (min-width: 40rem) {
  .ek-nebeneinander {
    grid-template-columns: 3fr 2fr;
  }
}
.ek-text {
  padding-left: 2.25rem;
  margin: 0.25rem 0;
}
.ek-text li {
  margin: 0.2rem 0;
}
.ek-kamera {
  border: 2px solid var(--page-border);
  border-radius: 0.5rem;
  background: var(--page-surface);
  padding: 0.75rem;
  align-self: start;
}
.ek-regler {
  border: 0;
  padding: 0;
  margin: 0.5rem 0 0;
  min-width: 0;
}
.ek-regler legend {
  font-weight: 700;
  padding: 0;
}
.ek-stufen {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.3rem;
}
.ek-stufe {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  min-height: 2.75rem;
  padding: 0 0.75rem;
  border: 2px solid var(--page-border);
  border-radius: 0.4rem;
  cursor: pointer;
}
.ek-stufe input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}
.ek-pfeil {
  visibility: hidden;
}
.ek-an {
  border: 3px solid var(--page-accent);
  font-weight: 700;
}
.ek-an .ek-pfeil {
  visibility: visible;
}
.ek-stufe:focus-within,
.ek-fassung:focus-within {
  outline: 3px solid var(--page-text);
  outline-offset: 2px;
}
.ek-fassungen {
  display: grid;
  gap: 0.75rem;
  margin-top: 0.75rem;
}
.ek-fassung {
  position: relative;
  display: block;
  border: 2px solid var(--page-border);
  border-radius: 0.5rem;
  padding: 0.5rem 0.75rem;
  cursor: pointer;
}
.ek-fassung input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}
.ek-fassung.ek-an {
  border: 3px solid var(--page-accent);
}
</style>
