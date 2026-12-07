<template>
  <div class="mm" :class="`mm--${menu.layout}`">
    <!-- Explore: a small gallery of real, published tours -->
    <template v-if="menu.layout === 'gallery'">
      <div class="mm-intro">
        <p class="mm-eyebrow">{{ menu.feature?.eyebrow }}</p>
        <p class="mm-headline">{{ menu.feature?.headline }}</p>
        <p class="mm-body">{{ menu.feature?.body }}</p>
        <ul class="mm-list mm-list--compact" role="list">
          <li v-for="link in menu.groups[0].links" :key="link.to">
            <NuxtLink :to="link.to" class="mm-row" @click="$emit('navigate')">
              <NavSpatialIcon v-if="link.icon" :name="link.icon" :size="20" />
              <span class="mm-row__title">{{ link.label }}</span>
            </NuxtLink>
          </li>
        </ul>
      </div>
      <ul class="mm-tours" role="list" aria-label="Live tours">
        <li v-for="tour in menu.tours" :key="tour.href">
          <a :href="tour.href" class="mm-tour" target="_blank" rel="noopener" @click="$emit('navigate', 'tour')">
            <span class="mm-tour__frame">
              <NuxtImg
                :src="tour.image"
                :alt="tour.alt"
                width="480"
                height="320"
                fit="cover"
                format="webp"
                loading="lazy"
                class="mm-tour__img"
              />
              <span class="mm-tour__badge" aria-hidden="true">360°</span>
            </span>
            <span class="mm-tour__meta">{{ tour.industry }} · {{ tour.type }}</span>
            <span class="mm-tour__name">
              {{ tour.name }}
              <NavSpatialIcon name="arrow-up-right" :size="16" :stroke="1.75" class="mm-tour__arrow" />
            </span>
            <span class="sr-only">(opens the live tour in a new tab)</span>
          </a>
        </li>
      </ul>
    </template>

    <!-- Platform, Services, Industries, Resources -->
    <template v-else>
      <div class="mm-groups">
        <section v-for="group in menu.groups" :key="group.label" class="mm-group" :aria-labelledby="`${menu.id}-${slug(group.label)}`">
          <p :id="`${menu.id}-${slug(group.label)}`" class="mm-label">{{ group.label }}</p>
          <ul class="mm-list" :class="`mm-list--${group.style || 'rich'}`" role="list">
            <li v-for="link in group.links" :key="link.to + link.label">
              <NuxtLink :to="link.to" class="mm-row" @click="$emit('navigate')">
                <NavSpatialIcon v-if="link.icon" :name="link.icon" :size="group.style === 'rich' ? 22 : 20" class="mm-row__icon" />
                <span class="mm-row__text">
                  <span class="mm-row__title">{{ link.label }}</span>
                  <span v-if="group.style === 'rich' && link.description" class="mm-row__desc">{{ link.description }}</span>
                  <span v-if="link.meta" class="mm-row__meta">{{ link.meta }}</span>
                </span>
              </NuxtLink>
            </li>
          </ul>
        </section>
      </div>

      <aside v-if="menu.feature" class="mm-feature" :aria-label="menu.feature.eyebrow">
        <figure v-if="menu.feature.image" class="mm-feature__media">
          <NuxtImg
            :src="menu.feature.image.src"
            :alt="menu.feature.image.alt"
            width="640"
            height="340"
            fit="cover"
            format="webp"
            loading="lazy"
            class="mm-feature__img"
          />
          <figcaption class="mm-feature__caption">{{ menu.feature.image.caption }}</figcaption>
        </figure>
        <p class="mm-eyebrow">{{ menu.feature.eyebrow }}</p>
        <p class="mm-headline">{{ menu.feature.headline }}</p>
        <p class="mm-body">{{ menu.feature.body }}</p>
        <ul v-if="menu.feature.links" class="mm-chips" role="list">
          <li v-for="l in menu.feature.links" :key="l.to">
            <NuxtLink :to="l.to" class="mm-chip" @click="$emit('navigate')">{{ l.label }}</NuxtLink>
          </li>
        </ul>
        <NuxtLink
          :to="menu.feature.cta.to"
          class="mm-cta"
          :class="{ 'mm-cta--solid': menu.feature.cta.external }"
          @click="$emit('navigate', menu.feature.cta.track)"
        >
          {{ menu.feature.cta.label }}
          <NavSpatialIcon name="arrow-right" :size="18" :stroke="1.75" class="mm-cta__arrow" />
        </NuxtLink>
      </aside>
    </template>
  </div>
