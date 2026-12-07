<template>
  <!-- Closing section: the two ways to get a tour, worded for this industry.
       Capture (we shoot it) is the main action; Platform (build it) second. -->
  <section id="get-started" class="ip-section cc" aria-labelledby="cc-title">
    <div :class="seoWidth ? 'container' : 'ip-wrap'">
      <h2 id="cc-title" class="cc__title">{{ heading }}</h2>
      <div class="cc__paths">
        <div class="cc__path cc__path--capture">
          <p class="cc__eyebrow">Viewora Capture</p>
          <h3 class="cc__h">{{ capture.title }}</h3>
          <p class="cc__text">{{ capture.text }}</p>
          <div class="cc__actions">
            <a :href="quoteHref" class="ip-btn ip-btn--inverse" @click="trackQuote">
              Get a quote
              <NavSpatialIcon name="arrow-right" :size="18" :stroke="1.75" class="ip-btn__arrow" />
            </a>
            <WhatsAppBookButton variant="quiet" :message="whatsappMessage" label="Book via WhatsApp" />
          </div>
        </div>
        <div class="cc__path cc__path--platform">
          <p class="cc__eyebrow">Viewora Platform</p>
          <h3 class="cc__h">{{ platform.title }}</h3>
          <p class="cc__text">{{ platform.text }}</p>
          <div class="cc__actions">
            <a href="https://app.viewora.software/register" class="ip-btn ip-btn--secondary" @click="trackFree">Start free</a>
            <NuxtLink to="/pricing" class="ip-link">See plans</NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{
  heading: string
  quoteIndustry: string
  whatsappMessage: string
  capture: { title: string; text: string }
  platform: { title: string; text: string }
  /** Match the older SEO pages' 1200px container instead of the wider industry grid. */
  seoWidth?: boolean
  /** Analytics placement name. */
  placement?: string
}>()

const route = useRoute()
const { $posthog } = useNuxtApp() as any
const quoteHref = computed(() => {
  const q = new URLSearchParams({ src: `site-${props.placement ?? 'page-cta'}` })
  if (props.quoteIndustry) q.set('industry', props.quoteIndustry)
  return `https://app.viewora.software/quote?${q}`
})
function trackQuote() {
  $posthog?.capture('quote_cta_click', { page: route.path, industry: props.quoteIndustry, placement: props.placement ?? 'page-cta' })
}
function trackFree() {
  $posthog?.capture('nav_cta_clicked', { button: 'industry_cta_start_free' })
}
</script>

<style scoped>
.cc { background: #fff; }
.cc__title { margin: 0 0 48px; font-size: clamp(38px, 5.4vw, 72px); font-weight: 700; letter-spacing: -0.045em; line-height: 1; max-width: 16ch; text-wrap: balance; }
.cc__paths { display: grid; grid-template-columns: 1.15fr 1fr; gap: 16px; }
.cc__path { display: flex; flex-direction: column; border-radius: 24px; padding: 40px; min-height: 340px; }
.cc__path--capture { background: #101010; color: #fff; }
.cc__path--platform { background: var(--nv-soft); }
.cc__eyebrow { margin: 0 0 14px; font-size: 13px; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: #a3a7a3; }
.cc__path--platform .cc__eyebrow { color: var(--nv-secondary); }
.cc__h { margin: 0 0 12px; font-size: 30px; font-weight: 700; letter-spacing: -0.035em; line-height: 1.1; max-width: 18ch; }
.cc__text { margin: 0 0 32px; font-size: 16.5px; line-height: 1.6; color: #b9bcb9; max-width: 46ch; }
.cc__path--platform .cc__text { color: var(--nv-secondary); }
.cc__actions { margin-top: auto; display: flex; flex-wrap: wrap; align-items: center; gap: 10px 16px; }
@media (max-width: 900px) {
  .cc__paths { grid-template-columns: 1fr; }
  .cc__path { padding: 28px 24px; min-height: 0; }
  .cc__h { font-size: 26px; }
}
@media (max-width: 767px) {
  .cc__actions :deep(.wa-book-btn) { width: 100%; justify-content: center; }
}
</style>
