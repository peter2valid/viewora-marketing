<template>
  <section id="overview" class="ii" aria-labelledby="ii-title">
    <div class="ip-wrap ii__grid">
      <div class="ii__head">
        <p class="ip-eyebrow">{{ eyebrow }}</p>
        <h1 id="ii-title" class="ii__title">{{ title }}</h1>
      </div>
      <div class="ii__side">
        <p class="ii__lead">{{ lead }}</p>
        <div class="ii__actions">
          <a :href="quoteHref" class="ip-btn ip-btn--primary" @click="trackQuote">
            Get a quote
            <NavSpatialIcon name="arrow-right" :size="18" :stroke="1.75" class="ip-btn__arrow" />
          </a>
          <a v-if="secondary" :href="secondary.href" class="ip-btn ip-btn--secondary">{{ secondary.label }}</a>
        </div>
        <p class="ii__alt">
          Want to build tours yourself?
          <a href="https://app.viewora.software/register" @click="trackFree">Start free</a>
        </p>
      </div>
    </div>
    <QuoteStickyBar :industry="quoteIndustry" />
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{
  eyebrow: string
  title: string
  lead: string
  /** The quote form's industry, e.g. 'healthcare'. */
  quoteIndustry: string
  secondary?: { label: string; href: string }
}>()

const route = useRoute()
const { $posthog } = useNuxtApp() as any
const quoteHref = computed(() => {
  const q = new URLSearchParams({ src: 'site-hero', industry: props.quoteIndustry })
  return `https://app.viewora.software/quote?${q}`
})
// Same event as GetPriceButton, so quote reports keep counting hero clicks.
function trackQuote() {
  $posthog?.capture('quote_cta_click', { page: route.path, industry: props.quoteIndustry, placement: 'hero' })
}
function trackFree() {
  $posthog?.capture('nav_cta_clicked', { button: 'industry_start_free' })
}
</script>

<style scoped>
.ii { padding: 72px 0 48px; scroll-margin-top: 150px; }
.ii__grid { display: grid; grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr); gap: 32px 72px; align-items: end; }
.ii__title {
  margin: 0;
  font-size: clamp(44px, 6.4vw, 88px);
  font-weight: 700;
  letter-spacing: -0.048em;
  line-height: 0.98;
  max-width: 13ch;
  text-wrap: balance;
}
.ii__lead { margin: 0 0 28px; font-size: 18px; line-height: 1.6; color: var(--nv-secondary); max-width: 46ch; }
.ii__actions { display: flex; flex-wrap: wrap; gap: 10px; }
.ii__alt { margin: 18px 0 0; font-size: 15px; color: var(--nv-secondary); }
.ii__alt a { color: var(--nv-ink); font-weight: 600; text-decoration: underline; text-underline-offset: 3px; }
.ii__alt a:hover { opacity: 1; }

@media (max-width: 1024px) {
  .ii__grid { grid-template-columns: 1fr; align-items: start; }
  .ii__title { max-width: 16ch; }
}
@media (max-width: 767px) {
  .ii { padding: 40px 0 32px; }
  .ii__title { font-size: clamp(38px, 11vw, 48px); }
  .ii__lead { font-size: 16.5px; margin-bottom: 22px; }
}
</style>
