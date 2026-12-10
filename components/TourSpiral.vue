<template>
  <div class="tour-loader" role="status" aria-live="polite">
    <span class="tour-loader__spiral" aria-hidden="true">
      <i
        v-for="index in 8"
        :key="index"
        :style="{ '--dot': index - 1 }"
      />
    </span>
    <strong>{{ label }}</strong>
    <span>{{ detail }}</span>
  </div>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  label?: string
  detail?: string
}>(), {
  label: 'Loading tour',
  detail: 'Preparing the live experience',
})
</script>

<style scoped>
.tour-loader {
  position: absolute;
  inset: 0;
  z-index: 4;
  display: grid;
  place-content: center;
  justify-items: center;
  gap: 0.4rem;
  background: #050706;
  color: #fff;
  text-align: center;
}

.tour-loader__spiral {
  position: relative;
  width: 3.25rem;
  height: 3.25rem;
  margin-bottom: 0.65rem;
}

.tour-loader__spiral i {
  --angle: calc(var(--dot) * 45deg);
  position: absolute;
  left: 50%;
  top: 50%;
  width: 0.48rem;
  height: 0.48rem;
  margin: -0.24rem;
  border-radius: 50%;
  background: #f6faf7;
  opacity: 0.14;
  transform: rotate(var(--angle)) translateY(-1.15rem) scale(0.35);
  animation: tour-dot 1.45s ease-in-out infinite;
  animation-delay: calc(var(--dot) * -0.18s);
}

.tour-loader strong {
  font: 650 0.92rem/1.2 'Outfit', var(--font-display);
  letter-spacing: -0.02em;
}

.tour-loader > span:last-child {
  color: rgba(255, 255, 255, 0.52);
  font-size: 0.72rem;
}

@keyframes tour-dot {
  0%, 100% {
    opacity: 0.14;
    transform: rotate(var(--angle)) translateY(-1.15rem) scale(0.35);
  }
  42% {
    opacity: 1;
    transform: rotate(var(--angle)) translateY(-1.15rem) scale(1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .tour-loader__spiral i { animation: none; }
  .tour-loader__spiral i:nth-child(1),
  .tour-loader__spiral i:nth-child(5) { opacity: 0.8; transform: rotate(var(--angle)) translateY(-1.15rem) scale(0.8); }
}
</style>
