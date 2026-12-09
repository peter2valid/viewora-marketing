<template>
  <section ref="sectionEl" class="qs" aria-labelledby="qs-title">
    <div class="container">
      <div class="qs__head">
        <h2 id="qs-title" class="qs__title">What do you want shot?</h2>
        <p class="qs__lead">Tap one. Your quote takes about a minute, and there's nothing to pay now.</p>
      </div>
      <ul class="qs__grid">
        <li v-for="tile in tiles" :key="tile.label">
          <a :href="hrefFor(tile.industry)" class="qs__tile" @click="track(tile.industry)">
            <span class="qs__icon">
              <NavSpatialIcon :name="tile.icon" :size="22" :stroke="1.65" />
            </span>
            <span class="qs__label">{{ tile.label }}</span>
            <span class="qs__go">
              <NavSpatialIcon name="chevron-right" :size="16" :stroke="1.8" />
            </span>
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
  { label: 'Home or apartment', industry: 'homes', icon: 'house' },
  { label: 'Airbnb or short-stay', industry: 'airbnb', icon: 'key' },
  { label: 'Hotel or lodge', industry: 'hotels', icon: 'bed' },
  { label: 'Hospital or clinic', industry: 'healthcare', icon: 'hospital' },
  { label: 'School or university', industry: 'schools', icon: 'school' },
  { label: 'Office or co-working', industry: 'offices', icon: 'building' },
  { label: 'Car or showroom', industry: 'vehicles', icon: 'car' },
  { label: 'Something else', industry: '', icon: 'shapes' },
]

const sectionEl = ref<HTMLElement | null>(null)
const selectorVisibleClass = 'quote-selector-visible'
let visibilityObserver: IntersectionObserver | undefined

onMounted(() => {
  if (!sectionEl.value || !('IntersectionObserver' in window)) return

  visibilityObserver = new IntersectionObserver(([entry]) => {
    document.body.classList.toggle(selectorVisibleClass, entry.isIntersecting)
  }, { threshold: 0.15 })

  visibilityObserver.observe(sectionEl.value)
})

onBeforeUnmount(() => {
  visibilityObserver?.disconnect()
  document.body.classList.remove(selectorVisibleClass)
})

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
.qs { padding: clamp(3rem, 5vw, 4.25rem) 0; background: var(--paper); border-top: 1px solid var(--border); }
.qs__head { display: grid; gap: 0.45rem; margin-bottom: 1.75rem; max-width: 42rem; }
.qs__title { font-family: var(--font-display); font-size: clamp(1.75rem, 3vw, 2.25rem); font-weight: 800; letter-spacing: -0.04em; line-height: 1.08; color: var(--ink); }
.qs__lead { max-width: 38rem; font-size: 0.95rem; line-height: 1.55; color: var(--slate); }
.qs__grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.625rem; list-style: none; padding: 0; margin: 0; }
.qs__tile {
  display: grid;
  grid-template-columns: 44px minmax(0, 1fr) 28px;
  align-items: center;
  gap: 0.75rem;
  min-height: 72px;
  padding: 0.625rem 0.75rem 0.625rem 0.625rem;
  border: 1px solid var(--border);
  border-radius: 0.75rem;
  background: var(--paper);
  color: var(--ink);
  text-decoration: none;
  transition: border-color 150ms ease, background-color 150ms ease;
}
.qs__icon {
  width: 44px;
  height: 44px;
  display: grid;
  place-items: center;
  border: 1px solid var(--border);
  border-radius: 0.7rem 0.7rem 0.25rem 0.7rem;
  background: var(--paper-alt);
  color: var(--ink);
  transition: border-color 150ms ease, background-color 150ms ease;
}
.qs__label { min-width: 0; font-size: 0.925rem; font-weight: 650; line-height: 1.25; }
.qs__go {
  width: 28px;
  height: 28px;
  display: grid;
  place-items: center;
  border: 1px solid transparent;
  border-radius: 50%;
  color: var(--slate-light);
  transition: background-color 150ms ease, color 150ms ease, transform 150ms ease;
}
.qs__tile:hover { border-color: var(--ink); background: var(--paper-dim); opacity: 1; }
.qs__tile:hover .qs__icon { border-color: var(--accent); background: var(--accent); }
.qs__tile:hover .qs__go { background: var(--ink); color: var(--paper); transform: translateX(2px); }
.qs__tile:active { background: var(--paper-dim); }
.qs__tile:focus-visible { outline: 3px solid var(--accent); outline-offset: 3px; }
.qs__tile:focus-visible .qs__icon { border-color: var(--accent); background: var(--accent); }

@media (max-width: 619px) {
  .qs { padding: 2.5rem 0 3rem; }
  .qs__head { gap: 0.4rem; margin-bottom: 1.25rem; }
  .qs__title { font-size: 1.65rem; }
  .qs__lead { font-size: 0.875rem; line-height: 1.5; }
  .qs__grid { gap: 0.5rem; }
  .qs__tile {
    grid-template-columns: 36px minmax(0, 1fr);
    gap: 0.55rem;
    min-height: 66px;
    padding: 0.5rem;
    border-radius: 0.65rem;
  }
  .qs__icon {
    width: 36px;
    height: 36px;
    border-radius: 0.55rem 0.55rem 0.2rem 0.55rem;
  }
  .qs__label { font-size: 0.8rem; line-height: 1.2; }
  .qs__go { display: none; }
}

@media (min-width: 620px) {
  .qs__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.75rem; }
}

@media (min-width: 1024px) {
  .qs__grid { grid-template-columns: repeat(4, minmax(0, 1fr)); }
}

@media (prefers-reduced-motion: reduce) {
  .qs__tile, .qs__icon, .qs__go { transition: none; }
}
</style>
