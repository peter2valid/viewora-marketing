<template>
  <div class="marketing-assistant" :class="{ 'marketing-assistant--open': open }">
    <button
      v-if="!open"
      ref="launcherEl"
      class="marketing-assistant__launcher"
      type="button"
      aria-haspopup="dialog"
      :aria-label="copy.launcher"
      :data-label="copy.launcher"
      @click="openAssistant"
    >
      <span class="marketing-assistant__brand-mark" aria-hidden="true">
        <NuxtImg src="/globe-icon.png" width="128" height="142" format="webp" alt="" class="marketing-assistant__brand-image" />
      </span>
    </button>

    <Transition name="assistant-panel">
      <div v-if="open" class="marketing-assistant__backdrop" @click.self="closeAssistant">
        <section
          ref="dialogEl"
          class="marketing-assistant__panel"
          role="dialog"
          aria-modal="true"
          aria-labelledby="marketing-assistant-title"
        >
          <header class="marketing-assistant__header">
            <div class="marketing-assistant__identity">
              <span class="marketing-assistant__mark" aria-hidden="true">
                <span class="marketing-assistant__brand-mark">
                  <NuxtImg src="/globe-icon.png" width="128" height="142" format="webp" alt="" class="marketing-assistant__brand-image" />
                </span>
              </span>
              <div>
                <p>{{ copy.eyebrow }}</p>
                <h2 id="marketing-assistant-title">{{ copy.title }}</h2>
              </div>
            </div>
            <button ref="closeEl" class="marketing-assistant__close" type="button" :aria-label="copy.close" @click="closeAssistant">
              <SpatialIcon name="close" :size="21" :stroke="1.8" />
            </button>
          </header>

          <div class="marketing-assistant__content">
            <p class="marketing-assistant__intro">{{ copy.intro }}</p>

            <div v-if="!response" class="marketing-assistant__suggestions" role="group" :aria-label="copy.suggestionsLabel">
              <button
                v-for="prompt in copy.prompts"
                :key="prompt.intent"
                type="button"
                @click="askSuggestion(prompt.intent, prompt.label)"
              >
                <span>{{ prompt.label }}</span>
                <SpatialIcon name="arrow-right" :size="17" />
              </button>
            </div>

            <div v-if="response" class="marketing-assistant__exchange" aria-live="polite" aria-atomic="true">
              <p class="marketing-assistant__question">{{ askedQuestion }}</p>
              <article class="marketing-assistant__answer">
                <p class="marketing-assistant__answer-label">{{ copy.answerLabel }}</p>
                <h3>{{ response.answer.title }}</h3>
                <p>{{ response.answer.body }}</p>
                <NuxtLink :to="response.answer.sourceHref" class="marketing-assistant__source" @click="trackAction('source')">
                  {{ response.answer.sourceLabel }}
                  <SpatialIcon name="arrow-right" :size="16" />
                </NuxtLink>
              </article>
              <button class="marketing-assistant__ask-another" type="button" @click="resetAnswer">{{ copy.askAnother }}</button>
            </div>
          </div>

          <div class="marketing-assistant__actions">
            <a :href="quoteHref" class="marketing-assistant__quote" @click="trackAction('quote')">{{ copy.quoteCta }}</a>
            <a
              v-if="salesHref"
              :href="salesHref"
              class="marketing-assistant__sales"
              target="_blank"
              rel="noopener noreferrer"
              @click="trackAction('sales')"
            >
              <SpatialIcon name="chat" :size="19" />
              {{ copy.salesCta }}
            </a>
          </div>

          <form class="marketing-assistant__composer" @submit.prevent="askTypedQuestion">
            <label class="sr-only" for="marketing-assistant-input">{{ copy.inputLabel }}</label>
            <input
              id="marketing-assistant-input"
              ref="inputEl"
              v-model="question"
              type="text"
              maxlength="300"
              autocomplete="off"
              :placeholder="copy.inputPlaceholder"
            />
            <button type="submit" :aria-label="copy.send" :disabled="!question.trim() || loading">
              <SpatialIcon name="send" :size="20" :stroke="1.8" />
            </button>
          </form>
          <p class="marketing-assistant__disclosure">{{ copy.disclosure }}</p>
        </section>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import SpatialIcon from '~/components/nav/SpatialIcon.vue'
