<template>
  <header
    ref="headerRef"
    class="sh"
    :class="{ 'is-scrolled': scrolled, 'is-open': !!openMenu, 'is-mobile-open': mobileOpen }"
    @pointerenter="onHeaderEnter"
    @pointerleave="onHeaderLeave"
    @focusout="onFocusOut"
  >
    <div class="sh-inner">
      <div class="sh-bar">
        <!-- Brand -->
        <NuxtLink to="/" class="sh-logo" aria-label="Viewora home" @click="closeAll">
          <span class="sh-logo__mark" aria-hidden="true">
            <NuxtImg src="/globe-icon.png" width="128" height="142" format="webp" alt="" fetchpriority="high" class="sh-logo__img" />
          </span>
          <span class="sh-logo__word">Viewora</span>
        </NuxtLink>

        <!-- Desktop navigation -->
        <nav class="sh-nav" aria-label="Main">
          <ul class="sh-nav__list" role="list">
            <li v-for="menu in menus" :key="menu.id">
              <button
                :ref="(el) => setTriggerRef(menu.id, el)"
                type="button"
                class="sh-trigger"
                :class="{ 'is-active': activeSection === menu.id }"
                :aria-expanded="openMenu === menu.id"
                :aria-controls="`mm-${menu.id}`"
                @pointerenter="onTriggerEnter(menu.id, $event)"
                @pointerleave="cancelOpen"
                @click="onTriggerClick(menu.id)"
                @keydown="onTriggerKeydown(menu.id, $event)"
              >
                {{ menu.label }}
                <NavSpatialIcon name="chevron-down" :size="14" :stroke="1.9" class="sh-trigger__chev" />
              </button>
            </li>
            <li v-for="(d, index) in direct" :key="d.to">
              <NuxtLink :ref="(el: any) => { if (index === 0) directRef = el?.$el ?? el }" :to="d.to" class="sh-trigger sh-trigger--link" :class="{ 'is-active': route.path === d.to }" @pointerenter="scheduleClose(120)">
                {{ d.label }}
              </NuxtLink>
            </li>
          </ul>
        </nav>

        <!-- Account and conversion -->
        <div class="sh-actions">
          <a :href="LOGIN_URL" class="sh-login">Log in</a>
          <a :href="REGISTER_URL" class="sh-btn sh-btn--secondary" @click="trackCta('nav_start_free')">Start free</a>
          <a :href="QUOTE_URL" class="sh-btn sh-btn--primary" @click="trackCta('nav_get_quote')">
            Get a quote
            <NavSpatialIcon name="arrow-right" :size="18" :stroke="1.75" class="sh-btn__arrow" />
          </a>
          <button
            ref="menuBtnRef"
            type="button"
            class="sh-menu-btn"
            :aria-expanded="mobileOpen"
            aria-controls="site-mobile-nav"
            :aria-label="mobileOpen ? 'Close menu' : 'Open menu'"
            @click="toggleMobile"
          >
            <span class="sh-menu-btn__lines" aria-hidden="true"><span /><span /></span>
          </button>
        </div>
      </div>

      <!-- One shared panel: it stays anchored while its content changes. -->
      <div
        v-show="openMenu"
        ref="panelRef"
        class="sh-panel"
        :class="{ 'is-visible': panelVisible }"
        @keydown="onPanelKeydown"
      >
        <div
          v-for="menu in menus"
          v-show="openMenu === menu.id"
          :id="`mm-${menu.id}`"
          :key="menu.id"
          class="sh-panel__content"
          :class="{ 'is-current': openMenu === menu.id }"
          role="region"
          :aria-label="menu.label"
        >
          <NavMegaMenu :menu="menu" @navigate="onMenuNavigate" />
        </div>
      </div>
    </div>

    <div v-if="openMenu" class="sh-scrim" aria-hidden="true" @click="closeMenu()" />

    <NavMobileNav
      v-show="mobileOpen"
      ref="mobileNavRef"
      :menus="menus"
      :direct="direct"
      :quote-url="QUOTE_URL"
      :register-url="REGISTER_URL"
      :login-url="LOGIN_URL"
      @navigate="onMobileNavigate"
      @close="closeMobile(true)"
    />
  </header>
</template>

<script setup lang="ts">
import { NAV_MENUS, NAV_DIRECT, QUOTE_URL, LOGIN_URL, REGISTER_URL } from '~/utils/navigation'

const menus = NAV_MENUS
const direct = NAV_DIRECT
const route = useRoute()
const { $posthog } = useNuxtApp() as any

