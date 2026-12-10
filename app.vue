<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
  <ClientOnly>
    <MarketingAssistant />
  </ClientOnly>
</template>

<script setup lang="ts">
// Single-language, single-currency-of-record site with no locale/region
// variants — x-default tells Google this content isn't geo-restricted to
// any particular market, which matters now that pricing.vue's structured
// data was already fixed to say the same thing. Self-referencing per
// route, so it works across every page without touching all 44 of them
// individually.
const route = useRoute()
const pageUrl = computed(() => `https://viewora.software${route.path === '/' ? '' : route.path}`)
useHead({
  link: [
    {
      rel: 'alternate',
      hreflang: 'x-default',
      href: pageUrl,
    },
  ],
})

useSeoMeta({
  title: 'Viewora | Immersive 360° Virtual Tour Platform',
  ogTitle: 'Viewora | Immersive 360° Virtual Tour Platform',
  description: 'Create, host, and share interactive 360° virtual tours in minutes. The professional platform for real estate, hospitality, automotive, and retail spaces.',
  ogDescription: 'Create, host, and share interactive 360° virtual tours in minutes.',
  ogType: 'website',
  ogUrl: pageUrl,
  ogSiteName: 'Viewora',
  twitterCard: 'summary_large_image',
  robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
})

useSchemaOrg([
  defineOrganization({
    '@id': 'https://viewora.software/#organization',
    name: 'Viewora',
    url: 'https://viewora.software',
    logo: 'https://viewora.software/icon-512.png',
    description: 'Viewora is a Nairobi-based platform for creating, publishing, and sharing interactive 360° virtual tours.',
    sameAs: [
      'https://web.facebook.com/profile.php?id=61590019696257',
      'https://www.instagram.com/vieworasoftware/',
      'https://www.tiktok.com/@viewora.software',
    ],
  }),
  defineWebSite({
    '@id': 'https://viewora.software/#website',
    name: 'Viewora',
    url: 'https://viewora.software',
  }),
])
</script>
