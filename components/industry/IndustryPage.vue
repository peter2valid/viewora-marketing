<template>
  <!-- Shell for industry landing pages: a plain white page (no grid), with
       the shared type scale the section components below use. -->
  <div class="ip">
    <slot />
  </div>
</template>

<style>
/* Unscoped on purpose: the ip-* helpers are shared by every components/industry/* section. */
.ip {
  position: relative;
  background: #fff;
  color: var(--nv-ink, #101010);
  font-feature-settings: 'ss01', 'cv11';
}
/* Global h1–h6 set colour and weight 800; inside these pages headings follow their section. */
.ip :is(h1, h2, h3, h4) { color: inherit; font-weight: 700; }
.ip-wrap { width: 100%; max-width: 1320px; margin: 0 auto; padding: 0 32px; }
.ip-section { padding: 120px 0; scroll-margin-top: 150px; }
.ip-section--tight { padding: 72px 0; }
.ip-section--soft { background: var(--nv-soft, #f2f3f1); }
/* Two white sections in a row share one gap; after a grey or black band keep the full padding. */
.ip-section:not(.ip-section--soft):not(.ip-section--dark) + .ip-section:not(.ip-section--soft):not(.ip-section--dark) { padding-top: 0; }
.ip-section--dark { background: #101010; color: #fff; }

.ip-eyebrow {
  margin: 0 0 16px;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--nv-secondary, #5f6360);
}
.ip-section--dark .ip-eyebrow { color: #a3a7a3; }
.ip-h2 {
  margin: 0;
  font-size: clamp(36px, 4.6vw, 60px);
  font-weight: 700;
  letter-spacing: -0.04em;
  line-height: 1.02;
  max-width: 18ch;
}
.ip-lead {
  margin: 20px 0 0;
  max-width: 58ch;
  font-size: 18px;
  line-height: 1.6;
  color: var(--nv-secondary, #5f6360);
}
.ip-section--dark .ip-lead { color: #b9bcb9; }
.ip-head { margin-bottom: 56px; }
.ip-head--split { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 32px 64px; align-items: end; }
.ip-head--split .ip-lead { margin: 0; }

/* Buttons used across sections */
.ip-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 52px;
  padding: 0 24px;
  border-radius: 14px;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: -0.01em;
  text-decoration: none;
  white-space: nowrap;
  transition: background-color 150ms ease, border-color 150ms ease;
}
.ip-btn:hover { opacity: 1; }
.ip-btn:focus-visible { outline: 2px solid currentColor; outline-offset: 3px; }
.ip-btn--primary { background: #101010; color: #fff; }
.ip-btn--primary:hover { background: #2a2a2a; color: #fff; }
.ip-btn--secondary { background: #fff; color: #101010; border: 1px solid var(--nv-line, #d6d8d4); }
.ip-btn--secondary:hover { background: var(--nv-hover, #f1f2ef); }
.ip-btn--inverse { background: #fff; color: #101010; }
.ip-btn--inverse:hover { background: #e9eae7; color: #101010; }
.ip-btn--ghost-dark { background: transparent; color: #fff; border: 1px solid rgba(255, 255, 255, 0.28); }
.ip-btn--ghost-dark:hover { background: rgba(255, 255, 255, 0.08); color: #fff; }
.ip-btn__arrow { transition: transform 160ms ease; }
.ip-btn:hover .ip-btn__arrow { transform: translateX(2px); }
.ip-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 48px;
  font-weight: 600;
  color: inherit;
  text-decoration: none;
}
.ip-link:hover { opacity: 1; text-decoration: underline; text-underline-offset: 4px; }
.ip-link:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; border-radius: 8px; }

/* Older shared sections (real tours) line up with the ip-wrap grid here. */
.ip .section > .container { max-width: 1320px; padding: 0 32px; }
.ip .section { padding: 0 0 120px; }

@media (max-width: 900px) {
  .ip-head--split { grid-template-columns: 1fr; }
}
@media (max-width: 767px) {
  .ip-wrap, .ip .section > .container { padding: 0 20px; }
  .ip .section { padding: 0 0 72px; }
  .ip-section { padding: 72px 0; scroll-margin-top: 90px; }
  .ip-section--tight { padding: 48px 0; }
  .ip-head { margin-bottom: 36px; }
  .ip-lead { font-size: 16.5px; }
  .ip-btn { width: 100%; }
}
@media (prefers-reduced-motion: reduce) {
  .ip-btn, .ip-btn__arrow { transition: none; }
}
</style>
