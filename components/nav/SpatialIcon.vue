<template>
  <!-- One drawn set: 24×24 canvas, 1.5 stroke, round ends, currentColor.
       Decorative by default: the link text next to it is the label. -->
  <svg
    class="sp-icon"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    :stroke-width="stroke"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <!-- eslint-disable-next-line vue/no-v-html -->
    <g v-html="paths[name] || ''" />
  </svg>
</template>

<script setup lang="ts">
withDefaults(defineProps<{ name: string; size?: number | string; stroke?: number }>(), {
  size: 22,
  stroke: 1.5,
})

// Spatial ideas first (sphere, orbit, rings, viewport), then the industries.
const paths: Record<string, string> = {
  // Sphere holding a path between three scenes: the tour builder.
  builder: '<circle cx="12" cy="12" r="9"/><path d="M3 12c0 1.9 4 3.5 9 3.5s9-1.6 9-3.5" opacity=".45"/><path d="M8 14.2 11.6 9l4 3.4"/><circle cx="8" cy="14.2" r="1.25"/><circle cx="11.6" cy="9" r="1.25"/><circle cx="15.6" cy="12.4" r="1.25"/>',
  // Aperture with an orbit around it: 360° photography.
  photography: '<circle cx="12" cy="12" r="4"/><path d="M12 8v2.2M15.4 13.6l-1.9-1.1M8.6 13.6l1.9-1.1"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(-24 12 12)"/>',
  // Twin-lens 360° camera on a short pole.
  capture: '<rect x="8.5" y="2.5" width="7" height="13" rx="3.5"/><circle cx="12" cy="7" r="1.8"/><path d="M12 15.5v6M9.5 21.5h5"/>',
  // Concentric rings around a point: a hotspot.
  hotspot: '<circle cx="12" cy="12" r="1.6"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="9" stroke-dasharray="2.2 3"/>',
  // Globe with an outward arrow: publish/host.
  globe: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="3.6" ry="9"/><path d="M3.4 9h17.2M3.4 15h17.2"/>',
  // Stacked planes: how it works.
  layers: '<path d="m12 3.5 8.5 4.5-8.5 4.5L3.5 8z"/><path d="m3.5 12 8.5 4.5 8.5-4.5"/><path d="m3.5 16 8.5 4.5 8.5-4.5" opacity=".45"/>',
  // Two frames, one behind the other.
  gallery: '<rect x="3" y="7" width="14" height="13" rx="2"/><path d="M7 4h11a3 3 0 0 1 3 3v10"/><path d="m3.5 17 4-4 3.5 3.5 2-2 3.5 3.5"/>',
  tag: '<path d="M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1 1 0 0 1 0 1.4l-7 7a1 1 0 0 1-1.4 0z"/><circle cx="8" cy="8" r="1.4"/>',
  // Code brackets: embed / API.
  api: '<path d="M8 7 3.5 12 8 17M16 7l4.5 5-4.5 5M13.5 5l-3 14"/>',
  compare: '<path d="M7 4 3.5 7.5 7 11M3.5 7.5H17M17 13l3.5 3.5L17 20M20.5 16.5H7"/>',
  pin: '<path d="M12 21s-6.5-5.7-6.5-11a6.5 6.5 0 0 1 13 0c0 5.3-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.2"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.2 8.8-1.8 4.6-4.6 1.8 1.8-4.6z"/>',
  play: '<rect x="2.5" y="5.5" width="19" height="13" rx="3"/><path d="m10.2 9.4 4.4 2.6-4.4 2.6z"/>',
  house: '<path d="M4 10.5 12 4l8 6.5V20H4z"/><path d="M10 20v-5h4v5"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 8.5-8.5M16.5 6.5l2 2M14 9l1.8 1.8"/>',
  bed: '<path d="M3 18.5V6M3 14h18v4.5M21 14v-1.5a3 3 0 0 0-3-3h-7V14"/><circle cx="6.8" cy="11.2" r="1.7"/>',
  car: '<path d="M3.5 15.5v-3l2-4.4A2 2 0 0 1 7.3 7h9.4a2 2 0 0 1 1.8 1.1l2 4.4v3z"/><path d="M3.5 12.5h17"/><circle cx="7.5" cy="17.5" r="1.7"/><circle cx="16.5" cy="17.5" r="1.7"/>',
  school: '<path d="M2.5 9.5 12 5l9.5 4.5L12 14z"/><path d="M6.5 11.6V16c1.5 1.3 3.5 2 5.5 2s4-.7 5.5-2v-4.4M21.5 9.5V14"/>',
  gym: '<path d="M6.5 7v10M17.5 7v10M3.5 9.5v5M20.5 9.5v5M6.5 12h11"/>',
  hospital: '<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M12 8v8M8 12h8"/>',
  building: '<path d="M5 21V5.5A1.5 1.5 0 0 1 6.5 4h11A1.5 1.5 0 0 1 19 5.5V21M3 21h18M9 8h1M14 8h1M9 12h1M14 12h1M10 21v-5h4v5"/>',
  shapes: '<circle cx="7.5" cy="7.5" r="3.5"/><path d="m16.5 4 4 7h-8z"/><rect x="4" y="14" width="7" height="7" rx="1.5"/><path d="M15 15.5h5.5M17.75 12.75v5.5"/>',
  tourism: '<path d="m3 19 6-9 4 5 2.5-3L21 19z"/><circle cx="16.5" cy="6.5" r="1.8"/>',
  book: '<path d="M12 6.5C10.5 5 8 4.5 4 4.5v14c4 0 6.5.5 8 2 1.5-1.5 4-2 8-2v-14c-4 0-6.5.5-8 2zM12 6.5v14"/>',
  question: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.4 2.4c-.6.3-1 .8-1 1.5v.4"/><path d="M12 16.8v.1"/>',
  list: '<path d="M9 6.5h11M9 12h11M9 17.5h11M4.5 6.5h.01M4.5 12h.01M4.5 17.5h.01"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.8v.1"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 7.5 8.5 6 8.5-6"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  // Viewora assistant: a spatial globe held inside a conversation bubble.
  assistant: '<path d="M20.5 11.2a8.5 8.5 0 1 1-3.2-6.6 8.4 8.4 0 0 1 3.2 6.6Z"/><path d="m7 19.2-3.3 1.1 1.1-3.4"/><ellipse cx="12" cy="11.5" rx="3.2" ry="7.1"/><path d="M5.2 9.3h13.6M5.2 13.7h13.6"/>',
  close: '<path d="M5.5 5.5 18.5 18.5M18.5 5.5 5.5 18.5"/>',
  send: '<path d="m4 11 16-7-6.8 16-2.1-6.7z"/><path d="m11.1 13.3 4-4"/>',
  chat: '<path d="M20.5 11.5a8.5 8.5 0 0 1-9 8.5 9.6 9.6 0 0 1-4-.9L3 20.7l1.6-4.2a8.5 8.5 0 1 1 15.9-5Z"/><path d="M8 11.5h.01M12 11.5h.01M16 11.5h.01"/>',
  // Controls
  'arrow-up-right': '<path d="M7 17 17 7M8.5 7H17v8.5"/>',
  'arrow-right': '<path d="M4.5 12h15M13.5 6l6 6-6 6"/>',
  'chevron-down': '<path d="m6 9.5 6 6 6-6"/>',
  'chevron-right': '<path d="m9.5 6 6 6-6 6"/>',
  'chevron-left': '<path d="m14.5 6-6 6 6 6"/>',
}

</script>

<style scoped>
.sp-icon { display: block; flex-shrink: 0; }
</style>
