<template>
  <figure v-if="value?.url" class="portable-image">
    <img
      :src="value.url"
      :alt="value.alt || ''"
      :width="value.width || undefined"
      :height="value.height || undefined"
      loading="lazy"
      decoding="async"
    >
    <figcaption v-if="value.caption">{{ value.caption }}</figcaption>
  </figure>
</template>

<script setup lang="ts">
defineProps<{
  value: {
    url?: string
    alt?: string
    caption?: string
    width?: number
    height?: number
  }
}>()
</script>

<style scoped>
.portable-image { margin: 2rem 0; }
.portable-image img { display: block; width: 100%; height: auto; border-radius: 0.75rem; }
.portable-image figcaption { margin-top: 0.65rem; color: var(--text-muted); font-size: 0.82rem; line-height: 1.5; text-align: center; }
</style>
