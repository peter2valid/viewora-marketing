<template>
  <a
    v-bind="$attrs"
    :href="CAL_DIRECT_URL"
    target="_blank"
    rel="noopener noreferrer"
    :data-cal-link="CAL_LINK"
    :data-cal-namespace="CAL_NAMESPACE"
    :data-cal-config="CAL_ELEMENT_CONFIG"
    @click="trackOpen"
  >
    <slot>{{ label }}</slot>
  </a>
</template>

<script setup lang="ts">
import {
  CAL_DIRECT_URL,
  CAL_ELEMENT_CONFIG,
  CAL_LINK,
  CAL_NAMESPACE,
  initCalEmbed,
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

onMounted(initCalEmbed)

function trackOpen() {
  $posthog?.capture('cal_booking_opened', {
    source: props.source,
    page: route.path,
  })
}
</script>