import { MARKETING_ASSISTANT_EN, type MarketingAssistantIntent } from '~/utils/marketingAssistant.en'
import { answerMarketingQuestion, type MarketingAssistantResponse } from '~/utils/marketingAssistant'

const copy = MARKETING_ASSISTANT_EN
const route = useRoute()
const runtimeConfig = useRuntimeConfig()
const { $posthog } = useNuxtApp() as any

const open = ref(false)
const loading = ref(false)
const question = ref('')
const askedQuestion = ref('')
const response = ref<MarketingAssistantResponse | null>(null)
const launcherEl = ref<HTMLButtonElement | null>(null)
const dialogEl = ref<HTMLElement | null>(null)
const closeEl = ref<HTMLButtonElement | null>(null)
const inputEl = ref<HTMLInputElement | null>(null)
let previousBodyOverflow = ''

const quoteHref = computed(() => `https://app.viewora.software/quote?${new URLSearchParams({ src: 'site-assistant' })}`)
const salesHref = computed(() => {
  const digits = String(runtimeConfig.public.salesWhatsapp || '').replace(/\D/g, '')
  return digits ? `https://wa.me/${digits}?text=${encodeURIComponent(copy.salesMessage)}` : ''
})

async function openAssistant() {
  open.value = true
  previousBodyOverflow = document.body.style.overflow
  if (window.matchMedia('(max-width: 640px)').matches) document.body.style.overflow = 'hidden'
  document.addEventListener('keydown', onDialogKeydown)
  $posthog?.capture('marketing_assistant_opened', { page: route.path, placement: 'floating' })
  await nextTick()
  inputEl.value?.focus()
}

function closeAssistant() {
  if (!open.value) return
  open.value = false
  document.body.style.overflow = previousBodyOverflow
  document.removeEventListener('keydown', onDialogKeydown)
  nextTick(() => launcherEl.value?.focus())
}

async function submitQuestion(value: string, method: 'suggestion' | 'typed') {
  askedQuestion.value = value
  loading.value = true
  try {
    response.value = await answerMarketingQuestion(value)
    $posthog?.capture('marketing_assistant_answered', {
      page: route.path,
      intent: response.value.intent,
      matched: response.value.matched,
      method,
    })
  } finally {
    loading.value = false
  }
}

function askSuggestion(intent: Exclude<MarketingAssistantIntent, 'fallback'>, label: string) {
  void submitQuestion(label, 'suggestion')
}

function askTypedQuestion() {
  const value = question.value.trim()
  if (!value || loading.value) return
  question.value = ''
  void submitQuestion(value, 'typed')
}

function resetAnswer() {
  askedQuestion.value = ''
  response.value = null
  nextTick(() => inputEl.value?.focus())
}

function trackAction(action: 'quote' | 'sales' | 'source') {
  $posthog?.capture('marketing_assistant_action', {
    page: route.path,
    action,
    intent: response.value?.intent || null,
  })
}

function onDialogKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    event.preventDefault()
    closeAssistant()
    return
  }
  if (event.key !== 'Tab' || !dialogEl.value) return
  const focusable = Array.from(dialogEl.value.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], input:not([disabled])'))
  if (!focusable.length) return
  const first = focusable[0]
  const last = focusable[focusable.length - 1]
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  }
}

watch(() => route.fullPath, () => closeAssistant())
onBeforeUnmount(() => {
  document.removeEventListener('keydown', onDialogKeydown)
  if (import.meta.client) document.body.style.overflow = previousBodyOverflow
})
</script>

<style scoped>
.marketing-assistant {
  position: fixed;
  inset: 0;
  z-index: 1000;
  pointer-events: none;
  font-family: var(--font-sans);
  color: var(--ink);
}

.marketing-assistant__launcher {
  position: fixed;
  right: 24px;
  bottom: calc(24px + env(safe-area-inset-bottom, 0px));
  width: 58px;
  height: 58px;
  display: grid;
  place-items: center;
  border: 1px solid #232323;
  border-radius: 50%;
  background: var(--ink);
  color: var(--accent);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.18);
  cursor: pointer;
  pointer-events: auto;
  transition: transform 150ms ease, background 150ms ease, opacity 150ms ease;
}

.marketing-assistant__launcher::before {
  content: attr(data-label);
  position: absolute;
  right: calc(100% + 10px);
  padding: 7px 10px;
  border: 1px solid var(--border-dark);
  border-radius: 6px;
  background: var(--ink);
  color: var(--paper);
  font-size: 12px;
  font-weight: 700;
  white-space: nowrap;
  opacity: 0;
  transform: translateX(4px);
  pointer-events: none;
  transition: opacity 150ms ease, transform 150ms ease;
}

