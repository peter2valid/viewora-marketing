<template>
  <div class="home-page">
    <!-- Hero Section -->
    <section class="hero section-bg">
      <div class="container grid-2 home-hero-grid">
        <div class="home-hero-copy">
          <h1 class="hero-title">
            Let people explore the space before they arrive.
          </h1>
          <p class="hero-subtitle">
            Create a guided 360° walkthrough, publish it in minutes, and share it anywhere. Use your own panoramas or book professional capture in Kenya.
          </p>
          <div class="hero-actions">
            <NuxtLink to="https://app.viewora.software/register" class="btn btn-primary btn-lg">Start free</NuxtLink>
            <CalBookingButton source="home_hero" class="btn btn-outline btn-lg">Book a walkthrough</CalBookingButton>
          </div>
          <p class="hero-proof">Free forever <span aria-hidden="true">/</span> No card <span aria-hidden="true">/</span> Publish in five minutes</p>
          <p class="hero-capture-link">
            Need us to photograph your space?
            <a href="https://app.viewora.software/quote?src=site-home">Get a capture quote</a>
          </p>
        </div>
        <div class="home-hero-demo">
          <!-- Live embedded tour — aspect-ratio keeps it well-proportioned at any screen width instead of a fixed pixel height -->
          <div class="tour-frame--hero home-tour-frame" :class="{ 'home-tour-frame--active': tourStarted }">
            <div v-show="!tourStarted" class="home-tour-cover">
              <NuxtImg
                class="home-tour-poster"
                src="/images/tours/onyx-apartmentshouse-and-homes.jpg"
                width="1200"
                height="600"
                format="webp"
                preload
                alt="Onyx Apartments 360-degree virtual tour preview"
              />
              <button type="button" :disabled="!tourReady" @click="startTour">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 7 8 5-8 5V7Z" /></svg>
                {{ tourReady ? 'Explore the live tour' : 'Loading the live tour' }}
              </button>
            </div>
            <iframe
              v-if="demoSrc"
              :key="demoKey"
              ref="demoIframe"
              :src="demoSrc"
              class="home-tour-embed"
              :class="{ 'home-tour-embed--active': tourStarted }"
              allowfullscreen
              allow="fullscreen; clipboard-write; gyroscope; accelerometer; magnetometer; xr-spatial-tracking; screen-wake-lock"
              title="Live Viewora Tour — Onyx Apartments"
              @load="handleTourLoad"
            ></iframe>
          </div>
        </div>
      </div>
    </section>

    <!-- Client proof -->
    <ClientMarquee />

    <HomeWorkflow />

    <!-- Industry Use Cases (FeaturesSection) -->
    <FeaturesSection />

    <!-- Final CTA -->
    <section class="home-cta">
      <div class="container home-cta__inner">
        <div>
          <h2>Start with one space.</h2>
          <p>Create a tour yourself, or ask Viewora to capture and publish it for you.</p>
        </div>
        <div class="home-cta__actions">
          <NuxtLink to="https://app.viewora.software/register" class="btn btn-dark btn-lg">Start free</NuxtLink>
          <a href="https://app.viewora.software/quote?src=site-home-bottom">Get a capture quote</a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, onActivated, onBeforeUnmount, onMounted } from 'vue'
useSeoMeta({
  title: '360° Virtual Tour Software & Photography Kenya | Viewora',
  description: 'Create and share interactive 360° virtual tours with Viewora, or book professional capture in Kenya for property, hotels, schools, hospitals, and showrooms.',
  ogTitle: 'Viewora — 360° Virtual Tours and Professional Capture',
  ogDescription: 'Build a guided virtual tour yourself or have Viewora capture and publish your space in Kenya.',
  ogUrl: 'https://viewora.software',
  ogImage: 'https://viewora.software/og-image.jpg',
  ogImageAlt: 'Viewora — Immersive 360° Virtual Tour Experience',
  twitterCard: 'summary_large_image',
  twitterImage: '/og-image.jpg',
  twitterImageAlt: 'Viewora — Immersive 360° Virtual Tour Experience',
  twitterTitle: 'Viewora | 360° Virtual Tours and Photography',
  twitterDescription: 'Create a guided 360° tour yourself or book professional capture in Kenya.',
})

