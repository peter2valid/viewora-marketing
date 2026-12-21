<template>
  <!-- Covers an embedded tour until its first frame is ready: the Viewora
       mark drawing itself, the same loader the tours use in the app. -->
  <div class="tour-loader">
    <BrandLoader class="tour-loader__mark" :label="detail ? `${label}. ${detail}` : label" />
  </div>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  label?: string
  detail?: string
}>(), {
  label: 'Loading tour',
  detail: '',
})
</script>

<style scoped>
.tour-loader {
  position: absolute;
  inset: 0;
  z-index: 4;
  display: grid;
  place-items: center;
  background: #050706;
  color: #fff;
}

.tour-loader .tour-loader__mark { --vbl-size: 48px; }

@media (max-width: 640px) {
  .tour-loader .tour-loader__mark { --vbl-size: 38px; }
}
</style>
