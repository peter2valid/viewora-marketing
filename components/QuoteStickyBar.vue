<template>
  <!-- Phones only: once the visitor scrolls past the hero, a quote is one tap
       away. Hidden over the footer (it has its own link) and once closed. -->
  <Transition name="qsb">
    <div v-if="shown" class="qsb" role="region" aria-label="Get a quote">
      <a :href="href" class="qsb__btn" @click="track">Get a quote →</a>
      <button type="button" class="qsb__close" aria-label="Close" @click="close">
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" /></svg>
      </button>
    </div>
  </Transition>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{ industry?: string }>(), { industry: '' })

const href = computed(() => {
  const q = new URLSearchParams({ src: 'site-sticky' })
  if (props.industry) q.set('industry', props.industry)
  return `https://app.viewora.software/quote?${q}`
})

const KEY = 'vo-quote-bar-closed'
const SHOW_AFTER_PX = 480
const scrolled = ref(false)
const overFooter = ref(false)
const closed = ref(false)
const shown = computed(() => scrolled.value && !overFooter.value && !closed.value)

let observer: IntersectionObserver | null = null
const onScroll = () => { scrolled.value = window.scrollY > SHOW_AFTER_PX }

onMounted(() => {
  if (!window.matchMedia('(max-width: 768px)').matches) return
  try { closed.value = sessionStorage.getItem(KEY) === '1' } catch {}
  if (closed.value) return
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  const footer = document.querySelector('footer')
  if (footer && 'IntersectionObserver' in window) {
    observer = new IntersectionObserver(([e]) => { overFooter.value = e.isIntersecting })
    observer.observe(footer)
  }
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  observer?.disconnect()
})

function close() {
  closed.value = true
  try { sessionStorage.setItem(KEY, '1') } catch {}
}

const route = useRoute()
const { $posthog } = useNuxtApp() as any
function track() {
  $posthog?.capture('quote_cta_click', { page: route.path, placement: 'sticky', industry: props.industry || null })
}
</script>

<style scoped>
.qsb {
  position: fixed; left: 0; right: 0; bottom: 0; z-index: 90;
  display: flex; align-items: center; gap: 0.5rem;
  padding: 0.625rem 0.75rem calc(0.625rem + env(safe-area-inset-bottom, 0px));
  background: var(--paper); border-top: 1px solid var(--border);
}
.qsb__btn {
  flex: 1; display: flex; align-items: center; justify-content: center; min-height: 48px;
  border-radius: 0.5rem; background: var(--accent); color: var(--ink);
  font-weight: 700; font-size: 1rem; text-decoration: none;
}
.qsb__btn:active { transform: scale(0.98); }
.qsb__btn:focus-visible, .qsb__close:focus-visible { outline: 2px solid var(--ink); outline-offset: 2px; }
.qsb__close {
  flex: none; display: grid; place-items: center; width: 48px; height: 48px;
  border: 1px solid var(--border); border-radius: 0.5rem; background: var(--paper); color: var(--slate); cursor: pointer;
}
.qsb-enter-active, .qsb-leave-active { transition: transform 180ms ease, opacity 180ms ease; }
.qsb-enter-from, .qsb-leave-to { transform: translateY(100%); opacity: 0; }
@media (min-width: 769px) { .qsb { display: none; } }
@media (prefers-reduced-motion: reduce) { .qsb-enter-active, .qsb-leave-active { transition: none; } }
</style>
