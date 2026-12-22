<template>
  <button
    v-bind="$attrs"
    type="button"
    aria-haspopup="dialog"
    data-booking-trigger="cal"
    @pointerenter="initCalEmbed"
    @touchstart.passive="initCalEmbed"
    @focus="initCalEmbed"
    @click="openBooking"
  >
    <slot>{{ label }}</slot>
  </button>
</template>

<script setup lang="ts">
import {
  initCalEmbed,
  openCalEmbed,
} from '~/utils/calEmbed'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<{
  source: string
  label?: string
}>(), {
  label: 'Book a consultation',
})

const route = useRoute()
const { $posthog } = useNuxtApp() as any

// The calendar (about 1.7 MB, more than the live tour beside it) loads when someone
// reaches for the button, not on every visit. A click before it is ready still opens it.

function openBooking() {
  $posthog?.capture('cal_booking_opened', {
    source: props.source,
    page: route.path,
  })

  openCalEmbed()
}
</script>

<style scoped>
button {
  appearance: none;
  border: 0;
  font: inherit;
  cursor: pointer;
}
</style>