// Lets the embedded tour go full screen / VR on iPhone (see app.viewora.software/embed.js)
useHead({ script: [{ src: "https://app.viewora.software/embed.js", async: true }] })
useHead({
  bodyAttrs: { class: 'no-css-grid' },
  link: [{ rel: 'canonical', href: 'https://viewora.software' }],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        '@id': 'https://viewora.software/#website',
        name: 'Viewora',
        url: 'https://viewora.software',
        publisher: { '@id': 'https://viewora.software/#organization' },
      })
    },
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        '@id': 'https://viewora.software/#organization',
        name: 'Viewora',
        url: 'https://viewora.software',
        logo: 'https://viewora.software/logo.png',
        foundingDate: '2024',
        foundingLocation: {
          '@type': 'Place',
          address: { '@type': 'PostalAddress', addressLocality: 'Nairobi', addressCountry: 'KE' }
        },
        description: 'Viewora is a 360° virtual tour and photo gallery platform founded in Nairobi, Kenya, serving real estate, hospitality, automotive, education, healthcare, fitness, and tourism businesses worldwide.',
        areaServed: { '@type': 'Place', name: 'Worldwide' },
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: '+254-117-537-025',
          contactType: 'customer support',
          url: 'https://viewora.software/contact',
          availableLanguage: 'English'
        },
        sameAs: [
          'https://twitter.com/viewora',
          'https://www.facebook.com/viewora',
          'https://www.linkedin.com/company/viewora',
          'https://www.instagram.com/viewora',
          'https://clutch.co/profile/viewora'
        ]
      })
    },
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        '@id': 'https://viewora.software/#software',
        name: 'Viewora',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web, iOS, Android',
        url: 'https://viewora.software',
        offers: buildPricingOffers(),
        description: 'Create and share professional 360° virtual tours and photo galleries for real estate, hotels, Airbnb, schools, gyms, car dealerships, photographers, and tourism businesses worldwide.'
      })
    },
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': 'https://viewora.software/#capture-service',
        name: 'Professional 360° virtual tour photography in Kenya',
        serviceType: '360° virtual tour photography and publishing',
        url: 'https://viewora.software/360-photography-service-kenya',
        provider: { '@id': 'https://viewora.software/#organization' },
        areaServed: { '@type': 'Country', name: 'Kenya' }
      })
    },
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        '@id': 'https://viewora.software/#webpage',
        url: 'https://viewora.software',
        name: '360° Virtual Tour Software and Photography Kenya',
        isPartOf: { '@id': 'https://viewora.software/#website' },
        about: [
          { '@id': 'https://viewora.software/#software' },
          { '@id': 'https://viewora.software/#capture-service' }
        ]
      })
    }
  ]
})

const demoIframe = ref<HTMLIFrameElement | null>(null)
const demoSrc = ref('')
const demoKey = ref(0)
const tourReady = ref(false)
const tourStarted = ref(false)
let tourTimer: ReturnType<typeof setTimeout> | undefined
let readyTimer: ReturnType<typeof setTimeout> | undefined

function queueTour() {
  if (tourTimer) clearTimeout(tourTimer)
  if (readyTimer) clearTimeout(readyTimer)
  tourReady.value = false
  tourStarted.value = false
  demoSrc.value = ''
  demoKey.value += 1
  tourTimer = setTimeout(() => {
    demoSrc.value = 'https://app.viewora.software/embed/onyx-apartmentshouse-and-homes'
  }, 350)
}

function handleTourLoad() {
  if (readyTimer) clearTimeout(readyTimer)
  readyTimer = setTimeout(() => {
    tourReady.value = true
  }, 1200)
}

function startTour() {
  if (tourReady.value) tourStarted.value = true
}

onMounted(queueTour)
onActivated(() => {
  if (!demoSrc.value) queueTour()
})
onBeforeUnmount(() => {
  if (tourTimer) clearTimeout(tourTimer)
  if (readyTimer) clearTimeout(readyTimer)
  demoSrc.value = ''
})
</script>

<style scoped>
.home-page { overflow-x: clip; background: var(--paper); }

.home-hero-grid {
  grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr);
  align-items: center;
  gap: clamp(3rem, 7vw, 6rem);
}

.home-hero-copy,
.home-hero-demo { min-width: 0; }
.home-hero-copy { padding: 1rem 0; }

.home-page :deep(.hero-title) {
  max-width: 10.5ch;
  margin-bottom: 1.5rem;
  font-family: 'Outfit', var(--font-display);
  font-size: clamp(3.25rem, 6vw, 5.65rem);
  font-weight: 700;
  line-height: 0.94;
  letter-spacing: -0.055em;
  animation: none;
}

.home-page :deep(.hero-subtitle) {
  max-width: 35rem;
  margin-bottom: 2rem;
  color: #535d67;
  font-size: clamp(1rem, 1.5vw, 1.12rem);
  line-height: 1.72;
  animation: none;
}

