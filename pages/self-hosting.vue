<template>
  <div>
    <section class="sh-hero">
      <div class="container">
        <p class="sh-eyebrow">Self-hosting for companies</p>
        <h1 class="sh-title">Your tours, on <span class="highlight">your own servers</span></h1>
        <p class="sh-sub">
          We shoot and edit your 360° tour on Viewora. You get a copy that runs on your own website, intranet or cloud,
          under your own domain, and keeps working if you ever stop using Viewora.
        </p>
        <div class="sh-actions">
          <NuxtLink to="/contact?subject=sales&topic=self-hosting" class="btn btn-primary btn-lg" @click="track('selfhost_cta_clicked', { where: 'hero' })">Ask for a quote</NuxtLink>
          <a href="#how" class="btn btn-lg sh-ghost">How it works</a>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container sh-narrow">
        <h2 class="sh-h2">Who it's for</h2>
        <dl class="sh-who">
          <div><dt>Hospitals, banks and government offices</dt><dd>Your IT rules say public pages must run on your own servers. The tour is a folder of files you host like any other page.</dd></div>
          <div><dt>Developers and estates</dt><dd>Keep show-house tours on the project website for years, long after the marketing budget ends.</dd></div>
          <div><dt>Companies with their own web team</dt><dd>Put tours inside your site or intranet with your own branding, and no Viewora mark if you choose.</dd></div>
          <div><dt>Places with weak internet</dt><dd>Run the tour from a local server, a kiosk or a laptop. Nothing has to load from the internet.</dd></div>
        </dl>
      </div>
    </section>

    <section class="section sh-alt" aria-labelledby="sh-ways">
      <div class="container sh-narrow">
        <h2 id="sh-ways" class="sh-h2">Two ways to host</h2>
        <p class="sh-lead">Both give you the full tour on your servers. The difference is how changes reach your copy.</p>
        <div class="sh-table-wrap">
          <table class="sh-table">
            <thead><tr><th scope="col"></th><th scope="col">Download</th><th scope="col">Download and sync</th></tr></thead>
            <tbody>
              <tr><th scope="row">How you get the tour</th><td>A zip file from your Viewora dashboard</td><td>The same zip, or a small script your server runs</td></tr>
              <tr><th scope="row">When we change the tour</th><td>Download it again and replace the folder</td><td>The script fetches only what changed, checks every file and swaps it in</td></tr>
              <tr><th scope="row">If an update goes wrong</th><td>Put back your previous folder</td><td>One command goes back to the previous version</td></tr>
              <tr><th scope="row">Best for</th><td>Tours that rarely change</td><td>Tours you update often, or many tours</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container sh-two">
        <div>
          <h2 class="sh-h2">What you host</h2>
          <ul class="sh-list">
            <li>The tour: every 360° scene, hotspot, floor plan and guided visit with its narration</li>
            <li>The viewer, fonts and image decoders, so nothing loads from Viewora</li>
            <li>A license file signed by Viewora for your domains</li>
            <li>A settings file that sends enquiries from the tour to your own system or email</li>
            <li>A guide for your developer, with steps for common web servers</li>
          </ul>
        </div>
        <div>
          <h2 class="sh-h2">What stays on Viewora</h2>
          <ul class="sh-list">
            <li>Editing, uploading and processing photos. You edit here and send the result to your copy.</li>
            <li>Visitor insights. Your copy does not report visits to us, so use your own analytics.</li>
            <li>Links to YouTube or social media inside a tour still open those sites.</li>
          </ul>
        </div>
      </div>
    </section>

    <section id="how" class="section sh-alt">
      <div class="container sh-narrow">
        <h2 class="sh-h2">How it works</h2>
        <ol class="sh-steps">
          <li><strong>Tell us the tours and the website</strong> you want them on. We send a quote.</li>
          <li><strong>We shoot or set up the tours</strong> in your Viewora account, and you approve them.</li>
          <li><strong>We issue your license</strong> for your domains once the order is paid.</li>
          <li><strong>Download the tour</strong> from your dashboard, or let your developer run the sync script.</li>
          <li><strong>Upload the folder</strong> to your server over HTTPS and link to it, or embed it in a page.</li>
        </ol>
      </div>
    </section>

    <section class="section" aria-labelledby="sh-safe">
      <div class="container sh-narrow">
        <h2 id="sh-safe" class="sh-h2">Safe for you, even without us</h2>
        <dl class="sh-who">
          <div><dt>The license never expires</dt><dd>You keep using the tour for as long as you like. Updates to the viewer come for the period you pay for; after that you keep the last version you were sent.</dd></div>
          <div><dt>No call home</dt><dd>The license is checked inside the visitor's browser. Your tour never asks our servers for permission, so it works if Viewora is offline or gone.</dd></div>
          <div><dt>Checked files</dt><dd>Every download lists each file with its checksum. The script refuses a broken or changed file before it goes live.</dd></div>
          <div><dt>Nothing stops working</dt><dd>If a license problem ever happens, the tour still opens and the Viewora mark shows. It never goes blank.</dd></div>
        </dl>
      </div>
    </section>

    <section class="section sh-alt" aria-labelledby="sh-dev">
      <div class="container sh-dev">
        <div>
          <h2 id="sh-dev" class="sh-h2">What your developer needs</h2>
          <ul class="sh-list">
            <li>Any web server or storage bucket that serves files over HTTPS: Nginx, Apache, IIS, cPanel, Amazon S3, Cloudflare R2 or Azure.</li>
            <li>No database and no server code. The tour is plain files.</li>
            <li>Node.js 18 or newer, only if you use the sync script.</li>
            <li>Space for the tour. Our test tours are 9 MB for a car and 21 MB for a hospital tour with narration.</li>
            <li>Somewhere to receive enquiries, if you want the tour's contact form on: an HTTPS address that accepts JSON, or an email.</li>
          </ul>
        </div>
        <figure class="sh-code">
          <figcaption>Keep a tour up to date</figcaption>
