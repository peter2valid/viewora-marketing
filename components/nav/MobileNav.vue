<template>
  <div
    id="site-mobile-nav"
    ref="rootRef"
    class="mn"
    role="dialog"
    aria-modal="true"
    aria-label="Site menu"
    @keydown="onKeydown"
  >
    <div class="mn-views">
      <!-- Level 1: the six sections, in large type -->
      <nav class="mn-view mn-view--root" :class="{ 'is-behind': drill }" aria-label="Main" :inert="!!drill || undefined">
        <ul class="mn-root" role="list">
          <li v-for="menu in menus" :key="menu.id">
            <button
              :ref="(el) => setTriggerRef(menu.id, el)"
              type="button"
              class="mn-root__item"
              :aria-controls="`mn-${menu.id}`"
              :aria-expanded="drill === menu.id"
              @click="openDrill(menu.id)"
            >
              <span class="mn-root__text">
                <span class="mn-root__label">{{ menu.label }}</span>
                <span class="mn-root__summary">{{ menu.summary }}</span>
              </span>
              <NavSpatialIcon name="chevron-right" :size="22" :stroke="1.6" class="mn-root__chev" />
            </button>
          </li>
          <li v-for="d in direct" :key="d.to">
            <NuxtLink :to="d.to" class="mn-root__item" @click="$emit('navigate')">
              <span class="mn-root__text">
                <span class="mn-root__label">{{ d.label }}</span>
                <span class="mn-root__summary">Software plans, and how shoot quotes work.</span>
              </span>
            </NuxtLink>
          </li>
        </ul>
      </nav>

      <!-- Level 2: one section's links, grouped -->
      <section
        v-for="menu in menus"
        v-show="drill === menu.id"
        :id="`mn-${menu.id}`"
        :key="menu.id"
        class="mn-view mn-view--drill"
        :aria-labelledby="`mn-${menu.id}-title`"
      >
        <button :ref="(el) => setBackRef(menu.id, el)" type="button" class="mn-back" @click="closeDrill">
          <NavSpatialIcon name="chevron-left" :size="20" :stroke="1.75" />
          All menus
        </button>
        <h2 :id="`mn-${menu.id}-title`" class="mn-title">{{ menu.label }}</h2>
        <p class="mn-summary">{{ menu.summary }}</p>

        <NuxtLink v-if="menu.overview" :to="menu.overview.to" class="mn-overview" @click="$emit('navigate')">
          {{ menu.overview.label }}
          <NavSpatialIcon name="arrow-right" :size="18" :stroke="1.75" />
        </NuxtLink>

        <ul v-if="menu.tours" class="mn-tours" role="list" aria-label="Live tours">
          <li v-for="tour in menu.tours" :key="tour.href">
            <a :href="tour.href" target="_blank" rel="noopener" class="mn-tour" @click="$emit('navigate')">
              <NuxtImg :src="tour.image" :alt="tour.alt" width="160" height="112" fit="cover" format="webp" loading="lazy" class="mn-tour__img" />
              <span class="mn-tour__text">
                <span class="mn-tour__name">{{ tour.name }}</span>
                <span class="mn-tour__meta">{{ tour.industry }} · {{ tour.type }}</span>
              </span>
              <NavSpatialIcon name="arrow-up-right" :size="18" :stroke="1.75" class="mn-tour__arrow" />
              <span class="sr-only">(opens in a new tab)</span>
            </a>
          </li>
        </ul>

        <div v-for="group in visibleGroups(menu)" :key="group.label" class="mn-group">
          <p class="mn-label">{{ group.label }}</p>
          <ul class="mn-links" role="list">
            <li v-for="link in group.links" :key="link.to + link.label">
              <NuxtLink :to="link.to" class="mn-link" @click="$emit('navigate')">
                <NavSpatialIcon v-if="link.icon" :name="link.icon" :size="20" class="mn-link__icon" />
                <span>{{ link.label }}</span>
                <span v-if="link.meta" class="mn-link__meta">{{ link.meta }}</span>
              </NuxtLink>
            </li>
          </ul>
        </div>

        <div v-if="menu.feature?.links" class="mn-group">
          <p class="mn-label">{{ menu.feature.eyebrow }}</p>
          <ul class="mn-chips" role="list">
            <li v-for="l in menu.feature.links" :key="l.to">
              <NuxtLink :to="l.to" class="mn-chip" @click="$emit('navigate')">{{ l.label }}</NuxtLink>
            </li>
          </ul>
        </div>
      </section>
    </div>

    <!-- Actions stay put at the bottom, clear of the home indicator -->
    <div class="mn-actions">
      <a :href="quoteUrl" class="mn-btn mn-btn--primary" @click="$emit('navigate', 'nav_get_quote_mobile')">
        Get a quote
        <NavSpatialIcon name="arrow-right" :size="18" :stroke="1.75" />
      </a>
      <div class="mn-actions__row">
        <a :href="registerUrl" class="mn-btn mn-btn--secondary" @click="$emit('navigate', 'nav_start_free_mobile')">Start free</a>
        <a :href="loginUrl" class="mn-btn mn-btn--text" @click="$emit('navigate')">Log in</a>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { NavMenu } from '~/utils/navigation'

