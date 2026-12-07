<template>
  <!-- Longer reading for people (and search engines) who want the detail.
       Heading left, text right: an article column, not a boxed card. -->
  <section :id="id" class="ip-section" aria-labelledby="ie-ed-title">
    <div class="ip-wrap ed">
      <div class="ed__side">
        <p class="ip-eyebrow">{{ eyebrow }}</p>
        <h2 id="ie-ed-title" class="ed__h">{{ heading }}</h2>
      </div>
      <div class="ed__body">
        <slot />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
withDefaults(defineProps<{ heading: string; eyebrow?: string; id?: string }>(), { eyebrow: 'In detail', id: 'detail' })
</script>

<style scoped>
.ed { display: grid; grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr); gap: 32px 80px; align-items: start; }
.ed__side { position: sticky; top: 140px; }
.ed__h { margin: 0; font-size: clamp(30px, 3.4vw, 44px); font-weight: 700; letter-spacing: -0.035em; line-height: 1.08; max-width: 16ch; }
.ed__body { max-width: 66ch; }
.ed__body :deep(h3) { margin: 40px 0 12px; font-size: 22px; font-weight: 650; letter-spacing: -0.02em; line-height: 1.25; }
.ed__body :deep(h3:first-child) { margin-top: 0; }
.ed__body :deep(p) { margin: 0 0 18px; font-size: 17px; line-height: 1.7; color: #3d413e; }
.ed__body :deep(a) { color: var(--nv-ink); font-weight: 550; text-decoration: underline; text-underline-offset: 3px; }
.ed__body :deep(a:hover) { opacity: 1; }
@media (max-width: 900px) {
  .ed { grid-template-columns: 1fr; }
  .ed__side { position: static; }
  .ed__body :deep(p) { font-size: 16.5px; }
}
</style>
