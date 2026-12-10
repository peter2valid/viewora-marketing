<template>
  <section class="industries" aria-labelledby="industries-title">
    <div class="container">
      <header class="industries__header">
        <div>
          <h2 id="industries-title">A clearer first visit, before the real one.</h2>
          <p>Show layout, atmosphere, and detail in the industries where seeing the space changes the decision.</p>
        </div>
        <div class="industries__controls" aria-label="Industry carousel controls">
          <span aria-live="polite">{{ activeIndex + 1 }} / {{ industries.length }}</span>
          <button type="button" aria-label="Previous industry" :disabled="activeIndex === 0" @click="goTo(activeIndex - 1)">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
          </button>
          <button type="button" aria-label="Next industry" :disabled="activeIndex === industries.length - 1" @click="goTo(activeIndex + 1)">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
          </button>
        </div>
      </header>
    </div>

    <div class="industries__viewport">
      <div ref="rail" class="industries__rail" @scroll.passive="onScroll">
        <NuxtLink
          v-for="(item, index) in industries"
          :key="item.title"
          :ref="(element) => setSlideRef(element, index)"
          :to="item.to"
          class="industry"
        >
          <div class="industry__image">
            <NuxtImg
              :src="item.image"
              :alt="item.alt"
              :width="item.width"
              :height="item.height"
              format="webp"
              loading="lazy"
            />
          </div>
          <div class="industry__copy">
            <p class="industry__position">{{ String(index + 1).padStart(2, '0') }}</p>
            <h3>{{ item.title }}</h3>
            <p>{{ item.description }}</p>
            <span>
              Explore {{ item.linkLabel }}
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </div>
        </NuxtLink>
      </div>
    </div>

    <nav class="container industries__more" aria-label="More Viewora industries">
      <span>More spaces:</span>
      <NuxtLink to="/school-virtual-tours-kenya">schools</NuxtLink>
      <NuxtLink to="/hospital-virtual-tours-kenya">healthcare</NuxtLink>
      <NuxtLink to="/gym-virtual-tours-kenya">fitness</NuxtLink>
      <NuxtLink to="/tourism-virtual-tours-kenya">tourism</NuxtLink>
    </nav>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { ComponentPublicInstance } from 'vue'

const rail = ref<HTMLElement | null>(null)
const slideRefs = ref<HTMLElement[]>([])
const activeIndex = ref(0)
let scrollFrame = 0

const industries = [
  {
    title: 'Real estate',
    description: 'Help buyers understand the complete layout before a viewing and arrive ready to decide.',
    linkLabel: 'property tours',
    to: '/real-estate-virtual-tours-kenya',
    image: '/images/home/plain land.png',
    alt: 'Property virtual tour displayed across devices',
    width: 600,
    height: 340,
  },
  {
    title: 'Hospitality and short stays',
    description: 'Let guests see rooms, shared areas, and atmosphere before they confirm a booking.',
    linkLabel: 'hospitality tours',
    to: '/hotel-virtual-tours-kenya',
    image: '/images/home/dollhouse-commercial.png',
    alt: 'Hospitality property shown in an interactive dollhouse view',
    width: 492,
    height: 277,
  },
  {
    title: 'Architecture and development',
    description: 'Give model units and multi-room projects the context that a floor plan cannot provide.',
    linkLabel: 'development tours',
    to: '/virtual-tours-kenya',
    image: '/images/home/floorplan-hotspots.png',
    alt: 'Architectural floor plan with virtual tour hotspots',
    width: 437,
    height: 277,
  },
  {
    title: 'Automotive showrooms',
    description: 'Bring buyers closer to vehicle interiors, exterior details, and the showroom experience.',
    linkLabel: 'showroom tours',
    to: '/car-dealership-virtual-tours-kenya',
    image: '/images/home/car dealership.png',
    alt: 'Car showroom virtual tour displayed on desktop and mobile',
    width: 600,
    height: 340,
  },
]

function setSlideRef(element: Element | ComponentPublicInstance | null, index: number) {
  if (!element) return
  const node = '$el' in element ? element.$el : element
  if (node instanceof HTMLElement) slideRefs.value[index] = node
}

function goTo(index: number) {
  const nextIndex = Math.max(0, Math.min(index, industries.length - 1))
  const target = slideRefs.value[nextIndex]
  if (!target || !rail.value) return
  rail.value.scrollTo({ left: target.offsetLeft - rail.value.offsetLeft, behavior: 'smooth' })
  activeIndex.value = nextIndex
}

function onScroll() {
  cancelAnimationFrame(scrollFrame)
  scrollFrame = requestAnimationFrame(() => {
    if (!rail.value) return
    const left = rail.value.scrollLeft
    let closest = 0
    let distance = Number.POSITIVE_INFINITY
    slideRefs.value.forEach((slide, index) => {
      const current = Math.abs((slide.offsetLeft - rail.value!.offsetLeft) - left)
      if (current < distance) {
        distance = current
        closest = index
      }
    })
    activeIndex.value = closest
  })
}
</script>

