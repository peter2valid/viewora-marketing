<template>
  <section class="work" aria-labelledby="work-title">
    <div class="container">
      <header class="work__header">
        <p>Real Viewora projects</p>
        <h2 id="work-title">A different kind of tour for every kind of space.</h2>
        <span>
          See how healthcare, automotive, property, and fitness teams use the
          same platform in completely different ways.
        </span>
      </header>

      <div class="work__list">
        <article
          v-for="(project, index) in projects"
          :key="project.title"
          :ref="(element) => setProjectRef(element, index)"
          class="project-row"
          :class="{
            'project-row--reverse': index % 2 === 1,
            'project-row--visible': visibleProjects.has(index),
          }"
        >
          <div class="project-copy">
            <p class="project-copy__context">{{ project.context }}</p>
            <h3>{{ project.heading }}</h3>
            <p class="project-copy__description">{{ project.description }}</p>

            <ul :aria-label="`${project.heading} capabilities`">
              <li v-for="capability in project.capabilities" :key="capability">
                <svg viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M4.5 10.5 8 14l7.5-8" />
                </svg>
                {{ capability }}
              </li>
            </ul>

            <NuxtLink :to="project.serviceTo" class="project-copy__link">
              Explore {{ project.serviceLabel }}
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </NuxtLink>
          </div>

          <button
            type="button"
            class="project-card"
            :aria-label="`Open the ${project.title} live experience`"
            @click="activeProject = project"
          >
            <span class="project-card__media">
              <img
                :src="project.image"
                :alt="project.alt"
                :width="project.width"
                :height="project.height"
                loading="lazy"
                decoding="async"
              />
              <span class="project-card__type">{{ project.type }}</span>
            </span>

            <span class="project-card__footer">
              <span class="project-card__meta">
                <strong>{{ project.title }}</strong>
                <span>{{ project.detail }}</span>
              </span>
              <span class="project-card__action">
                Open live
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
              </span>
            </span>
          </button>
        </article>
      </div>
    </div>
  </section>

  <TourModal
    v-if="activeProject"
    :title="activeProject.title"
    :src="activeProject.embedHref"
    @close="activeProject = null"
  />
</template>

<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import type { ComponentPublicInstance } from 'vue'

type Project = {
  context: string
  heading: string
  description: string
  capabilities: string[]
  serviceTo: string
  serviceLabel: string
  title: string
  detail: string
  type: string
  image: string
  alt: string
  width: number
  height: number
  embedHref: string
}

const projects: Project[] = [
  {
    context: 'Healthcare',
    heading: 'Guide a visit before anyone arrives.',
    description: 'Halcyon gives patients and families a clear first look at reception, treatment spaces, and the route between them.',
    capabilities: ['Guided visits', 'Information hotspots', 'Scene navigation'],
    serviceTo: '/hospital-virtual-tours-kenya',
    serviceLabel: 'healthcare tours',
    title: 'Halcyon Health Care Center',
    detail: 'Guided healthcare tour',
    type: '360° tour',
    image: '/images/home/showcase-halcyon.webp',
    alt: 'Halcyon Health Care Center reception inside its Viewora guided tour',
    width: 1365,
    height: 631,
    embedHref: 'https://app.viewora.software/embed/halcyon-health-care-center',
  },
  {
    context: 'Automotive',
    heading: 'Put the buyer in the driver’s seat.',
    description: 'A clean vehicle spin lets buyers inspect the exterior from every angle, then continue into the showroom experience.',
    capabilities: ['Exterior spin', 'Interior 360°', 'Vehicle detail gallery'],
    serviceTo: '/car-dealership-virtual-tours-kenya',
    serviceLabel: 'automotive tours',
    title: 'Audi',
    detail: 'Interactive vehicle spin',
    type: 'Vehicle spin',
    image: '/images/tours/audi.jpg',
    alt: 'Audi vehicle captured for an interactive Viewora spin',
    width: 1200,
    height: 630,
    embedHref: 'https://app.viewora.software/embed/audi',
  },
  {
    context: 'Property',
    heading: 'Make the layout clear before the viewing.',
    description: 'Onyx connects the street, entrance, staircases, and rooms so a buyer understands the whole property—not isolated photographs.',
    capabilities: ['Connected rooms', 'Scene thumbnails', 'Shareable walkthrough'],
    serviceTo: '/real-estate-virtual-tours-kenya',
    serviceLabel: 'property tours',
    title: 'Onyx Apartment',
    detail: 'Residential walkthrough',
    type: 'Property tour',
    image: '/images/home/showcase-onyx.webp',
    alt: 'Onyx Apartment exterior and scene navigation in its Viewora tour',
    width: 1365,
    height: 611,
    embedHref: 'https://app.viewora.software/embed/onyx-apartmentshouse-and-homes',
  },
  {
    context: 'Fitness',
    heading: 'Let every zone tell part of the story.',
    description: 'Zelha turns a busy gym into an easy journey through equipment zones, class areas, changing rooms, and supporting photos.',
    capabilities: ['Zone navigation', '360° plus photos', 'Mobile exploration'],
    serviceTo: '/gym-virtual-tours-kenya',
    serviceLabel: 'fitness tours',
    title: 'Zelha Spin & Fitness',
    detail: 'Multi-zone fitness tour',
    type: '360° + photos',
    image: '/images/home/showcase-zelha.webp',
    alt: 'Zelha gym equipment and scene strip inside its Viewora tour',
    width: 1365,
    height: 608,
    embedHref: 'https://app.viewora.software/embed/tour-18aca03c',
  },
]

