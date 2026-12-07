<template>
  <!-- Client logos on a dark band, gliding in a continuous loop.
       The first set is the real list (read by screen readers); the copies that
       make the loop seamless are hidden from them. -->
  <section class="cm" aria-labelledby="cm-title">
    <div class="container cm__head">
      <div>
        <p class="cm__eyebrow">Our clients</p>
        <h2 id="cm-title" class="cm__title">
          Hospitals, developers, gyms and energy companies across Kenya show their spaces on Viewora.
        </h2>
      </div>
      <NuxtLink to="/demo" class="cm__link">
        See the tours
        <NavSpatialIcon name="arrow-right" :size="18" :stroke="1.75" />
      </NuxtLink>
    </div>

    <div class="cm__viewport">
      <!-- Dim layer: the real list. -->
      <div class="cm__track">
        <ul v-for="copy in COPIES" :key="copy" class="cm__set" role="list" :aria-hidden="copy > 0 ? 'true' : undefined">
          <li v-for="c in CLIENTS" :key="c.name" class="cm__cell">
            <img
              :src="c.logo"
              :alt="copy === 0 ? `${c.name}, ${c.sector.toLowerCase()}` : ''"
              :width="c.width"
              height="120"
              class="cm__logo"
              :style="{ '--h': `${c.h}px` }"
              decoding="async"
            />
          </li>
        </ul>
      </div>
      <!-- Lit layer: the same strip, in step, shown only through the centre.
           Logos brighten as they cross the middle of the band. -->
      <div class="cm__lit" aria-hidden="true">
        <div class="cm__track">
          <ul v-for="copy in COPIES" :key="copy" class="cm__set" role="list">
            <li v-for="c in CLIENTS" :key="c.name" class="cm__cell">
              <img :src="c.logo" alt="" :width="c.width" height="120" class="cm__logo cm__logo--lit" :style="{ '--h': `${c.h}px` }" decoding="async" />
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { CLIENTS } from '~/utils/clients'

// Four sets: two fill the widest screens, two more let the loop wrap without a gap.
const COPIES = [0, 1, 2, 3]
</script>

<style scoped>
.cm {
  position: relative;
  background: #070707;
  color: #fff;
  padding: 72px 0 0;
  border-top: 1px solid #1c1c1c;
  border-bottom: 1px solid #1c1c1c;
  overflow: hidden;
}
.cm__head { display: flex; align-items: flex-end; justify-content: space-between; gap: 24px 48px; flex-wrap: wrap; margin-bottom: 48px; }
.cm__eyebrow { margin: 0 0 14px; font-size: 13px; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: #8b8f8b; }
.cm__title {
  margin: 0;
  max-width: 30ch;
  font-family: var(--font-sans);
  font-size: clamp(22px, 2.4vw, 30px);
  font-weight: 600;
  letter-spacing: -0.025em;
  line-height: 1.25;
  color: #f4f5f3;
  text-wrap: balance;
}
.cm__link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 48px;
  font-size: 15.5px;
  font-weight: 600;
  color: #fff;
  white-space: nowrap;
}
.cm__link:hover { opacity: 1; text-decoration: underline; text-underline-offset: 4px; }
.cm__link:focus-visible { outline: 2px solid #fff; outline-offset: 2px; border-radius: 8px; }

/* The band: edges fade to black so logos glide in and out instead of being cut. */
.cm__viewport {
  position: relative;
  border-top: 1px solid #1c1c1c;
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent);
  mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent);
}
.cm__track { display: flex; width: max-content; animation: cm-glide 48s linear infinite; }
.cm:hover .cm__track, .cm:focus-within .cm__track { animation-play-state: paused; }
.cm__set { display: flex; margin: 0; padding: 0; list-style: none; }
.cm__cell {
  display: grid;
  place-items: center;
  width: 290px;
  height: 160px;
  padding: 0 36px;
  border-right: 1px solid #1c1c1c;
}
/* Each logo has its own height (utils/clients.ts) so they read at one optical size. */
.cm__logo {
  display: block;
  width: auto;
  height: var(--h);
  max-width: 100%;
  object-fit: contain;
  opacity: 0.34;
  transition: opacity 160ms ease;
}
.cm__cell:hover .cm__logo { opacity: 0.8; }
.cm__lit {
  position: absolute;
  inset: 0;
  pointer-events: none;
  -webkit-mask-image: linear-gradient(90deg, transparent 28%, #000 44%, #000 56%, transparent 72%);
  mask-image: linear-gradient(90deg, transparent 28%, #000 44%, #000 56%, transparent 72%);
}
.cm__lit .cm__cell { border-right-color: transparent; }
.cm__logo--lit { opacity: 1; }
/* Both layers pause together. */
.cm:hover .cm__lit .cm__track, .cm:focus-within .cm__lit .cm__track { animation-play-state: paused; }

/* Two of the four sets = exactly half the track, so the loop is seamless. */
@keyframes cm-glide { to { transform: translateX(-50%); } }

@media (max-width: 767px) {
  .cm { padding-top: 56px; }
  .cm__head { margin-bottom: 32px; }
  .cm__cell { width: 200px; height: 120px; padding: 0 24px; }
  .cm__logo { height: calc(var(--h) * 0.85); }
  .cm__lit { -webkit-mask-image: linear-gradient(90deg, transparent 18%, #000 38%, #000 62%, transparent 82%); mask-image: linear-gradient(90deg, transparent 18%, #000 38%, #000 62%, transparent 82%); }
  .cm__track { animation-duration: 36s; }
}

/* No motion: one still set, wrapped into a grid. */
@media (prefers-reduced-motion: reduce) {
  .cm__viewport { -webkit-mask-image: none; mask-image: none; }
  .cm__track { animation: none; width: auto; }
  .cm__set { flex-wrap: wrap; justify-content: center; width: 100%; }
  .cm__set[aria-hidden='true'], .cm__lit { display: none; }
  .cm__logo { opacity: 0.8; }
  .cm__cell { border-bottom: 1px solid #1c1c1c; }
}
</style>
