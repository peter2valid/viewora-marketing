<template>
  <div>
    <section class="section section-bg text-center">
      <div class="container">
        <h1 class="section-title">How Viewora Works</h1>
        <p class="section-subtitle" style="max-width: 600px; margin: 0 auto;">
          Transform your 360° panoramas into fully interactive virtual tours in four simple steps. No technical skills required.
          New to virtual tours? <NuxtLink to="/what-is-a-virtual-tour" style="color: var(--accent);">See what they are and how they work →</NuxtLink>
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <!-- Step 1 -->
        <div class="product-step grid-2 mb-12">
          <div class="product-text-col">
            <h2 class="mb-4" style="font-size: 2rem;">1. Upload 360° Panoramas</h2>
            <p class="text-muted text-lg">
              Take photos with any 360° camera (Insta360, Ricoh Theta, GoPro MAX) or even a smartphone panorama app. 
              Upload them directly to your Viewora dashboard. Our system automatically processes high-resolution files 
              to ensure fast loading times on any device.
            </p>
          </div>
          <div class="product-img-col">
            <div class="product-img-wrap">
              <NuxtImg src="/images/home/hardware-setup.png" width="322" height="276" format="webp" loading="lazy" alt="360° camera, phone, and laptop used to capture and upload panoramic tours" style="max-width: 100%; max-height: 250px; object-fit: contain; border-radius: 0.25rem; filter: drop-shadow(0 8px 16px rgba(0,0,0,0.08));" />
            </div>
          </div>
        </div>

        <!-- Step 2 -->
        <div class="product-step grid-2 mb-12">
          <div class="product-img-col">
            <div class="product-img-wrap">
              <NuxtImg src="/images/home/white-label-editor.png" width="519" height="277" format="webp" loading="lazy" alt="Viewora visual editor for connecting rooms in a 360° virtual tour" style="max-width: 100%; max-height: 250px; object-fit: contain; border-radius: 0.25rem; filter: drop-shadow(0 8px 16px rgba(0,0,0,0.08));" />
            </div>
          </div>
          <div class="product-text-col">
            <h2 class="mb-4" style="font-size: 2rem;">2. Create Room Connections</h2>
            <p class="text-muted text-lg">
              Use our visual editor to link your rooms together. Simply point and click to add navigation hotspots ("arrows" or "targets"). 
              When a viewer clicks a hotspot, they are seamlessly transported to the next room, creating a walking experience.
            </p>
          </div>
        </div>

        <!-- Step 3 -->
        <div class="product-step grid-2 mb-12">
          <div class="product-text-col">
            <h2 class="mb-4" style="font-size: 2rem;">3. Publish Virtual Tour</h2>
            <p class="text-muted text-lg">
              Once your connections are set, click "Publish". Viewora instantly generates an optimized version of your tour. 
              The tour is hosted on our secure, lightning-fast servers, so you don't need to worry about hosting or bandwidth.
            </p>
          </div>
          <div class="product-img-col">
            <div class="product-img-wrap">
              <NuxtImg src="/images/home/tiny-planet-vr.webp" width="480" height="270" loading="lazy" alt="Published 360° virtual tour displayed as an interactive tiny planet" style="max-width: 100%; max-height: 250px; object-fit: contain; border-radius: 0.25rem; filter: drop-shadow(0 8px 16px rgba(0,0,0,0.08));" />
            </div>
          </div>
        </div>

        <!-- Step 4 -->
        <div class="product-step grid-2">
          <div class="product-img-col">
            <div class="product-img-wrap">
              <NuxtImg src="/images/home/cross-platform-hero2.png" width="458" height="277" format="webp" loading="lazy" alt="Viewora virtual tour shared across desktop, tablet, and mobile devices" style="max-width: 100%; max-height: 250px; object-fit: contain; border-radius: 0.25rem; filter: drop-shadow(0 8px 16px rgba(0,0,0,0.08));" />
            </div>
          </div>
          <div class="product-text-col">
            <h2 class="mb-4" style="font-size: 2rem;">4. Share With Clients</h2>
            <p class="text-muted text-lg">
              You will receive a unique, unbranded public link that you can share with potential buyers, renters, or guests.
              Embed it directly on your own website using our simple iframe code, or paste the link into WhatsApp, email, or your Airbnb listing.
            </p>
            <p class="text-muted text-lg" style="margin-top: 1rem;">
              Don't have panoramas yet? Every listing also includes a <NuxtLink to="/photo-gallery-software" class="highlight">standard photo gallery</NuxtLink> — publish with ordinary photos today and add a 360° tour whenever you're ready.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Live Demo Section -->
    <section class="section text-center" style="background-color: var(--paper-dim);">
      <div class="container">
        <h2 class="section-title mb-4">Experience it Live</h2>
        <p class="section-subtitle mb-12" style="max-width: 700px; margin: 0 auto;">
          Interact with a real virtual tour created using the Viewora platform. This is the quality and fluidity your customers will experience.
        </p>
        
        <div class="card tour-frame" style="padding: 0; overflow: hidden; max-width: 1000px; margin: 0 auto; border: 1px solid var(--border); box-shadow: var(--shadow-lg);">
          <iframe
            src="https://app.viewora.software/embed/azari-suites"
            style="width: 100%; height: 100%; border: none; display: block; background: #000;"
            allowfullscreen
            loading="lazy"
            allow="fullscreen; clipboard-write; gyroscope; accelerometer; magnetometer; xr-spatial-tracking; screen-wake-lock"
            title="Live Viewora Tour — Azari Suites"
          ></iframe>
        </div>
        <p class="mt-6"><NuxtLink to="/demo" class="highlight">See more real tours across different industries →</NuxtLink></p>
      </div>
    </section>

    <!-- CTA -->
    <section class="section section-bg text-center">
      <div class="container">
        <h2 class="mb-6" style="font-size: 2rem;">Ready to build your first tour?</h2>
        <NuxtLink to="https://app.viewora.software/register" class="btn btn-primary btn-lg">Get Started</NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: '360° Virtual Tour Features | How It Works',
  description: 'See how easy it is to upload panoramas, connect rooms, and publish stunning interactive 360° tours for any space without any coding skills.',
  ogTitle: 'How Viewora Works — 4 Simple Steps to a Virtual Tour',
  ogDescription: 'Upload your 360° photos, link rooms with hotspots, publish and share. No coding, no hardware, no experience needed.',
  ogUrl: 'https://viewora.software/product',
  ogImage: 'https://viewora.software/og-image.jpg',
  twitterCard: 'summary_large_image',
  twitterTitle: 'How Viewora Works',
  twitterDescription: 'Create interactive 360° virtual tours in 4 steps. Upload, connect, publish, share.',
})