const props = defineProps<{
  menus: NavMenu[]
  direct: { label: string; to: string }[]
  quoteUrl: string
  registerUrl: string
  loginUrl: string
}>()
const emit = defineEmits<{ navigate: [track?: string]; close: [] }>()

const rootRef = ref<HTMLElement | null>(null)
const drill = ref<string | null>(null)
const triggerRefs: Record<string, HTMLElement | null> = {}
const backRefs: Record<string, HTMLElement | null> = {}
const setTriggerRef = (id: string, el: any) => { triggerRefs[id] = el as HTMLElement | null }
const setBackRef = (id: string, el: any) => { backRefs[id] = el as HTMLElement | null }

// Explore's single group repeats its overview link; drop it on phones.
const visibleGroups = (menu: NavMenu) =>
  menu.layout === 'gallery' ? menu.groups.map(g => ({ ...g, links: g.links.filter(l => l.to !== menu.overview?.to) })) : menu.groups

function openDrill(id: string) {
  drill.value = id
  nextTick(() => backRefs[id]?.focus())
}
function closeDrill() {
  const id = drill.value
  drill.value = null
  nextTick(() => { if (id) triggerRefs[id]?.focus() })
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    e.preventDefault()
    if (drill.value) closeDrill()
    else emit('close')
  }
}

function focusFirst() {
  const first = rootRef.value?.querySelector<HTMLElement>('.mn-root__item')
  first?.focus()
}
function reset() { drill.value = null }

defineExpose({ focusFirst, reset, rootRef })
void props
</script>

<style scoped>
.mn a:hover { opacity: 1; }
.mn {
  position: fixed;
  inset: 0;
  z-index: 1;
  display: flex;
  flex-direction: column;
  background: #fff;
  /* Room for the header bar, which stays on top of the menu. */
  padding-top: calc(var(--nv-bar-h) + var(--nv-gap) + 8px);
}

