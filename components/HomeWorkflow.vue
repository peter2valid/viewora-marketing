<template>
  <section ref="sectionRef" class="workflow" aria-labelledby="workflow-title">
    <div class="container">
      <header class="workflow__header">
        <h2 id="workflow-title">From capture to a tour people can explore.</h2>
        <p>Three steps, one simple workflow. Use your own 360° content or let Viewora photograph the space for you.</p>
      </header>

      <div class="workflow__stage">
        <div class="workflow__steps" role="tablist" aria-label="How Viewora works">
          <button
            v-for="(step, index) in steps"
            :id="`workflow-tab-${index}`"
            :key="step.title"
            type="button"
            role="tab"
            class="workflow__step"
            :class="{ 'workflow__step--active': activeIndex === index }"
            :aria-selected="activeIndex === index"
            :aria-controls="`workflow-panel-${index}`"
            @click="selectStep(index, true)"
            @pointerdown="beginHold"
            @pointerup="endHold"
            @pointercancel="endHold"
            @pointerleave="endHold"
          >
            <span class="workflow__number">{{ index + 1 }}</span>
            <span>
              <strong>{{ step.title }}</strong>
              <small>{{ step.short }}</small>
            </span>
            <span
              v-if="activeIndex === index && inView && !interactionPaused"
              class="workflow__progress"
              aria-hidden="true"
            />
          </button>
        </div>

        <div
          :id="`workflow-panel-${activeIndex}`"
          class="workflow__panel"
          role="tabpanel"
          :aria-labelledby="`workflow-tab-${activeIndex}`"
        >
          <Transition :name="motionDirection > 0 ? 'workflow-media-next' : 'workflow-media-prev'" mode="out-in">
            <div :key="activeStep.title" class="workflow__content">
              <div class="workflow__visual">
                <NuxtImg
                  :src="activeStep.image"
                  :alt="activeStep.alt"
                  :width="activeStep.width"
                  :height="activeStep.height"
                  format="webp"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div class="workflow__panel-copy" aria-live="polite">
                <p>{{ activeStep.description }}</p>
                <NuxtLink :to="activeStep.to">{{ activeStep.link }}</NuxtLink>
              </div>
            </div>
          </Transition>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

const activeIndex = ref(0)
const motionDirection = ref(1)
const sectionRef = ref<HTMLElement | null>(null)
const inView = ref(false)
const reducedMotion = ref(false)
const interactionPaused = ref(false)
const rotationDuration = 2000
const resumeDelay = 3000
let holding = false
let rotationTimer: ReturnType<typeof setTimeout> | undefined
let resumeTimer: ReturnType<typeof setTimeout> | undefined
let sectionObserver: IntersectionObserver | undefined

const steps = [
  {
    title: 'Capture',
    short: 'Camera, phone, or our team',
    description: 'Upload panoramas from a 360° camera, use supported video, or have Viewora capture the property on site.',
    link: 'Explore professional capture',
    to: '/360-photography-service-kenya',
    image: '/images/home/mobile-tours.png',
    alt: 'Viewora mobile virtual tour shown across three phones',
    width: 447,
    height: 277,
  },
  {
    title: 'Guide',
    short: 'Connect rooms and add context',
    description: 'Link each viewpoint, place navigation hotspots, and add the details visitors need while they explore.',
    link: 'See how the platform works',
    to: '/product',
    image: '/images/home/white-label-editor.png',
    alt: 'Viewora visual editor for linking scenes and adding hotspots',
    width: 519,
    height: 277,
  },
  {
    title: 'Share',
    short: 'One link, every screen',
    description: 'Publish once, then share the tour on your website, property listing, WhatsApp, email, or social channels.',
    link: 'View plans and pricing',
    to: '/pricing',
    image: '/images/home/cross-platform-hero.png',
    alt: 'A Viewora virtual tour displayed on a laptop, tablet, and phone',
    width: 800,
    height: 376,
  },
]

const activeStep = computed(() => steps[activeIndex.value])