</template>

<script setup lang="ts">
import type { NavMenu } from '~/utils/navigation'

defineProps<{ menu: NavMenu }>()
defineEmits<{ navigate: [track?: string] }>()

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-')
</script>

<style scoped>
.mm a:hover { opacity: 1; }
.mm {
  display: grid;
  gap: 0;
  padding: 32px 36px 36px;
}
.mm--two-plus-feature { grid-template-columns: minmax(0, 1fr) minmax(340px, 400px); }
.mm--three-plus-feature { grid-template-columns: minmax(0, 1fr) minmax(320px, 380px); }
.mm--gallery { grid-template-columns: minmax(220px, 280px) minmax(0, 1fr); gap: 40px; }

/* Groups sit in columns split by a single hairline, not boxed in cards. */
.mm-groups {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(0, 1fr);
  padding-right: 32px;
}
.mm-group { padding: 0 24px; min-width: 0; }
.mm-group:first-child { padding-left: 0; }
.mm-group + .mm-group { border-left: 1px solid var(--nv-divider); }

.mm-label {
  margin: 0 0 14px;
  padding-left: 12px;
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  color: var(--nv-tertiary);
  line-height: 1.2;
}

.mm-list { list-style: none; margin: 0; padding: 0; display: grid; gap: 2px; }

.mm-row {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 11px 12px;
  border-radius: 12px;
  color: var(--nv-ink);
  text-decoration: none;
  transition: background-color 140ms ease;
}
.mm-list--compact .mm-row { align-items: center; min-height: 44px; padding: 9px 12px; gap: 12px; }
.mm-row:hover { background: var(--nv-hover); opacity: 1; }
.mm-row:active { background: var(--nv-press); }
.mm-row:focus-visible { outline: 2px solid var(--nv-ink); outline-offset: -2px; }
.mm-row__icon { color: var(--nv-ink); margin-top: 1px; }
.mm-list--compact .mm-row__icon { margin-top: 0; color: var(--nv-secondary); }
.mm-row:hover .mm-row__icon { color: var(--nv-ink); }
.mm-row__text { display: grid; gap: 3px; min-width: 0; }
.mm-row__title { font-size: 15.5px; font-weight: 600; letter-spacing: -0.012em; line-height: 1.3; }
.mm-list--compact .mm-row__title { font-size: 15px; font-weight: 550; }
.mm-row__meta {
  font-size: 12.5px;
  color: var(--nv-tertiary);
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}
.mm-row__desc { font-size: 13.5px; font-weight: 400; color: var(--nv-secondary); line-height: 1.45; }

/* Featured: a neutral surface with large type; the only "card" in the panel. */
.mm-feature {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  background: var(--nv-soft);
  border-radius: 18px;
  padding: 16px 16px 22px;
  min-width: 0;
}
.mm-feature:not(:has(.mm-feature__media)) { padding: 26px 24px 24px; }
.mm-feature__media { position: relative; margin: 0 0 18px; width: 100%; }
.mm-feature__img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 8;
  object-fit: cover;
  border-radius: 14px;
  background: #e6e7e4;
}
.mm-feature__caption {
  position: absolute;
  left: 10px;
  bottom: 10px;
  padding: 5px 9px;
  border-radius: 8px;
  background: rgba(16, 16, 16, 0.72);
  color: #fff;
  font-size: 12px;
  font-weight: 500;
  line-height: 1.2;
}
.mm-feature .mm-eyebrow, .mm-feature .mm-headline, .mm-feature .mm-body { padding: 0 8px; }
.mm-feature:not(:has(.mm-feature__media)) .mm-eyebrow,
.mm-feature:not(:has(.mm-feature__media)) .mm-headline,
.mm-feature:not(:has(.mm-feature__media)) .mm-body { padding: 0; }

