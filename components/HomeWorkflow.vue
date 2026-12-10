<template>
  <section class="workflow">
    <div class="container">
      <header class="workflow__header">
        <h2>From panorama to published tour.</h2>
        <p>Three practical steps. The sequence stays simple whether you publish one room or an entire property.</p>
      </header>

      <div class="workflow__steps">
        <article v-for="step in steps" :key="step.number" class="workflow__step">
          <div class="workflow__visual">
            <NuxtImg
              :src="step.image"
              :alt="step.alt"
              :width="step.width"
              :height="step.height"
              format="webp"
              loading="lazy"
            />
          </div>
          <div class="workflow__copy">
            <span class="workflow__number">{{ step.number }}</span>
            <div>
              <h3>{{ step.title }}</h3>
              <p>{{ step.description }}</p>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const steps = [
  {
    number: '01',
    title: 'Capture',
    description: 'Use a 360° camera, a supported video, or the Viewora mobile app.',
    image: '/images/home/hardware-setup.png',
    alt: '360-degree camera and Viewora capture equipment',
    width: 322,
    height: 276,
  },
  {
    number: '02',
    title: 'Connect',
    description: 'Link rooms visually, add hotspots, and set the route visitors should follow.',
    image: '/images/home/white-label-editor.png',
    alt: 'Viewora visual tour editor connecting rooms',
    width: 519,
    height: 277,
  },
  {
    number: '03',
    title: 'Publish',
    description: 'Share one link, embed the tour on your site, or send it directly on WhatsApp.',
    image: '/images/home/tiny-planet-vr.png',
    alt: 'Published Viewora virtual tour',
    width: 480,
    height: 270,
  },
]
</script>

<style scoped>
.workflow {
  padding: clamp(5rem, 9vw, 8rem) 0;
  background: var(--paper);
  border-bottom: 1px solid var(--border);
}

.workflow__header {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(18rem, 0.9fr);
  gap: 4rem;
  align-items: end;
  padding-bottom: 2.25rem;
  border-bottom: 1px solid var(--ink);
}

.workflow__header h2 {
  max-width: 14ch;
  font-family: 'Outfit', var(--font-display);
  font-size: clamp(2.25rem, 5vw, 4rem);
  letter-spacing: -0.045em;
  line-height: 0.98;
}

.workflow__header p {
  max-width: 34rem;
  color: #535b64;
  font-size: 1rem;
  line-height: 1.7;
}

.workflow__steps {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.workflow__step {
  padding: 2rem clamp(1rem, 2.4vw, 2rem) 0;
  border-right: 1px solid var(--border);
}

.workflow__step:first-child { padding-left: 0; }
.workflow__step:last-child { padding-right: 0; border-right: 0; }

.workflow__visual {
  height: 205px;
  display: grid;
  place-items: center;
  margin-bottom: 1.75rem;
  background: #f6f7f6;
  overflow: hidden;
}

.workflow__visual img {
  display: block;
  width: 84%;
  height: 84%;
  object-fit: contain;
}

.workflow__copy {
  display: grid;
  grid-template-columns: 2.5rem minmax(0, 1fr);
  gap: 1rem;
  align-items: start;
}

.workflow__number {
  padding-top: 0.2rem;
  color: #008a55;
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.08em;
}

.workflow__copy h3 {
  margin-bottom: 0.45rem;
  font-family: 'Outfit', var(--font-display);
  font-size: 1.25rem;
}

.workflow__copy p { color: #5f6872; font-size: 0.92rem; line-height: 1.65; }

@media (max-width: 800px) {
  .workflow__header { grid-template-columns: 1fr; gap: 1.25rem; }
  .workflow__steps { grid-template-columns: 1fr; }
  .workflow__step,
  .workflow__step:first-child,
  .workflow__step:last-child {
    display: grid;
    grid-template-columns: minmax(12rem, 0.8fr) minmax(0, 1fr);
    gap: 1.5rem;
    align-items: center;
    padding: 1.5rem 0;
    border-right: 0;
    border-bottom: 1px solid var(--border);
  }
  .workflow__step:last-child { border-bottom: 0; }
  .workflow__visual { height: 170px; margin: 0; }
}

@media (max-width: 560px) {
  .workflow__step,
  .workflow__step:first-child,
  .workflow__step:last-child { grid-template-columns: 1fr; }
  .workflow__visual { height: 175px; }
}
</style>