function clearRotation() {
  if (rotationTimer) clearTimeout(rotationTimer)
  rotationTimer = undefined
}

function clearResume() {
  if (resumeTimer) clearTimeout(resumeTimer)
  resumeTimer = undefined
}

function scheduleRotation() {
  clearRotation()
  if (!inView.value || reducedMotion.value || interactionPaused.value) return
  rotationTimer = setTimeout(() => {
    selectStep((activeIndex.value + 1) % steps.length)
    scheduleRotation()
  }, rotationDuration)
}

function selectStep(index: number, fromUser = false) {
  if (fromUser) pauseForInteraction()

  if (index === activeIndex.value) {
    return
  }

  motionDirection.value = index === 0 && activeIndex.value === steps.length - 1
    ? 1
    : index > activeIndex.value ? 1 : -1
  activeIndex.value = index
}

function beginHold() {
  holding = true
  interactionPaused.value = true
  clearRotation()
  clearResume()
}

function endHold() {
  if (!holding) return
  holding = false
  pauseForInteraction()
}

function pauseForInteraction() {
  interactionPaused.value = true
  clearRotation()
  clearResume()
  resumeTimer = setTimeout(() => {
    interactionPaused.value = false
    scheduleRotation()
  }, resumeDelay)
}

onMounted(() => {
  reducedMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (!('IntersectionObserver' in window)) {
    inView.value = true
    scheduleRotation()
    return
  }

  sectionObserver = new IntersectionObserver(([entry]) => {
    inView.value = !!entry?.isIntersecting
    if (inView.value) scheduleRotation()
    else clearRotation()
  }, { threshold: 0.35 })

  if (sectionRef.value) sectionObserver.observe(sectionRef.value)
})

onBeforeUnmount(() => {
  clearRotation()
  clearResume()
  sectionObserver?.disconnect()
})
</script>

<style scoped>
.workflow {
  padding: clamp(4.5rem, 8vw, 7rem) 0;
  background: var(--paper);
  border-bottom: 1px solid var(--border);
}

.workflow__header {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(18rem, 0.85fr);
  gap: clamp(2rem, 7vw, 6rem);
  align-items: end;
  margin-bottom: clamp(2.5rem, 5vw, 4rem);
}

.workflow__header h2 {
  max-width: 15ch;
  font-family: 'Outfit', var(--font-display);
  font-size: clamp(2.35rem, 5vw, 4.35rem);
  font-weight: 700;
  line-height: 0.98;
  letter-spacing: -0.05em;
}

.workflow__header p {
  max-width: 34rem;
  color: #59636d;
  font-size: 1rem;
  line-height: 1.7;
}

.workflow__stage {
  display: grid;
  grid-template-columns: minmax(16rem, 0.72fr) minmax(0, 1.28fr);
  min-height: 430px;
  border-top: 1px solid var(--ink);
  border-bottom: 1px solid var(--border);
}

.workflow__steps {
  border-right: 1px solid var(--border);
}

.workflow__step {
  position: relative;
  width: 100%;
  display: grid;
  grid-template-columns: 2rem minmax(0, 1fr);
  gap: 1rem;
  align-items: start;
  padding: 1.65rem 1.5rem 1.65rem 0;
  border: 0;
  border-bottom: 1px solid var(--border);
  background: transparent;
  color: #707880;
  text-align: left;
  cursor: pointer;
  transition: color 180ms ease, padding-left 180ms ease;
  overflow: hidden;
}

.workflow__step:last-child { border-bottom: 0; }
.workflow__step:hover { color: var(--ink); }
.workflow__step:focus-visible { outline: 2px solid var(--ink); outline-offset: -2px; }
.workflow__step--active { padding-left: 0.65rem; color: var(--ink); }

.workflow__number {
  width: 1.75rem;
  height: 1.75rem;
  display: grid;
  place-items: center;
  border: 1px solid #cfd5d2;
  border-radius: 50%;
  font-size: 0.74rem;
  font-weight: 700;
}

