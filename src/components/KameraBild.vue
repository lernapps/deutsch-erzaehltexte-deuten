<!-- Kopie in lernapps/deutsch-erzaehltexte-deuten aus lernapps/deutsch-erzaehler-kurzgeschichte-ballade (Commit 53e90ba). -->
<script setup lang="ts">
// Schmuck zur Erzähler-Kamera (K-08, E22): zeigt die Stellung der Regler als kleine Zeichnung. Die Wörter an den
// Reglern tragen die Bedeutung, die Zeichnung ist für Screenreader verborgen.
import { lage } from "./KameraBild.ts";

defineProps<{ sicht?: string; abstand?: string; verhalten?: string }>();
</script>

<template>
  <svg class="kb" viewBox="0 0 120 60" aria-hidden="true" focusable="false">
    <circle cx="96" cy="22" r="8" />
    <path d="M84 52 q12 -26 24 0" />
    <path v-if="verhalten === 'neutral'" d="M35 34 v8 l-10 18 m10 -18 v18 m0 -18 l10 18" />
    <g :transform="lage(sicht, abstand, verhalten)">
      <rect x="0" y="6" width="30" height="20" rx="3" />
      <path d="M30 11 l10 -5 v20 l-10 -5 z" />
      <circle cx="11" cy="16" r="5" />
    </g>
  </svg>
</template>

<style scoped>
.kb {
  display: block;
  width: 7.5rem;
  height: 3.75rem;
  fill: none;
  stroke: var(--page-text);
  stroke-width: 2;
}
</style>
