<template>
  <div class="demo">
    <section class="section demo-intro">
      <div class="container">
        <p class="demo-eyebrow">Live demo</p>
        <h1 class="demo-title">Real tours, live on Viewora</h1>
        <p class="demo-lead">
          {{ TOURS.filter(t => !t.sample).length }} real places we've published, from apartments and hospitals to car
          showrooms. Pick one, press play, and walk through it the way your own visitors would.
        </p>
      </div>
    </section>

    <!-- Player: one tour at a time, loaded only when asked for -->
    <section ref="playerRef" class="demo-player-wrap" aria-label="Tour player">
      <div class="container">
        <div class="demo-player">
          <iframe
            v-if="playing"
            :key="current.slug"
            :src="tourEmbedUrl(current)"
            class="demo-player__frame"
            allowfullscreen
            allow="fullscreen; clipboard-write; gyroscope; accelerometer; magnetometer; xr-spatial-tracking; screen-wake-lock"
            :title="`Live Viewora tour: ${current.name}`"
          />
          <button v-else type="button" class="demo-player__poster" @click="play">
            <NuxtImg :src="tourImage(current)" :alt="current.alt" width="1200" height="600" fit="cover" format="webp" class="demo-player__img" fetchpriority="high" />
            <span class="demo-player__play">
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor" /></svg>
              Start the tour
            </span>
          </button>
        </div>
        <div class="demo-player__meta">
          <div>
            <p class="demo-player__industry">{{ TOUR_INDUSTRIES[current.industry].label }} · {{ current.type }}</p>
            <h2 class="demo-player__name">{{ current.name }}</h2>
          </div>
          <a :href="tourUrl(current)" target="_blank" rel="noopener" class="demo-open">
            Open full screen
            <NavSpatialIcon name="arrow-up-right" :size="18" :stroke="1.75" />
            <span class="sr-only">(new tab)</span>
          </a>
        </div>
      </div>
    </section>

    <!-- Every tour, filterable by industry -->
    <section class="section demo-all" aria-labelledby="demo-all-title">
      <div class="container">
        <h2 id="demo-all-title" class="demo-all__title">All live tours</h2>
        <div class="demo-filters" role="group" aria-label="Filter by industry">
          <button type="button" class="demo-chip" :aria-pressed="filter === 'all'" @click="setFilter('all')">
            All <span class="demo-chip__n">{{ TOURS.length }}</span>
          </button>
          <button
            v-for="ind in industries"
            :key="ind"
            type="button"
            class="demo-chip"
            :aria-pressed="filter === ind"
            @click="setFilter(ind)"
          >
            {{ TOUR_INDUSTRIES[ind].label }} <span class="demo-chip__n">{{ tourCount(ind) }}</span>
          </button>
        </div>
        <p class="sr-only" aria-live="polite">{{ shown.length }} tours shown</p>

        <ul class="demo-grid" role="list">
          <li v-for="t in shown" :key="t.slug" class="demo-card" :class="{ 'is-current': t.slug === current.slug }">
            <button type="button" class="demo-card__pick" :aria-label="`Play ${t.name} above`" @click="pick(t)">
              <span class="demo-card__frame">
                <NuxtImg :src="tourImage(t)" :alt="t.alt" width="600" height="300" fit="cover" format="webp" loading="lazy" class="demo-card__img" />
                <span v-if="t.slug === current.slug" class="demo-card__now">Now showing</span>
              </span>
            </button>
            <p class="demo-card__industry">{{ TOUR_INDUSTRIES[t.industry].label }} · {{ t.type }}</p>
            <div class="demo-card__row">
              <h3 class="demo-card__name">{{ t.name }}</h3>
              <a :href="tourUrl(t)" target="_blank" rel="noopener" class="demo-card__open" :aria-label="`Open ${t.name} full screen in a new tab`">
                <NavSpatialIcon name="arrow-up-right" :size="18" :stroke="1.75" />
              </a>
            </div>
          </li>
        </ul>
      </div>
    </section>

    <section class="section section-bg demo-cta">
      <div class="container">
        <h2 class="demo-cta__title">Want a tour like these for your own space?</h2>
        <p class="demo-cta__lead">We can shoot it for you, or you can build it yourself on the free plan.</p>
        <div class="demo-cta__actions">
          <a href="https://app.viewora.software/quote?src=demo-page" class="demo-btn demo-btn--primary" @click="track('demo_get_quote')">Get a quote</a>
          <a href="https://app.viewora.software/register" class="demo-btn demo-btn--secondary" @click="track('demo_start_free')">Start free</a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { TOURS, TOUR_INDUSTRIES, tourCount, tourEmbedUrl, tourImage, tourUrl, type Tour, type TourIndustry } from '~/utils/tours'