.mm-eyebrow {
  margin: 0 0 8px;
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  color: var(--nv-tertiary);
}
.mm-headline {
  margin: 0 0 10px;
  font-size: 30px;
  font-weight: 750;
  letter-spacing: -0.035em;
  line-height: 1.05;
  color: var(--nv-ink);
}
.mm-body { margin: 0 0 18px; font-size: 14px; line-height: 1.5; color: var(--nv-secondary); max-width: 34ch; }

.mm-chips { list-style: none; display: flex; flex-wrap: wrap; gap: 6px; margin: 0 0 20px; padding: 0; }
.mm-chip {
  display: inline-flex;
  align-items: center;
  min-height: 36px;
  padding: 0 12px;
  border-radius: 10px;
  background: #fff;
  color: var(--nv-ink);
  font-size: 14px;
  font-weight: 550;
  text-decoration: none;
  transition: background-color 140ms ease;
}
.mm-chip:hover { background: var(--nv-hover); opacity: 1; }
.mm-chip:focus-visible { outline: 2px solid var(--nv-ink); outline-offset: 2px; }

.mm-cta {
  margin-top: auto;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 44px;
  padding: 0 8px;
  border-radius: 10px;
  font-size: 15px;
  font-weight: 600;
  color: var(--nv-ink);
  text-decoration: none;
}
.mm-cta:hover { opacity: 1; }
.mm-cta__arrow { transition: transform 160ms ease; }
.mm-cta:hover .mm-cta__arrow { transform: translateX(2px); }
.mm-cta:focus-visible { outline: 2px solid var(--nv-ink); outline-offset: 2px; }
.mm-cta--solid {
  margin-left: 8px;
  padding: 0 18px;
  border-radius: 12px;
  background: var(--nv-ink);
  color: #fff;
}
.mm-cta--solid:hover { background: #262626; color: #fff; }

/* Explore */
.mm-intro { display: flex; flex-direction: column; }
.mm-intro .mm-headline { font-size: 34px; }
.mm-intro .mm-list { margin-top: auto; margin-left: -12px; }
.mm-tours { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 22px 20px; }
.mm-tour { display: flex; flex-direction: column; gap: 4px; color: var(--nv-ink); text-decoration: none; border-radius: 16px; }
.mm-tour:hover { opacity: 1; }
.mm-tour:focus-visible { outline: 2px solid var(--nv-ink); outline-offset: 4px; }
.mm-tour__frame { position: relative; display: block; overflow: hidden; border-radius: 14px; margin-bottom: 8px; background: #e6e7e4; }
.mm-tour__img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 2 / 1;
  object-fit: cover;
  transform: scale(1.001);
  transition: transform 220ms ease-out;
}
/* A small turn of the view: the picture slides a few pixels, as in a pan. */
.mm-tour:hover .mm-tour__img { transform: scale(1.06) translateX(-2%); }
.mm-tour__badge {
  position: absolute;
  top: 10px;
  left: 10px;
  padding: 4px 7px;
  border-radius: 7px;
  background: rgba(16, 16, 16, 0.72);
  color: #fff;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.02em;
}
.mm-tour__meta { font-size: 12.5px; color: var(--nv-secondary); }
.mm-tour__name { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 16px; font-weight: 600; letter-spacing: -0.015em; }
.mm-tour__arrow { color: var(--nv-secondary); transition: transform 160ms ease, color 160ms ease; }
.mm-tour:hover .mm-tour__arrow { transform: translate(2px, -2px); color: var(--nv-ink); }

@media (max-width: 1360px) {
  .mm { padding: 28px 28px 30px; }
  .mm--three-plus-feature { grid-template-columns: minmax(0, 1fr) minmax(280px, 320px); }
  .mm-group { padding: 0 16px; }
  .mm-groups { padding-right: 24px; }
  .mm-headline { font-size: 28px; }
}

@media (prefers-reduced-motion: reduce) {
  .mm-row, .mm-tour__img, .mm-tour__arrow, .mm-cta__arrow, .mm-chip { transition: none; }
  .mm-tour:hover .mm-tour__img { transform: none; }
}
</style>