const projectRefs = ref<HTMLElement[]>([])
const visibleProjects = ref(new Set<number>())
const activeProject = ref<Project | null>(null)
let observer: IntersectionObserver | undefined

function setProjectRef(element: Element | ComponentPublicInstance | null, index: number) {
  if (!element) return
  const node = '$el' in element ? element.$el : element
  if (node instanceof HTMLElement) projectRefs.value[index] = node
}

onMounted(() => {
  nextTick(() => {
    if (!('IntersectionObserver' in window)) {
      visibleProjects.value = new Set(projects.map((_, index) => index))
      return
    }

    observer = new IntersectionObserver((entries) => {
      const next = new Set(visibleProjects.value)

      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        const index = projectRefs.value.indexOf(entry.target as HTMLElement)
        if (index >= 0) {
          next.add(index)
          observer?.unobserve(entry.target)
        }
      })

      visibleProjects.value = next
    }, {
      rootMargin: '0px 0px -8%',
      threshold: 0.32,
    })

    projectRefs.value.forEach((project) => observer?.observe(project))
  })
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<style scoped>
.work {
  padding: clamp(5rem, 9vw, 8.5rem) 0;
  overflow: clip;
  background: #f2f5f3;
  border-top: 1px solid #dde3df;
}

.work__header {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(19rem, 0.85fr);
  gap: 1.25rem clamp(3rem, 8vw, 7rem);
  align-items: end;
  margin-bottom: clamp(5rem, 10vw, 9rem);
}

.work__header > p {
  grid-column: 1 / -1;
  margin-bottom: 0.25rem;
  color: #007747;
  font-size: 0.83rem;
  font-weight: 700;
}

.work__header h2 {
  max-width: 13ch;
  font-family: 'Outfit', var(--font-display);
  font-size: clamp(2.7rem, 5.2vw, 5rem);
  font-weight: 700;
  line-height: 0.95;
  letter-spacing: -0.058em;
}

.work__header > span {
  max-width: 34rem;
  color: #56625c;
  font-size: 1rem;
  line-height: 1.75;
}

.work__list { display: grid; gap: clamp(7rem, 13vw, 12rem); }

.project-row {
  --reveal-x: 9rem;
  display: grid;
  grid-template-columns: minmax(18rem, 0.72fr) minmax(0, 1.28fr);
  gap: clamp(3rem, 8vw, 7.5rem);
  align-items: center;
  min-width: 0;
}

.project-row--reverse {
  --reveal-x: -9rem;
  grid-template-columns: minmax(0, 1.28fr) minmax(18rem, 0.72fr);
}

.project-row--reverse .project-copy { grid-column: 2; grid-row: 1; }
.project-row--reverse .project-card { grid-column: 1; grid-row: 1; }

.project-copy { min-width: 0; }
.project-copy__context {
  margin-bottom: 1.15rem;
  color: #007747;
  font-size: 0.82rem;
  font-weight: 700;
}

.project-copy h3 {
  max-width: 11ch;
  margin-bottom: 1.35rem;
  font-family: 'Outfit', var(--font-display);
  font-size: clamp(2.15rem, 4vw, 3.85rem);
  line-height: 0.98;
  letter-spacing: -0.052em;
}

.project-copy__description {
  max-width: 34rem;
  color: #5d6862;
  font-size: 0.97rem;
  line-height: 1.75;
}

.project-copy ul {
  display: grid;
  gap: 0.65rem;
  margin: 1.65rem 0 2rem;
  padding: 0;
  list-style: none;
}

.project-copy li {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  color: #35423b;
  font-size: 0.83rem;
}

.project-copy li svg {
  width: 1rem;
  height: 1rem;
  fill: none;
  stroke: #00a964;
  stroke-width: 1.9;
}

.project-copy__link {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  color: #006f43;
  font-size: 0.84rem;
  font-weight: 750;
  text-decoration: none;
}

.project-copy__link svg {
  width: 1rem;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  transition: transform 180ms ease;
}