const route = useRoute()
const { $posthog } = useNuxtApp() as any
const track = (button: string) => $posthog?.capture('nav_cta_clicked', { button })

const industries = (Object.keys(TOUR_INDUSTRIES) as TourIndustry[]).filter(i => tourCount(i) > 0)
const filter = ref<'all' | TourIndustry>('all')
const shown = computed(() => (filter.value === 'all' ? TOURS : TOURS.filter(t => t.industry === filter.value)))

const current = ref<Tour>(TOURS.find(t => t.featured) ?? TOURS[0])
const playing = ref(false)
const playerRef = ref<HTMLElement | null>(null)

function play() {
  playing.value = true
  $posthog?.capture('demo_tour_played', { tour: current.value.slug })
}
function pick(t: Tour) {
  current.value = t
  playing.value = false
  playerRef.value?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' })
}
function setFilter(f: 'all' | TourIndustry) {
  filter.value = f
  const first = f === 'all' ? null : TOURS.find(t => t.industry === f)
  if (first && !playing.value) current.value = first
  const query = { ...route.query }
  if (f === 'all') delete query.industry
  else query.industry = f
  navigateTo({ query }, { replace: true })
}

// /demo?industry=automotive (from the Industries menu and industry pages)
onMounted(() => {
  const q = route.query.industry as string | undefined
  if (q && q in TOUR_INDUSTRIES && tourCount(q as TourIndustry)) {
    filter.value = q as TourIndustry
    current.value = TOURS.find(t => t.industry === q)!
  }
})

useSeoMeta({
  title: 'Live Demo — Real Customer Tours',
  description: `Explore ${TOURS.length} real 360° virtual tours published on Viewora: apartments, hotels, holiday homes, car showrooms, a gym and a shopping mall. No sign-up needed.`,
  ogTitle: 'Live Demo — Real Viewora Tours',
  ogDescription: 'Explore real, live 360° virtual tours published on Viewora. See exactly what your own tour would look like.',
  ogImage: 'https://viewora.software/images/tours/kings-boma-estate-7th-floor-unit.jpg',
  ogImageAlt: 'Live Viewora virtual tour of Kings Boma Estate in Kenya',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogUrl: 'https://viewora.software/demo',
  twitterCard: 'summary_large_image',
  twitterImage: 'https://viewora.software/images/tours/kings-boma-estate-7th-floor-unit.jpg',
  twitterImageAlt: 'Live Viewora virtual tour of Kings Boma Estate in Kenya',
})

useBreadcrumb('Demo', '/demo')

// Lets the embedded tour go full screen / VR on iPhone (see app.viewora.software/embed.js)
useHead({ script: [{ src: 'https://app.viewora.software/embed.js', async: true }] })
useHead({
  link: [{ rel: 'canonical', href: 'https://viewora.software/demo' }],
})
</script>

<style scoped>
.demo-intro { padding-bottom: 2rem; }
.demo-eyebrow, .demo-player__industry, .demo-card__industry {
  margin: 0;
  font-size: 0.8125rem;
  color: var(--slate);
}
.demo-eyebrow { margin-bottom: 0.75rem; font-weight: 600; letter-spacing: 0.09em; text-transform: uppercase; font-size: 0.75rem; }
.demo-title { margin: 0 0 1rem; font-size: 3.25rem; font-weight: 800; letter-spacing: -0.04em; line-height: 1.02; max-width: 16ch; }
.demo-lead { margin: 0; max-width: 60ch; font-size: 1.125rem; line-height: 1.6; color: var(--slate); }