.mn-views { position: relative; flex: 1; min-height: 0; overflow: hidden; }
.mn-view {
  position: absolute;
  inset: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 8px 20px 24px;
  transition: transform 200ms cubic-bezier(0.2, 0, 0, 1), opacity 200ms ease;
}
.mn-view--root.is-behind { transform: translateX(-24%); opacity: 0; pointer-events: none; }
.mn-view--drill { background: #fff; animation: mn-in 200ms cubic-bezier(0.2, 0, 0, 1); }
@keyframes mn-in { from { transform: translateX(24px); opacity: 0; } to { transform: none; opacity: 1; } }

.mn-root { list-style: none; margin: 0; padding: 0; }
.mn-root li + li { border-top: 1px solid var(--nv-divider); }
.mn-root__item {
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  min-height: 72px;
  padding: 12px 4px;
  background: none;
  border: 0;
  text-align: left;
  color: var(--nv-ink);
  font: inherit;
  text-decoration: none;
  cursor: pointer;
  border-radius: 12px;
}
.mn-root__item:active { background: var(--nv-hover); }
.mn-root__item:focus-visible { outline: 2px solid var(--nv-ink); outline-offset: -2px; }
.mn-root__text { display: grid; gap: 3px; }
.mn-root__label { font-size: 28px; font-weight: 700; letter-spacing: -0.035em; line-height: 1.1; }
.mn-root__summary { font-size: 14px; color: var(--nv-secondary); line-height: 1.4; }
.mn-root__chev { color: var(--nv-tertiary); }

.mn-back {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 48px;
  margin-left: -10px;
  padding: 0 12px 0 6px;
  background: none;
  border: 0;
  border-radius: 12px;
  font: inherit;
  font-size: 15px;
  font-weight: 550;
  color: var(--nv-secondary);
  cursor: pointer;
}
.mn-back:active { background: var(--nv-hover); }
.mn-back:focus-visible { outline: 2px solid var(--nv-ink); outline-offset: 0; }
.mn-title { margin: 6px 0 4px; font-size: 32px; font-weight: 700; letter-spacing: -0.04em; line-height: 1.05; color: var(--nv-ink); }
.mn-summary { margin: 0 0 16px; font-size: 15px; color: var(--nv-secondary); line-height: 1.45; }

.mn-overview {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 52px;
  padding: 0 16px;
  margin-bottom: 8px;
  border-radius: 14px;
  background: var(--nv-soft);
  color: var(--nv-ink);
  font-size: 16px;
  font-weight: 600;
  text-decoration: none;
}
.mn-overview:active { background: var(--nv-press); }
.mn-overview:focus-visible { outline: 2px solid var(--nv-ink); outline-offset: 2px; }

.mn-group { margin-top: 20px; }
.mn-label {
  margin: 0 0 4px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  color: var(--nv-tertiary);
}
.mn-links { list-style: none; margin: 0; padding: 0; }
.mn-link {
  display: flex;
  align-items: center;
  gap: 14px;
  min-height: 52px;
  padding: 0 4px;
  border-radius: 12px;
  color: var(--nv-ink);
  font-size: 17px;
  font-weight: 550;
  letter-spacing: -0.01em;
  text-decoration: none;
}
.mn-link:active { background: var(--nv-hover); }
.mn-link:focus-visible { outline: 2px solid var(--nv-ink); outline-offset: -2px; }
.mn-link__icon { color: var(--nv-secondary); }
.mn-link__meta { margin-left: auto; font-size: 13px; font-weight: 400; color: var(--nv-tertiary); font-variant-numeric: tabular-nums; }

.mn-chips { list-style: none; display: flex; flex-wrap: wrap; gap: 8px; margin: 8px 0 0; padding: 0; }
.mn-chip {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0 14px;
  border-radius: 12px;
  background: var(--nv-soft);
  color: var(--nv-ink);
  font-size: 15px;
  font-weight: 550;
  text-decoration: none;
}
.mn-chip:active { background: var(--nv-press); }
.mn-chip:focus-visible { outline: 2px solid var(--nv-ink); outline-offset: 2px; }

.mn-tours { list-style: none; margin: 8px 0 0; padding: 0; display: grid; gap: 4px; }
.mn-tour { display: flex; align-items: center; gap: 14px; padding: 8px 4px; border-radius: 14px; color: var(--nv-ink); text-decoration: none; }
.mn-tour:active { background: var(--nv-hover); }
.mn-tour:focus-visible { outline: 2px solid var(--nv-ink); outline-offset: -2px; }
.mn-tour__img { width: 80px; height: 56px; object-fit: cover; border-radius: 10px; background: #e6e7e4; flex-shrink: 0; }
.mn-tour__text { display: grid; gap: 2px; flex: 1; min-width: 0; }
.mn-tour__name { font-size: 16px; font-weight: 600; letter-spacing: -0.01em; }
.mn-tour__meta { font-size: 13px; color: var(--nv-secondary); }
.mn-tour__arrow { color: var(--nv-tertiary); }

.mn-actions {
  display: grid;
  gap: 8px;
  padding: 12px 20px calc(12px + env(safe-area-inset-bottom));
  border-top: 1px solid var(--nv-divider);
  background: #fff;
}
.mn-actions__row { display: grid; grid-template-columns: 1fr auto; gap: 8px; }
.mn-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 52px;
  padding: 0 20px;
  border-radius: 14px;
  font-size: 16px;
  font-weight: 600;
  text-decoration: none;
}
.mn-btn:focus-visible { outline: 2px solid var(--nv-ink); outline-offset: 2px; }
.mn-btn--primary { background: var(--nv-ink); color: #fff; }
.mn-btn--primary:active { background: #2a2a2a; }
.mn-btn--secondary { min-height: 48px; background: #fff; color: var(--nv-ink); border: 1px solid var(--nv-line); font-weight: 550; }
.mn-btn--secondary:active { background: var(--nv-hover); }
.mn-btn--text { min-height: 48px; color: var(--nv-ink); font-weight: 550; padding: 0 18px; }
.mn-btn--text:active { background: var(--nv-hover); }

@media (min-width: 640px) {
  .mn-view { padding-left: 32px; padding-right: 32px; }
  .mn-actions { padding-left: 32px; padding-right: 32px; grid-template-columns: 1fr 1fr; }
  .mn-actions__row { grid-template-columns: 1fr auto; }
  /* Tablets: two columns of links once a section is open. */
  .mn-view--drill { display: grid; grid-template-columns: 1fr 1fr; column-gap: 32px; align-content: start; }
  .mn-back, .mn-title, .mn-summary, .mn-overview, .mn-tours { grid-column: 1 / -1; }
  .mn-back { justify-self: start; }
  .mn-tours { grid-template-columns: repeat(3, 1fr); }
  .mn-tour { flex-direction: column; align-items: flex-start; }
  .mn-tour__img { width: 100%; height: auto; aspect-ratio: 3 / 2; }
  .mn-tour__arrow { display: none; }
}

@media (prefers-reduced-motion: reduce) {
  .mn-view, .mn-view--drill { transition: none; animation: none; }
}
</style>
