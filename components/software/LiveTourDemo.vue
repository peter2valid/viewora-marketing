<template>
  <figure class="live-tour" :class="{ 'live-tour--compact': compact }">
    <div class="live-tour__bar">
      <div>
        <span class="live-tour__status"><i aria-hidden="true" /> Live tour</span>
        <strong>{{ title }}</strong>
      </div>
      <span class="live-tour__hint">Drag to look around</span>
    </div>

    <div class="live-tour__viewport">
      <iframe
        ref="frame"
        :src="src"
        :title="`${title} interactive 360 degree tour`"
        loading="eager"
        data-viewora-no-poster
        allowfullscreen
        allow="fullscreen; clipboard-write; gyroscope; accelerometer; magnetometer; xr-spatial-tracking; screen-wake-lock"
        @load="startReadyFallback"
      />
      <Transition name="live-tour-loader">
        <TourSpiral v-if="!loaded" label="Loading live tour" detail="The first scene will appear as soon as it is ready" />
      </Transition>
    </div>

    <figcaption>
      <span>{{ caption }}</span>
      <span>Runs in your browser · no app needed</span>
    </figcaption>
  </figure>
</template>

<script setup lang="ts">
// Full screen fills the window without the browser's bars moving the page (app.viewora.software/embed.js)
useHead({ script: [{ key: 'viewora-embed', src: 'https://app.viewora.software/embed.js', async: true }] })
withDefaults(defineProps<{
  title: string
  caption: string
  src: string
  compact?: boolean
}>(), {
  compact: false,
})

const frame = ref<HTMLIFrameElement | null>(null)
const loaded = ref(false)
let readyTimer: ReturnType<typeof setTimeout> | undefined

function startReadyFallback() {
  if (readyTimer) clearTimeout(readyTimer)
  readyTimer = setTimeout(() => { loaded.value = true }, 8000)
}

function onFrameMessage(event: MessageEvent) {
  if (event.source !== frame.value?.contentWindow) return
  if (event.data?.source !== 'viewora' || event.data?.type !== 'first-frame') return
  if (readyTimer) clearTimeout(readyTimer)
  loaded.value = true
}

onMounted(() => window.addEventListener('message', onFrameMessage))
onBeforeUnmount(() => {
  window.removeEventListener('message', onFrameMessage)
  if (readyTimer) clearTimeout(readyTimer)
})
</script>

<style scoped>
.live-tour {
  margin: 0;
  overflow: hidden;
  border: 1px solid #d8dad7;
  border-radius: 24px;
  background: #fff;
  box-shadow: 0 28px 70px -42px rgba(16, 16, 16, 0.42);
}
.live-tour__bar,
.live-tour figcaption {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.85rem 1rem;
}
.live-tour__bar > div { display: flex; align-items: center; gap: 0.7rem; min-width: 0; }
.live-tour__bar strong { overflow: hidden; font-size: 0.875rem; font-weight: 650; text-overflow: ellipsis; white-space: nowrap; }
.live-tour__status {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  flex-shrink: 0;
  color: #4f5752;
  font-size: 0.72rem;
  font-weight: 600;
}
.live-tour__status i { width: 7px; height: 7px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 0 4px rgba(0, 220, 130, 0.12); }
.live-tour__hint { color: #717772; font-size: 0.75rem; white-space: nowrap; }
.live-tour__viewport { position: relative; aspect-ratio: 16 / 10; overflow: hidden; background: #050706; }
.live-tour__viewport iframe { display: block; width: 100%; height: 100%; border: 0; background: #050706; }
.live-tour figcaption { border-top: 1px solid #e7e8e5; color: #676e69; font-size: 0.72rem; }
.live-tour figcaption span:first-child { color: #171917; font-weight: 600; }
.live-tour-loader-leave-active { transition: opacity 180ms ease; }
.live-tour-loader-leave-to { opacity: 0; }

@media (max-width: 640px) {
  .live-tour { border-radius: 18px; }
  .live-tour__hint, .live-tour figcaption span:last-child { display: none; }
  .live-tour__viewport { aspect-ratio: 4 / 3; }
  .live-tour--compact .live-tour__viewport { aspect-ratio: 1 / 1; }
}
@media (prefers-reduced-motion: reduce) {
  .live-tour-loader-leave-active { transition: none; }
}
</style>