.workflow__step--active .workflow__number {
  border-color: var(--accent);
  background: var(--accent);
}

.workflow__progress {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 2px;
  overflow: hidden;
  background: rgba(0, 185, 111, 0.13);
}

.workflow__progress::after {
  content: '';
  display: block;
  width: 100%;
  height: 100%;
  background: #00a866;
  transform-origin: left;
  animation: workflow-progress 2s linear both;
}

.workflow__step strong,
.workflow__step small { display: block; }
.workflow__step strong {
  margin-bottom: 0.2rem;
  font-family: 'Outfit', var(--font-display);
  font-size: 1.08rem;
}
.workflow__step small { font-size: 0.82rem; line-height: 1.45; }

.workflow__panel {
  min-width: 0;
  overflow: hidden;
}

.workflow__content {
  min-height: 100%;
  display: grid;
  grid-template-rows: minmax(0, 1fr) auto;
}

.workflow__visual {
  min-height: 320px;
  display: grid;
  place-items: center;
  padding: clamp(2rem, 5vw, 4.25rem);
  overflow: hidden;
  background: #eef7f2;
}

.workflow__visual img {
  display: block;
  width: 100%;
  max-width: 650px;
  height: min(280px, 100%);
  object-fit: contain;
}

.workflow__panel-copy {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  padding: 1.4rem 1.75rem;
  border-top: 1px solid var(--border);
}

.workflow__panel-copy p {
  max-width: 37rem;
  color: #525d66;
  font-size: 0.91rem;
  line-height: 1.6;
}

.workflow__panel-copy a {
  flex-shrink: 0;
  font-size: 0.84rem;
  font-weight: 700;
  text-decoration: underline;
  text-decoration-color: #aab2ae;
  text-underline-offset: 0.25rem;
}

.workflow-media-next-enter-active,
.workflow-media-next-leave-active,
.workflow-media-prev-enter-active,
.workflow-media-prev-leave-active {
  transition: opacity 240ms ease, transform 440ms cubic-bezier(0.16, 1, 0.3, 1);
}
.workflow-media-next-enter-from { opacity: 0; transform: translateX(3rem); }
.workflow-media-next-leave-to { opacity: 0; transform: translateX(-1.5rem); }
.workflow-media-prev-enter-from { opacity: 0; transform: translateX(-3rem); }
.workflow-media-prev-leave-to { opacity: 0; transform: translateX(1.5rem); }

@keyframes workflow-progress {
  from { transform: scaleX(0); }
  to { transform: scaleX(1); }
}

@media (max-width: 780px) {
  .workflow__header { grid-template-columns: 1fr; gap: 1.25rem; }
  .workflow__stage { grid-template-columns: 1fr; min-height: 0; }
  .workflow__steps {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    border-right: 0;
    border-bottom: 1px solid var(--border);
  }
  .workflow__step {
    display: flex;
    gap: 0.55rem;
    padding: 1rem 0.75rem;
    border-right: 1px solid var(--border);
    border-bottom: 0;
  }
  .workflow__step:last-child { border-right: 0; }
  .workflow__step--active { padding-left: 0.75rem; }
  .workflow__step small { display: none; }
  .workflow__visual { min-height: 265px; padding: 2rem; }
  .workflow__panel-copy { align-items: flex-start; flex-direction: column; gap: 0.85rem; }
}

@media (max-width: 480px) {
  .workflow__header h2 { font-size: clamp(2.2rem, 11vw, 3.1rem); }
  .workflow__step { justify-content: center; }
  .workflow__step strong { font-size: 0.9rem; }
  .workflow__number { width: 1.5rem; height: 1.5rem; }
  .workflow__visual { min-height: 230px; padding: 1.5rem; }
}

@media (prefers-reduced-motion: reduce) {
  .workflow__step,
  .workflow-media-next-enter-active,
  .workflow-media-next-leave-active,
  .workflow-media-prev-enter-active,
  .workflow-media-prev-leave-active { transition: none; }
  .workflow__progress::after { animation: none; transform: scaleX(1); }
}
</style>
