<template>
  <!-- Real tours for this industry, from utils/tours.ts. Renders nothing when
       we have none yet, rather than filling the gap with stock pictures. -->
  <section v-if="tours.length" id="projects" class="section rt" :aria-labelledby="`rt-${industry}`">
    <div class="container">
      <div class="rt__head">
        <div>
          <p class="rt__eyebrow">Live on Viewora</p>
          <h2 :id="`rt-${industry}`" class="rt__title">{{ heading || `Real ${label.toLowerCase()} tours we've published` }}</h2>
        </div>
        <NuxtLink :to="`/demo?industry=${industry}`" class="rt__all">
          See all live tours
          <NavSpatialIcon name="arrow-right" :size="18" :stroke="1.75" />
        </NuxtLink>
      </div>

      <ul class="rt__grid" role="list">
        <li v-for="t in tours" :key="t.slug">
          <a :href="tourUrl(t)" class="rt__card" target="_blank" rel="noopener">
            <span class="rt__frame">
              <NuxtImg :src="tourImage(t)" :alt="t.alt" width="600" height="300" fit="cover" format="webp" loading="lazy" class="rt__img" />
              <span class="rt__badge" aria-hidden="true">360°</span>
            </span>
            <span class="rt__type">{{ t.sample ? 'Sample tour' : t.type }}</span>
            <span class="rt__name">
              {{ t.name }}
              <NavSpatialIcon name="arrow-up-right" :size="16" :stroke="1.75" class="rt__arrow" />
            </span>
            <span class="sr-only">(opens the live tour in a new tab)</span>
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
import { TOUR_INDUSTRIES, toursFor, tourImage, tourUrl, type TourIndustry } from '~/utils/tours'

const props = defineProps<{
  industry: TourIndustry
  heading?: string
  /** Tours already shown elsewhere on the page. */
  exclude?: string[]
}>()

const label = TOUR_INDUSTRIES[props.industry].label
const tours = toursFor(props.industry).filter(t => !props.exclude?.includes(t.slug))
</script>

<style scoped>
.rt { scroll-margin-top: 150px; }
.rt__head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1.5rem;
  flex-wrap: wrap;
  margin-bottom: 2rem;
}
.rt__eyebrow {
  margin: 0 0 0.5rem;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  color: var(--slate);
}
.rt__title { margin: 0; font-size: clamp(30px, 3.6vw, 48px); font-weight: 700; letter-spacing: -0.04em; line-height: 1.05; max-width: 20ch; }
.rt__all {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 48px;
  font-weight: 600;
  color: var(--ink);
}
.rt__all:hover { opacity: 1; text-decoration: underline; text-underline-offset: 4px; }
.rt__all:focus-visible { outline: 2px solid var(--ink); outline-offset: 2px; border-radius: 8px; }

.rt__grid {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 1.75rem 1.25rem;
}
.rt__card { display: flex; flex-direction: column; gap: 0.25rem; color: var(--ink); border-radius: 16px; }
.rt__card:hover { opacity: 1; }
.rt__card:focus-visible { outline: 2px solid var(--ink); outline-offset: 4px; }
.rt__frame { position: relative; display: block; overflow: hidden; border-radius: 14px; margin-bottom: 0.6rem; background: #e6e7e4; }
.rt__img { display: block; width: 100%; height: auto; aspect-ratio: 2 / 1; object-fit: cover; transition: transform 200ms ease-out; }
.rt__card:hover .rt__img { transform: scale(1.05) translateX(-2%); }
.rt__badge {
  position: absolute;
  top: 10px;
  left: 10px;
  padding: 4px 7px;
  border-radius: 7px;
  background: rgba(16, 16, 16, 0.72);
  color: #fff;
  font-family: var(--font-mono);
  font-size: 11px;
}
.rt__type { font-size: 0.8125rem; color: var(--slate); }
.rt__name { display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; font-size: 1.0625rem; font-weight: 600; letter-spacing: -0.015em; }
.rt__arrow { color: var(--slate); transition: transform 160ms ease, color 160ms ease; }
.rt__card:hover .rt__arrow { transform: translate(2px, -2px); color: var(--ink); }

@media (max-width: 768px) {
  .rt__title { font-size: 1.625rem; }
  .rt__grid { grid-template-columns: 1fr; }
}
@media (prefers-reduced-motion: reduce) {
  .rt__img, .rt__arrow { transition: none; }
  .rt__card:hover .rt__img { transform: none; }
}
</style>
