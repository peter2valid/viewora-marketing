<template>
  <section id="faq" class="ip-section if-section" aria-labelledby="if-title">
    <div class="if" :class="seoWidth ? 'container' : 'ip-wrap'">
      <div>
        <p class="ip-eyebrow">Questions</p>
        <h2 id="if-title" class="ip-h2 if__h">{{ heading }}</h2>
        <p v-if="subheading" class="if__sub">{{ subheading }}</p>
        <p class="if__more">
          Something else?
          <NuxtLink to="/contact">Ask us</NuxtLink>
        </p>
      </div>
      <div class="if__list">
        <details v-for="(item, i) in faqs" :key="i" class="if__item">
          <summary class="if__q">
            <span>{{ item.q }}</span>
            <span class="if__plus" aria-hidden="true" />
          </summary>
          <!-- eslint-disable-next-line vue/no-v-html -->
          <div class="if__a" v-html="item.a" />
        </details>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
// Answers are written in this repo (never user input), so v-html is safe.
const props = withDefaults(defineProps<{
  heading?: string
  subheading?: string
  faqs: { q: string; a: string }[]
  /** Match the older SEO pages' 1200px container instead of the wider industry grid. */
  seoWidth?: boolean
}>(), { heading: 'Frequently asked questions', seoWidth: false })

useHead({
  script: [{
    type: 'application/ld+json',
    children: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: props.faqs.map(f => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a.replace(/<[^>]+>/g, '') },
      })),
    }),
  }],
})
</script>

<style scoped>
.if-section { background: #fff; }
.if { display: grid; grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr); gap: 48px 80px; align-items: start; }
.if__h { font-size: clamp(32px, 3.6vw, 48px); }
.if__sub { margin: 16px 0 0; font-size: 16.5px; line-height: 1.6; color: var(--nv-secondary); max-width: 40ch; }
.if__more { margin: 20px 0 0; font-size: 16px; color: var(--nv-secondary); }
.if__more a { color: var(--nv-ink); font-weight: 600; text-decoration: underline; text-underline-offset: 3px; }
.if__more a:hover { opacity: 1; }
.if__list { border-top: 1px solid var(--nv-line); }
.if__item { border-bottom: 1px solid var(--nv-line); }
.if__q {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  min-height: 72px;
  padding: 18px 4px;
  font-size: 18px;
  font-weight: 600;
  letter-spacing: -0.015em;
  line-height: 1.35;
  cursor: pointer;
  list-style: none;
}
.if__q::-webkit-details-marker { display: none; }
.if__q:focus-visible { outline: 2px solid var(--nv-ink); outline-offset: -2px; border-radius: 8px; }
.if__plus { position: relative; width: 14px; height: 14px; flex-shrink: 0; }
.if__plus::before, .if__plus::after { content: ''; position: absolute; left: 0; top: 6.25px; width: 14px; height: 1.5px; background: currentColor; transition: transform 180ms ease; }
.if__plus::after { transform: rotate(90deg); }
details[open] .if__plus::after { transform: rotate(0deg); }
.if__a { padding: 0 4px 24px; font-size: 16px; line-height: 1.65; color: var(--nv-secondary); max-width: 62ch; }
.if__a :deep(a) { color: var(--nv-ink); text-decoration: underline; text-underline-offset: 3px; }
@media (max-width: 900px) {
  .if { grid-template-columns: 1fr; gap: 28px; }
  .if__q { font-size: 16.5px; min-height: 64px; }
}
@media (prefers-reduced-motion: reduce) {
  .if__plus::before, .if__plus::after { transition: none; }
}
</style>
