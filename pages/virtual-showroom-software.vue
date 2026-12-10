<template>
  <main class="showroom-page">
    <section class="showroom-hero">
      <div class="container showroom-hero__grid">
        <div>
          <p class="showroom-kicker">Virtual showroom software</p>
          <h1>Let buyers explore the showroom before they arrive.</h1>
          <p class="showroom-hero__lede">
            Publish an interactive 360° showroom, add individual vehicle experiences and share one browser link across your website, listings and sales messages.
          </p>
          <div class="showroom-actions">
            <a href="https://app.viewora.software/register?src=showroom-hero" class="showroom-btn showroom-btn--dark" @click="track('showroom_start_free', 'hero')">Create a showroom tour</a>
            <a href="https://app.viewora.software/quote?src=showroom-hero&industry=automotive" class="showroom-btn showroom-btn--quiet" @click="track('showroom_quote', 'hero')">Have Viewora shoot it</a>
          </div>
          <p class="showroom-hero__note">Start free with {{ freePlan.max_active_properties }} active tours. No credit card required.</p>
        </div>

        <SoftwareLiveTourDemo
          title="Akira Showroom"
          caption="A live automotive showroom published with Viewora"
          src="https://app.viewora.software/embed/akira-showroom"
        />
      </div>
    </section>

    <section class="showroom-strip">
      <div class="container">
        <span>Showroom walkthrough</span>
        <span>Vehicle interior + exterior</span>
        <span>Website embed</span>
        <span>Shareable link</span>
        <span>Enquiry capture</span>
      </div>
    </section>

    <section class="showroom-section showroom-story" aria-labelledby="showroom-story-title">
      <div class="container showroom-story__grid">
        <div class="showroom-story__copy">
          <p class="showroom-kicker">Two levels of detail</p>
          <h2 id="showroom-story-title">Show the place. Then show the product.</h2>
          <p>
            A virtual showroom gives buyers context: the dealership, the display area and the stock around them. A vehicle tour answers the next question by letting them inspect the exterior and move inside the cabin.
          </p>
          <p>
            Keep both experiences under the same sales journey so a buyer can understand the vehicle without losing the dealership behind it.
          </p>
        </div>

        <button type="button" class="vehicle-preview" aria-label="Open the Audi vehicle tour" @click="openCarTour">
          <NuxtImg src="/images/tours/audi.jpg" alt="White Audi SUV presented in an interactive Viewora vehicle tour" width="1200" height="630" format="webp" loading="lazy" />
          <span class="vehicle-preview__body">
            <span>
              <small>Live vehicle tour</small>
              <strong>Audi at Akira</strong>
            </span>
            <span class="vehicle-preview__action">Explore the car <NavSpatialIcon name="arrow-right" :size="18" /></span>
          </span>
        </button>
      </div>
    </section>

    <section class="showroom-section showroom-outcomes" aria-labelledby="showroom-outcomes-title">
      <div class="container">
        <div class="showroom-head">
          <h2 id="showroom-outcomes-title">Built around the questions buyers ask.</h2>
          <p>A useful automotive tour is not a novelty. It should make the next sales conversation more specific.</p>
        </div>
        <dl>
          <div>
            <dt>What does the dealership feel like?</dt>
            <dd>Let someone walk through the showroom, see the available space and recognise the business before visiting.</dd>
          </div>
          <div>
            <dt>What condition is the vehicle in?</dt>
            <dd>Present the real exterior and cabin instead of relying only on selected flat photographs.</dd>
          </div>
          <div>
            <dt>Can I view it on my phone?</dt>
            <dd>Viewora tours open in a modern mobile browser and support touch and gyroscope controls on compatible devices.</dd>
          </div>
          <div>
            <dt>How do I ask about this car?</dt>
            <dd>Add contact details and, on supported plans, a lead form or WhatsApp call to action close to the experience.</dd>
          </div>
        </dl>
      </div>
    </section>

    <section class="showroom-section showroom-process" aria-labelledby="showroom-process-title">
      <div class="container showroom-process__grid">
        <div>
          <p class="showroom-kicker">Launch without a rebuild</p>
          <h2 id="showroom-process-title">Add the showroom to the sales channels you already use.</h2>
        </div>
        <ol>
          <li><span>1</span><div><strong>Capture</strong><p>Photograph the showroom and vehicles in 360°, or book Viewora Capture to handle the shoot.</p></div></li>
          <li><span>2</span><div><strong>Publish</strong><p>Connect showroom scenes, add vehicle details and publish a browser-based experience.</p></div></li>
          <li><span>3</span><div><strong>Distribute</strong><p>Embed it on your site and share the public link through listings, QR codes, email and WhatsApp.</p></div></li>
        </ol>
      </div>
    </section>

    <section class="showroom-section showroom-choice" aria-labelledby="showroom-choice-title">
      <div class="container showroom-choice__grid">
        <div>
          <h2 id="showroom-choice-title">Build it yourself or hand us the keys.</h2>
          <p>Use the same publishing platform either way. The difference is who captures and assembles the tour.</p>
        </div>
        <div class="showroom-choice__options">
          <article>
            <h3>Use the software</h3>
            <p>Best when your team already has a compatible 360° camera and wants to manage new stock internally.</p>
            <a href="https://app.viewora.software/register?src=showroom-choice" @click="track('showroom_start_free', 'choice')">Start free <NavSpatialIcon name="arrow-right" :size="17" /></a>
          </article>
          <article>
            <h3>Book Viewora Capture</h3>
            <p>Best when you want the dealership, vehicles and final publishing handled as one project.</p>
            <a href="https://app.viewora.software/quote?src=showroom-choice&industry=automotive" @click="track('showroom_quote', 'choice')">Get a shoot quote <NavSpatialIcon name="arrow-right" :size="17" /></a>
          </article>
        </div>
      </div>
    </section>

    <SeoFAQ heading="Virtual showroom software questions" :faqs="faqs" />

    <section class="showroom-close" aria-labelledby="showroom-close-title">
      <div class="container showroom-close__inner">
        <div>
          <h2 id="showroom-close-title">Put the showroom in every buyer’s pocket.</h2>
          <p>Create a live experience or get a capture quote for your dealership.</p>
        </div>
        <div class="showroom-actions">
          <a href="https://app.viewora.software/register?src=showroom-bottom" class="showroom-btn showroom-btn--green" @click="track('showroom_start_free', 'bottom')">Create a showroom tour</a>
          <a href="https://app.viewora.software/quote?src=showroom-bottom&industry=automotive" class="showroom-btn showroom-btn--on-dark" @click="track('showroom_quote', 'bottom')">Get a quote</a>
        </div>
      </div>
    </section>

    <TourModal v-if="carTourOpen" title="Audi at Akira" src="https://app.viewora.software/embed/audi" @close="carTourOpen = false" />
  </main>