const headerRef = ref<HTMLElement | null>(null)
const panelRef = ref<HTMLElement | null>(null)
const menuBtnRef = ref<HTMLButtonElement | null>(null)
const mobileNavRef = ref<any>(null)
let directRef: HTMLElement | null = null
const triggerRefs: Record<string, HTMLElement | null> = {}
const setTriggerRef = (id: string, el: any) => { triggerRefs[id] = el as HTMLElement | null }

function trackCta(button: string) {
  $posthog?.capture('nav_cta_clicked', { button })
}

// ── Which section the current page belongs to (small dot under the label) ──
const activeSection = computed(() => {
  const p = route.path
  // A section's own landing page wins over a cross-link from another menu.
  return menus.find(m => m.overview?.to === p)?.id
    ?? menus.find(m => m.groups.some(g => g.links.some(l => l.to.split('?')[0] === p)))?.id
    ?? null
})

// ── Desktop mega menu ──
const openMenu = ref<string | null>(null)
const panelVisible = ref(false)
let openTimer: ReturnType<typeof setTimeout> | undefined
let closeTimer: ReturnType<typeof setTimeout> | undefined
let hoverOpenedAt = 0

function setOpen(id: string | null) {
  clearTimeout(closeTimer)
  if (id && id !== openMenu.value) $posthog?.capture('nav_menu_opened', { menu: id })
  const wasOpen = !!openMenu.value
  openMenu.value = id
  if (!id) { panelVisible.value = false; return }
  // First open: render hidden, then fade in on the next frame.
  if (!wasOpen) requestAnimationFrame(() => requestAnimationFrame(() => { panelVisible.value = true }))
}
function closeMenu(focusTrigger = false) {
  const id = openMenu.value
  setOpen(null)
  if (focusTrigger && id) triggerRefs[id]?.focus()
}
function scheduleClose(ms = 200) {
  clearTimeout(openTimer)
  clearTimeout(closeTimer)
  if (openMenu.value) closeTimer = setTimeout(() => setOpen(null), ms)
}
function cancelOpen() { clearTimeout(openTimer) }

// Mouse only: a short pause before the first open, so sweeping across the
// bar does not flash menus. Once one is open, moving sideways switches at once.
function onTriggerEnter(id: string, e: PointerEvent) {
  if (e.pointerType !== 'mouse') return
  clearTimeout(closeTimer)
  clearTimeout(openTimer)
  if (openMenu.value) { setOpen(id); hoverOpenedAt = Date.now(); return }
  openTimer = setTimeout(() => { setOpen(id); hoverOpenedAt = Date.now() }, 90)
}
// Touch, pen and keyboard: an explicit toggle.
function onTriggerClick(id: string) {
  clearTimeout(openTimer)
  // A click right after hover opened it should not close it again.
  if (openMenu.value === id && Date.now() - hoverOpenedAt < 400) return
  setOpen(openMenu.value === id ? null : id)
}
function onHeaderEnter(e: PointerEvent) { if (e.pointerType === 'mouse') clearTimeout(closeTimer) }
function onHeaderLeave(e: PointerEvent) { if (e.pointerType === 'mouse') scheduleClose(220) }

function focusables(root: HTMLElement | null) {
  return root ? Array.from(root.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')) : []
}
function currentPanelContent() {
  return openMenu.value ? document.getElementById(`mm-${openMenu.value}`) : null
}

// The panel sits after the whole bar in the DOM, so Tab is steered by hand:
// trigger → its panel → next trigger, and Shift+Tab back the same way.
function onTriggerKeydown(id: string, e: KeyboardEvent) {
  if (e.key === 'ArrowDown' || ((e.key === 'Tab' && !e.shiftKey) && openMenu.value === id)) {
    if (e.key === 'ArrowDown' && openMenu.value !== id) setOpen(id)
    e.preventDefault()
    nextTick(() => focusables(document.getElementById(`mm-${id}`))[0]?.focus())
  } else if (e.key === 'Escape' && openMenu.value) {
    e.preventDefault()
    closeMenu(true)
  }
}
function onPanelKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') { e.preventDefault(); closeMenu(true); return }
  if (e.key !== 'Tab') return
  const items = focusables(currentPanelContent())
  const i = items.indexOf(document.activeElement as HTMLElement)
  const id = openMenu.value!
  if (!e.shiftKey && i === items.length - 1) {
    e.preventDefault()
    const order = menus.map(m => m.id)
    const next = order[order.indexOf(id) + 1]
    setOpen(null)
    ;(next ? triggerRefs[next] : directRef)?.focus()
  } else if (e.shiftKey && i === 0) {
    e.preventDefault()
    triggerRefs[id]?.focus()
  }
}
function onFocusOut(e: FocusEvent) {
  const to = e.relatedTarget as Node | null
  if (openMenu.value && to && !headerRef.value?.contains(to)) setOpen(null)
}
function onMenuNavigate(track?: string) {
  if (track && track !== 'tour') trackCta(track)
  setOpen(null)
}

