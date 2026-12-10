<template>
  <div class="footer-group footer-group--desktop">
    <h2>{{ title }}</h2>
    <ul>
      <li v-for="link in links" :key="link.to">
        <NuxtLink :to="link.to">{{ link.label }}</NuxtLink>
      </li>
    </ul>
  </div>
  <details class="footer-group footer-group--mobile">
    <summary>{{ title }}</summary>
    <ul>
      <li v-for="link in links" :key="`mobile-${link.to}`">
        <NuxtLink :to="link.to">{{ link.label }}</NuxtLink>
      </li>
    </ul>
  </details>
</template>

<script setup lang="ts">
defineProps<{
  title: string
  links: Array<{ label: string; to: string }>
}>()
</script>

<style scoped>
.footer-group h2 {
  margin-bottom: 1.2rem;
  color: #fff;
  font-family: var(--font-sans);
  font-size: 0.78rem;
  font-weight: 700;
  line-height: 1.3;
}

.footer-group ul { display: grid; gap: 0.75rem; margin: 0; padding: 0; list-style: none; }
.footer-group a { color: #9fa8b1; font-size: 0.82rem; line-height: 1.4; text-decoration: none; }
.footer-group a:hover { color: #fff; opacity: 1; }
.footer-group a:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }

.footer-group--mobile { display: none; }

@media (max-width: 640px) {
  .footer-group--desktop { display: none; }
  .footer-group--mobile {
    display: block;
    grid-column: 1 / -1;
    border-top: 1px solid #252828;
  }
  .footer-group--mobile:last-child { border-bottom: 1px solid #252828; }
  .footer-group--mobile summary {
    position: relative;
    padding: 1rem 1.5rem 1rem 0;
    color: #fff;
    font-size: 0.86rem;
    font-weight: 700;
    cursor: pointer;
    list-style: none;
  }
  .footer-group--mobile summary::-webkit-details-marker { display: none; }
  .footer-group--mobile summary::after {
    content: '+';
    position: absolute;
    right: 0.1rem;
    top: 50%;
    color: #8d979f;
    font-size: 1.1rem;
    font-weight: 400;
    transform: translateY(-50%);
  }
  .footer-group--mobile[open] summary::after { content: '−'; }
  .footer-group--mobile ul { padding: 0 0 1.25rem; }
}
</style>
