<template>
  <Teleport to="body">
    <Transition name="tour-modal">
      <div
        class="tour-modal"
        role="dialog"
        aria-modal="true"
        :aria-label="`${title} live tour`"
        @click.self="emit('close')"
      >
        <div class="tour-modal__window">
          <header class="tour-modal__bar">
            <div>
              <span>Live Viewora tour</span>
              <strong>{{ title }}</strong>
            </div>
            <button ref="closeButton" type="button" aria-label="Close tour" @click="emit('close')">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
            </button>
          </header>

          <div class="tour-modal__viewer">
            <iframe
              ref="frame"
              :src="src"
              :title="`${title} interactive tour`"
              allowfullscreen
              allow="fullscreen; clipboard-write; gyroscope; accelerometer; magnetometer; xr-spatial-tracking; screen-wake-lock"
              @load="startReadyFallback"
            />
            <Transition name="tour-loader-fade">
              <TourSpiral v-if="!loaded" />
            </Transition>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'

const props = defineProps<{
  title: string
  src: string
}>()

const emit = defineEmits<{ close: [] }>()
const loaded = ref(false)
const closeButton = ref<HTMLButtonElement | null>(null)
const frame = ref<HTMLIFrameElement | null>(null)
let previousOverflow = ''
let readyTimer: ReturnType<typeof setTimeout> | undefined

watch(() => props.src, () => {
  loaded.value = false
  if (readyTimer) clearTimeout(readyTimer)
})

function startReadyFallback() {
  if (readyTimer) clearTimeout(readyTimer)
  readyTimer = setTimeout(() => { loaded.value = true }, 12000)
}

function onFrameMessage(event: MessageEvent) {
  if (event.source !== frame.value?.contentWindow) return
  if (event.data?.source !== 'viewora' || event.data?.type !== 'first-frame') return
  if (readyTimer) clearTimeout(readyTimer)
  loaded.value = true
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') emit('close')
}

onMounted(() => {
  previousOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'
  document.addEventListener('keydown', onKeydown)
  window.addEventListener('message', onFrameMessage)
  nextTick(() => closeButton.value?.focus())
})

onBeforeUnmount(() => {
  document.body.style.overflow = previousOverflow
  document.removeEventListener('keydown', onKeydown)
  window.removeEventListener('message', onFrameMessage)
  if (readyTimer) clearTimeout(readyTimer)
})
</script>

<style scoped>
.tour-modal {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: grid;
  place-items: center;
  padding: clamp(0.75rem, 3vw, 2.25rem);
  background: rgba(3, 6, 4, 0.82);
  backdrop-filter: blur(16px);
}

.tour-modal__window {
  width: min(96rem, 100%);
  height: min(54rem, calc(100dvh - clamp(1.5rem, 6vw, 4.5rem)));
  min-height: 32rem;
  display: grid;
  grid-template-rows: auto minmax(0, 1fr);
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 1.35rem;
  background: #050706;
  box-shadow: 0 36px 120px rgba(0, 0, 0, 0.5);
}

.tour-modal__bar {
  min-height: 4.4rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.7rem 0.8rem 0.7rem 1.25rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  color: #fff;
}

.tour-modal__bar div { min-width: 0; }
.tour-modal__bar span,
.tour-modal__bar strong { display: block; }
.tour-modal__bar span { margin-bottom: 0.18rem; color: #64dfa6; font-size: 0.68rem; font-weight: 700; }
.tour-modal__bar strong {
  overflow: hidden;
  font: 650 1rem/1.2 'Outfit', var(--font-display);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.tour-modal__bar button {
  width: 2.85rem;
  height: 2.85rem;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.08);
  color: #fff;
  cursor: pointer;
}
.tour-modal__bar button:hover { background: rgba(255, 255, 255, 0.16); }
.tour-modal__bar button:focus-visible { outline: 2px solid #5be2a3; outline-offset: 2px; }
.tour-modal__bar svg { width: 1.1rem; fill: none; stroke: currentColor; stroke-width: 2; }

.tour-modal__viewer { position: relative; min-height: 0; background: #050706; }
.tour-modal__viewer iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; background: #050706; }

.tour-modal-enter-active,
.tour-modal-leave-active { transition: opacity 220ms ease; }
.tour-modal-enter-active .tour-modal__window,
.tour-modal-leave-active .tour-modal__window { transition: transform 320ms cubic-bezier(0.16, 1, 0.3, 1); }
.tour-modal-enter-from,
.tour-modal-leave-to { opacity: 0; }
.tour-modal-enter-from .tour-modal__window { transform: translateY(1.25rem) scale(0.985); }
.tour-modal-leave-to .tour-modal__window { transform: translateY(0.5rem) scale(0.99); }
.tour-loader-fade-leave-active { transition: opacity 260ms ease; }
.tour-loader-fade-leave-to { opacity: 0; }

@media (max-width: 640px) {
  .tour-modal { padding: 0; }
  .tour-modal__window { width: 100%; height: 100dvh; min-height: 0; border: 0; border-radius: 0; }
  .tour-modal__bar { min-height: 4.25rem; padding-left: 1rem; }
}

@media (prefers-reduced-motion: reduce) {
  .tour-modal-enter-active,
  .tour-modal-leave-active,
  .tour-modal-enter-active .tour-modal__window,
  .tour-modal-leave-active .tour-modal__window,
  .tour-loader-fade-leave-active { transition: none; }
}
</style>
