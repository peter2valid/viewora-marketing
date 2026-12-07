<template>
  <!-- Closing offer for the SEO pages: the two ways to get a tour, worded for
       the industry SeoHero set via its `quote` prop. -->
  <IndustryContextualCta
    seo-width
    placement="seo-cta"
    :heading="copy.heading"
    :quote-industry="industry"
    :whatsapp-message="whatsappMessage || copy.whatsapp"
    :capture="copy.capture"
    :platform="copy.platform"
  />
</template>

<script setup lang="ts">
const props = defineProps<{
  whatsappMessage?: string
  /** Kept for older pages: both offers are now always shown, Capture first. */
  whatsappPrimary?: boolean
}>()

const industry = computed(() => useState<string | null>('seo-quote-industry').value ?? '')

const PLATFORM = {
  title: 'Or build the tour yourself.',
  text: 'Already have a 360° camera? Upload your photos, link the rooms and publish from the Viewora platform.',
}
const COPY: Record<string, { heading: string; whatsapp: string; capture: { title: string; text: string } }> = {
  homes: {
    heading: 'Show buyers the whole home before the viewing.',
    whatsapp: 'Hi Viewora, I’d like a price for a 360° tour of a property.',
    capture: { title: 'We shoot the property for you.', text: 'A Viewora photographer captures every room in 360°, and we publish the tour for your listing.' },
  },
  airbnb: {
    heading: 'Let guests see the whole place before they book.',
    whatsapp: 'Hi Viewora, I’d like a price for a 360° tour of my rental.',
    capture: { title: 'We shoot your rental for you.', text: 'We capture each room in 360° and give you a link for your listing, your site and WhatsApp.' },
  },
  hotels: {
    heading: 'Show guests your property before they book.',
    whatsapp: 'Hi Viewora, I’d like a price for a 360° tour of our hotel.',
    capture: { title: 'We shoot your property for you.', text: 'Rooms, grounds and event spaces, captured in 360° by our team and published as one tour.' },
  },
  malls: {
    heading: 'Let people walk your space before they visit.',
    whatsapp: 'Hi Viewora, I’d like a price for a 360° tour of our space.',
    capture: { title: 'We shoot your space for you.', text: 'Our photographer captures each area in 360°, and we publish a tour you can share anywhere.' },
  },
  schools: {
    heading: 'Show parents your school before the open day.',
    whatsapp: 'Hi Viewora, I’d like a price for a 360° tour of our school.',
    capture: { title: 'We shoot your campus for you.', text: 'Classrooms, labs, boarding and grounds, captured in 360° and published as one tour.' },
  },
}
const DEFAULT = {
  heading: 'Two ways to put your space online.',
  whatsapp: 'Hi Viewora, I’d like a price for a 360° tour.',
  capture: { title: 'We shoot it for you.', text: 'A Viewora photographer captures your space in 360°, and we build and publish the tour. You approve it first.' },
}

const copy = computed(() => ({ ...(COPY[industry.value] ?? DEFAULT), platform: PLATFORM }))
</script>
