<template>
  <article class="project-preview">
    <a
      class="project-preview__image"
      :href="project.href"
      target="_blank"
      rel="noopener"
      :aria-label="`Open ${project.title} live tour`"
    >
      <img
        :src="project.image"
        :alt="project.alt"
        width="1200"
        height="750"
        loading="lazy"
        decoding="async"
      />
      <span class="project-preview__open">
        Open live tour
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
      </span>
    </a>
    <footer class="project-preview__caption">
      <strong>{{ project.title }}</strong>
      <span>{{ project.detail }}</span>
    </footer>
  </article>
</template>

<script setup lang="ts">
defineProps<{
  project: {
    title: string
    detail: string
    image: string
    alt: string
    href: string
  }
}>()
</script>