</template>

<script setup lang="ts">
const { $posthog } = useNuxtApp() as any
const carTourOpen = ref(false)
const freePlan = FALLBACK_PLANS.find(p => p.slug === 'free')!

function track(action: string, placement: string) {
  $posthog?.capture(action, { page: '/virtual-showroom-software', placement })
}
function openCarTour() {
  track('showroom_live_tour_opened', 'vehicle_preview')
  carTourOpen.value = true
}

const faqs = [
  { q: 'What is virtual showroom software?', a: 'Virtual showroom software turns 360° photographs into an interactive browser experience. A visitor can look around a dealership, move between scenes, inspect vehicles and open information without installing an app.' },
  { q: 'Can I show both the showroom and individual cars?', a: 'Yes. You can publish a multi-scene showroom walkthrough and separate vehicle experiences, then link or embed them where they fit your sales journey.' },
  { q: 'Does a buyer need a VR headset?', a: 'No. Viewora works in a normal browser on phones and computers. Compatible mobile devices can also use gyroscope controls, and supported viewers include a stereo mode for compatible headsets.' },
  { q: 'Can the showroom tour be embedded on a dealership website?', a: 'Yes. Supported plans provide website embeds. You can also share the public link through listings, email, WhatsApp or a QR code in the physical showroom.' },
  { q: 'Can Viewora photograph our dealership and vehicles?', a: 'Yes. Viewora Capture can plan the route, photograph the showroom and vehicles, assemble the tours and publish them. Request a quote with the location and approximate number of vehicles or areas.' },
]

useSeoMeta({
  title: 'Virtual Showroom Software for Cars & Dealerships',
  description: 'Create a 360° virtual showroom for your dealership and interactive vehicle tours buyers can explore on any device. Start free or book Viewora Capture.',
  ogTitle: 'Virtual Showroom Software | Viewora',
  ogDescription: 'Show the dealership, then let buyers inspect individual vehicles in an interactive browser experience.',
  ogImage: 'https://viewora.software/images/tours/akira-showroom.jpg',
  ogUrl: 'https://viewora.software/virtual-showroom-software',
  twitterCard: 'summary_large_image',
})

