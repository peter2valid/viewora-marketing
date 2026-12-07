<template>
  <section id="benefits" class="ip-section" :class="{ 'ip-section--soft': soft }" aria-labelledby="ib-title">
    <div class="ip-wrap">
      <div class="ip-head ip-head--split">
        <div>
          <p class="ip-eyebrow">{{ eyebrow }}</p>
          <h2 id="ib-title" class="ip-h2">{{ heading }}</h2>
        </div>
        <p v-if="lead" class="ip-lead">{{ lead }}</p>
      </div>
      <!-- Open grid: hairlines and type do the work, not boxes. -->
      <ul class="ib" role="list">
        <li v-for="b in items" :key="b.title" class="ib__item">
          <NavSpatialIcon :name="b.icon" :size="34" :stroke="1.35" class="ib__icon" />
          <h3 class="ib__title">{{ b.title }}</h3>
          <p class="ib__text">{{ b.text }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  eyebrow?: string
  heading: string
  lead?: string
  items: { icon: string; title: string; text: string }[]
  soft?: boolean
}>(), { eyebrow: 'Why it helps', soft: false })
</script>

<style scoped>
.ib { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0 48px; }
.ib__item { padding: 32px 0 40px; border-top: 1px solid var(--nv-line); }
.ib__icon { color: var(--nv-ink); margin-bottom: 28px; }
.ib__title { margin: 0 0 10px; font-size: 21px; font-weight: 650; letter-spacing: -0.025em; line-height: 1.2; }
.ib__text { margin: 0; font-size: 16px; line-height: 1.6; color: var(--nv-secondary); max-width: 38ch; }
@media (max-width: 1024px) { .ib { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 640px) {
  .ib { grid-template-columns: 1fr; }
  .ib__item { display: grid; grid-template-columns: 40px 1fr; column-gap: 16px; padding: 24px 0; }
  .ib__icon { grid-row: span 2; margin: 2px 0 0; width: 30px; height: 30px; }
}
</style>