useBreadcrumb('How Viewora Works', '/product')

// Lets the embedded tour go full screen / VR on iPhone (see app.viewora.software/embed.js)
useHead({ script: [{ src: "https://app.viewora.software/embed.js", async: true }] })
useHead({
  link: [{ rel: 'canonical', href: 'https://viewora.software/product' }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'Viewora',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web Browser',
        url: 'https://viewora.software',
        offers: buildPricingOffers(),
        description: 'Viewora lets you create, host, and share interactive 360° virtual tours and photo galleries for real estate, hotels, Airbnb, dealerships, schools, and tourism businesses worldwide.'
      })
    },
    {
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: 'How to Create a 360° Virtual Tour with Viewora',
      description: 'Create an interactive virtual tour in 4 simple steps using Viewora’s web-based platform.',
      step: [
        { '@type': 'HowToStep', position: 1, name: 'Upload 360° Panoramas', text: 'Take photos with any 360° camera and upload them to your Viewora dashboard.' },
        { '@type': 'HowToStep', position: 2, name: 'Create Room Connections', text: 'Use the visual editor to add hotspot navigation between panoramas.' },
        { '@type': 'HowToStep', position: 3, name: 'Publish Virtual Tour', text: 'Click Publish. Viewora generates an optimized, hosted tour instantly.' },
        { '@type': 'HowToStep', position: 4, name: 'Share With Clients', text: 'Share a unique public link via WhatsApp, email, or embed it on your website.' },
      ]
    })
  }]
})
</script>

<style scoped>
.product-step {
  align-items: center;
}
.product-img-wrap {
  background: var(--paper-dim); 
  padding: 1.5rem; 
  border-radius: 0.5rem; 
  border: 1px solid var(--border); 
  display: flex; 
  align-items: center; 
  justify-content: center; 
  min-height: 250px;
}
/* On mobile, text should always appear before image */
@media (max-width: 767px) {
  .product-step {
    display: flex;
    flex-direction: column;
    gap: 2rem;
  }
  .product-text-col { order: 1; }
  .product-img-col  { order: 2; }
}
</style>