// ── Mobile and tablet menu ──
const mobileOpen = ref(false)
let savedScrollY = 0

function lockScroll() {
  savedScrollY = window.scrollY
  const b = document.body.style
  b.position = 'fixed'
  b.top = `-${savedScrollY}px`
  b.left = '0'
  b.right = '0'
  b.overflow = 'hidden'
}
function unlockScroll(restore: boolean) {
  const b = document.body.style
  b.position = ''
  b.top = ''
  b.left = ''
  b.right = ''
  b.overflow = ''
  if (restore) window.scrollTo(0, savedScrollY)
}
function openMobile() {
  setOpen(null)
  mobileOpen.value = true
  lockScroll()
  nextTick(() => mobileNavRef.value?.focusFirst())
}
function closeMobile(focusButton = false, restore = true) {
  if (!mobileOpen.value) return
  mobileOpen.value = false
  mobileNavRef.value?.reset()
  unlockScroll(restore)
  if (focusButton) menuBtnRef.value?.focus()
}
function toggleMobile() { mobileOpen.value ? closeMobile(true) : openMobile() }
function onMobileNavigate(track?: string) {
  if (track) trackCta(track)
  // A new page scrolls itself; restoring the old position would fight it.
  closeMobile(false, false)
}

// Keep Tab inside the open menu: the menu button plus the drawer.
function onDocKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && openMenu.value) { closeMenu(true); return }
  if (!mobileOpen.value || e.key !== 'Tab') return
  const items = [menuBtnRef.value!, ...focusables(mobileNavRef.value?.rootRef)].filter(el => el && el.offsetParent !== null)
  if (!items.length) return
  const first = items[0], last = items[items.length - 1]
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
}

function closeAll() { setOpen(null); closeMobile(false, false) }

// ── Scroll state: a touch more opaque once the page moves under the bar ──
const scrolled = ref(false)
const onScroll = () => { scrolled.value = window.scrollY > 8 }

// Leaving desktop width with the drawer open (rotating a tablet) closes it.
let mq: MediaQueryList | null = null
const onMq = () => { if (mq?.matches) closeMobile(false) }

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  document.addEventListener('keydown', onDocKeydown)
  mq = window.matchMedia('(min-width: 1240px)')
  mq.addEventListener?.('change', onMq)
})

watch(() => route.fullPath, () => {
  setOpen(null)
  closeMobile(false, false)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  document.removeEventListener('keydown', onDocKeydown)
  mq?.removeEventListener?.('change', onMq)
  clearTimeout(openTimer)
  clearTimeout(closeTimer)
  if (mobileOpen.value) unlockScroll(false)
})
</script>

<style>
/* Header tokens. Global so the menu components share them. */
:root {
  --nv-ink: #101010;
  --nv-secondary: #5f6360;
  --nv-tertiary: #858985;
  --nv-soft: #f2f3f1;
  --nv-hover: #f1f2ef;
  --nv-press: #e8e9e6;
  --nv-divider: #e5e6e3;
  --nv-line: #d6d8d4;
  --nv-bar-h: 72px;
  --nv-gap: 10px;
}
@media (max-width: 767px) {
  :root { --nv-bar-h: 64px; --nv-gap: 8px; }
}
.sr-only {
  position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
  overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0;
}
</style>

<style scoped>
.sh {
  position: sticky;
  top: 0;
  z-index: 100;
  padding: var(--nv-gap) 16px 0;
  font-family: var(--font-sans);
  color: var(--nv-ink);
  font-feature-settings: 'ss01', 'cv11';
}
.sh-inner { position: relative; z-index: 2; max-width: 1480px; margin: 0 auto; }