.marketing-assistant__launcher:hover {
  transform: translateY(-2px);
  background: #171717;
}

.marketing-assistant__launcher:hover::before,
.marketing-assistant__launcher:focus-visible::before {
  opacity: 1;
  transform: translateX(0);
}

.marketing-assistant__launcher:active { transform: scale(0.97); }
.marketing-assistant__brand-mark {
  position: relative;
  width: 40px;
  height: 40px;
  display: block;
  overflow: hidden;
  border-radius: 50%;
  background: #fff;
}
.marketing-assistant__brand-image {
  position: absolute;
  width: 69px;
  height: auto;
  max-width: none;
  left: -14.5px;
  top: -14px;
}
.marketing-assistant__mark .marketing-assistant__brand-mark { width: 34px; height: 34px; }
.marketing-assistant__mark .marketing-assistant__brand-image { width: 59px; left: -12.5px; top: -12px; }

.marketing-assistant__launcher:focus-visible,
.marketing-assistant__panel :focus-visible {
  outline: 3px solid var(--accent);
  outline-offset: 3px;
}

.marketing-assistant__backdrop {
  position: fixed;
  inset: 0;
  display: flex;
  align-items: flex-end;
  justify-content: flex-end;
  padding: 24px;
  background: rgba(10, 10, 10, 0.16);
  pointer-events: auto;
}

.marketing-assistant__panel {
  width: min(400px, calc(100vw - 48px));
  max-height: min(720px, calc(100dvh - 48px));
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--border-sharp);
  border-radius: 12px;
  background: var(--paper);
  box-shadow: var(--shadow-lift);
}

.marketing-assistant__header {
  min-height: 78px;
  padding: 14px 14px 14px 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  border-bottom: 1px solid var(--border);
}

.marketing-assistant__identity {
  display: flex;
  align-items: center;
  gap: 11px;
}

.marketing-assistant__mark {
  width: 42px;
  height: 42px;
  flex: 0 0 42px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: var(--ink);
  color: var(--accent);
}

.marketing-assistant__identity p,
.marketing-assistant__answer-label {
  margin: 0 0 2px;
  color: #47715d;
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.06em;
  line-height: 1.3;
  text-transform: uppercase;
}

.marketing-assistant__identity h2 {
  margin: 0;
  font-size: 19px;
  line-height: 1.2;
  letter-spacing: -0.02em;
}

.marketing-assistant__close {
  width: 44px;
  height: 44px;
  flex: 0 0 44px;
  display: grid;
  place-items: center;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--slate);
  cursor: pointer;
}

.marketing-assistant__close:hover { background: var(--paper-alt); color: var(--ink); }

.marketing-assistant__content {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 20px;
  overscroll-behavior: contain;
}

.marketing-assistant__intro {
  margin: 0 0 17px;
  color: #3f4642;
  font-size: 14px;
  line-height: 1.55;
}

.marketing-assistant__suggestions {
  border-top: 1px solid var(--border);
}

.marketing-assistant__suggestions button {
  width: 100%;
  min-height: 48px;
  padding: 11px 2px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  border: 0;
  border-bottom: 1px solid var(--border);
  background: transparent;
  color: var(--ink);
  font: inherit;
  font-size: 13px;
  font-weight: 650;
  text-align: left;
  cursor: pointer;
}

