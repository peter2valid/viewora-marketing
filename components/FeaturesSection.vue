<template>
  <section class="work" aria-labelledby="work-title">
    <div class="container">
      <header class="work__header">
        <p class="work__kicker">Made with Viewora</p>
        <h2 id="work-title">One platform. Very different ways to explore.</h2>
        <p>
          Move through real projects to see how guided visits, 360° spaces,
          vehicle spins, photos, and maps answer different questions.
        </p>
      </header>

      <div class="work__desktop">
        <div class="work__chapters">
          <article
            v-for="(chapter, index) in chapters"
            :key="chapter.title"
            :ref="(element) => setChapterRef(element, index)"
            :data-index="index"
            class="chapter"
            :class="{ 'chapter--active': activeChapter === index }"
            @mouseenter="activeChapter = index"
            @focusin="activeChapter = index"
          >
            <span class="chapter__number">{{ String(index + 1).padStart(2, '0') }}</span>
            <div>
              <h3>{{ chapter.title }}</h3>
              <p>{{ chapter.description }}</p>
              <ul aria-label="Included capabilities">
                <li v-for="capability in chapter.capabilities" :key="capability">{{ capability }}</li>
              </ul>
              <NuxtLink :to="chapter.serviceTo">See this service</NuxtLink>
            </div>
          </article>
        </div>

        <div class="work__stage">
          <Transition name="project-slide" mode="out-in">
            <ProjectPreview
              :key="`${activeChapter}-${projectIndexes[activeChapter]}`"
              :project="activeProject"
            />
          </Transition>

          <div class="stage-controls">
            <div aria-live="polite">
              <strong>{{ activeProject.title }}</strong>
              <span>{{ projectIndexes[activeChapter] + 1 }} / {{ activeProjects.length }}</span>
            </div>
            <div v-if="activeProjects.length > 1">
              <button type="button" :aria-label="`Previous ${chapters[activeChapter].title} project`" @click="cycleProject(activeChapter, -1)">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
              </button>
              <button type="button" :aria-label="`Next ${chapters[activeChapter].title} project`" @click="cycleProject(activeChapter, 1)">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="work__mobile">
        <article v-for="(chapter, chapterIndex) in chapters" :key="chapter.title" class="mobile-case">
          <header>
            <span>{{ String(chapterIndex + 1).padStart(2, '0') }}</span>
            <h3>{{ chapter.title }}</h3>
            <p>{{ chapter.description }}</p>
          </header>

          <ProjectPreview :project="chapter.projects[projectIndexes[chapterIndex]]" />

          <div class="mobile-case__footer">
            <NuxtLink :to="chapter.serviceTo">See this service</NuxtLink>
            <div v-if="chapter.projects.length > 1" class="mobile-case__controls">
              <span aria-live="polite">{{ projectIndexes[chapterIndex] + 1 }} / {{ chapter.projects.length }}</span>
              <button type="button" :aria-label="`Previous ${chapter.title} project`" @click="cycleProject(chapterIndex, -1)">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
              </button>
              <button type="button" :aria-label="`Next ${chapter.title} project`" @click="cycleProject(chapterIndex, 1)">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
              </button>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import type { ComponentPublicInstance } from 'vue'

type Project = {
  title: string
  detail: string
  image: string
  alt: string
  href: string
}

type Chapter = {
  title: string
  description: string
  capabilities: string[]
  serviceTo: string
  projects: Project[]
}