<style scoped>
.industries {
  padding: clamp(4.5rem, 8vw, 7rem) 0;
  overflow: hidden;
  background: #f5f7f6;
}

.industries__header {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 3rem;
  margin-bottom: 2.5rem;
}

.industries__header h2 {
  max-width: 15ch;
  font-family: 'Outfit', var(--font-display);
  font-size: clamp(2.35rem, 5vw, 4.2rem);
  font-weight: 700;
  line-height: 0.98;
  letter-spacing: -0.05em;
}

.industries__header p {
  max-width: 39rem;
  margin-top: 1.25rem;
  color: #59636d;
  line-height: 1.7;
}

.industries__controls {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  flex-shrink: 0;
}

.industries__controls span {
  min-width: 3.5rem;
  color: #6f7880;
  font-size: 0.78rem;
  font-variant-numeric: tabular-nums;
}

.industries__controls button {
  width: 2.75rem;
  height: 2.75rem;
  display: grid;
  place-items: center;
  border: 1px solid #cfd4d1;
  border-radius: 50%;
  background: var(--paper);
  color: var(--ink);
  cursor: pointer;
}

.industries__controls button:hover:not(:disabled) { border-color: var(--ink); }
.industries__controls button:focus-visible { outline: 2px solid var(--ink); outline-offset: 2px; }
.industries__controls button:disabled { opacity: 0.3; cursor: default; }
.industries__controls svg { width: 1rem; fill: none; stroke: currentColor; stroke-width: 1.8; }

.industries__viewport {
  width: min(100%, calc((100vw - 1200px) / 2 + 1200px));
  margin-left: max(0px, calc((100vw - 1200px) / 2));
}

.industries__rail {
  display: flex;
  gap: 1.25rem;
  overflow-x: auto;
  padding: 0 1.5rem 0 1.5rem;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  overscroll-behavior-x: contain;
}

.industries__rail::-webkit-scrollbar { display: none; }

.industry {
  flex: 0 0 min(72rem, calc(100vw - 7rem));
  display: grid;
  grid-template-columns: minmax(0, 1.16fr) minmax(18rem, 0.84fr);
  min-height: 420px;
  overflow: hidden;
  border: 1px solid #d9dedb;
  border-radius: 1rem;
  background: var(--paper);
  color: var(--ink);
  scroll-snap-align: start;
  text-decoration: none;
}

.industry:hover { opacity: 1; }
.industry:focus-visible { outline: 3px solid var(--accent); outline-offset: 3px; }

.industry__image {
  min-height: 420px;
  display: grid;
  place-items: center;
  padding: clamp(2rem, 5vw, 4rem);
  background: #eaf5ef;
  overflow: hidden;
}

.industry__image img {
  display: block;
  width: 100%;
  max-width: 620px;
  height: 100%;
  max-height: 310px;
  object-fit: contain;
  transition: transform 420ms cubic-bezier(0.25, 1, 0.5, 1);
}

.industry:hover .industry__image img { transform: scale(1.025); }

.industry__copy {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: clamp(2rem, 5vw, 4rem);
}

.industry__position {
  margin-bottom: 2.5rem;
  color: #008351;
  font-size: 0.75rem;
  font-weight: 750;
  font-variant-numeric: tabular-nums;
}

.industry__copy h3 {
  max-width: 12ch;
  margin-bottom: 1rem;
  font-family: 'Outfit', var(--font-display);
  font-size: clamp(1.8rem, 3vw, 2.75rem);
  font-weight: 700;
  line-height: 1.03;
  letter-spacing: -0.04em;
}

.industry__copy > p:not(.industry__position) {
  max-width: 28rem;
  color: #5c6670;
  font-size: 0.95rem;
  line-height: 1.7;
}

.industry__copy span {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  margin-top: 2rem;
  color: #006c43;
  font-size: 0.85rem;
  font-weight: 720;
}

.industry__copy span svg { width: 1rem; fill: none; stroke: currentColor; stroke-width: 1.8; }

.industries__more {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem 1.4rem;
  align-items: center;
  padding-top: 2rem;
  color: #626c75;
  font-size: 0.84rem;
}

.industries__more span { color: var(--ink); font-weight: 700; }
.industries__more a { text-decoration: underline; text-decoration-color: #adb5b1; text-underline-offset: 0.25rem; }

@media (max-width: 760px) {
  .industries__header { align-items: flex-start; flex-direction: column; gap: 1.5rem; }
  .industries__controls { align-self: flex-end; }
  .industries__viewport { width: 100%; margin: 0; }
  .industries__rail { gap: 0.8rem; padding: 0 1.5rem; }
  .industry {
    flex-basis: calc(100vw - 3.75rem);
    grid-template-columns: 1fr;
    min-height: 0;
  }
  .industry__image { min-height: 245px; padding: 1.75rem; }
  .industry__image img { max-height: 215px; }
  .industry__copy { min-height: 260px; padding: 1.75rem; }
  .industry__position { margin-bottom: 1.25rem; }
}

@media (prefers-reduced-motion: reduce) {
  .industries__rail { scroll-behavior: auto; }
  .industry__image img { transition: none; }
}
</style>