.project-copy__link:hover svg { transform: translateX(0.2rem); }
.project-copy__link:focus-visible { outline: 2px solid #008b54; outline-offset: 4px; border-radius: 0.2rem; }

.project-card {
  min-width: 0;
  display: block;
  width: 100%;
  padding: 0;
  overflow: hidden;
  border: 1px solid #cad3ce;
  border-radius: 1.25rem 1.25rem 5.5rem 1.25rem;
  background: #0d1511;
  color: #fff;
  font: inherit;
  text-align: left;
  box-shadow: 0 30px 85px rgba(21, 43, 31, 0.15);
  opacity: 0;
  transform: translate3d(var(--reveal-x), 2.25rem, 0);
  text-decoration: none;
  cursor: pointer;
  will-change: transform, opacity;
}

.project-row--reverse .project-card {
  border-radius: 5.5rem 1.25rem 1.25rem 1.25rem;
}

.project-row--visible .project-card {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

.project-card__media {
  position: relative;
  aspect-ratio: 16 / 8.2;
  overflow: hidden;
  background: #dfe5e1;
}

.project-card__media::after {
  content: '';
  position: absolute;
  inset: 50% 0 0;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.36));
  pointer-events: none;
}

.project-card__media img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  transition: transform 650ms cubic-bezier(0.22, 1, 0.36, 1);
}

.project-card__type {
  position: absolute;
  top: 1rem;
  left: 1rem;
  z-index: 1;
  padding: 0.55rem 0.7rem;
  border: 1px solid rgba(255, 255, 255, 0.45);
  border-radius: 999px;
  background: rgba(8, 13, 10, 0.68);
  color: #fff;
  font-size: 0.7rem;
  font-weight: 700;
  backdrop-filter: blur(10px);
}

.project-card__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  min-height: 5.35rem;
  padding: 1.15rem 1.35rem 1.25rem 1.55rem;
}

.project-card__meta { min-width: 0; }
.project-card__meta strong,
.project-card__meta > span { display: block; }
.project-card__meta strong {
  overflow: hidden;
  margin-bottom: 0.25rem;
  font: 650 1rem/1.2 'Outfit', var(--font-display);
  text-overflow: ellipsis;
  white-space: nowrap;
}
.project-card__meta > span { color: rgba(255, 255, 255, 0.58); font-size: 0.73rem; }

.project-card__action {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.68rem 0.78rem;
  border: 1px solid rgba(255, 255, 255, 0.28);
  border-radius: 999px;
  color: #fff;
  font-size: 0.74rem;
  font-weight: 700;
}

.project-card__action svg { width: 0.92rem; fill: none; stroke: currentColor; stroke-width: 1.8; }
.project-card:hover { color: #fff; }
.project-card:hover .project-card__media img { transform: scale(1.018); }
.project-card:focus-visible { outline: 3px solid #00c979; outline-offset: 5px; }

@media (prefers-reduced-motion: no-preference) {
  .project-card {
    transition:
      opacity 420ms ease,
      transform 880ms cubic-bezier(0.16, 1, 0.3, 1),
      box-shadow 300ms ease;
  }

  .project-row--visible .project-card:hover {
    transform: translate3d(0, -0.3rem, 0);
    box-shadow: 0 36px 95px rgba(21, 43, 31, 0.21);
  }
}

@media (max-width: 860px) {
  .work__header { grid-template-columns: 1fr; margin-bottom: 5rem; }
  .work__header > p { grid-column: 1; }
  .work__header > span { max-width: 38rem; }
  .work__list { gap: 6.5rem; }

  .project-row,
  .project-row--reverse {
    --reveal-x: 4.5rem;
    grid-template-columns: minmax(0, 1fr);
    gap: 2rem;
  }

  .project-row--reverse { --reveal-x: -4.5rem; }
  .project-row .project-copy,
  .project-row--reverse .project-copy { grid-column: 1; grid-row: 1; }
  .project-row .project-card,
  .project-row--reverse .project-card { grid-column: 1; grid-row: 2; }
  .project-copy h3 { max-width: 15ch; }
}

@media (max-width: 560px) {
  .work { padding: 4.5rem 0 5.5rem; }
  .work__header { margin-bottom: 4.5rem; }
  .work__list { gap: 5.5rem; }
  .project-row,
  .project-row--reverse { gap: 1.6rem; }
  .project-copy h3 { font-size: clamp(2.1rem, 10.5vw, 3rem); }
  .project-copy__description { font-size: 0.92rem; }

  .project-card,
  .project-row--reverse .project-card {
    border-radius: 0.9rem 0.9rem 3.2rem 0.9rem;
  }

  .project-row--reverse .project-card {
    border-radius: 3.2rem 0.9rem 0.9rem 0.9rem;
  }

  .project-card__media { aspect-ratio: 4 / 2.65; }
  .project-card__type { top: 0.7rem; left: 0.7rem; }
  .project-card__footer {
    min-height: 0;
    gap: 0.8rem;
    padding: 0.95rem 0.85rem 1.05rem 1rem;
  }
  .project-card__meta strong { max-width: 12rem; font-size: 0.9rem; }
  .project-card__meta > span { font-size: 0.68rem; }
  .project-card__action { padding: 0.58rem; }
  .project-card__action { font-size: 0; gap: 0; }
  .project-card__action svg { width: 1rem; }
}

@media (prefers-reduced-motion: reduce) {
  .project-card {
    opacity: 1;
    transform: none;
  }
  .project-copy__link svg,
  .project-card__media img { transition: none; }
}
</style>
