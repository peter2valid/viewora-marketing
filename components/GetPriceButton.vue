<template>
  <a :href="href" class="btn btn-primary" :class="{ 'btn-lg': size === 'lg' }" @click="track">
    {{ label }}
  </a>
</template>

<script setup lang="ts">
// Opens the capture quote form on app.viewora.software. With an industry
// the form skips step 1. A plain link: this site makes no API calls.
// placement says which button it was (site-hero, site-header...): the
// form saves it as the lead's source, so admin reports count each one.
const props = withDefaults(defineProps<{
  industry?: string
  label?: string
  size?: 'md' | 'lg'
  placement?: string
}>(), {
  industry: '',
  label: 'Get your price →',
  size: 'lg',
  placement: 'page',
})

const route = useRoute()
const href = computed(() => {
  const q = new URLSearchParams({ src: `site-${props.placement}` })
  if (props.industry) q.set('industry', props.industry)
  return `https://app.viewora.software/quote?${q}`
})

const { $posthog } = useNuxtApp() as any
function track() {
  $posthog?.capture('quote_cta_click', { page: route.path, industry: props.industry || null, placement: props.placement })
}
</script>

<style scoped>
/* 48px thumb target on small screens */
.btn { min-height: 48px; }
</style>
