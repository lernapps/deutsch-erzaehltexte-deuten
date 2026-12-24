<!-- Eigene Komponente der App (CC BY 4.0): derselbe Text wie auf der Lese-Seite, zugeklappt zum Nachschlagen.
     Die Zeilen zählen wie in der Deutungstreppe; nichts wird markiert oder gespeichert. -->
<script setup lang="ts">
import { computed } from "vue";
import { zeilen } from "./Deutungstreppe.ts";

const props = defineProps<{
  /** Die Beschriftung, mit der man den Text aufklappt. */
  titel: string;
  /** Der Text, eine Zeile je Zeile der Ausgabe; eine Leerzeile trennt Absätze. */
  text: string;
  /** Herkunft und Lizenz, eine Zeile unter dem Text. */
  credit: string;
}>();

const alle = computed(() => zeilen(props.text));
</script>

<template>
  <div>
    <details class="nachlesen">
      <summary>{{ titel }}</summary>
      <div class="nachlesen-text">
        <p v-for="(z, i) in alle" :key="z.nr" :class="{ 'nachlesen-neu': i > 0 && alle[i - 1]?.absatz !== z.absatz }">
          <span class="nachlesen-nr" aria-hidden="true">{{ z.nr % 5 === 0 ? z.nr : "" }}</span>
          <span class="nachlesen-sr">Zeile {{ z.nr }}: </span>
          <span>{{ z.text }}</span>
        </p>
      </div>
    </details>
    <p class="nachlesen-credit">{{ credit }}</p>
  </div>
</template>

<style scoped>
.nachlesen summary {
  min-height: 2.75rem;
  cursor: pointer;
  font-weight: 700;
}

.nachlesen-text p {
  display: grid;
  grid-template-columns: 2rem 1fr;
  gap: 0.4rem;
  margin: 0;
}

.nachlesen-text p.nachlesen-neu {
  margin-top: 0.6rem;
}

.nachlesen-nr {
  color: var(--page-muted);
  text-align: right;
}

.nachlesen-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

.nachlesen-credit {
  color: var(--page-muted);
  font-size: 0.9rem;
}
</style>
