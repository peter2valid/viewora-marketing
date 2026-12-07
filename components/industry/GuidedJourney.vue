<template>
  <section id="journey" class="ip-section gj" aria-labelledby="gj-title">
    <div class="ip-wrap">
      <div class="ip-head ip-head--split">
        <div>
          <p class="ip-eyebrow">{{ eyebrow }}</p>
          <h2 id="gj-title" class="ip-h2">{{ heading }}</h2>
        </div>
        <p class="ip-lead">{{ lead }}</p>
      </div>

      <div class="gj__body">
        <!-- Stage selector -->
        <div class="gj__stages" role="tablist" :aria-label="`${heading} stages`" @keydown="onKeydown">
          <button
            v-for="(s, i) in stages"
            :id="`gj-tab-${i}`"
            :key="s.label"
            :ref="(el) => (tabRefs[i] = el as HTMLButtonElement)"
            type="button"
            role="tab"
            class="gj__stage"
            :aria-selected="i === active"
            :aria-controls="`gj-panel-${i}`"
            :tabindex="i === active ? 0 : -1"
            @click="active = i"
          >
            <span class="gj__num">{{ String(i + 1).padStart(2, '0') }}</span>
            <span class="gj__stage-text">
              <span class="gj__stage-label">{{ s.label }}</span>
              <span class="gj__stage-room">{{ s.room }}</span>
            </span>
            <NavSpatialIcon :name="s.icon" :size="22" class="gj__stage-icon" />
          </button>
        </div>

        <!-- Current stage -->
        <div
          v-for="(s, i) in stages"
          v-show="i === active"
          :id="`gj-panel-${i}`"
          :key="`p-${s.label}`"
          class="gj__panel"
          role="tabpanel"
          :aria-labelledby="`gj-tab-${i}`"
        >
          <div class="gj__media">
            <NuxtImg :src="s.image" :alt="s.alt" width="1200" height="600" fit="cover" format="webp" loading="lazy" class="gj__img" />
            <span class="gj__step">Step {{ i + 1 }} of {{ stages.length }}</span>
          </div>
          <div class="gj__copy">
            <h3 class="gj__title">{{ s.title }}</h3>
            <p class="gj__text">{{ s.text }}</p>
            <figure v-if="s.narration?.length" class="gj__narration">
              <figcaption class="gj__narration-label">
                <NavSpatialIcon name="play" :size="18" />
                From the guided journey's narration
              </figcaption>
              <blockquote>
                <p v-for="line in s.narration" :key="line">{{ line }}</p>
              </blockquote>
            </figure>
          </div>
        </div>
      </div>

      <div class="gj__toolbar">
        <div class="gj__nav">
          <button type="button" class="gj__arrow" :disabled="active === 0" aria-label="Previous step" @click="go(-1)">
            <NavSpatialIcon name="chevron-left" :size="20" :stroke="1.75" />
          </button>
          <button type="button" class="gj__arrow" :disabled="active === stages.length - 1" aria-label="Next step" @click="go(1)">
            <NavSpatialIcon name="chevron-right" :size="20" :stroke="1.75" />
          </button>
        </div>
        <a v-if="tourHref" :href="tourHref" target="_blank" rel="noopener" class="ip-link">
          {{ tourLabel }}
          <NavSpatialIcon name="arrow-up-right" :size="18" :stroke="1.75" />
          <span class="sr-only">(opens in a new tab)</span>
        </a>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { JourneyStage } from '~/utils/industryPages'

const props = withDefaults(defineProps<{
  eyebrow?: string
  heading: string
  lead: string
  stages: JourneyStage[]
  tourHref?: string
  tourLabel?: string
}>(), {
  eyebrow: 'Guided journeys',
  tourLabel: 'Take the guided visit',
})

const active = ref(0)
const tabRefs: HTMLButtonElement[] = []
function go(d: number) {
  active.value = Math.min(props.stages.length - 1, Math.max(0, active.value + d))
}
// Arrow keys move between stages, as tabs should.
function onKeydown(e: KeyboardEvent) {
  const keys: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }
  if (e.key in keys) {
    e.preventDefault()
    go(keys[e.key])
  } else if (e.key === 'Home' || e.key === 'End') {
    e.preventDefault()
    active.value = e.key === 'Home' ? 0 : props.stages.length - 1
  } else return
  nextTick(() => tabRefs[active.value]?.focus())
}
</script>

