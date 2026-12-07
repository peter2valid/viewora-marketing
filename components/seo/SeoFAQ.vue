<template>
  <!-- SEO pages use the same FAQ as the industry pages (structured data included). -->
  <IndustryFaq seo-width :heading="heading ?? 'Frequently asked questions'" :subheading="subheading" :faqs="faqs" />
</template>

<script setup lang="ts">
defineProps<{
  heading?: string
  subheading?: string
  faqs: { q: string; a: string }[]
}>()
</script>
