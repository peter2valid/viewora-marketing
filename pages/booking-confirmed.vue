<template>
  <main class="confirmation-page">
    <section class="confirmation-card" aria-labelledby="confirmation-title">
      <div class="confirmation-mark" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none">
          <path d="m7.25 12.25 3.1 3.1 6.4-7.1" />
        </svg>
      </div>

      <p class="confirmation-kicker">You’re all set</p>
      <h1 id="confirmation-title">We’ll see you soon.</h1>
      <p class="confirmation-copy">
        Your consultation details are on their way to your inbox. You can return to Viewora or explore a live tour while you wait.
      </p>

      <div class="confirmation-actions">
        <NuxtLink to="/" class="confirmation-primary">Back to Viewora</NuxtLink>
        <NuxtLink to="/demo" class="confirmation-secondary">Explore live tours</NuxtLink>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Consultation booked — Viewora',
  description: 'Your Viewora consultation request has been received.',
  robots: 'noindex, nofollow',
})

useHead({
  link: [{ rel: 'canonical', href: 'https://viewora.software/booking-confirmed' }],
})
</script>

<style scoped>
.confirmation-page {
  min-height: calc(100svh - 5rem);
  display: grid;
  place-items: center;
  padding: clamp(3rem, 8vw, 7rem) 1.25rem;
  background: var(--paper);
}

.confirmation-card {
  width: min(100%, 650px);
  text-align: center;
}

.confirmation-mark {
  width: 3.5rem;
  height: 3.5rem;
  display: grid;
  place-items: center;
  margin: 0 auto 1.5rem;
  border-radius: 999px;
  background: var(--ink);
  color: var(--paper);
}

.confirmation-mark svg {
  width: 1.6rem;
  height: 1.6rem;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.confirmation-kicker {
  margin: 0 0 1rem;
  color: var(--slate);
  font-size: 0.85rem;
  font-weight: 650;
}

h1 {
  margin: 0;
  font-family: 'Outfit', var(--font-sans);
  font-size: clamp(3rem, 9vw, 5.75rem);
  font-weight: 700;
  line-height: 0.96;
  letter-spacing: -0.06em;
}

.confirmation-copy {
  max-width: 540px;
  margin: 1.5rem auto 0;
  color: var(--slate);
  font-size: clamp(1rem, 2vw, 1.15rem);
  line-height: 1.65;
}

.confirmation-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;
  margin-top: 2rem;
}

.confirmation-actions a {
  min-height: 52px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0 1.4rem;
  border: 1px solid var(--ink);
  border-radius: 0.65rem;
  font-size: 0.95rem;
  font-weight: 650;
  text-decoration: none;
  transition: transform 150ms ease, background 150ms ease, color 150ms ease;
}

.confirmation-actions a:hover { transform: translateY(-1px); }
.confirmation-actions a:focus-visible { outline: 3px solid var(--accent); outline-offset: 3px; }
.confirmation-primary { background: var(--ink); color: var(--paper); }
.confirmation-secondary { background: transparent; color: var(--ink); }
.confirmation-secondary:hover { background: var(--ink); color: var(--paper); }

@media (max-width: 520px) {
  .confirmation-actions { display: grid; }
  .confirmation-actions a { width: 100%; }
}

@media (prefers-reduced-motion: reduce) {
  .confirmation-actions a { transition: none; }
}
</style>