<pre><code>export VIEWORA_SYNC_TOKEN=vosh_…
node viewora-sync.mjs pull --out /var/www/tours

# check every file, or go back a version
node viewora-sync.mjs verify /var/www/tours/your-tour
node viewora-sync.mjs rollback your-tour</code></pre>
        </figure>
      </div>
    </section>

    <section class="section" aria-labelledby="sh-price">
      <div class="container sh-narrow">
        <h2 id="sh-price" class="sh-h2">Prices</h2>
        <p class="sh-lead">Priced per tour, once. Viewer updates and installation help are optional.</p>
        <div class="sh-table-wrap">
          <table class="sh-table">
            <thead><tr><th scope="col">Item</th><th scope="col" class="sh-num">Price</th></tr></thead>
            <tbody>
              <tr v-for="p in prices" :key="p.key">
                <th scope="row">{{ p.label }}<span v-if="p.note" class="sh-row-note">{{ p.note }}</span></th>
                <td class="sh-num">{{ priceText(p) }}</td>
              </tr>
              <tr v-if="!prices.length"><td colspan="2">Ask us for a quote. Prices depend on the number of tours and what help you need.</td></tr>
            </tbody>
          </table>
        </div>
        <div class="sh-actions">
          <NuxtLink to="/contact?subject=sales&topic=self-hosting" class="btn btn-primary btn-lg" @click="track('selfhost_cta_clicked', { where: 'prices' })">Ask for a quote</NuxtLink>
        </div>
      </div>
    </section>

    <section class="section sh-alt" aria-labelledby="sh-faq">
      <div class="container sh-narrow">
        <h2 id="sh-faq" class="sh-h2">Questions</h2>
        <div class="sh-faq">
          <details v-for="f in faqs" :key="f.q">
            <summary>{{ f.q }}</summary>
            <p>{{ f.a }}</p>
          </details>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const PAGE_URL = 'https://viewora.software/self-hosting'

interface Price { key: string; label: string; unit: string; amount_kes: number | null; amount_usd_cents: number | null; note: string | null }

const config = useRuntimeConfig()
const apiBaseUrl = (config.public.apiBaseUrl as string) || ''

