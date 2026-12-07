<template>
  <!-- In-page links. Sticks under the header on wide screens; on phones it is
       a plain row that scrolls away, so it never costs screen height. -->
  <nav class="sn" :aria-label="`${label} sections`">
    <div class="ip-wrap sn__inner">
      <span class="sn__label">{{ label }}</span>
      <ul class="sn__list" role="list">
        <li v-for="l in links" :key="l.id">
          <a :href="`#${l.id}`" class="sn__link" :aria-current="current === l.id ? 'location' : undefined">{{ l.label }}</a>
        </li>
      </ul>
      <a :href="quoteHref" class="sn__quote" @click="track">Get a quote</a>
    </div>
  </nav>
</template>

<script setup lang="ts">
const props = defineProps<{ label: string; links: { id: string; label: string }[]; quoteIndustry: string }>()

const route = useRoute()
const { $posthog } = useNuxtApp() as any
const quoteHref = computed(() => `https://app.viewora.software/quote?${new URLSearchParams({ src: 'site-subnav', industry: props.quoteIndustry })}`)
function track() {
  $posthog?.capture('quote_cta_click', { page: route.path, industry: props.quoteIndustry, placement: 'subnav' })
}

// Mark the section being read.
const current = ref<string | null>(null)
let io: IntersectionObserver | null = null
onMounted(() => {
  if (!('IntersectionObserver' in window)) return
  io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) current.value = e.target.id
  }, { rootMargin: '-40% 0px -55% 0px' })
  for (const l of props.links) {
    const el = document.getElementById(l.id)
    if (el) io.observe(el)
  }
})
onBeforeUnmount(() => io?.disconnect())
</script>

<style scoped>
.sn {
  position: sticky;
  top: calc(var(--nv-bar-h) + var(--nv-gap) + 8px);
  z-index: 50;
  margin: 8px 0 0;
}
.sn__inner { display: flex; align-items: center; gap: 24px; }
.sn__inner {
  min-height: 56px;
  padding-top: 6px;
  padding-bottom: 6px;
  background: rgba(255, 255, 255, 0.9);
  -webkit-backdrop-filter: blur(20px) saturate(150%);
  backdrop-filter: blur(20px) saturate(150%);
  border-radius: 16px;
  box-shadow: 0 0 0 1px rgba(16, 16, 16, 0.06);
  max-width: calc(1320px - 64px);
}
.sn__label { font-size: 15px; font-weight: 650; letter-spacing: -0.01em; white-space: nowrap; }
.sn__list { list-style: none; display: flex; gap: 2px; margin: 0 auto 0 0; padding: 0; }
.sn__link {
  display: inline-flex;
  align-items: center;
  min-height: 40px;
  padding: 0 12px;
  border-radius: 10px;
  font-size: 14.5px;
  font-weight: 500;
  color: var(--nv-secondary);
  white-space: nowrap;
  text-decoration: none;
}
.sn__link:hover { color: var(--nv-ink); background: var(--nv-hover); opacity: 1; }
.sn__link[aria-current='location'] { color: var(--nv-ink); background: var(--nv-hover); }
.sn__link:focus-visible { outline: 2px solid var(--nv-ink); outline-offset: 0; }
.sn__quote {
  display: inline-flex;
  align-items: center;
  min-height: 40px;
  padding: 0 16px;
  border-radius: 11px;
  background: #101010;
  color: #fff;
  font-size: 14.5px;
  font-weight: 600;
  white-space: nowrap;
}
.sn__quote:hover { background: #2a2a2a; color: #fff; opacity: 1; }
.sn__quote:focus-visible { outline: 2px solid #101010; outline-offset: 2px; }
@media (max-width: 1100px) {
  .sn__label { display: none; }
}
/* Phones and small tablets: no sticky bar, the page has the quote bar instead. */
@media (max-width: 900px) {
  .sn { display: none; }
}
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  .sn__inner { background: #fff; }
}
</style>
