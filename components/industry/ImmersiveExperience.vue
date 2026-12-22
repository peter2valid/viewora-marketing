<template>
  <!-- A real Viewora tour. Shows its picture first and loads the viewer only
       when asked, so the page stays light and phones can still scroll past. -->
  <section id="experience" class="ie" :aria-label="`${tour.name}: ${tour.sample ? 'sample' : 'live'} 360° tour`">
    <div class="ip-wrap">
      <div class="ie__stage">
        <iframe
          v-if="playing"
          :src="tourEmbedUrl(tour)"
          class="ie__frame"
          data-viewora-no-poster
          allowfullscreen
          allow="fullscreen; clipboard-write; gyroscope; accelerometer; magnetometer; xr-spatial-tracking; screen-wake-lock"
          :title="`Viewora tour: ${tour.name}`"
        />
        <button v-else ref="startRef" type="button" class="ie__poster" @click="start">
          <NuxtImg
            :src="tourImage(tour)"
            :alt="tour.alt"
            width="1600"
            height="720"
            fit="cover"
            format="webp"
            :loading="eager ? 'eager' : 'lazy'"
            :fetchpriority="eager ? 'high' : 'auto'"
            class="ie__img"
          />
          <span class="ie__start">
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor" /></svg>
            {{ startLabel }}
          </span>
        </button>
      </div>

      <div class="ie__bar">
        <div class="ie__info">
          <NavSpatialIcon name="builder" :size="24" class="ie__icon" />
          <div>
            <p class="ie__name">
              {{ tour.name }}
              <span v-if="tour.sample" class="ie__tag">Sample tour</span>
            </p>
            <p class="ie__hint">{{ playing ? hint : caption }}</p>
          </div>
        </div>
        <div class="ie__tools">
          <button v-if="playing" type="button" class="ie__tool" @click="stop">Close tour</button>
          <a :href="tourUrl(tour)" target="_blank" rel="noopener" class="ie__tool">
            Full screen
            <NavSpatialIcon name="arrow-up-right" :size="16" :stroke="1.75" />
            <span class="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { tourEmbedUrl, tourImage, tourUrl, type Tour } from '~/utils/tours'

// Full screen fills the window without the browser's bars moving the page (app.viewora.software/embed.js)
useHead({ script: [{ key: 'viewora-embed', src: 'https://app.viewora.software/embed.js', async: true }] })

const props = withDefaults(defineProps<{
  tour: Tour
  caption?: string
  hint?: string
  startLabel?: string
  /** First thing on the page: load the picture straight away. */
  eager?: boolean
}>(), {
  caption: 'Interactive 360° tour. Press play to step inside.',
  hint: 'Drag to look around. Tap the arrows on the floor to move between rooms.',
  startLabel: 'Step inside',
  eager: false,
})

const { $posthog } = useNuxtApp() as any
const playing = ref(false)
const startRef = ref<HTMLButtonElement | null>(null)
function start() {
  playing.value = true
  $posthog?.capture('industry_tour_played', { tour: props.tour.slug })
}
function stop() {
  playing.value = false
  nextTick(() => startRef.value?.focus())
}
</script>

<style scoped>
.ie { padding: 0 0 24px; scroll-margin-top: 150px; }
.ie__stage { position: relative; aspect-ratio: 2.2 / 1; border-radius: 24px; overflow: hidden; background: #101010; }
.ie__frame { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; display: block; }
.ie__poster { position: absolute; inset: 0; width: 100%; padding: 0; border: 0; background: none; cursor: pointer; display: block; }
.ie__poster:focus-visible { outline: 3px solid #101010; outline-offset: 4px; }
.ie__img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 400ms ease-out; }
.ie__poster:hover .ie__img { transform: scale(1.02) translateX(-0.6%); }
.ie__start {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 56px;
  padding: 0 26px;
  border-radius: 16px;
  background: #101010;
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  white-space: nowrap;
  max-width: calc(100% - 32px);
  transition: background-color 150ms ease;
}
.ie__start svg { flex-shrink: 0; }
.ie__poster:hover .ie__start { background: #2a2a2a; }

.ie__bar { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 16px 4px 0; flex-wrap: wrap; }
.ie__info { display: flex; align-items: center; gap: 14px; min-width: 0; }
.ie__icon { color: var(--nv-ink); }
.ie__name { margin: 0; display: flex; align-items: center; gap: 10px; flex-wrap: wrap; font-size: 16px; font-weight: 600; letter-spacing: -0.01em; }
.ie__tag { padding: 3px 8px; border-radius: 7px; background: var(--nv-soft); font-size: 12px; font-weight: 600; color: var(--nv-secondary); }
.ie__hint { margin: 2px 0 0; font-size: 14px; color: var(--nv-secondary); }
.ie__tools { display: flex; gap: 6px; }
.ie__tool {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 48px;
  padding: 0 14px;
  border: 1px solid var(--nv-line);
  border-radius: 12px;
  background: #fff;
  color: var(--nv-ink);
  font: inherit;
  font-size: 14.5px;
  font-weight: 550;
  cursor: pointer;
  text-decoration: none;
}
.ie__tool:hover { background: var(--nv-hover); opacity: 1; }
.ie__tool:focus-visible { outline: 2px solid var(--nv-ink); outline-offset: 2px; }

@media (max-width: 767px) {
  .ie__stage { aspect-ratio: 4 / 3.4; border-radius: 18px; }
  .ie__img { object-position: 50% 50%; }
  .ie__start { top: auto; bottom: 16px; transform: translateX(-50%); min-height: 52px; padding: 0 20px; font-size: 15px; }
}
@media (prefers-reduced-motion: reduce) {
  .ie__img, .ie__start { transition: none; }
  .ie__poster:hover .ie__img { transform: none; }
}
</style>
