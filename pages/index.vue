<template>
  <div class="home-page">
    <GridWarp />
    <!-- Hero Section -->
    <section class="hero section-bg">
      <div class="container grid-2 home-hero-grid">
        <div class="home-hero-copy">
          <h1 class="hero-title">
            Let people explore the space before they arrive.
          </h1>
          <p class="hero-subtitle">
            Build a guided 360° walkthrough from your panoramas, publish it in minutes, and share it anywhere. No specialist software required.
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
          <div class="tour-frame--hero home-tour-frame">
            <!-- src injected after page load to protect LCP -->
            <iframe
              ref="demoIframe"
              style="width: 100%; height: 100%; border: none; display: block;"
              allowfullscreen
              allow="fullscreen; clipboard-write; gyroscope; accelerometer; magnetometer; xr-spatial-tracking; screen-wake-lock"
              title="Live Viewora Tour — Onyx Apartments"
            ></iframe>
          </div>
        </div>
      </div>
    </section>

    <!-- What do you want shot? Each tile opens the quote form at that industry -->
    <QuoteStarter />

    <!-- Client proof -->
    <ClientMarquee />

    <HomeWorkflow />

    <!-- Industry Use Cases (FeaturesSection) -->
    <FeaturesSection />

    <HomeCapabilities />

    <!-- Final CTA -->
    <section class="home-cta">
      <div class="container home-cta__inner">
        <div>
          <h2>Give every space a better first viewing.</h2>
          <p>Create your first interactive tour today. No card, no installation, and no technical setup.</p>
        </div>
        <NuxtLink to="https://app.viewora.software/register" class="btn btn-dark btn-lg">
          Start free
        </NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
useSeoMeta({
  title: '360° Virtual Tour Software — Free to Start',
  description: 'Create immersive 360° virtual tours and photo galleries for real estate, hotels, Airbnb, car dealerships, and tour photographers — worldwide.',
  ogTitle: 'Viewora — Immersive 360° Space Showcase Platform',
  ogDescription: 'Upload panoramas, connect rooms and publish stunning virtual tours in minutes. Free to start. No credit card required.',
  ogUrl: 'https://viewora.software',
  ogImage: 'https://viewora.software/og-image.jpg',
  ogImageAlt: 'Viewora — Immersive 360° Virtual Tour Experience',
  twitterCard: 'summary_large_image',
  twitterImage: '/og-image.jpg',
  twitterImageAlt: 'Viewora — Immersive 360° Virtual Tour Experience',
  twitterTitle: 'Viewora | 360° Virtual Tours Made Easy',
  twitterDescription: 'Upload, connect rooms and go live in 5 minutes. The fastest virtual tour platform for real estate & hospitality.',
})

// Lets the embedded tour go full screen / VR on iPhone (see app.viewora.software/embed.js)
useHead({ script: [{ src: "https://app.viewora.software/embed.js", async: true }] })
useHead({
  bodyAttrs: { class: 'no-css-grid' },
  link: [{ rel: 'canonical', href: 'https://viewora.software' }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'Viewora',
        url: 'https://viewora.software',
        potentialAction: {
          '@type': 'SearchAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: 'https://viewora.software/?q={search_term_string}',
          },
          'query-input': 'required name=search_term_string',
        },
      })
    },
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Organization',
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
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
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
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'Viewora',
        url: 'https://viewora.software',
        potentialAction: {
          '@type': 'SearchAction',
          target: 'https://viewora.software/blog?q={search_term_string}',
          'query-input': 'required name=search_term_string'
        }
      })
    }
  ]
})

const demoIframe = ref<HTMLIFrameElement | null>(null)

onMounted(() => {
  const load = () => {
    if (demoIframe.value) {
      demoIframe.value.src = 'https://app.viewora.software/embed/onyx-apartmentshouse-and-homes'
    }
  }
  if ('requestIdleCallback' in window) {
    requestIdleCallback(load, { timeout: 3000 })
  } else {
    setTimeout(load, 2000)
  }
})
</script>

<style scoped>
.home-page { background: var(--paper); }

.home-hero-grid {
  grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr);
  align-items: center;
  gap: clamp(3rem, 7vw, 6rem);
}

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
  overflow: hidden;
  border: 1px solid #d8dedb;
  border-radius: 1rem 1rem 2.75rem 1rem;
  background: #eef1ef;
  box-shadow: 0 24px 70px rgba(18, 35, 27, 0.15);
}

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

@media (max-width: 900px) {
  .home-hero-grid { grid-template-columns: 1fr; gap: 3.5rem; }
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
  .home-cta .btn { width: 100%; }
}
</style>