<style scoped>
.gj__body { display: grid; grid-template-columns: minmax(260px, 340px) minmax(0, 1fr); gap: 48px; align-items: start; }
.gj__stages { display: grid; border-top: 1px solid var(--nv-divider); }
.gj__stage {
  display: grid;
  grid-template-columns: 36px minmax(0, 1fr) auto;
  align-items: center;
  gap: 12px;
  min-height: 72px;
  padding: 12px 12px 12px 4px;
  border: 0;
  border-bottom: 1px solid var(--nv-divider);
  background: none;
  color: var(--nv-secondary);
  font: inherit;
  text-align: left;
  cursor: pointer;
  position: relative;
  transition: color 150ms ease, background-color 150ms ease;
}
.gj__stage:hover { color: var(--nv-ink); background: var(--nv-hover); }
.gj__stage[aria-selected='true'] { color: var(--nv-ink); }
.gj__stage[aria-selected='true']::before {
  content: '';
  position: absolute;
  left: -16px;
  top: 18px;
  bottom: 18px;
  width: 3px;
  border-radius: 2px;
  background: #101010;
}
.gj__stage:focus-visible { outline: 2px solid var(--nv-ink); outline-offset: -2px; }
.gj__num { font-family: var(--font-mono); font-size: 13px; font-variant-numeric: tabular-nums; }
.gj__stage-text { display: grid; gap: 2px; }
.gj__stage-label { font-size: 19px; font-weight: 650; letter-spacing: -0.02em; }
.gj__stage-room { font-size: 13.5px; color: var(--nv-tertiary); }
.gj__stage-icon { opacity: 0.55; }
.gj__stage[aria-selected='true'] .gj__stage-icon { opacity: 1; }

.gj__panel { display: grid; gap: 28px; }
.gj__media { position: relative; border-radius: 20px; overflow: hidden; background: #e6e7e4; }
.gj__img { display: block; width: 100%; height: auto; aspect-ratio: 2 / 1; object-fit: cover; }
.gj__step {
  position: absolute;
  left: 14px;
  top: 14px;
  padding: 6px 10px;
  border-radius: 9px;
  background: rgba(16, 16, 16, 0.78);
  color: #fff;
  font-size: 13px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
.gj__copy { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 32px; align-items: start; }
.gj__title { margin: 0 0 10px; font-size: 28px; font-weight: 700; letter-spacing: -0.03em; line-height: 1.1; }
.gj__text { margin: 0; font-size: 16.5px; line-height: 1.6; color: var(--nv-secondary); }
.gj__copy > .gj__title, .gj__copy > .gj__text { grid-column: 1; }
.gj__narration { grid-column: 2; grid-row: 1 / span 2; margin: 0; padding: 0 0 0 24px; border-left: 1px solid var(--nv-divider); }
.gj__narration-label { display: flex; align-items: center; gap: 8px; margin-bottom: 10px; font-size: 12.5px; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; color: var(--nv-tertiary); }
.gj__narration blockquote { margin: 0; }
.gj__narration p { margin: 0 0 8px; font-size: 15.5px; line-height: 1.55; color: var(--nv-ink); }

.gj__toolbar { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-top: 28px; padding-top: 20px; border-top: 1px solid var(--nv-divider); flex-wrap: wrap; }
.gj__nav { display: flex; gap: 8px; }
.gj__arrow {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border: 1px solid var(--nv-line);
  border-radius: 14px;
  background: #fff;
  color: var(--nv-ink);
  cursor: pointer;
}
.gj__arrow:hover:not(:disabled) { background: var(--nv-hover); }
.gj__arrow:disabled { opacity: 0.35; cursor: default; }
.gj__arrow:focus-visible { outline: 2px solid var(--nv-ink); outline-offset: 2px; }

@media (max-width: 1024px) {
  .gj__body { grid-template-columns: 1fr; gap: 28px; }
  .gj__stages { grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); border-top: 0; }
  .gj__stage { grid-template-columns: 1fr; min-height: 64px; padding: 10px 8px; border-bottom: 2px solid var(--nv-divider); text-align: left; }
  .gj__stage[aria-selected='true'] { border-bottom-color: #101010; }
  .gj__stage[aria-selected='true']::before { display: none; }
  .gj__stage-icon, .gj__stage-room { display: none; }
  .gj__stage-label { font-size: 15px; }
}
@media (max-width: 767px) {
  .gj__stages { grid-auto-flow: row; grid-template-columns: repeat(auto-fit, minmax(96px, 1fr)); }
  .gj__copy { grid-template-columns: 1fr; gap: 20px; }
  .gj__narration { grid-column: 1; grid-row: auto; padding: 16px 0 0; border-left: 0; border-top: 1px solid var(--nv-divider); }
  .gj__title { font-size: 24px; }
  .gj__img { aspect-ratio: 16 / 10; }
}
@media (prefers-reduced-motion: reduce) {
  .gj__stage { transition: none; }
}
</style>