// Prices come from the rate table staff edit in the admin. An empty amount reads "Ask for a quote".
const { data: priceResponse } = await useFetch<any>(() => `${apiBaseUrl}/self-host/prices`, {
  key: 'self-host-prices',
  immediate: !!apiBaseUrl,
  server: true,
})
const prices = computed<Price[]>(() => {
  const raw = priceResponse.value
  const list = raw?.data?.prices ?? raw?.prices
  return Array.isArray(list) ? list : []
})

const UNIT: Record<string, string> = { per_tour: 'per tour', per_tour_year: 'per tour, per year', per_job: 'per job', quote: '' }
const kes = (n: number) => `KES ${n.toLocaleString('en-KE')}`
const usd = (c: number) => `USD ${(c / 100).toLocaleString('en-US', { minimumFractionDigits: c % 100 ? 2 : 0, maximumFractionDigits: 2 })}`
function priceText(p: Price) {
  if (p.unit === 'quote' || (p.amount_kes == null && p.amount_usd_cents == null)) return 'Ask for a quote'
  const parts = [p.amount_kes != null ? kes(p.amount_kes) : null, p.amount_usd_cents != null ? usd(p.amount_usd_cents) : null].filter(Boolean)
  return `${parts.join(' or ')} ${UNIT[p.unit] ?? ''}`.trim()
}

const faqs = [
  { q: 'Can we edit the tour on our own server?', a: 'No. Your copy is a viewer. You edit on Viewora, where the photos are processed, then download again or let the sync script fetch the change. This keeps your server simple: no database and no uploads.' },
  { q: 'What happens if Viewora shuts down?', a: 'Your tour keeps working. It needs nothing from our servers, and the license is checked in the visitor\'s browser. You keep the files and the right to use them.' },
  { q: 'What happens when our update period ends?', a: 'Nothing stops. You keep the viewer version you have, with everything your license allows. You can renew updates later if you want newer viewer features.' },
  { q: 'Can we remove the Viewora mark?', a: 'Yes, with a white-label license. It applies on the domains named in the license. On any other site the tour still works and shows the mark.' },
  { q: 'Where do enquiries from the tour go?', a: 'Where you choose: your own system (we send them as JSON to an HTTPS address you give us), an email address, or nowhere. They do not pass through Viewora.' },
  { q: 'Can we run it without the internet?', a: 'Yes, on a local network or a single computer. The viewer, fonts and images are all in the folder.' },
  { q: 'Who installs it?', a: 'Usually your own developer, with the guide in every download. If you don\'t have one, we can help install it; ask for it in your quote.' },
  { q: 'What exactly does the license cover?', a: 'Hosting the licensed tours, with the Viewora viewer, on the domains it names, with no end date. The viewer is licensed to you, not sold. The license agreement in your quote sets out the details.' },
]

const { $posthog } = useNuxtApp() as any
// Analytics never carry personal data: only which button.
const track = (event: string, props?: Record<string, unknown>) => $posthog?.capture(event, props)
onMounted(() => track('selfhost_page_viewed'))

useSeoMeta({
  title: 'Self-Hosted 360° Virtual Tours on Your Own Servers | Viewora Kenya',
  description: 'Host Viewora 360° virtual tours on your own website, intranet or cloud, under your own domain. Perpetual license, no call home, optional white-label and sync.',
  ogTitle: 'Viewora self-hosting: your tours, on your own servers',
  ogDescription: 'We shoot and edit the tour. You host a copy that keeps working on your own servers, even without Viewora.',
  ogImage: 'https://viewora.software/og-image.jpg',
  ogUrl: PAGE_URL,
  twitterCard: 'summary_large_image',
})

useBreadcrumb('Self-hosting', '/self-hosting')

useHead({
  link: [{ rel: 'canonical', href: PAGE_URL }],
  script: [{
    type: 'application/ld+json',
    children: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    }),
  }],
})
</script>

