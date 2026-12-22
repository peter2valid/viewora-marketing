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
        <!-- Like the booking popup: the page stays visible behind frosted
             glass, the tour floats as one clean card, the close button sits
             in the corner on its own. -->
        <button ref="closeButton" class="tour-modal__close" type="button" aria-label="Close tour" @click="emit('close')">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
        </button>

        <div class="tour-modal__stage" @click.self="emit('close')">
          <p class="tour-modal__caption">
            <strong>{{ title }}</strong>
            <span>Live Viewora tour</span>
          </p>
          <div class="tour-modal__window">
            <iframe
              ref="frame"
              :src="src"
              :title="`${title} interactive tour`"
              data-viewora-no-poster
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

// Full screen fills the window without the browser's bars moving the page (app.viewora.software/embed.js)
useHead({ script: [{ key: 'viewora-embed', src: 'https://app.viewora.software/embed.js', async: true }] })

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
/* Clear glass: the page shows through, softly blurred and dimmed. */
.tour-modal {
  --pad: clamp(1rem, 3vw, 2.5rem);
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: grid;
  place-items: center;
  padding: var(--pad);
  background: rgba(8, 11, 10, 0.5);
  -webkit-backdrop-filter: blur(10px) saturate(1.1);
  backdrop-filter: blur(10px) saturate(1.1);
}

/* The tour keeps a real picture shape (16:10), never a long thin strip:
   as wide as fits, but never wider than the height allows. */
.tour-modal__stage {
  --w: min(74rem, calc(100vw - 2 * var(--pad)), calc((100dvh - 2 * var(--pad) - 2.6rem) * 1.6));
  width: var(--w);
  display: grid;
  gap: 0.7rem;
}

.tour-modal__caption {
  display: flex;
  align-items: baseline;
  gap: 0.6rem;
  min-width: 0;
  margin: 0;
  padding: 0 0.15rem;
  color: #fff;
  text-shadow: 0 1px 8px rgba(0, 0, 0, 0.35);
}
.tour-modal__caption strong {
  overflow: hidden;
  font: 600 1.02rem/1.25 'Outfit', var(--font-display);
  text-overflow: ellipsis;
  white-space: nowrap;
}
.tour-modal__caption span {
  flex-shrink: 0;
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.78rem;
  font-weight: 500;
}
.tour-modal__caption span::before {
  content: '';
  display: inline-block;
  width: 6px;
  height: 6px;
  margin-right: 0.4rem;
  border-radius: 50%;
  background: #00dc82;
  vertical-align: 0.08em;
}

.tour-modal__window {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border-radius: 1rem;
  background: #0b0d0c;
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.14), 0 24px 70px rgba(0, 0, 0, 0.35);
}
.tour-modal__window iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; background: #0b0d0c; }

/* Close: alone in the corner, like the booking popup. */
.tour-modal__close {
  position: fixed;
  top: max(0.9rem, env(safe-area-inset-top));
  right: max(0.9rem, env(safe-area-inset-right));
  z-index: 1;
  width: 2.75rem;
  height: 2.75rem;
  display: grid;
  place-items: center;
  border: 1px solid rgba(255, 255, 255, 0.22);
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.12);
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
  color: #fff;
  cursor: pointer;
  transition: background-color 150ms ease;
}
.tour-modal__close:hover { background: rgba(255, 255, 255, 0.22); }
.tour-modal__close:active { background: rgba(255, 255, 255, 0.3); }
.tour-modal__close:focus-visible { outline: 2px solid #5be2a3; outline-offset: 2px; }
.tour-modal__close svg { width: 1.1rem; fill: none; stroke: currentColor; stroke-width: 2; }

.tour-modal-enter-active,
.tour-modal-leave-active { transition: opacity 200ms ease; }
.tour-modal-enter-active .tour-modal__stage,
.tour-modal-leave-active .tour-modal__stage { transition: transform 300ms cubic-bezier(0.16, 1, 0.3, 1); }
.tour-modal-enter-from,
.tour-modal-leave-to { opacity: 0; }
.tour-modal-enter-from .tour-modal__stage { transform: translateY(1rem) scale(0.985); }
.tour-modal-leave-to .tour-modal__stage { transform: translateY(0.5rem) scale(0.99); }
.tour-loader-fade-leave-active { transition: opacity 260ms ease; }
.tour-loader-fade-leave-to { opacity: 0; }

/* Phones: a tall card that fills the screen under the caption and close button. */
@media (max-width: 640px) {
  .tour-modal { --pad: 0.75rem; align-items: end; padding-top: 4.25rem; }
  .tour-modal__stage { width: 100%; }
  .tour-modal__caption { position: fixed; top: max(1.45rem, calc(env(safe-area-inset-top) + 0.6rem)); left: 1rem; right: 4.5rem; flex-direction: column; gap: 0.1rem; }
  .tour-modal__window { aspect-ratio: auto; height: calc(100dvh - 4.25rem - var(--pad)); border-radius: 0.9rem; }
}

@media (prefers-reduced-motion: reduce) {
  .tour-modal-enter-active,
  .tour-modal-leave-active,
  .tour-modal-enter-active .tour-modal__stage,
  .tour-modal-leave-active .tour-modal__stage,
  .tour-loader-fade-leave-active { transition: none; }
}
</style>