.marketing-assistant__suggestions button:hover { color: #087a4d; }
.marketing-assistant__suggestions button:hover :deep(.sp-icon) { transform: translateX(2px); }

.marketing-assistant__exchange { border-top: 1px solid var(--border); }

.marketing-assistant__question {
  margin: 0;
  padding: 13px 0;
  color: var(--slate);
  font-size: 12px;
  font-weight: 600;
  border-bottom: 1px solid var(--border);
}

.marketing-assistant__answer { padding: 16px 0 14px; }
.marketing-assistant__answer-label { margin-bottom: 6px; }
.marketing-assistant__answer h3 { margin: 0 0 8px; font-size: 16px; line-height: 1.35; }
.marketing-assistant__answer > p:last-of-type { margin: 0; color: #424944; font-size: 13px; line-height: 1.58; }

.marketing-assistant__source {
  min-height: 42px;
  margin-top: 12px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: #076c45;
  font-size: 13px;
  font-weight: 750;
  text-decoration: underline;
  text-decoration-color: color-mix(in srgb, #076c45 35%, transparent);
  text-underline-offset: 3px;
}

.marketing-assistant__ask-another {
  min-height: 44px;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--slate);
  font: inherit;
  font-size: 12px;
  font-weight: 700;
  text-decoration: underline;
  text-underline-offset: 3px;
  cursor: pointer;
}

.marketing-assistant__actions {
  padding: 0 16px 14px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.marketing-assistant__actions a {
  min-height: 46px;
  padding: 10px 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 750;
  line-height: 1.2;
  text-align: center;
}

.marketing-assistant__quote { background: var(--accent); color: var(--ink); }
.marketing-assistant__sales { border: 1px solid var(--border-sharp); background: var(--paper); color: var(--ink); }
.marketing-assistant__actions a:hover { opacity: 1; }
.marketing-assistant__quote:hover { background: #00c972; }
.marketing-assistant__sales:hover { background: var(--paper-alt); }

.marketing-assistant__composer {
  padding: 12px 12px 8px;
  display: flex;
  align-items: center;
  gap: 8px;
  border-top: 1px solid var(--border);
  background: var(--paper);
}

.marketing-assistant__composer input {
  min-width: 0;
  height: 48px;
  flex: 1;
  padding: 0 13px;
  border: 1px solid var(--border-sharp);
  border-radius: 8px;
  background: var(--paper);
  color: var(--ink);
  font: inherit;
  font-size: 13px;
}

.marketing-assistant__composer input::placeholder { color: var(--slate); }

.marketing-assistant__composer button {
  width: 48px;
  height: 48px;
  flex: 0 0 48px;
  display: grid;
  place-items: center;
  border: 0;
  border-radius: 8px;
  background: var(--ink);
  color: var(--accent);
  cursor: pointer;
}

.marketing-assistant__composer button:disabled {
  background: var(--paper-alt);
  color: var(--slate-light);
  cursor: default;
}

.marketing-assistant__disclosure {
  margin: 0;
  padding: 0 14px 12px;
  color: var(--slate);
  font-size: 10px;
  line-height: 1.4;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.assistant-panel-enter-active,
.assistant-panel-leave-active { transition: opacity 160ms ease; }
.assistant-panel-enter-active .marketing-assistant__panel,
.assistant-panel-leave-active .marketing-assistant__panel { transition: transform 160ms ease, opacity 160ms ease; }
.assistant-panel-enter-from,
.assistant-panel-leave-to { opacity: 0; }
.assistant-panel-enter-from .marketing-assistant__panel,
.assistant-panel-leave-to .marketing-assistant__panel { transform: translateY(8px); opacity: 0; }

@media (max-width: 640px) {
  .marketing-assistant {
    width: 100vw;
    height: 100dvh;
  }

  .marketing-assistant__launcher {
    right: 14px;
    bottom: calc(82px + env(safe-area-inset-bottom, 0px));
    width: 54px;
    height: 54px;
  }

  :global(body.quote-selector-visible .marketing-assistant__launcher) {
    opacity: 0;
    transform: translateY(8px) scale(0.96);
    pointer-events: none;
  }

  .marketing-assistant__launcher::before { display: none; }

  .marketing-assistant__backdrop {
    width: 100vw;
    height: 100dvh;
    padding: 0;
    background: rgba(10, 10, 10, 0.3);
  }

  .marketing-assistant__panel {
    width: 100vw;
    max-width: 100vw;
    max-height: min(82dvh, 720px);
    border: 0;
    border-top: 1px solid var(--border-sharp);
    border-radius: 14px 14px 0 0;
    padding-bottom: env(safe-area-inset-bottom, 0px);
  }

  .marketing-assistant__content { padding: 18px; }
  .marketing-assistant__actions { grid-template-columns: 1fr; padding-inline: 12px; }
  .marketing-assistant__actions a { min-height: 48px; }
}

@media (prefers-reduced-motion: reduce) {
  .marketing-assistant__launcher,
  .marketing-assistant__launcher::before,
  .assistant-panel-enter-active,
  .assistant-panel-leave-active,
  .assistant-panel-enter-active .marketing-assistant__panel,
  .assistant-panel-leave-active .marketing-assistant__panel { transition: none; }
}
</style>