const chapters: Chapter[] = [
  {
    title: 'Healthcare and guided visits',
    description: 'Help patients, families, and partners understand a facility before they arrive — or explain a complex process in place.',
    capabilities: ['Guided tour', 'Information hotspots', 'Wayfinding'],
    serviceTo: '/hospital-virtual-tours-kenya',
    projects: [
      {
        title: 'Halcyon Health Care Center',
        detail: 'Interactive healthcare tour',
        image: '/images/tours/halcyon-hospital.jpg',
        alt: 'Halcyon Health Care Center virtual tour',
        href: 'https://app.viewora.software/p/halcyon-health-care-center',
      },
      {
        title: "Gertrude's Children's Hospital",
        detail: 'Guided energy systems visit',
        image: 'https://media.viewora.software/og/1596c770-aa0f-4ffe-8a36-92ee4effcf73/947c50b8af9750a4.jpg',
        alt: "Lean Energy guided tour at Gertrude's Children's Hospital",
        href: 'https://app.viewora.software/p/gertrude-hospital',
      },
    ],
  },
  {
    title: 'Automotive showrooms',
    description: 'Let buyers inspect the car and the showroom on their own time, with the context still intact.',
    capabilities: ['Exterior spin', 'Interior 360°', 'Detail gallery'],
    serviceTo: '/car-dealership-virtual-tours-kenya',
    projects: [
      {
        title: 'Audi',
        detail: 'Interactive vehicle spin',
        image: '/images/tours/audi.jpg',
        alt: 'Audi interactive vehicle spin',
        href: 'https://app.viewora.software/spin/audi',
      },
      {
        title: 'Akira Showroom',
        detail: 'Showroom and vehicle experience',
        image: '/images/tours/akira-showroom.jpg',
        alt: 'Akira automotive showroom virtual tour',
        href: 'https://app.viewora.software/p/akira-showroom',
      },
    ],
  },
  {
    title: 'Property and hospitality',
    description: 'Give guests and buyers a truthful sense of room flow, finishes, and scale before a booking or viewing.',
    capabilities: ['Room navigation', 'Photo gallery', 'Shareable link'],
    serviceTo: '/real-estate-virtual-tours-kenya',
    projects: [
      {
        title: 'Onyx Apartment',
        detail: 'Residential walkthrough',
        image: '/images/tours/onyx-apartmentshouse-and-homes.jpg',
        alt: 'Onyx Apartment 360 degree walkthrough',
        href: 'https://app.viewora.software/p/onyx-apartment',
      },
      {
        title: 'Azari Suites',
        detail: 'Hospitality walkthrough',
        image: '/images/tours/azari-suites.jpg',
        alt: 'Azari Suites virtual walkthrough',
        href: 'https://app.viewora.software/p/azari-suites',
      },
    ],
  },
  {
    title: 'Destinations and fitness',
    description: 'Turn a large venue into something visitors can understand, revisit, and share from any device.',
    capabilities: ['Venue map', 'Mobile exploration', 'Guided route'],
    serviceTo: '/tourism-virtual-tours-kenya',
    projects: [
      {
        title: 'BBS Mall',
        detail: 'Retail destination tour',
        image: '/images/tours/bbs-mall.jpg',
        alt: 'BBS Mall interactive destination tour',
        href: 'https://app.viewora.software/p/bbs-mall',
      },
      {
        title: 'Zelha Spin & Fitness',
        detail: 'Fitness facility tour',
        image: '/images/tours/zelha-spin-and-fitness.jpg',
        alt: 'Zelha gym virtual tour',
        href: 'https://app.viewora.software/p/tour-18aca03c',
      },
    ],
  },
]

const activeChapter = ref(0)
const projectIndexes = ref(chapters.map(() => 0))
const chapterRefs = ref<HTMLElement[]>([])
let observer: IntersectionObserver | undefined

const activeProjects = computed(() => chapters[activeChapter.value].projects)
const activeProject = computed(() => activeProjects.value[projectIndexes.value[activeChapter.value]])

function setChapterRef(element: Element | ComponentPublicInstance | null, index: number) {
  if (!element) return
  const node = '$el' in element ? element.$el : element
  if (node instanceof HTMLElement) chapterRefs.value[index] = node
}

function cycleProject(chapterIndex: number, direction: number) {
  const length = chapters[chapterIndex].projects.length
  const next = [...projectIndexes.value]
  next[chapterIndex] = (next[chapterIndex] + direction + length) % length
  projectIndexes.value = next
}