useBreadcrumb('Virtual Showroom Software', '/virtual-showroom-software')
useHead({
  link: [
    { rel: 'canonical', href: 'https://viewora.software/virtual-showroom-software' },
    { rel: 'preconnect', href: 'https://app.viewora.software' },
  ],
  script: [{
    type: 'application/ld+json',
    children: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'Viewora Virtual Showroom Software',
      applicationCategory: 'BusinessApplication',
      applicationSubCategory: 'Virtual Showroom Software',
      operatingSystem: 'Web',
      url: 'https://viewora.software/virtual-showroom-software',
      description: 'Browser-based software for publishing interactive 360° automotive showrooms and vehicle tours.',
      screenshot: 'https://viewora.software/images/tours/akira-showroom.jpg',
      offers: buildPricingOffers(),
      provider: { '@type': 'Organization', name: 'Viewora', url: 'https://viewora.software' },
    }),
  }],
})
</script>

<style scoped>
.showroom-page { background: #fff; color: #111311; }
.showroom-page :deep(.container) { max-width: 1240px; }
.showroom-kicker { margin: 0 0 1rem; color: #087347; font-size: 0.82rem; font-weight: 650; }
.showroom-hero { padding: clamp(4.5rem, 8vw, 8rem) 0 5rem; }
.showroom-hero__grid { display: grid; grid-template-columns: minmax(0, 0.92fr) minmax(520px, 1.08fr); align-items: center; gap: clamp(3rem, 6vw, 6rem); }
.showroom-hero h1 { max-width: 11.8ch; margin: 0 0 1.5rem; font-family: 'Outfit', var(--font-sans); font-size: clamp(3.1rem, 5vw, 4.65rem); line-height: 0.98; letter-spacing: -0.058em; }
.showroom-hero__lede { max-width: 600px; margin: 0 0 2rem; color: #5d655f; font-size: clamp(1.05rem, 1.5vw, 1.22rem); line-height: 1.65; }
.showroom-actions { display: flex; flex-wrap: wrap; gap: 0.75rem; }
.showroom-btn { display: inline-flex; align-items: center; justify-content: center; min-height: 50px; padding: 0 1.25rem; border: 1px solid transparent; border-radius: 12px; font-size: 0.94rem; font-weight: 650; }
.showroom-btn:hover { opacity: 1; }
.showroom-btn:focus-visible, .vehicle-preview:focus-visible, .showroom-choice__options a:focus-visible { outline: 3px solid rgba(0, 220, 130, 0.38); outline-offset: 3px; }
.showroom-btn--dark { background: #111311; color: #fff; }
.showroom-btn--quiet { border-color: #d8dad7; background: #fff; color: #111311; }
.showroom-btn--green { background: var(--accent); color: #07150e; }
.showroom-btn--on-dark { border-color: #3d433f; color: #fff; }
.showroom-hero__note { margin: 1rem 0 0; color: #737a75; font-size: 0.78rem; }
.showroom-strip { border-top: 1px solid #e2e4e1; border-bottom: 1px solid #e2e4e1; }
.showroom-strip .container { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0.5rem 1.2rem; padding-top: 1.25rem; padding-bottom: 1.25rem; }
.showroom-strip span { color: #5e6660; font-size: 0.78rem; }
.showroom-section { padding: clamp(5rem, 9vw, 8rem) 0; }
.showroom-section h2, .showroom-close h2 { margin: 0; font-family: 'Outfit', var(--font-sans); font-size: clamp(2.35rem, 4.4vw, 4.25rem); line-height: 1; letter-spacing: -0.052em; }
.showroom-story__grid { display: grid; grid-template-columns: 0.8fr 1.2fr; align-items: center; gap: clamp(3rem, 8vw, 8rem); }
.showroom-story__copy h2 { max-width: 10ch; margin-bottom: 1.5rem; }
.showroom-story__copy > p:not(.showroom-kicker) { max-width: 560px; margin: 0 0 1rem; color: #626a64; line-height: 1.7; }
.vehicle-preview { overflow: hidden; width: 100%; padding: 0; border: 1px solid #d8dad7; border-radius: 22px; background: #fff; color: #111311; text-align: left; cursor: pointer; box-shadow: 0 28px 70px -45px rgba(16, 16, 16, 0.45); }
.vehicle-preview img { display: block; width: 100%; aspect-ratio: 16 / 9; object-fit: cover; transition: transform 240ms ease; }
.vehicle-preview:hover img { transform: scale(1.02); }
.vehicle-preview__body { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: 1rem 1.1rem; }
.vehicle-preview__body > span:first-child { display: flex; flex-direction: column; gap: 0.15rem; }
.vehicle-preview small { color: #6b726d; }
.vehicle-preview strong { font-size: 1rem; }
.vehicle-preview__action { display: inline-flex; align-items: center; gap: 0.5rem; font-size: 0.82rem; font-weight: 650; }
.showroom-outcomes { background: #f6f7f5; }
.showroom-head { display: grid; grid-template-columns: 1fr 0.7fr; align-items: end; gap: 3rem; margin-bottom: 3.5rem; }
.showroom-head > p { margin: 0; color: #626a64; line-height: 1.7; }
.showroom-outcomes dl { display: grid; grid-template-columns: repeat(2, 1fr); margin: 0; border-top: 1px solid #cfd2ce; }
.showroom-outcomes dl > div { padding: 1.5rem 0; border-bottom: 1px solid #cfd2ce; }
.showroom-outcomes dl > div:nth-child(odd) { padding-right: 2rem; }
.showroom-outcomes dl > div:nth-child(even) { padding-left: 2rem; border-left: 1px solid #cfd2ce; }
.showroom-outcomes dt { margin-bottom: 0.45rem; font-weight: 700; }
.showroom-outcomes dd { margin: 0; color: #626a64; line-height: 1.65; }
.showroom-process__grid { display: grid; grid-template-columns: 0.8fr 1.2fr; gap: clamp(3rem, 8vw, 8rem); }
.showroom-process h2 { max-width: 11ch; }
.showroom-process ol { margin: 0; padding: 0; border-top: 1px solid #d8dad7; list-style: none; }
.showroom-process li { display: grid; grid-template-columns: auto 1fr; gap: 1rem; padding: 1.35rem 0; border-bottom: 1px solid #d8dad7; }
.showroom-process li > span { display: grid; place-items: center; width: 30px; height: 30px; border-radius: 50%; background: #111311; color: #fff; font-size: 0.78rem; }
.showroom-process strong { display: block; margin-bottom: 0.3rem; }
.showroom-process li p { margin: 0; color: #626a64; line-height: 1.6; }
.showroom-choice { padding-top: 0; }
.showroom-choice__grid { display: grid; grid-template-columns: 0.75fr 1.25fr; gap: clamp(3rem, 8vw, 8rem); }
.showroom-choice__grid > div:first-child p { margin: 1.2rem 0 0; color: #626a64; line-height: 1.7; }
.showroom-choice__options { border-top: 1px solid #d8dad7; }
.showroom-choice__options article { padding: 1.4rem 0; border-bottom: 1px solid #d8dad7; }
.showroom-choice__options h3 { margin: 0 0 0.45rem; }
.showroom-choice__options p { margin: 0 0 0.9rem; color: #626a64; line-height: 1.6; }
.showroom-choice__options a { display: inline-flex; align-items: center; gap: 0.45rem; font-weight: 650; text-decoration: underline; text-underline-offset: 4px; }
.showroom-close { padding: 5rem 0; background: #101310; color: #fff; }
.showroom-close__inner { display: flex; align-items: center; justify-content: space-between; gap: 2rem; }
.showroom-close h2 { max-width: 14ch; color: #fff; }
.showroom-close p { margin: 0.7rem 0 0; color: #a8b0aa; }

@media (max-width: 980px) {
  .showroom-hero__grid, .showroom-story__grid, .showroom-process__grid, .showroom-choice__grid { grid-template-columns: 1fr; }
  .showroom-hero h1 { max-width: 11ch; }
}
@media (max-width: 720px) {
  .showroom-hero { padding: 3.5rem 0 3rem; }
  .showroom-hero h1 { font-size: clamp(2.8rem, 14vw, 4rem); }
  .showroom-hero .showroom-btn { flex: 1 1 100%; }
  .showroom-head { grid-template-columns: 1fr; gap: 1.25rem; }
  .showroom-outcomes dl { grid-template-columns: 1fr; }
  .showroom-outcomes dl > div:nth-child(odd), .showroom-outcomes dl > div:nth-child(even) { padding: 1.3rem 0; border-left: 0; }
  .vehicle-preview__action { font-size: 0; }
  .showroom-close__inner { align-items: flex-start; flex-direction: column; }
  .showroom-close .showroom-actions { width: 100%; }
  .showroom-close .showroom-btn { flex: 1 1 100%; }
}
@media (prefers-reduced-motion: reduce) {
  .vehicle-preview img { transition: none; }
  .vehicle-preview:hover img { transform: none; }
}
</style>