<style scoped>
.sh-hero { background: var(--ink); color: #fff; padding: 3rem 0 2.5rem; border-bottom: 4px solid var(--accent); }
.sh-eyebrow { font-size: 0.8rem; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: var(--accent); margin: 0 0 0.5rem; }
.sh-title { font-size: clamp(1.75rem, 5vw, 2.9rem); line-height: 1.12; margin: 0 0 0.9rem; text-align: left; color: #fff; max-width: 20ch; }
.sh-sub { max-width: 640px; color: #c9ccd1; text-align: left; margin: 0; font-size: 1.05rem; }
.sh-actions { margin-top: 1.5rem; display: flex; flex-wrap: wrap; gap: 0.75rem; }
.sh-actions .btn { min-height: 48px; }
.sh-ghost { color: #fff; border: 1px solid #3a3a3a; background: transparent; }
.sh-ghost:hover { border-color: #6b6b6b; }
.sh-actions .btn:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }

.sh-narrow { max-width: 860px; }
.sh-alt { background: var(--paper-alt); }
.sh-h2 { font-size: clamp(1.4rem, 3.5vw, 1.9rem); line-height: 1.2; margin: 0 0 1rem; text-align: left; }
.sh-lead { color: var(--slate); max-width: 65ch; margin: 0 0 1.25rem; text-align: left; }

.sh-who { display: grid; gap: 1.25rem 2.5rem; grid-template-columns: 1fr; margin: 0; }
@media (min-width: 720px) { .sh-who { grid-template-columns: 1fr 1fr; } }
.sh-who div { border-top: 1px solid var(--border); padding-top: 0.9rem; }
.sh-who dt { font-weight: 700; margin-bottom: 0.25rem; }
.sh-who dd { margin: 0; color: var(--slate); }

.sh-table-wrap { overflow-x: auto; border: 1px solid var(--border); border-radius: 0.6rem; background: var(--paper); }
.sh-table { width: 100%; border-collapse: collapse; font-size: 0.95rem; }
.sh-table th, .sh-table td { text-align: left; vertical-align: top; padding: 0.85rem 1rem; border-bottom: 1px solid var(--border); }
.sh-table tbody tr:last-child th, .sh-table tbody tr:last-child td { border-bottom: 0; }
.sh-table thead th { font-size: 0.8rem; letter-spacing: 0.04em; text-transform: uppercase; color: var(--slate); background: var(--paper-dim); }
.sh-table tbody th { font-weight: 700; min-width: 9rem; }
.sh-table td { color: var(--slate); }
.sh-table .sh-num { text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; color: var(--ink); font-weight: 600; }
.sh-row-note { display: block; font-weight: 400; color: var(--slate); font-size: 0.85rem; margin-top: 0.2rem; }

.sh-two, .sh-dev { display: grid; gap: 2rem; grid-template-columns: 1fr; align-items: start; }
@media (min-width: 900px) { .sh-two, .sh-dev { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 3rem; } }
.sh-list { margin: 0; padding-left: 1.2rem; color: var(--slate); display: grid; gap: 0.5rem; list-style: disc; }

.sh-steps { list-style: none; counter-reset: s; margin: 0; padding: 0; }
.sh-steps li { counter-increment: s; position: relative; padding: 0 0 1.1rem 2.75rem; color: var(--slate); max-width: 62ch; }
.sh-steps li strong { color: var(--ink); }
.sh-steps li::before { content: counter(s); position: absolute; left: 0; top: -0.1rem; width: 1.85rem; height: 1.85rem; border-radius: 50%; border: 1.5px solid var(--ink); display: grid; place-items: center; font-weight: 700; font-size: 0.85rem; color: var(--ink); font-variant-numeric: tabular-nums; }

.sh-code { margin: 0; border: 1px solid var(--ink); border-radius: 0.6rem; overflow: hidden; background: var(--ink); min-width: 0; }
.sh-code figcaption { font-size: 0.8rem; color: var(--slate-light); padding: 0.6rem 1rem; border-bottom: 1px solid var(--border-dark); }
.sh-code pre { margin: 0; padding: 1rem; overflow-x: auto; color: #e6e6e3; font-family: var(--font-mono); font-size: 0.82rem; line-height: 1.6; }

.sh-faq details { border-top: 1px solid var(--border); padding: 0.4rem 0; }
.sh-faq details:last-child { border-bottom: 1px solid var(--border); }
.sh-faq summary { cursor: pointer; font-weight: 700; min-height: 48px; display: flex; align-items: center; }
.sh-faq summary:focus-visible { outline: 2px solid var(--ink); outline-offset: 2px; }
.sh-faq p { margin: 0 0 0.9rem; color: var(--slate); max-width: 65ch; }
</style>