onMounted(() => {
  nextTick(() => {
    observer = new IntersectionObserver((entries) => {
      const candidate = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

      if (candidate) activeChapter.value = Number((candidate.target as HTMLElement).dataset.index || 0)
    }, {
      rootMargin: '-20% 0px -42%',
      threshold: [0.2, 0.45, 0.7],
    })

    chapterRefs.value.forEach((chapter) => observer?.observe(chapter))
  })
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<style scoped>
.work {
  padding: clamp(5rem, 9vw, 8rem) 0;
  overflow: clip;
  background: #f3f5f4;
  border-top: 1px solid #dfe4e1;
}

.work__header {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(18rem, 0.9fr);
  gap: 2rem 6rem;
  align-items: end;
  margin-bottom: clamp(4rem, 8vw, 7rem);
}

.work__kicker {
  grid-column: 1 / -1;
  margin-bottom: -0.75rem;
  color: #007b4c;
  font-size: 0.74rem;
  font-weight: 750;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.work__header h2 {
  max-width: 13ch;
  font-family: 'Outfit', var(--font-display);
  font-size: clamp(2.6rem, 5vw, 4.8rem);
  font-weight: 700;
  line-height: 0.96;
  letter-spacing: -0.055em;
}

.work__header > p:last-child {
  max-width: 34rem;
  color: #56616a;
  font-size: 1rem;
  line-height: 1.75;
}

.work__desktop {
  display: grid;
  grid-template-columns: minmax(21rem, 0.72fr) minmax(0, 1.28fr);
  gap: clamp(3rem, 7vw, 7rem);
}

.chapter {
  min-height: 62vh;
  display: grid;
  grid-template-columns: 2.2rem 1fr;
  gap: 1rem;
  align-content: center;
  border-top: 1px solid #cfd5d2;
  color: #87908c;
  transition: color 240ms ease;
}

.chapter:last-child { border-bottom: 1px solid #cfd5d2; }
.chapter--active { color: var(--ink); }
.chapter__number { padding-top: 0.42rem; font-size: 0.72rem; font-variant-numeric: tabular-nums; }

.chapter h3 {
  max-width: 13ch;
  margin-bottom: 1.15rem;
  font-family: 'Outfit', var(--font-display);
  font-size: clamp(2rem, 3.25vw, 3.2rem);
  line-height: 1;
  letter-spacing: -0.045em;
}

.chapter p { max-width: 32rem; color: #606b74; line-height: 1.72; }
.chapter ul { display: flex; flex-wrap: wrap; gap: 0.55rem 1.1rem; margin: 1.4rem 0; padding: 0; list-style: none; }
.chapter li { color: #3f4b45; font-size: 0.78rem; }
.chapter li::before { content: '—'; margin-right: 0.42rem; color: #00a966; }
.chapter a { color: #006f45; font-size: 0.82rem; font-weight: 700; text-underline-offset: 0.25rem; }

.work__stage {
  position: sticky;
  top: 7.25rem;
  align-self: start;
  min-width: 0;
}

:deep(.project-preview) {
  overflow: hidden;
  border: 1px solid #cfd6d2;
  border-radius: 1.1rem 1.1rem 3.5rem 1.1rem;
  background: #101412;
  box-shadow: 0 28px 80px rgba(18, 31, 24, 0.16);
}

:deep(.project-preview__image) {
  position: relative;
  display: block;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  color: #fff;
}

:deep(.project-preview__image img) {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  transition: transform 700ms cubic-bezier(0.22, 1, 0.36, 1);
}

:deep(.project-preview__image:hover img) { transform: scale(1.025); }
:deep(.project-preview__image::after) {
  content: '';
  position: absolute;
  inset: 45% 0 0;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.66));
}

:deep(.project-preview__open) {
  position: absolute;
  right: 1rem;
  bottom: 1rem;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.7rem 0.85rem;
  border: 1px solid rgba(255, 255, 255, 0.4);
  border-radius: 999px;
  background: rgba(7, 10, 9, 0.72);
  color: #fff;
  font-size: 0.76rem;
  font-weight: 700;
  backdrop-filter: blur(10px);
}

:deep(.project-preview__open svg) { width: 0.9rem; fill: none; stroke: currentColor; stroke-width: 1.8; }
:deep(.project-preview__caption) { display: flex; justify-content: space-between; gap: 2rem; padding: 1.25rem 1.5rem 1.45rem; color: #fff; }
:deep(.project-preview__caption strong) { display: block; font: 650 1rem/1.25 'Outfit', var(--font-display); }
:deep(.project-preview__caption span) { color: rgba(255, 255, 255, 0.62); font-size: 0.76rem; }

.stage-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  padding: 1.15rem 0.25rem 0;
}

.stage-controls > div:first-child { display: flex; gap: 0.8rem; align-items: baseline; }
.stage-controls strong { font-size: 0.82rem; }
.stage-controls span { color: #6f7873; font-size: 0.72rem; font-variant-numeric: tabular-nums; }
.stage-controls > div:last-child,
.mobile-case__controls { display: flex; align-items: center; gap: 0.45rem; }

.stage-controls button,
.mobile-case__controls button {
  width: 2.65rem;
  height: 2.65rem;
  display: grid;
  place-items: center;
  border: 1px solid #c8cfcb;
  border-radius: 50%;
  background: #fff;
  color: var(--ink);
  cursor: pointer;
}

.stage-controls button:hover,
.mobile-case__controls button:hover { border-color: #111; }
.stage-controls button:focus-visible,
.mobile-case__controls button:focus-visible { outline: 2px solid #008b56; outline-offset: 2px; }
.stage-controls svg,
.mobile-case__controls svg { width: 1rem; fill: none; stroke: currentColor; stroke-width: 1.8; }

.project-slide-enter-active,
.project-slide-leave-active { transition: opacity 320ms ease, transform 480ms cubic-bezier(0.22, 1, 0.36, 1); }
.project-slide-enter-from { opacity: 0; transform: translateX(54px) rotate(0.6deg); }
.project-slide-leave-to { opacity: 0; transform: translateX(-24px); }

.work__mobile { display: none; }

@media (max-width: 900px) {
  .work__header { grid-template-columns: 1fr; }
  .work__desktop { display: none; }
  .work__mobile { display: grid; gap: 4rem; }
  .mobile-case { min-width: 0; }
  .mobile-case > header { margin-bottom: 1.4rem; }
  .mobile-case > header > span { color: #008351; font-size: 0.72rem; }
  .mobile-case h3 {
    margin: 0.7rem 0 0.8rem;
    font-family: 'Outfit', var(--font-display);
    font-size: clamp(2rem, 8vw, 3rem);
    line-height: 1;
    letter-spacing: -0.045em;
  }
  .mobile-case header p { max-width: 37rem; color: #5f6963; line-height: 1.7; }
  .mobile-case__footer { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding-top: 1rem; }
  .mobile-case__footer > a { color: #006f45; font-size: 0.82rem; font-weight: 700; text-underline-offset: 0.25rem; }
  .mobile-case__controls span { margin-right: 0.3rem; color: #6f7873; font-size: 0.72rem; }
}

@media (max-width: 560px) {
  .work { padding: 4.5rem 0; }
  .work__header { margin-bottom: 3.5rem; }
  :deep(.project-preview) { border-radius: 0.85rem 0.85rem 2.25rem 0.85rem; }
  :deep(.project-preview__caption) { padding: 1rem 1.1rem 1.15rem; }
  :deep(.project-preview__open) { right: 0.7rem; bottom: 0.7rem; }
  .mobile-case__controls button { width: 2.35rem; height: 2.35rem; }
}

@media (prefers-reduced-motion: reduce) {
  .chapter,
  .project-slide-enter-active,
  .project-slide-leave-active,
  :deep(.project-preview__image img) { transition: none; }
}
</style>
