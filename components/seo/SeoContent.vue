<template>
  <!-- The long-form text of an SEO page, laid out as an article: each H2 sits in
       the left column, its text in the right. No card around it. -->
  <section class="sc">
    <div class="container">
      <div class="sc__body">
        <slot />
      </div>
    </div>
  </section>
</template>

<style scoped>
.sc { background: #fff; padding: 96px 0; color: var(--nv-ink, #101010); }

.sc__body {
  display: grid;
  grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.25fr);
  column-gap: 80px;
}
/* Everything goes in the reading column, except section headings. */
.sc__body > :deep(*) { grid-column: 2; max-width: 66ch; }
.sc__body > :deep(h2) {
  grid-column: 1;
  max-width: 16ch;
  margin: 0;
  padding: 40px 0 0;
  border-top: 1px solid #101010;
  font-family: var(--font-sans);
  font-size: clamp(28px, 3vw, 40px);
  font-weight: 700;
  letter-spacing: -0.035em;
  line-height: 1.08;
  color: inherit;
  text-wrap: balance;
}
/* The block beside each heading carries the same rule, so the line runs across both columns. */
.sc__body > :deep(h2 + *) { border-top: 1px solid #101010; padding-top: 40px; margin-top: 0; }
.sc__body > :deep(h2:not(:first-child)), .sc__body > :deep(h2:not(:first-child) + *) { margin-top: 64px; }

.sc__body :deep(h3) {
  margin: 36px 0 12px;
  font-family: var(--font-sans);
  font-size: 21px;
  font-weight: 650;
  letter-spacing: -0.02em;
  line-height: 1.25;
  color: inherit;
}
.sc__body > :deep(h2 + h3) { margin-top: 0; }
.sc__body :deep(p) { margin: 0 0 18px; font-size: 17px; line-height: 1.7; color: #3d413e; }
.sc__body :deep(ul), .sc__body :deep(ol) { margin: 4px 0 24px; padding: 0; list-style: none; }
.sc__body :deep(ol) { counter-reset: sc; }
.sc__body :deep(li) {
  position: relative;
  padding: 14px 0 14px 28px;
  border-top: 1px solid var(--nv-divider, #e5e6e3);
  font-size: 16.5px;
  line-height: 1.6;
  color: #3d413e;
}
.sc__body :deep(li:last-child) { border-bottom: 1px solid var(--nv-divider, #e5e6e3); }
.sc__body :deep(ul > li)::before { content: ''; position: absolute; left: 4px; top: 25px; width: 8px; height: 1.5px; background: #101010; }
.sc__body :deep(ol > li) { counter-increment: sc; }
.sc__body :deep(ol > li)::before {
  content: counter(sc, decimal-leading-zero);
  position: absolute;
  left: 0;
  top: 16px;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--nv-secondary, #5f6360);
}
.sc__body :deep(strong) { color: #101010; font-weight: 650; }
/* Old pages mark key phrases with .highlight; keep the stress, drop the green. */
.sc__body :deep(.highlight) { color: #101010; font-weight: 600; }
.sc__body :deep(a) { color: #101010; font-weight: 550; text-decoration: underline; text-underline-offset: 3px; text-decoration-thickness: 1px; }
.sc__body :deep(a:hover) { opacity: 1; text-decoration-thickness: 2px; }
.sc__body :deep(a:focus-visible) { outline: 2px solid #101010; outline-offset: 2px; border-radius: 4px; }
.sc__body :deep(blockquote) {
  margin: 32px 0;
  padding: 4px 0 4px 24px;
  border-left: 2px solid #101010;
  font-size: 20px;
  line-height: 1.5;
  letter-spacing: -0.01em;
  color: #101010;
}
.sc__body :deep(blockquote p) { font-size: inherit; color: inherit; margin: 0; }
/* Tables and other wide blocks use the full width. */
.sc__body > :deep(.comparison-table-wrap), .sc__body > :deep(table), .sc__body > :deep(.sc-wide) { grid-column: 1 / -1; max-width: none; margin: 32px 0; }
.sc__body :deep(img) { max-width: 100%; height: auto; border-radius: 18px; }

@media (max-width: 900px) {
  .sc { padding: 64px 0; }
  .sc__body { grid-template-columns: 1fr; }
  .sc__body > :deep(*), .sc__body > :deep(h2) { grid-column: 1; }
  .sc__body > :deep(h2) { padding-top: 28px; margin-bottom: 20px; }
  .sc__body > :deep(h2 + *) { border-top: 0; padding-top: 0; margin-top: 0; }
  .sc__body > :deep(h2:not(:first-child)) { margin-top: 48px; }
  .sc__body > :deep(h2:not(:first-child) + *) { margin-top: 0; }
  .sc__body :deep(p) { font-size: 16.5px; }
}
</style>
