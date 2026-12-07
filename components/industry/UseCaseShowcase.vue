<template>
  <section id="use-cases" class="ip-section" :class="{ 'ip-section--soft': soft }" aria-labelledby="uc-title">
    <div class="ip-wrap">
      <div class="ip-head">
        <p class="ip-eyebrow">{{ eyebrow }}</p>
        <h2 id="uc-title" class="ip-h2">{{ heading }}</h2>
      </div>

      <div class="uc" :class="{ 'uc--flip': flip }">
        <figure class="uc__media">
          <NuxtImg
            v-for="(u, i) in items"
            v-show="i === active"
            :key="u.title"
            :src="u.image"
            :alt="u.alt"
            width="1200"
            height="900"
            fit="cover"
            format="webp"
            loading="lazy"
            class="uc__img"
          />
          <figcaption v-if="items[active].caption" class="uc__caption">{{ items[active].caption }}</figcaption>
        </figure>

        <div class="uc__list">
          <div v-for="(u, i) in items" :key="u.title" class="uc__item" :class="{ 'is-open': i === active }">
            <h3 class="uc__h">
              <button
                :id="`uc-btn-${i}`"
                type="button"
                class="uc__btn"
                :aria-expanded="i === active"
                :aria-controls="`uc-panel-${i}`"
                @click="active = i"
              >
                <span>{{ u.title }}</span>
                <NavSpatialIcon name="chevron-down" :size="18" :stroke="1.75" class="uc__chev" />
              </button>
            </h3>
            <div v-show="i === active" :id="`uc-panel-${i}`" class="uc__panel" role="region" :aria-labelledby="`uc-btn-${i}`">
              <p>{{ u.text }}</p>
              <NuxtLink v-if="u.link" :to="u.link.to" class="ip-link">
                {{ u.link.label }}
                <NavSpatialIcon name="arrow-right" :size="18" :stroke="1.75" />
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  eyebrow?: string
  heading: string
  items: { title: string; text: string; image: string; alt: string; caption?: string; link?: { label: string; to: string } }[]
  soft?: boolean
  flip?: boolean
}>(), { eyebrow: 'Who it is for', soft: false, flip: false })

const active = ref(0)
</script>

<style scoped>
.uc { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); gap: 64px; align-items: start; }
.uc--flip .uc__media { order: 2; }
.uc__media { position: relative; margin: 0; border-radius: 22px; overflow: hidden; background: #e6e7e4; position: sticky; top: 120px; }
.uc__img { display: block; width: 100%; height: auto; aspect-ratio: 4 / 3; object-fit: cover; }
.uc__caption {
  position: absolute;
  left: 14px;
  bottom: 14px;
  padding: 6px 10px;
  border-radius: 9px;
  background: rgba(16, 16, 16, 0.78);
  color: #fff;
  font-size: 13px;
  font-weight: 550;
}
.uc__list { border-top: 1px solid var(--nv-line); }
.uc__item { border-bottom: 1px solid var(--nv-line); }
.uc__h { margin: 0; }
.uc__btn {
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  min-height: 76px;
  padding: 16px 4px;
  border: 0;
  background: none;
  color: var(--nv-secondary);
  font: inherit;
  font-size: 22px;
  font-weight: 650;
  letter-spacing: -0.025em;
  text-align: left;
  cursor: pointer;
  transition: color 150ms ease;
}
.uc__btn:hover, .is-open .uc__btn { color: var(--nv-ink); }
.uc__btn:focus-visible { outline: 2px solid var(--nv-ink); outline-offset: -2px; border-radius: 8px; }
.uc__chev { flex-shrink: 0; transition: transform 180ms ease; }
.is-open .uc__chev { transform: rotate(180deg); }
.uc__panel { padding: 0 4px 24px; }
.uc__panel p { margin: 0 0 8px; font-size: 16.5px; line-height: 1.6; color: var(--nv-secondary); max-width: 52ch; }

@media (max-width: 900px) {
  .uc { grid-template-columns: 1fr; gap: 28px; }
  .uc--flip .uc__media { order: 0; }
  .uc__media { position: relative; top: 0; }
  .uc__img { aspect-ratio: 16 / 10; }
  .uc__btn { font-size: 19px; min-height: 64px; }
}
@media (prefers-reduced-motion: reduce) {
  .uc__chev, .uc__btn { transition: none; }
}
</style>
