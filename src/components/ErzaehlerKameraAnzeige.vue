<!-- Kopie in lernapps/deutsch-erzaehltexte-deuten aus lernapps/deutsch-erzaehler-kurzgeschichte-ballade (Commit 53e90ba). -->
<script setup lang="ts">
// Die Erzähler-Kamera zum Ausprobieren (K-08, Modus „verschieben“, E22). Zuerst gebaut in diesem Repo. Das Kind
// verstellt einen Regler und sieht die Fassung wechseln. Sie prüft nichts und gibt keine Antwort aus.
import { computed, ref, useId } from "vue";
import type { Szene } from "./ErzaehlerKamera.ts";
import KameraBild from "./KameraBild.vue";
import { naechste, stellungenVon, teile } from "./ErzaehlerKameraAnzeige.ts";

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
  /** Die gezeigte Szene. @verbatim */
  szene: string;
  /** Die Regler zum Verstellen, durch Komma getrennt. @verbatim */
  fragen: string;
  /** Live-Meldung mit {stellung}. */
  meldung: string;
}>();

const name = useId();
const szene = computed(() => props.szenen.find((s) => s.id === props.szene) as Szene);
const gefragt = computed(() => {
  const ids = props.fragen.split(",").map((x) => x.trim());
  return props.regler.filter((r) => ids.includes(r.id));
});
const fassung = ref(szene.value.fassungen[0]!);
const ansage = ref("");
const stellungen = computed(() => stellungenVon(fassung.value, gefragt.value));

const vorher = ref(fassung.value);

function stelle(regler: string, stufe: string): void {
  const neu = naechste(szene.value, fassung.value, regler, stufe, gefragt.value);
  if (neu === undefined) return;
  if (neu === fassung.value) return;
  vorher.value = fassung.value;
  fassung.value = neu;
  const worte = gefragt.value
    .map((r) => r.stufen.find((s) => s.id === stellungenVon(neu, gefragt.value)[r.id])?.wort)
    .filter(Boolean);
  ansage.value = props.meldung.replace("{stellung}", worte.join(", "));
}
const gibtEs = (regler: string, stufe: string) =>
  naechste(szene.value, fassung.value, regler, stufe, gefragt.value) !== undefined;
</script>

<template>
  <div class="ea">
    <div class="ea-kamera">
      <KameraBild
        v-if="/sicht|abstand|verhalten/.test(fragen)"
        :sicht="stellungen['sicht'] ?? ''"
        :abstand="stellungen['abstand'] ?? ''"
        :verhalten="stellungen['verhalten'] ?? ''"
      />
      <fieldset v-for="r in gefragt" :key="r.id" class="ea-regler">
        <legend>{{ r.name }}</legend>
        <div class="ea-stufen">
          <label v-for="s in r.stufen" :key="s.id" class="ea-stufe" :class="{ 'ea-an': stellungen[r.id] === s.id }">
            <input
              type="radio"
              :name="`${name}-${r.id}`"
              :checked="stellungen[r.id] === s.id"
              :disabled="!gibtEs(r.id, s.id)"
              @change="stelle(r.id, s.id)"
            />
            <span aria-hidden="true" class="ea-pfeil">➜</span>
            {{ s.wort }}
          </label>
        </div>
      </fieldset>
    </div>
    <p class="ea-titel">{{ szene.titel }}</p>
    <ol class="ea-text">
      <li v-for="(satz, i) in fassung.saetze" :key="i">
        <template v-for="(t, k) in teile(satz, vorher.saetze[i] ?? satz)" :key="k">
          <mark v-if="t.neu" class="ea-neu">{{ t.wort }}</mark>
          <template v-else>{{ t.wort }}</template>
          {{ " " }}
        </template>
      </li>
    </ol>
    <p class="ea-ansage" role="status">{{ ansage }}</p>
  </div>
</template>

<style scoped>
.ea-kamera {
  border: 2px solid var(--page-border);
  border-radius: 0.5rem;
  background: var(--page-surface);
  padding: 0.75rem;
}
.ea-regler {
  border: 0;
  padding: 0;
  margin: 0.5rem 0 0;
  min-width: 0;
}
.ea-regler legend,
.ea-titel {
  font-weight: 700;
  padding: 0;
}
.ea-stufen {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.3rem;
}
.ea-stufe {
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
.ea-stufe input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}
.ea-pfeil {
  visibility: hidden;
}
.ea-an {
  border: 3px solid var(--page-accent);
  font-weight: 700;
}
.ea-an .ea-pfeil {
  visibility: visible;
}
.ea-stufe:focus-within {
  outline: 3px solid var(--page-text);
  outline-offset: 2px;
}
.ea-text {
  padding-left: 2.25rem;
}
.ea-neu {
  background: transparent;
  color: inherit;
  font-weight: 700;
  text-decoration: underline 3px var(--page-accent);
}
.ea-ansage {
  font-size: 0.9rem;
  color: var(--page-muted);
}
</style>
