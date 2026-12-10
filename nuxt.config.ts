import { defineNuxtConfig } from 'nuxt/config'

export default defineNuxtConfig({
  compatibilityDate: '2026-04-13',
  css: ['@/assets/css/main.css', '@/assets/css/industry.css'],
  
  runtimeConfig: {
    resendApiKey: process.env.RESEND_API_KEY || '',
    public: {
      posthogKey: process.env.NUXT_PUBLIC_POSTHOG_KEY || '',
      apiBaseUrl: process.env.NUXT_PUBLIC_API_BASE_URL || '',
      salesWhatsapp: process.env.NUXT_PUBLIC_SALES_WHATSAPP || '254117537025',
    },
  },

  modules: [
    '@nuxt/image',
    '@nuxtjs/google-fonts',
    '@nuxtjs/seo',
    '@nuxt/content',
    '@nuxtjs/sitemap',
  ],

  sitemap: {
    trailingSlash: false,
    exclude: ['/login', '/register', '/reset-password', '/viewer/gallery', '/booking-confirmed'],
    discoverImages: true,
    urls: [
      {
        loc: '/',
        images: [
          { loc: 'https://viewora.software/images/home/showcase-onyx.webp' },
          { loc: 'https://viewora.software/images/home/showcase-halcyon.webp' },
          { loc: 'https://viewora.software/images/home/showcase-zelha.webp' },
          { loc: 'https://viewora.software/images/tours/audi.jpg' },
        ],
      },
      {
        loc: '/product',
        images: [{ loc: 'https://viewora.software/images/home/white-label-editor.png' }],
      },
      {
        loc: '/pricing',
        images: [{ loc: 'https://viewora.software/images/home/tiny-planet-vr.webp' }],
      },
      {
        loc: '/photo-gallery-software',
        images: [{ loc: 'https://viewora.software/images/gallery/luxury-living-room.png' }],
      },
      {
        loc: '/demo',
        priority: 0.9,
        images: [{ loc: 'https://viewora.software/images/home/cross-platform-hero.png' }],
      },
      {
        loc: '/virtual-tours-kenya',
        images: [{ loc: 'https://viewora.software/images/home/dollhouse-commercial.png' }],
      },
      {
        loc: '/real-estate-virtual-tours-kenya',
        images: [{ loc: 'https://viewora.software/images/home/plain%20land.png' }],
      },
      {
        loc: '/hotel-virtual-tours-kenya',
        images: [{ loc: 'https://viewora.software/images/home/cross-platform-hero2.png' }],
      },
      {
        loc: '/airbnb-virtual-tours-kenya',
        images: [{ loc: 'https://viewora.software/images/home/white-label-editor.png' }],
      },
      {
        loc: '/car-dealership-virtual-tours-kenya',
        images: [
          { loc: 'https://viewora.software/images/tours/akira-showroom.jpg' },
          { loc: 'https://viewora.software/images/tours/audi.jpg' },
          { loc: 'https://viewora.software/images/tours/toyota.jpg' },
          { loc: 'https://viewora.software/images/tours/lexus.jpg' },
        ],
      },
      {
        loc: '/school-virtual-tours-kenya',
        images: [{ loc: 'https://viewora.software/images/home/floorplan-hotspots.png' }],
      },
      {
        loc: '/gym-virtual-tours-kenya',
        images: [{ loc: 'https://viewora.software/images/home/dollhouse-commercial.png' }],
      },
      {
        loc: '/hospital-virtual-tours-kenya',
        images: [{ loc: 'https://viewora.software/images/home/floorplan-hotspots.png' }],
      },
      {
        loc: '/tourism-virtual-tours-kenya',
        images: [{ loc: 'https://viewora.software/images/home/tiny-planet-vr.webp' }],
      },
      {
        loc: '/virtual-tours-nairobi',
        images: [{ loc: 'https://viewora.software/images/home/plain%20land.png' }],
      },
      {
        loc: '/virtual-tours-mombasa',
        images: [{ loc: 'https://viewora.software/images/home/cross-platform-hero2.png' }],
      },
      {
        loc: '/virtual-tours-kisumu',
        images: [{ loc: 'https://viewora.software/images/home/dollhouse-commercial.png' }],
      },
      {
        loc: '/virtual-tours-nakuru',
        images: [{ loc: 'https://viewora.software/images/home/plain%20land.png' }],
      },
      {
        loc: '/virtual-tours-eldoret',
        images: [{ loc: 'https://viewora.software/images/home/cross-platform-hero.png' }],
      },
      {
        loc: '/virtual-tours-africa',
        images: [{ loc: 'https://viewora.software/images/home/cross-platform-hero.png' }],
      },
      {
        loc: '/virtual-tours-east-africa',
        images: [{ loc: 'https://viewora.software/images/home/dollhouse-commercial.png' }],
      },
      {
        loc: '/360-virtual-tour-software',
        priority: 0.95,
        images: [{ loc: 'https://viewora.software/images/tours/onyx-apartmentshouse-and-homes.jpg' }],
      },
      {
        loc: '/virtual-showroom-software',
        priority: 0.9,
        images: [
          { loc: 'https://viewora.software/images/tours/akira-showroom.jpg' },
          { loc: 'https://viewora.software/images/tours/audi.jpg' },
        ],
      },
      {
        loc: '/about',
        images: [{ loc: 'https://viewora.software/images/home/cross-platform-hero.png' }],
      },
      {
        loc: '/blog',
        images: [{ loc: 'https://viewora.software/images/home/white-label-editor.png' }],
      },
      {
        loc: '/faq',
        images: [{ loc: 'https://viewora.software/images/home/cross-platform-hero.png' }],
      },
      {
        loc: '/what-is-a-virtual-tour',
        images: [{ loc: 'https://viewora.software/images/home/tiny-planet-vr.webp' }],
      },
      {
        loc: '/benefits-of-virtual-tours',
        images: [{ loc: 'https://viewora.software/images/home/dollhouse-commercial.png' }],
      },
      {
        loc: '/virtual-tours-vs-photos',
        images: [{ loc: 'https://viewora.software/images/home/plain%20land.png' }],
      },
      // ── Capture Service pages ──────────────────────────────────────────────
      {
        loc: '/360-photography-service-kenya',
        priority: 0.9,
        images: [{ loc: 'https://viewora.software/images/home/hardware-setup.png' }],
      },
      {
        loc: '/virtual-tour-photographer-kenya',
        priority: 0.9,
        images: [{ loc: 'https://viewora.software/images/home/hardware-setup.png' }],
      },
      {
        loc: '/360-photography-nairobi',
        priority: 0.85,
        images: [{ loc: 'https://viewora.software/images/home/hardware-setup.png' }],
      },
      {
        loc: '/360-photography-mombasa',
        priority: 0.85,
        images: [{ loc: 'https://viewora.software/images/home/hardware-setup.png' }],
      },
      {
        loc: '/real-estate-photography-kenya',
        priority: 0.85,
        images: [{ loc: 'https://viewora.software/images/home/plain%20land.png' }],
      },
      {
        loc: '/airbnb-photography-kenya',
        priority: 0.85,
        images: [{ loc: 'https://viewora.software/images/home/cross-platform-hero2.png' }],
      },
    ],
  },

  site: {
    url: 'https://viewora.software',
    name: 'Viewora',
    description: 'Create interactive 360° virtual tours and photo galleries for any space. The platform for real estate agents, Airbnb hosts, car dealerships, hotels, and businesses worldwide.',
    defaultLocale: 'en',
  },

  ogImage: {
    enabled: true,
  },

  googleFonts: {
    families: {
      Inter: [400, 500, 600, 700],
      Outfit: [600, 700],
    },
    display: 'swap',
    prefetch: true,
    preconnect: true,
    download: true,
  },

  routeRules: {
    '/**': { prerender: true },
    '/ingest/**': { cache: false },
    '/features': { redirect: { to: '/product', statusCode: 301 } },
    '/real-estate-virtual-tours': { redirect: { to: '/real-estate-virtual-tours-kenya', statusCode: 301 } },
    '/hotel-virtual-tours': { redirect: { to: '/hotel-virtual-tours-kenya', statusCode: 301 } },
    '/airbnb-virtual-tours': { redirect: { to: '/airbnb-virtual-tours-kenya', statusCode: 301 } },
    '/company': { redirect: { to: '/about', statusCode: 301 } },
    '/360-virtual-tour-africa': { redirect: { to: '/virtual-tours-africa', statusCode: 301 } },
  },

  nitro: {
    prerender: {
      failOnError: true,
    },
    routeRules: {
      '/**': { 
        headers: { 
          'X-Robots-Tag': 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
          'X-Frame-Options': 'DENY',
          'X-Content-Type-Options': 'nosniff',
          'Referrer-Policy': 'strict-origin-when-cross-origin'
        } 
      },
      '/login': { headers: { 'X-Robots-Tag': 'noindex, nofollow' } },
      '/register': { headers: { 'X-Robots-Tag': 'noindex, nofollow' } },
      '/reset-password': { headers: { 'X-Robots-Tag': 'noindex, nofollow' } },
      '/viewer/**': { headers: { 'X-Robots-Tag': 'noindex, nofollow' } },
      '/booking-confirmed': { headers: { 'X-Robots-Tag': 'noindex, nofollow' } },
    },
  },

  experimental: {
    payloadExtraction: false,
  },

  app: {
    head: {
      title: 'Viewora | Immersive 360° Virtual Tour Platform',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'facebook-domain-verification', content: 'pr6h49xvj98hgvtbuaid982l6uvku3' },
        {
          name: 'description',
          content: 'Create, host, and share interactive 360° virtual tours in minutes. The professional platform for real estate, hospitality, automotive, and retail spaces.',
        },
        { name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' },
        // Default Open Graph — individual pages override with useSeoMeta
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'Viewora' },
        { property: 'og:image', content: 'https://viewora.software/og-image.jpg' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:locale', content: 'en_US' },
        // Default Twitter Card
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:image', content: 'https://viewora.software/og-image.jpg' },
      ],
      link: [
        // Light mode: black 360° icon on transparent background
        { rel: 'icon', type: 'image/x-icon', href: '/favicon-light.ico', media: '(prefers-color-scheme: light)' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-light-32.png', media: '(prefers-color-scheme: light)' },
        { rel: 'icon', type: 'image/png', sizes: '512x512', href: '/favicon-light-512.png', media: '(prefers-color-scheme: light)' },
        // Dark mode: white globe icon on transparent background
        { rel: 'icon', type: 'image/x-icon', href: '/favicon-dark.ico', media: '(prefers-color-scheme: dark)' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-dark-32.png', media: '(prefers-color-scheme: dark)' },
        { rel: 'icon', type: 'image/png', sizes: '512x512', href: '/favicon-dark-512.png', media: '(prefers-color-scheme: dark)' },
        // Fallback (no preference)
        { rel: 'icon', type: 'image/x-icon', href: '/favicon-light.ico' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/favicon-light-180.png' },
        { rel: 'manifest', href: '/site.webmanifest' },
        { rel: 'dns-prefetch', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        // The quote form lives on the app; look its address up early (plugins/quote-warmup.client.ts connects on intent)
        { rel: 'dns-prefetch', href: 'https://app.viewora.software' },
      ],
    },
  },
})