.home-page :deep(.hero-actions) { animation: none; }

.home-hero-demo {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.home-hero-demo::before {
  content: '';
  position: absolute;
  inset: 8% -5% -8% 12%;
  background: #e8fbf2;
  border-radius: 48% 52% 42% 58% / 44% 48% 52% 56%;
}

.home-tour-frame {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border: 1px solid #d8dedb;
  border-radius: 1rem 1rem 2.75rem 1rem;
  background: #eef1ef;
  box-shadow: 0 24px 70px rgba(18, 35, 27, 0.15);
}

.home-tour-cover,
.home-tour-poster,
.home-tour-embed {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 0;
}

.home-tour-cover { z-index: 10; pointer-events: auto; }

.home-tour-frame :deep([data-viewora-shell]) {
  position: absolute !important;
  inset: 0 !important;
  z-index: 1 !important;
  pointer-events: none !important;
}

.home-tour-frame--active :deep([data-viewora-shell]) {
  pointer-events: auto !important;
}

.home-tour-poster {
  display: block;
  object-fit: cover;
  filter: saturate(0.86) brightness(0.88);
}

.home-tour-embed { background: #e8eeeb; pointer-events: none; }
.home-tour-embed--active { pointer-events: auto; }

.home-tour-cover button {
  position: absolute;
  left: 50%;
  bottom: 1.25rem;
  z-index: 3;
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.72rem 1rem;
  border: 1px solid rgba(255, 255, 255, 0.4);
  border-radius: 999px;
  background: rgba(8, 14, 11, 0.82);
  color: #fff;
  font: 650 0.78rem/1 var(--font-sans);
  backdrop-filter: blur(8px);
  transform: translateX(-50%);
  cursor: pointer;
}

.home-tour-cover button:disabled { color: rgba(255, 255, 255, 0.7); cursor: wait; }
.home-tour-cover button:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }
.home-tour-cover button svg { width: 1rem; fill: currentColor; }

.hero-proof {
  margin-top: 1rem;
  color: #737d87;
  font-size: 0.82rem;
  letter-spacing: -0.01em;
}

.hero-proof span { margin: 0 0.35rem; color: #b2b8b5; }

.hero-capture-link {
  margin-top: 0.75rem;
  color: #737d87;
  font-size: 0.9rem;
}

.hero-capture-link a {
  color: var(--ink);
  font-weight: 600;
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 0.2em;
}

.hero-capture-link a:focus-visible {
  outline: 2px solid var(--ink);
  outline-offset: 3px;
  border-radius: 0.15rem;
}

.home-cta {
  padding: clamp(4rem, 8vw, 6.5rem) 0;
  background: #e8fbf2;
  border-top: 1px solid #cbe9da;
}

.home-cta__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 3rem;
}

.home-cta h2 {
  max-width: 15ch;
  margin-bottom: 0.8rem;
  font-family: 'Outfit', var(--font-display);
  font-size: clamp(2.3rem, 5vw, 4.25rem);
  line-height: 0.98;
  letter-spacing: -0.05em;
}

.home-cta p { max-width: 38rem; color: #4f5d56; font-size: 1rem; line-height: 1.7; }
.home-cta .btn { flex-shrink: 0; min-width: 150px; }

.home-cta__actions {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  flex-shrink: 0;
}

.home-cta__actions > a:not(.btn) {
  font-size: 0.88rem;
  font-weight: 700;
  text-decoration: underline;
  text-underline-offset: 0.25rem;
}

@media (max-width: 900px) {
  .home-hero-grid { grid-template-columns: minmax(0, 1fr); gap: 3.5rem; }
  .home-page :deep(.hero-title) { max-width: 12ch; }
  .home-hero-demo { max-width: 48rem; }
}

@media (max-width: 640px) {
  .home-page :deep(.hero-title) { font-size: clamp(2.8rem, 14vw, 4rem); }
  .home-hero-demo::before { inset: 8% -1rem -6% 8%; }
  .home-tour-frame {
    height: min(64svh, 520px);
    min-height: 420px;
    border-radius: 0.9rem 0.9rem 2rem 0.9rem;
  }
  .home-cta__inner { align-items: stretch; flex-direction: column; gap: 2rem; }
  .home-cta__actions { align-items: stretch; flex-direction: column; }
  .home-cta .btn { width: 100%; }
  .home-cta__actions > a:not(.btn) { text-align: center; }
}
</style>
