<template>
  <section class="industries">
    <div class="container">
      <header class="industries__header">
        <h2>Built around the way spaces are sold.</h2>
        <p>Viewora helps people understand layout, atmosphere, and detail before they decide to visit.</p>
      </header>

      <div class="industries__grid">
        <NuxtLink v-for="item in industries" :key="item.title" :to="item.to" class="industry">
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
            <h3>{{ item.title }}</h3>
            <p>{{ item.description }}</p>
            <span>Explore {{ item.linkLabel }}</span>
          </div>
        </NuxtLink>
      </div>

      <nav class="industries__more" aria-label="More Viewora industries">
        <span>Also used by</span>
        <NuxtLink to="/school-virtual-tours-kenya">schools</NuxtLink>
        <NuxtLink to="/hospital-virtual-tours-kenya">healthcare teams</NuxtLink>
        <NuxtLink to="/gym-virtual-tours-kenya">fitness centres</NuxtLink>
        <NuxtLink to="/tourism-virtual-tours-kenya">tourism operators</NuxtLink>
      </nav>
    </div>
  </section>
</template>

<script setup lang="ts">
const industries = [
  {
    title: 'Real estate',
    description: 'Let buyers explore the full layout before a viewing and arrive better informed.',
    linkLabel: 'property tours',
    to: '/real-estate-virtual-tours-kenya',
    image: '/images/home/plain land.png',
    alt: 'Property tour displayed across devices',
    width: 600,
    height: 340,
  },
  {
    title: 'Hospitality and short stays',
    description: 'Show guests the rooms, shared spaces, and atmosphere behind the booking.',
    linkLabel: 'hospitality tours',
    to: '/hotel-virtual-tours-kenya',
    image: '/images/home/dollhouse-commercial.png',
    alt: 'Hospitality property in a 3D dollhouse view',
    width: 492,
    height: 277,
  },
  {
    title: 'Architecture and development',
    description: 'Present model units and multi-room projects with context that floor plans cannot provide.',
    linkLabel: 'development tours',
    to: '/virtual-tours-kenya',
    image: '/images/home/floorplan-hotspots.png',
    alt: 'Architectural floor plan with virtual tour hotspots',
    width: 437,
    height: 277,
  },
  {
    title: 'Automotive showrooms',
    description: 'Give buyers a closer look at interiors, exterior details, and the showroom experience.',
    linkLabel: 'showroom tours',
    to: '/car-dealership-virtual-tours-kenya',
    image: '/images/home/car dealership.png',
    alt: 'Car showroom virtual tour on desktop and mobile',
    width: 600,
    height: 340,
  },
]
</script>

<style scoped>
.industries {
  padding: clamp(5rem, 9vw, 8rem) 0;
  background: #f5f7f6;
}

.industries__header {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(18rem, 0.85fr);
  gap: 4rem;
  align-items: end;
  margin-bottom: 3rem;
}

.industries__header h2 {
  max-width: 14ch;
  font-family: 'Outfit', var(--font-display);
  font-size: clamp(2.35rem, 5vw, 4.2rem);
  line-height: 0.98;
  letter-spacing: -0.05em;
}

.industries__header p { max-width: 34rem; color: #59626c; font-size: 1rem; line-height: 1.7; }

.industries__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  border-top: 1px solid var(--ink);
}

.industry {
  display: grid;
  grid-template-columns: minmax(9.5rem, 0.72fr) minmax(0, 1fr);
  gap: clamp(1.25rem, 3vw, 2rem);
  align-items: center;
  min-height: 285px;
  padding: 2rem;
  border-right: 1px solid var(--border-sharp);
  border-bottom: 1px solid var(--border-sharp);
  color: var(--ink);
  text-decoration: none;
  transition: background-color 160ms ease;
}

.industry:nth-child(2n) { border-right: 0; }
.industry:hover { background: var(--paper); opacity: 1; }
.industry:focus-visible { outline: 3px solid var(--accent); outline-offset: -3px; }

.industry__image {
  aspect-ratio: 1 / 1;
  display: grid;
  place-items: center;
  background: var(--paper);
  overflow: hidden;
}

.industry__image img { display: block; width: 88%; height: 88%; object-fit: contain; }
.industry__copy h3 { margin-bottom: 0.65rem; font-family: 'Outfit', var(--font-display); font-size: 1.35rem; }
.industry__copy p { margin-bottom: 1.25rem; color: #626b75; font-size: 0.91rem; line-height: 1.65; }
.industry__copy span { color: #007f4f; font-size: 0.82rem; font-weight: 750; }
.industry__copy span::after { content: '  →'; }

.industries__more {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem 1.5rem;
  align-items: center;
  padding-top: 2rem;
  color: #59626c;
  font-size: 0.9rem;
}

.industries__more span { color: var(--ink); font-weight: 700; }
.industries__more a { text-decoration: underline; text-decoration-color: #b7bdb9; text-underline-offset: 0.25rem; }

@media (max-width: 880px) {
  .industries__header { grid-template-columns: 1fr; gap: 1.25rem; }
  .industries__grid { grid-template-columns: 1fr; }
  .industry { border-right: 0; }
}

@media (max-width: 560px) {
  .industry { grid-template-columns: 1fr; padding: 1.25rem 0; }
  .industry__image { aspect-ratio: 16 / 9; }
}
</style>
