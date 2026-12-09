<template>
  <main class="demo-page">
    <section class="demo-shell container">
      <div class="demo-copy">
        <p class="demo-kicker">30-minute walkthrough</p>
        <h1>See how Viewora fits your space.</h1>
        <p class="demo-lead">
          Bring your use case. We’ll show you the right workflow, answer your questions, and leave you with a clear next step.
        </p>

        <CalBookingButton source="request_demo_page" class="demo-book">Choose a time</CalBookingButton>

        <dl class="demo-facts">
          <div><dt>Length</dt><dd>30 minutes</dd></div>
          <div><dt>Format</dt><dd>Virtual or on-site</dd></div>
          <div><dt>Commitment</dt><dd>None</dd></div>
        </dl>

        <nav class="demo-links" aria-label="Other ways to explore Viewora">
          <NuxtLink to="/demo">Explore live tours</NuxtLink>
          <a href="https://app.viewora.software/quote?src=request-demo">Get a capture quote</a>
        </nav>
      </div>

      <aside class="demo-note" aria-label="What we will cover">
        <p>We’ll cover</p>
        <ul>
          <li>The best setup for your type of space</li>
          <li>Whether to build it yourself or use our capture team</li>
          <li>The right Viewora plan for what you need</li>
        </ul>
        <span>Built in Kenya. Available worldwide.</span>
      </aside>
    </section>
  </main>
</template>

<script setup lang="ts">
const route = useRoute()
const { $posthog } = useNuxtApp() as any

onMounted(() => {
  $posthog?.capture('demo_booking_page_view', { page: route.path })
})

useSeoMeta({
  title: 'Book a Demo — Viewora 360° Virtual Tours',
  description: 'Book a 30-minute Viewora walkthrough and see how interactive 360° tours can work for your property or business.',
})

useHead({ link: [{ rel: 'canonical', href: 'https://viewora.software/request-demo' }] })
</script>

<style scoped>
.demo-page {
  min-height: calc(100svh - 5rem);
  display: grid;
  align-items: center;
  padding: clamp(3.5rem, 8vw, 7rem) 0;
  background: var(--paper);
}

.demo-shell {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(280px, 0.8fr);
  gap: clamp(3rem, 8vw, 7rem);
  align-items: center;
}

.demo-copy { max-width: 690px; }
.demo-kicker { margin: 0 0 1.25rem; color: var(--slate); font-size: 0.95rem; font-weight: 600; }

h1 {
  max-width: 680px;
  margin: 0;
  font-family: 'Outfit', var(--font-sans);
  font-size: clamp(3rem, 7vw, 6.25rem);
  font-weight: 700;
  line-height: 0.94;
  letter-spacing: -0.065em;
}

.demo-lead { max-width: 610px; margin: 1.75rem 0 2rem; color: var(--slate); font-size: clamp(1.05rem, 2vw, 1.25rem); line-height: 1.65; }

.demo-book {
  min-height: 56px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0 1.75rem;
  border-radius: 0.65rem;
  background: var(--ink);
  color: var(--paper);
  font-size: 1rem;
  font-weight: 650;
  text-decoration: none;
  transition: background 150ms ease, transform 150ms ease;
}

.demo-book:hover { background: #242424; transform: translateY(-1px); }
.demo-book:active { transform: translateY(0); }
.demo-book:focus-visible { outline: 3px solid var(--accent); outline-offset: 3px; }

.demo-facts { display: flex; flex-wrap: wrap; gap: 1.5rem 2.25rem; margin: 2rem 0 0; }
.demo-facts div { display: grid; gap: 0.15rem; }
.demo-facts dt { color: var(--slate); font-size: 0.75rem; }
.demo-facts dd { margin: 0; color: var(--ink); font-size: 0.95rem; font-weight: 600; }

.demo-links { display: flex; flex-wrap: wrap; gap: 1.25rem; margin-top: 2.5rem; padding-top: 1.25rem; border-top: 1px solid var(--border); }
.demo-links a { color: var(--slate); font-size: 0.9rem; font-weight: 600; text-underline-offset: 0.2em; }
.demo-links a:hover { color: var(--ink); }
.demo-links a:focus-visible { outline: 2px solid var(--ink); outline-offset: 3px; }

.demo-note { padding: clamp(1.5rem, 4vw, 2.25rem); border-radius: 1rem; background: var(--ink); color: var(--paper); }
.demo-note > p { margin: 0 0 1.25rem; color: var(--accent); font-size: 0.9rem; font-weight: 600; }
.demo-note ul { margin: 0; padding: 0; list-style: none; }
.demo-note li { padding: 1rem 0; border-top: 1px solid var(--border-dark); font-size: 1rem; line-height: 1.45; }
.demo-note span { display: block; margin-top: 1.5rem; color: var(--slate-light); font-size: 0.8rem; }

@media (max-width: 800px) {
  .demo-page { align-items: start; padding: 3rem 0 4rem; }
  .demo-shell { grid-template-columns: 1fr; gap: 3rem; }
  h1 { font-size: clamp(2.8rem, 15vw, 4.5rem); line-height: 0.98; }
  .demo-book { width: 100%; }
  .demo-facts { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.75rem; }
}

@media (max-width: 420px) {
  .demo-facts { grid-template-columns: 1fr 1fr; }
}

@media (prefers-reduced-motion: reduce) {
  .demo-book { transition: none; }
}
</style>