.demo-player-wrap { scroll-margin-top: 96px; }
.demo-player {
  position: relative;
  aspect-ratio: 2 / 1;
  border-radius: 20px;
  overflow: hidden;
  background: #101010;
}
.demo-player__frame { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; display: block; }
.demo-player__poster { position: absolute; inset: 0; padding: 0; border: 0; cursor: pointer; background: none; display: block; width: 100%; }
.demo-player__img { width: 100%; height: 100%; object-fit: cover; display: block; }
.demo-player__play {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  min-height: 52px;
  padding: 0 1.4rem;
  border-radius: 14px;
  background: #101010;
  color: #fff;
  font-size: 1rem;
  font-weight: 600;
  transition: background-color 150ms ease;
}
.demo-player__poster:hover .demo-player__play { background: #2a2a2a; }
.demo-player__poster:focus-visible { outline: 3px solid var(--ink); outline-offset: 3px; }
.demo-player__meta { display: flex; align-items: flex-end; justify-content: space-between; gap: 1rem; flex-wrap: wrap; padding: 1rem 0.25rem 0; }
.demo-player__name { margin: 0.25rem 0 0; font-size: 1.5rem; font-weight: 700; letter-spacing: -0.025em; }
.demo-open { display: inline-flex; align-items: center; gap: 0.4rem; min-height: 48px; font-weight: 600; color: var(--ink); }
.demo-open:hover { opacity: 1; text-decoration: underline; text-underline-offset: 4px; }
.demo-open:focus-visible { outline: 2px solid var(--ink); outline-offset: 2px; border-radius: 8px; }

.demo-all__title { margin: 0 0 1.25rem; font-size: 2rem; font-weight: 800; letter-spacing: -0.03em; }
.demo-filters { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 2rem; }
.demo-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 44px;
  padding: 0 1rem;
  border-radius: 12px;
  border: 1px solid var(--border);
  background: var(--paper);
  color: var(--ink);
  font: inherit;
  font-size: 0.9375rem;
  font-weight: 550;
  cursor: pointer;
  transition: background-color 140ms ease, border-color 140ms ease;
}
.demo-chip:hover { background: #f1f2ef; }
.demo-chip[aria-pressed='true'] { background: #101010; border-color: #101010; color: #fff; }
.demo-chip:focus-visible { outline: 2px solid var(--ink); outline-offset: 2px; }
.demo-chip__n { font-variant-numeric: tabular-nums; color: var(--slate); font-size: 0.8125rem; }
.demo-chip[aria-pressed='true'] .demo-chip__n { color: rgba(255, 255, 255, 0.7); }

.demo-grid { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 2rem 1.25rem; }
.demo-card__pick { display: block; width: 100%; padding: 0; border: 0; background: none; cursor: pointer; border-radius: 14px; margin-bottom: 0.6rem; }
.demo-card__pick:focus-visible { outline: 2px solid var(--ink); outline-offset: 3px; }
.demo-card__frame { position: relative; display: block; overflow: hidden; border-radius: 14px; background: #e6e7e4; }
.demo-card__img { display: block; width: 100%; height: auto; aspect-ratio: 2 / 1; object-fit: cover; transition: transform 200ms ease-out; }
.demo-card__pick:hover .demo-card__img { transform: scale(1.05) translateX(-2%); }
.is-current .demo-card__frame { box-shadow: 0 0 0 2px #101010; }
.demo-card__now {
  position: absolute;
  left: 10px;
  top: 10px;
  padding: 4px 8px;
  border-radius: 7px;
  background: #101010;
  color: #fff;
  font-size: 12px;
  font-weight: 600;
}
.demo-card__row { display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; }
.demo-card__name { margin: 0.2rem 0 0; font-size: 1.0625rem; font-weight: 600; letter-spacing: -0.015em; line-height: 1.3; }
.demo-card__open { display: grid; place-items: center; width: 44px; height: 44px; margin-right: -10px; border-radius: 12px; color: var(--slate); }
.demo-card__open:hover { opacity: 1; color: var(--ink); background: #f1f2ef; }
.demo-card__open:focus-visible { outline: 2px solid var(--ink); outline-offset: 0; }

.demo-cta__title { margin: 0 0 0.75rem; font-size: 2rem; font-weight: 800; letter-spacing: -0.03em; }
.demo-cta__lead { margin: 0 0 1.75rem; color: var(--slate); font-size: 1.0625rem; }
.demo-cta__actions { display: flex; flex-wrap: wrap; gap: 0.75rem; }
.demo-btn { display: inline-flex; align-items: center; justify-content: center; min-height: 52px; padding: 0 1.5rem; border-radius: 14px; font-weight: 600; }
.demo-btn:hover { opacity: 1; }
.demo-btn:focus-visible { outline: 2px solid var(--ink); outline-offset: 2px; }
.demo-btn--primary { background: #101010; color: #fff; }
.demo-btn--primary:hover { background: #2a2a2a; }
.demo-btn--secondary { border: 1px solid #d6d8d4; background: #fff; color: var(--ink); }
.demo-btn--secondary:hover { background: #f1f2ef; }

@media (max-width: 768px) {
  .demo-title { font-size: 2.25rem; }
  .demo-lead { font-size: 1rem; }
  .demo-player { aspect-ratio: 4 / 3; border-radius: 16px; }
  .demo-grid { grid-template-columns: 1fr; }
  .demo-cta__actions .demo-btn { flex: 1 1 100%; }
}
/* Phones: as tall as the homepage's tour (.home-tour-frame). */
@media (max-width: 640px) {
  .demo-player { aspect-ratio: auto; height: min(64svh, 520px); min-height: 420px; }
}
@media (prefers-reduced-motion: reduce) {
  .demo-card__img, .demo-chip, .demo-player__play { transition: none; }
  .demo-card__pick:hover .demo-card__img { transform: none; }
}
</style>
