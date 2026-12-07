<template>
  <section class="qs" aria-labelledby="qs-title">
    <div class="container">
      <div class="qs__head">
        <h2 id="qs-title" class="qs__title">What do you want shot?</h2>
        <p class="qs__lead">Tap one. Your quote takes about a minute, and there's nothing to pay now.</p>
      </div>
      <ul class="qs__grid">
        <li v-for="tile in tiles" :key="tile.label">
          <a :href="hrefFor(tile.industry)" class="qs__tile" @click="track(tile.industry)">
            <span>{{ tile.label }}</span>
            <svg class="qs__arrow" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg>
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
// The quote form's first question, asked on the home page. A tile opens the
// form with that industry already picked; "Something else" opens it at the
// start. Industry keys are the form's own tile keys. No prices here: prices
// live in the rate table, which this static site does not read.
const tiles = [
  { label: 'Home or apartment', industry: 'homes' },
  { label: 'Airbnb or short-stay', industry: 'airbnb' },
  { label: 'Hotel or lodge', industry: 'hotels' },
  { label: 'Hospital or clinic', industry: 'healthcare' },
  { label: 'School or university', industry: 'schools' },
  { label: 'Office or co-working', industry: 'offices' },
  { label: 'Car or showroom', industry: 'vehicles' },
  { label: 'Something else', industry: '' },
]

const hrefFor = (industry: string) => {
  const q = new URLSearchParams({ src: 'site-home-tiles' })
  if (industry) q.set('industry', industry)
  return `https://app.viewora.software/quote?${q}`
}

const { $posthog } = useNuxtApp() as any
function track(industry: string) {
  $posthog?.capture('quote_cta_click', { page: '/', placement: 'home-tiles', industry: industry || null })
}
</script>

<style scoped>
.qs { padding: 3rem 0; background: var(--paper); border-top: 1px solid var(--border); }
.qs__head { display: grid; gap: 0.5rem; margin-bottom: 1.5rem; max-width: 40rem; }
.qs__title { font-family: var(--font-display); font-size: clamp(1.5rem, 3vw, 2rem); font-weight: 800; letter-spacing: -0.03em; line-height: 1.15; color: var(--ink); }
.qs__lead { font-size: 0.95rem; color: var(--slate); }
.qs__grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.625rem; list-style: none; padding: 0; margin: 0; }
@media (min-width: 768px) { .qs__grid { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 0.75rem; } }
.qs__tile {
  display: flex; align-items: center; justify-content: space-between; gap: 0.5rem;
  min-height: 56px; padding: 0.75rem 1rem;
  border: 1px solid var(--border); border-radius: 0.5rem; background: var(--paper);
  color: var(--ink); font-weight: 600; font-size: 0.925rem; line-height: 1.25; text-decoration: none;
  transition: border-color 150ms ease, background-color 150ms ease;
}
.qs__tile:hover { border-color: var(--ink); opacity: 1; }
.qs__tile:active { background: var(--paper-dim); }
.qs__tile:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
.qs__arrow { flex: none; color: var(--slate); }
.qs__tile:hover .qs__arrow { color: var(--ink); }
@media (prefers-reduced-motion: reduce) { .qs__tile { transition: none; } }
</style>