/* ── The bar: white optical glass ── */
.sh-bar {
  display: flex;
  align-items: center;
  gap: 24px;
  height: var(--nv-bar-h);
  padding: 0 14px 0 20px;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.84);
  -webkit-backdrop-filter: blur(28px) saturate(150%);
  backdrop-filter: blur(28px) saturate(150%);
  /* A lit top edge and a hairline, not a heavy border. */
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.7),
    0 0 0 1px rgba(16, 16, 16, 0.06);
  transition: background-color 180ms ease, box-shadow 180ms ease;
}
.is-scrolled .sh-bar,
.is-open .sh-bar,
.is-mobile-open .sh-bar {
  background: rgba(255, 255, 255, 0.92);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.7),
    0 0 0 1px rgba(16, 16, 16, 0.07),
    0 10px 30px -18px rgba(16, 16, 16, 0.28);
}
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  .sh-bar, .is-scrolled .sh-bar { background: #fff; }
  .sh-panel { background: #fff; }
}

/* ── Logo: the real globe mark, cropped from its padded PNG ── */
.sh-logo {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 48px;
  padding-right: 6px;
  border-radius: 12px;
  color: var(--nv-ink);
  text-decoration: none;
  flex-shrink: 0;
}
.sh-logo:hover { opacity: 1; }
.sh-logo:focus-visible { outline: 2px solid var(--nv-ink); outline-offset: 2px; }
.sh-logo__mark { position: relative; width: 36px; height: 36px; overflow: hidden; flex-shrink: 0; }
.sh-logo__img { position: absolute; width: 62px; height: auto; max-width: none; left: -13px; top: -12.5px; }
.sh-logo__word { font-size: 23px; font-weight: 800; letter-spacing: -0.045em; line-height: 1; }

/* ── Centre navigation ── */
.sh-nav { flex: 1; display: flex; justify-content: center; min-width: 0; }
.sh-nav__list { list-style: none; display: flex; align-items: center; gap: 2px; margin: 0; padding: 0; }
.sh-trigger {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 44px;
  padding: 0 13px;
  border: 0;
  border-radius: 12px;
  background: transparent;
  color: var(--nv-ink);
  font: inherit;
  font-size: 15.5px;
  font-weight: 550;
  letter-spacing: -0.012em;
  white-space: nowrap;
  cursor: pointer;
  text-decoration: none;
  transition: background-color 140ms ease;
}
.sh-trigger:hover { background: rgba(16, 16, 16, 0.045); opacity: 1; }
.sh-trigger:active { background: rgba(16, 16, 16, 0.08); }
.sh-trigger[aria-expanded='true'] { background: var(--nv-hover); }
.sh-trigger:focus-visible { outline: 2px solid var(--nv-ink); outline-offset: 0; }
.sh-trigger__chev { color: var(--nv-secondary); transition: transform 200ms ease; }
.sh-trigger[aria-expanded='true'] .sh-trigger__chev { transform: rotate(180deg); color: var(--nv-ink); }
/* Current section: one small brand-green dot, the only green in the header. */
.sh-trigger.is-active::after {
  content: '';
  position: absolute;
  left: 50%;
  bottom: 3px;
  width: 4px;
  height: 4px;
  margin-left: -2px;
  border-radius: 50%;
  background: var(--accent);
}
.sh-trigger:not(.sh-trigger--link).is-active::after { margin-left: -9px; }

/* ── Actions ── */
.sh-actions { display: flex; align-items: center; gap: 8px; flex-shrink: 0; }
.sh-login {
  display: inline-flex;
  align-items: center;
  height: 44px;
  padding: 0 12px;
  border-radius: 12px;
  color: var(--nv-ink);
  font-size: 15px;
  font-weight: 550;
  text-decoration: none;
}
.sh-login:hover { background: rgba(16, 16, 16, 0.045); opacity: 1; }
.sh-login:focus-visible { outline: 2px solid var(--nv-ink); outline-offset: 0; }

.sh-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  border-radius: 13px;
  font-size: 15px;
  white-space: nowrap;
  text-decoration: none;
  transition: background-color 150ms ease, border-color 150ms ease;
}
.sh a:hover { opacity: 1; }
.sh-btn:hover { opacity: 1; }
/* Phones: with the menu open, its own quote button takes over. */
.is-mobile-open .sh-btn--primary { visibility: hidden; }
.sh-btn:focus-visible { outline: 2px solid var(--nv-ink); outline-offset: 2px; }
/* Software: quiet outline */
.sh-btn--secondary {
  height: 44px;
  padding: 0 18px;
  background: rgba(255, 255, 255, 0.7);
  border: 1px solid var(--nv-line);
  color: var(--nv-ink);
  font-weight: 550;
}
.sh-btn--secondary:hover { background: var(--nv-hover); border-color: #c4c7c2; }
.sh-btn--secondary:active { background: var(--nv-press); }
/* Capture service: the one solid button */
.sh-btn--primary {
  height: 48px;
  padding: 0 20px 0 22px;
  background: var(--nv-ink);
  color: #fff;
  font-weight: 600;
  letter-spacing: -0.01em;
}
.sh-btn--primary:hover { background: #2a2a2a; color: #fff; }
.sh-btn--primary:active { background: #000; }
.sh-btn__arrow { transition: transform 160ms ease; }
.sh-btn--primary:hover .sh-btn__arrow { transform: translateX(2px); }

/* Two-line menu control; the lines turn into a cross when open. */
.sh-menu-btn {
  display: none;
  place-items: center;
  width: 48px;
  height: 48px;
  border: 0;
  border-radius: 13px;
  background: transparent;
  color: var(--nv-ink);
  cursor: pointer;
}
.sh-menu-btn:hover { background: rgba(16, 16, 16, 0.045); }
.sh-menu-btn:active { background: rgba(16, 16, 16, 0.08); }
.sh-menu-btn:focus-visible { outline: 2px solid var(--nv-ink); outline-offset: 0; }
.sh-menu-btn__lines { position: relative; display: block; width: 20px; height: 10px; }
.sh-menu-btn__lines span {
  position: absolute;
  left: 0;
  width: 20px;
  height: 1.75px;
  border-radius: 2px;
  background: currentColor;
  transition: transform 200ms ease, top 200ms ease;
}
.sh-menu-btn__lines span:first-child { top: 0; }
.sh-menu-btn__lines span:last-child { top: 8.25px; }
.sh-menu-btn[aria-expanded='true'] .sh-menu-btn__lines span:first-child { top: 4.125px; transform: rotate(45deg); }
.sh-menu-btn[aria-expanded='true'] .sh-menu-btn__lines span:last-child { top: 4.125px; transform: rotate(-45deg); }

/* ── Mega panel: same material, aligned to the bar's edges ── */
.sh-panel {
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  right: 0;
  max-height: calc(100dvh - var(--nv-bar-h) - var(--nv-gap) - 28px);
  overflow-y: auto;
  overscroll-behavior: contain;
  border-radius: 24px;
  background: rgba(255, 255, 255, 0.95);
  -webkit-backdrop-filter: blur(24px) saturate(150%);
  backdrop-filter: blur(24px) saturate(150%);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.8),
    0 0 0 1px rgba(16, 16, 16, 0.06),
    0 24px 48px -28px rgba(16, 16, 16, 0.3);
  opacity: 0;
  transform: translateY(-6px);
  transition: opacity 200ms ease-out, transform 220ms cubic-bezier(0.2, 0, 0, 1);
}
.sh-panel.is-visible { opacity: 1; transform: none; }
/* Invisible bridge over the gap, so the pointer can travel from bar to panel. */
.sh-panel::before { content: ''; position: absolute; left: 0; right: 0; top: -10px; height: 10px; }
.sh-panel__content.is-current { animation: sh-swap 180ms ease-out; }
@keyframes sh-swap { from { opacity: 0; } to { opacity: 1; } }

/* Barely-there dim behind the open menu; clicking it closes the menu. */
.sh-scrim {
  position: fixed;
  inset: 0;
  z-index: 1;
  background: rgba(16, 16, 16, 0.08);
  animation: sh-swap 200ms ease-out;
}

/* ── Compact header: below 1240px the centre links move into the menu ── */
@media (max-width: 1239px) {
  .sh-nav, .sh-login, .sh-panel, .sh-scrim { display: none !important; }
  .sh-bar { justify-content: space-between; }
  .sh-menu-btn { display: grid; }
}
@media (max-width: 899px) {
  .sh-btn--secondary { display: none; }
}
@media (max-width: 767px) {
  .sh { padding: var(--nv-gap) 12px 0; }
  .sh-bar { padding: 0 6px 0 14px; border-radius: 18px; gap: 8px; }
  .sh-logo { gap: 8px; }
  .sh-logo__mark { width: 30px; height: 30px; }
  .sh-logo__img { width: 52px; left: -11px; top: -10.4px; }
  .sh-logo__word { font-size: 20px; }
  .sh-actions { gap: 4px; }
  .sh-btn--primary { height: 42px; padding: 0 14px 0 16px; border-radius: 12px; font-size: 14.5px; gap: 8px; }
  .sh-menu-btn { width: 44px; height: 44px; }
}
/* Very narrow phones: the quote button lives at the top of the open menu. */
@media (max-width: 359px) {
  .sh-btn--primary { display: none; }
}

@media (prefers-reduced-motion: reduce) {
  .sh-bar, .sh-trigger, .sh-trigger__chev, .sh-btn, .sh-btn__arrow, .sh-panel, .sh-menu-btn__lines span { transition: none; }
  .sh-panel { transform: none; }
  .sh-panel__content.is-current, .sh-scrim { animation: none; }
}
</style>
