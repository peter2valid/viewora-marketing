<template>
  <section id="how-it-works" class="ip-section ip-section--soft" aria-labelledby="cw-title">
    <div class="ip-wrap">
      <div class="ip-head ip-head--split">
        <div>
          <p class="ip-eyebrow">Viewora Capture · How it works</p>
          <h2 id="cw-title" class="ip-h2">{{ heading }}</h2>
        </div>
        <p class="ip-lead">{{ lead }}</p>
      </div>

      <ol class="cw" role="list">
        <li v-for="(s, i) in steps" :key="s.title" class="cw__step">
          <div class="cw__top">
            <span class="cw__num">{{ String(i + 1).padStart(2, '0') }}</span>
            <NavSpatialIcon :name="s.icon" :size="26" :stroke="1.4" />
          </div>
          <h3 class="cw__title">{{ s.title }}</h3>
          <p class="cw__text">{{ s.text }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

<script setup lang="ts">
// No turnaround times here: they differ per job and are agreed in the quote.
withDefaults(defineProps<{
  heading?: string
  lead?: string
  steps?: { icon: string; title: string; text: string }[]
}>(), {
  heading: 'From site visit to a published tour.',
  lead: 'When you book a shoot, our team handles the whole production. You review the tour before anyone else sees it.',
  steps: () => [
    { icon: 'calendar', title: 'Plan', text: 'We agree which areas to capture, the route a visitor should take, and a time that suits your site.' },
    { icon: 'capture', title: 'Capture on site', text: 'A Viewora photographer shoots each space in 360° with professional equipment.' },
    { icon: 'builder', title: 'Build the tour', text: 'We link the scenes, place hotspots and set the starting view of every room.' },
    { icon: 'hotspot', title: 'Review', text: 'You walk through it and tell us what to change or leave out before it goes live.' },
    { icon: 'globe', title: 'Publish', text: 'You get a link to share and a code to embed the tour on your website.' },
  ],
})
</script>

<style scoped>
.cw { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 0; counter-reset: none; }
.cw__step { padding: 28px 28px 8px 0; border-top: 1px solid #101010; position: relative; }
.cw__step + .cw__step { padding-left: 28px; border-left: 1px solid var(--nv-line); }
.cw__top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 40px; color: var(--nv-ink); }
.cw__num { font-family: var(--font-mono); font-size: 13px; color: var(--nv-secondary); font-variant-numeric: tabular-nums; }
.cw__title { margin: 0 0 8px; font-size: 20px; font-weight: 650; letter-spacing: -0.02em; }
.cw__text { margin: 0; font-size: 15.5px; line-height: 1.55; color: var(--nv-secondary); }
@media (max-width: 1024px) {
  .cw { grid-template-columns: 1fr; }
  .cw__step, .cw__step + .cw__step {
    display: grid;
    grid-template-columns: 56px 1fr;
    column-gap: 12px;
    padding: 20px 0;
    border-left: 0;
    border-top: 1px solid var(--nv-line);
  }
  .cw__step:first-child { border-top-color: #101010; }
  .cw__top { grid-row: span 2; flex-direction: column; align-items: flex-start; justify-content: flex-start; gap: 10px; margin: 0; }
}
</style>
