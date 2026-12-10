<template>
  <section class="client-proof" aria-labelledby="client-proof-title">
    <div class="container client-proof__heading">
      <h2 id="client-proof-title">Trusted by teams across Kenya</h2>
      <p>Property, healthcare, fitness, hospitality, and energy.</p>
    </div>

    <div class="client-proof__viewport">
      <div class="client-proof__track">
        <ul class="client-proof__group" role="list">
          <li v-for="client in CLIENTS" :key="`primary-${client.name}`">
            <img
              :src="client.logo"
              :alt="client.name"
              :width="client.width"
              height="120"
              :style="{ '--logo-height': `${client.h}px` }"
              loading="lazy"
              fetchpriority="low"
              decoding="async"
            />
          </li>
        </ul>
        <ul class="client-proof__group" role="list" aria-hidden="true">
          <li v-for="client in CLIENTS" :key="`repeat-${client.name}`">
            <img
              :src="client.logo"
              alt=""
              :width="client.width"
              height="120"
              :style="{ '--logo-height': `${client.h}px` }"
              loading="lazy"
              fetchpriority="low"
              decoding="async"
            />
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { CLIENTS } from '~/utils/clients'
</script>

<style scoped>
.client-proof {
  padding: 2.25rem 0 2.5rem;
  overflow: hidden;
  background: #f6f8f7;
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
}

.client-proof__heading {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1.5rem;
  margin-bottom: 1.9rem;
}

.client-proof h2 {
  font-family: var(--font-sans);
  font-size: 0.92rem;
  font-weight: 720;
  letter-spacing: -0.015em;
}

.client-proof p {
  color: #737c84;
  font-size: 0.78rem;
}

.client-proof__viewport {
  width: 100%;
  overflow: hidden;
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent);
  mask-image: linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent);
}

.client-proof__track {
  display: flex;
  width: max-content;
  gap: 4rem;
  animation: client-loop 38s linear infinite;
  will-change: transform;
}

.client-proof__viewport:hover .client-proof__track,
.client-proof__viewport:focus-within .client-proof__track {
  animation-play-state: paused;
}

.client-proof__group {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  gap: clamp(3.5rem, 7vw, 7rem);
  margin: 0;
  padding: 0;
  list-style: none;
}

.client-proof__group li {
  width: clamp(7rem, 11vw, 10rem);
  display: grid;
  place-items: center;
}

.client-proof__group img {
  display: block;
  width: auto;
  height: min(calc(var(--logo-height) * 0.58), 40px);
  max-width: 100%;
  object-fit: contain;
  filter: invert(1) grayscale(1);
  opacity: 0.55;
}

@keyframes client-loop {
  to { transform: translate3d(calc(-50% - 2rem), 0, 0); }
}

@media (max-width: 640px) {
  .client-proof { padding: 1.8rem 0 2rem; }
  .client-proof__heading { display: block; margin-bottom: 1.5rem; }
  .client-proof p { margin-top: 0.25rem; }
  .client-proof__track { gap: 3rem; animation-duration: 32s; }
  .client-proof__group { gap: 3rem; }
  .client-proof__group li { width: 7.5rem; }

  @keyframes client-loop {
    to { transform: translate3d(calc(-50% - 1.5rem), 0, 0); }
  }
}

@media (prefers-reduced-motion: reduce) {
  .client-proof__viewport {
    overflow-x: auto;
    mask-image: none;
    -webkit-mask-image: none;
  }
  .client-proof__track { animation: none; }
  .client-proof__group[aria-hidden="true"] { display: none; }
}
</style>
