<template>
  <section class="capabilities">
    <div class="container capabilities__layout">
      <div class="capabilities__intro">
        <h2>A professional tour on every screen.</h2>
        <p>Visitors get a smooth, branded experience. Your team gets the controls needed to publish, share, and capture enquiries.</p>
        <div class="capabilities__art">
          <NuxtImg
            src="/images/home/cross-platform-hero.png"
            width="800"
            height="376"
            format="webp"
            loading="lazy"
            alt="Viewora virtual tour on laptop, tablet, and phone"
          />
        </div>
      </div>

      <div class="capabilities__list">
        <article v-for="item in capabilities" :key="item.title" class="capabilities__item">
          <span class="capabilities__mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <circle cx="12" cy="12" r="8" />
              <path d="M8.5 12.5 11 15l4.8-6" />
            </svg>
          </span>
          <div>
            <h3>{{ item.title }}</h3>
            <p>{{ item.description }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const capabilities = [
  { title: 'Guided navigation', description: 'Hotspots lead visitors naturally from one room to the next.' },
  { title: 'Mobile and gyroscope', description: 'Tours respond smoothly on phones, tablets, and desktop screens.' },
  { title: 'Your own branding', description: 'Use your logo and visual identity across every published tour.' },
  { title: 'Enquiries inside the tour', description: 'Collect buyer, guest, and customer interest while they explore.' },
  { title: 'One public link', description: 'Share through WhatsApp, email, listings, social media, or an embed.' },
  { title: 'High-resolution imagery', description: 'Preserve the detail in rooms, finishes, vehicles, and facilities.' },
]
</script>

<style scoped>
.capabilities {
  padding: clamp(5rem, 9vw, 8rem) 0;
  background: var(--paper);
  border-top: 1px solid var(--border);
}

.capabilities__layout {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(20rem, 0.95fr);
  gap: clamp(3rem, 8vw, 7rem);
  align-items: start;
}

.capabilities__intro h2 {
  max-width: 12ch;
  margin-bottom: 1.25rem;
  font-family: 'Outfit', var(--font-display);
  font-size: clamp(2.4rem, 5vw, 4.4rem);
  line-height: 0.98;
  letter-spacing: -0.05em;
}

.capabilities__intro > p {
  max-width: 36rem;
  color: #59626c;
  font-size: 1rem;
  line-height: 1.75;
}

.capabilities__art {
  margin-top: 3rem;
  padding: 2.25rem 1.5rem 1rem;
  background: #eefaf4;
  border-bottom: 3px solid var(--accent);
  overflow: hidden;
}

.capabilities__art img { display: block; width: 100%; height: auto; }

.capabilities__list { border-top: 1px solid var(--ink); }

.capabilities__item {
  display: grid;
  grid-template-columns: 2.25rem minmax(0, 1fr);
  gap: 1rem;
  padding: 1.55rem 0;
  border-bottom: 1px solid var(--border);
}

.capabilities__mark {
  width: 2rem;
  height: 2rem;
  display: grid;
  place-items: center;
  color: #008a55;
}

.capabilities__mark svg { width: 100%; height: 100%; }
.capabilities__item h3 { margin-bottom: 0.3rem; font-family: 'Outfit', var(--font-display); font-size: 1.05rem; }
.capabilities__item p { color: #646d76; font-size: 0.9rem; line-height: 1.55; }

@media (max-width: 820px) {
  .capabilities__layout { grid-template-columns: 1fr; gap: 3rem; }
  .capabilities__intro h2 { max-width: 14ch; }
  .capabilities__art { max-width: 42rem; }
}
</style>
