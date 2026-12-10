<template>
  <section class="client-proof" aria-labelledby="client-proof-title">
    <div class="container client-proof__layout">
      <h2 id="client-proof-title">Trusted across property, healthcare, fitness, and energy.</h2>
      <ul class="client-proof__logos" role="list">
        <li v-for="client in CLIENTS" :key="client.name">
          <img
            :src="client.logo"
            :alt="`${client.name}, ${client.sector.toLowerCase()}`"
            :width="client.width"
            height="120"
            :style="{ '--logo-height': `${client.h}px` }"
            decoding="async"
          />
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
import { CLIENTS } from '~/utils/clients'
</script>

<style scoped>
.client-proof {
  padding: 2rem 0;
  background: #f5f7f6;
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
}

.client-proof__layout {
  display: grid;
  grid-template-columns: minmax(12rem, 0.75fr) minmax(0, 2.25fr);
  gap: 3rem;
  align-items: center;
}

.client-proof h2 {
  max-width: 20rem;
  font-family: var(--font-sans);
  font-size: 0.9rem;
  font-weight: 650;
  line-height: 1.45;
  letter-spacing: -0.01em;
  color: #555f68;
}

.client-proof__logos {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 1.5rem;
  align-items: center;
  margin: 0;
  padding: 0;
  list-style: none;
}

.client-proof__logos li { display: grid; place-items: center; min-width: 0; }
.client-proof__logos img {
  display: block;
  width: auto;
  height: min(calc(var(--logo-height) * 0.55), 38px);
  max-width: 100%;
  object-fit: contain;
  filter: invert(1) grayscale(1);
  opacity: 0.58;
}

@media (max-width: 860px) {
  .client-proof__layout { grid-template-columns: 1fr; gap: 1.5rem; }
  .client-proof h2 { max-width: none; }
  .client-proof__logos { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1.75rem 1.25rem; }
}

@media (max-width: 480px) {
  .client-proof__logos { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
</style>
