<template>
  <main class="software-page">
    <section class="software-hero">
      <div class="container software-hero__grid">
        <div class="software-hero__copy">
          <p class="software-kicker">360° virtual tour software</p>
          <h1>Turn 360° photos into tours clients can explore.</h1>
          <p class="software-hero__lede">
            Upload panoramas, connect scenes, add context and publish one link that works on phones, computers and your website.
          </p>
          <div class="software-actions">
            <a href="https://app.viewora.software/register?src=software-hero" class="software-btn software-btn--dark" @click="track('software_start_free', 'hero')">
              Create a free tour
              <NavSpatialIcon name="arrow-right" :size="18" :stroke="1.8" />
            </a>
            <NuxtLink to="/pricing" class="software-btn software-btn--quiet" @click="track('software_pricing', 'hero')">See plans</NuxtLink>
          </div>
          <p class="software-hero__proof">Free plan: {{ freePlan.max_active_properties }} active tours, up to {{ freePlan.max_scenes_per_tour }} scenes each. No card required.</p>
        </div>

        <SoftwareLiveTourDemo
          title="Onyx Apartments"
          caption="Residential walkthrough published with Viewora"
          src="https://app.viewora.software/embed/onyx-apartmentshouse-and-homes"
        />
      </div>
    </section>

    <section class="software-proof" aria-label="Who uses Viewora">
      <div class="container software-proof__inner">
        <p>Built for people who sell, rent and explain real places.</p>
        <ul role="list">
          <li>Property</li>
          <li>Hospitality</li>
          <li>Healthcare</li>
          <li>Automotive</li>
          <li>Retail</li>
        </ul>
      </div>
    </section>

    <section class="software-section software-workflow" aria-labelledby="workflow-title">
      <div class="container">
        <div class="software-section__head">
          <h2 id="workflow-title">From camera roll to a working tour.</h2>
          <p>No desktop software and no code. Build the route, add the details people need, then publish.</p>
        </div>

        <ol class="software-steps">
          <li>
            <span>1</span>
            <div>
              <h3>Upload</h3>
              <p>Add standard equirectangular panoramas from a compatible 360° camera.</p>
            </div>
          </li>
          <li>
            <span>2</span>
            <div>
              <h3>Connect</h3>
              <p>Link rooms and add hotspots, labels, images, video or useful external links.</p>
            </div>
          </li>
          <li>
            <span>3</span>
            <div>
              <h3>Publish</h3>
              <p>Share a browser link, generate a QR code or embed the tour on your website.</p>
            </div>
          </li>
        </ol>
      </div>
    </section>

    <section class="software-section software-capabilities" aria-labelledby="capabilities-title">
      <div class="container software-capabilities__grid">
        <div class="software-capabilities__intro">
          <h2 id="capabilities-title">Everything the viewer needs. Nothing in the way.</h2>
          <p>Each tool earns its place by helping someone understand the space or helping your team act on their interest.</p>
          <NuxtLink to="/product" class="software-text-link">See how the platform works <NavSpatialIcon name="arrow-right" :size="17" :stroke="1.8" /></NuxtLink>
        </div>
        <dl class="software-capability-list">
          <div>
            <dt>Connected scenes</dt>
            <dd>Guide visitors from room to room in a natural sequence.</dd>
          </div>
          <div>
            <dt>Information hotspots</dt>
            <dd>Explain details with text, media and links at the point they matter.</dd>
          </div>
          <div>
            <dt>Guided journeys</dt>
            <dd>Turn a tour into a narrated, step-by-step visit for complex spaces.</dd>
          </div>
          <div>
            <dt>Photos and galleries</dt>
            <dd>Let viewers switch between the immersive tour and conventional photography.</dd>
          </div>
          <div>
            <dt>Lead capture</dt>
            <dd>Collect enquiries inside supported plans without sending visitors elsewhere.</dd>
          </div>
          <div>
            <dt>Analytics</dt>
            <dd>See which published tours are being viewed and use that interest to prioritise follow-up.</dd>
          </div>
        </dl>
      </div>
    </section>

    <section class="software-section software-decision" aria-labelledby="decision-title">
      <div class="container">
        <div class="software-section__head">
          <h2 id="decision-title">Choose the workflow, not the loudest brand.</h2>
          <p>Different platforms produce different outputs. Start with what your client actually needs.</p>
        </div>
        <div class="software-table-wrap">
          <table>
            <thead>
              <tr>
                <th scope="col">If you need…</th>
                <th scope="col">Choose</th>
                <th scope="col">Why</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>A fast, photo-real 360° walkthrough</td>
                <td><strong>Viewora</strong></td>
                <td>Upload panoramas, connect scenes and publish from the browser.</td>
              </tr>
              <tr>
                <td>Measured 3D spatial documentation</td>
                <td>A spatial scanning platform</td>
                <td>Choose this when meshes, measurements or as-built records are essential.</td>
              </tr>
              <tr>
                <td>A simple panorama portfolio</td>
                <td>A gallery-first tool</td>
                <td>Useful when presentation matters more than routes, leads or guided experiences.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="software-decision__note">Comparing a specific platform? Read our <NuxtLink to="/matterport-alternative">Viewora and Matterport workflow comparison</NuxtLink>.</p>
      </div>
    </section>

    <section class="software-section software-pricing" aria-labelledby="pricing-title">
      <div class="container software-pricing__grid">
        <div>
          <p class="software-kicker">Start without a sales call</p>
          <h2 id="pricing-title">Publish the first tour for free.</h2>
          <p>Move to a paid plan only when you need more active tours, more scenes, advanced presentation or team features.</p>
          <div class="software-actions">
            <a href="https://app.viewora.software/register?src=software-pricing" class="software-btn software-btn--dark" @click="track('software_start_free', 'pricing')">Start free</a>
            <NuxtLink to="/pricing" class="software-btn software-btn--quiet" @click="track('software_pricing', 'pricing')">Compare every plan</NuxtLink>
          </div>
        </div>
        <div class="software-plan" aria-label="Free plan limits">
          <div><span>Monthly price</span><strong class="tabular">KES {{ freePlan.price_monthly_kes }}</strong></div>
          <div><span>Active tours</span><strong class="tabular">{{ freePlan.max_active_properties }}</strong></div>
          <div><span>Scenes per tour</span><strong class="tabular">{{ freePlan.max_scenes_per_tour }}</strong></div>
          <div><span>Viewer</span><strong>Mobile + desktop</strong></div>
        </div>
      </div>
    </section>

    <section class="software-section software-use-cases" aria-labelledby="use-cases-title">
      <div class="container">
        <div class="software-section__head">
          <h2 id="use-cases-title">One platform, very different spaces.</h2>
          <p>See the workflows Viewora already supports with real published tours.</p>
        </div>
        <div class="software-use-cases__links">
          <NuxtLink to="/real-estate-virtual-tours-kenya"><span>Property tours</span><small>Listings and developments</small><NavSpatialIcon name="arrow-right" :size="18" /></NuxtLink>
          <NuxtLink to="/hotel-virtual-tours-kenya"><span>Hotels and stays</span><small>Rooms, facilities and venues</small><NavSpatialIcon name="arrow-right" :size="18" /></NuxtLink>
          <NuxtLink to="/virtual-showroom-software"><span>Virtual showrooms</span><small>Dealerships, cars and retail</small><NavSpatialIcon name="arrow-right" :size="18" /></NuxtLink>
          <NuxtLink to="/hospital-virtual-tours-kenya"><span>Guided visits</span><small>Healthcare and complex facilities</small><NavSpatialIcon name="arrow-right" :size="18" /></NuxtLink>
        </div>
      </div>
    </section>

    <SeoFAQ heading="Questions about Viewora virtual tour software" :faqs="faqs" />

    <section class="software-close" aria-labelledby="software-close-title">
      <div class="container software-close__inner">
        <div>
          <h2 id="software-close-title">Have panoramas ready?</h2>
          <p>Build and publish your first tour now.</p>
        </div>
        <div class="software-actions">
          <a href="https://app.viewora.software/register?src=software-bottom" class="software-btn software-btn--green" @click="track('software_start_free', 'bottom')">Create a free tour</a>
          <NuxtLink to="/contact" class="software-btn software-btn--on-dark" @click="track('software_contact', 'bottom')">Talk to Viewora</NuxtLink>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'default' })

const freePlan = FALLBACK_PLANS.find(p => p.slug === 'free')!

const { $posthog } = useNuxtApp() as any
function track(action: string, placement: string) {
  $posthog?.capture(action, { page: '/360-virtual-tour-software', placement })
}

const faqs = [
  { q: 'What images can I upload?', a: 'Viewora accepts standard equirectangular panorama images from compatible 360° cameras. JPEG is the most common format. The source image should have a 2:1 aspect ratio for correct 360° viewing.' },
  { q: 'Do viewers need to install an app?', a: 'No. Published tours open in a modern web browser on phones and computers. Viewers can look around, move between scenes and open hotspots without installing Viewora.' },
  { q: 'Can I put the tour on my website?', a: 'Yes. Supported plans provide an embed you can place on a website, alongside a direct public link and QR code for sharing elsewhere.' },
  { q: 'Is there a free plan?', a: `Yes. The free plan includes ${freePlan.max_active_properties} active tours with up to ${freePlan.max_scenes_per_tour} scenes per tour, standard sharing, QR codes, basic hotspots, a gallery and basic analytics. Viewora branding remains on the free plan.` },
  { q: 'Can Viewora photograph the space for me?', a: 'Yes. Viewora Capture is the managed option for businesses that do not have a 360° camera or do not want to build the tour themselves. The team confirms the scope and price before the shoot.' },
  { q: 'How is this different from Matterport?', a: 'Viewora focuses on browser-based tours made from equirectangular panorama images. Matterport is a spatial capture platform with 3D-model and measurement workflows. Choose based on the output you need, not on a feature count alone.' },
]

useSeoMeta({
  title: '360° Virtual Tour Software | Create & Publish Free',
  description: 'Create interactive 360° tours from panoramic photos. Connect scenes, add hotspots, share a link or embed the tour. Start free with Viewora.',
  ogTitle: '360° Virtual Tour Software | Viewora',
  ogDescription: `Turn panoramic photos into interactive, shareable 360° tours. Start with ${freePlan.max_active_properties} free tours and no credit card.`,
  ogImage: 'https://viewora.software/images/tours/onyx-apartmentshouse-and-homes.jpg',
  ogUrl: 'https://viewora.software/360-virtual-tour-software',
  twitterCard: 'summary_large_image',
})

useBreadcrumb('360° Virtual Tour Software', '/360-virtual-tour-software')

useHead({
  link: [
    { rel: 'canonical', href: 'https://viewora.software/360-virtual-tour-software' },
    { rel: 'preconnect', href: 'https://app.viewora.software' },
  ],
  script: [{
    type: 'application/ld+json',
    children: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'Viewora 360° Virtual Tour Software',
      applicationCategory: 'BusinessApplication',
      applicationSubCategory: 'Virtual Tour Software',
      operatingSystem: 'Web',
      url: 'https://viewora.software/360-virtual-tour-software',
      description: 'Browser-based software for creating interactive 360° virtual tours from equirectangular panorama images.',
      screenshot: 'https://viewora.software/images/tours/onyx-apartmentshouse-and-homes.jpg',
      featureList: ['Connected 360° scenes', 'Information hotspots', 'Guided journeys', 'Photo galleries', 'Shareable links', 'Website embeds', 'QR codes', 'Tour analytics'],
      offers: buildPricingOffers(),
      provider: { '@type': 'Organization', name: 'Viewora', url: 'https://viewora.software' },
    }),
  }],
})
</script>

<style scoped>
.software-page { background: #fff; color: #111311; }
.software-page :deep(.container) { max-width: 1240px; }
.software-kicker { margin: 0 0 1rem; color: #087347; font-size: 0.82rem; font-weight: 650; }
.software-hero { padding: clamp(4.5rem, 8vw, 8rem) 0 5rem; }
.software-hero__grid { display: grid; grid-template-columns: minmax(0, 0.86fr) minmax(520px, 1.14fr); align-items: center; gap: clamp(3rem, 7vw, 7rem); }
.software-hero h1 { max-width: 10.5ch; margin: 0 0 1.5rem; font-family: 'Outfit', var(--font-sans); font-size: clamp(3.2rem, 5.7vw, 5.8rem); line-height: 0.96; letter-spacing: -0.062em; }
.software-hero__lede { max-width: 590px; margin: 0 0 2rem; color: #5d655f; font-size: clamp(1.05rem, 1.5vw, 1.25rem); line-height: 1.62; }
.software-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 0.75rem; }
.software-btn { display: inline-flex; align-items: center; justify-content: center; gap: 0.65rem; min-height: 50px; padding: 0 1.2rem; border: 1px solid transparent; border-radius: 12px; font-size: 0.94rem; font-weight: 650; transition: background 150ms ease, border-color 150ms ease, color 150ms ease; }
.software-btn:hover { opacity: 1; }
.software-btn:focus-visible, .software-text-link:focus-visible, .software-use-cases__links a:focus-visible { outline: 3px solid rgba(0, 220, 130, 0.38); outline-offset: 3px; }
.software-btn--dark { background: #111311; color: #fff; }
.software-btn--dark:hover { background: #2b2f2c; color: #fff; }
.software-btn--quiet { border-color: #d8dad7; background: #fff; color: #111311; }
.software-btn--quiet:hover { border-color: #9ea39f; background: #f7f8f6; }
.software-btn--green { background: var(--accent); color: #07150e; }
.software-btn--green:hover { background: #14e48f; }
.software-btn--on-dark { border-color: #3b413d; color: #fff; }
.software-btn--on-dark:hover { border-color: #737b75; }
.software-hero__proof { margin: 1rem 0 0; color: #737a75; font-size: 0.78rem; }
.software-proof { border-top: 1px solid #e4e6e3; border-bottom: 1px solid #e4e6e3; }
.software-proof__inner { display: flex; align-items: center; justify-content: space-between; gap: 2rem; min-height: 92px; }
.software-proof p { margin: 0; color: #4f5651; font-size: 0.9rem; }
.software-proof ul { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 0.55rem; margin: 0; padding: 0; list-style: none; }
.software-proof li { padding: 0.42rem 0.72rem; border: 1px solid #dfe1de; border-radius: 999px; color: #565d58; font-size: 0.75rem; }
.software-section { padding: clamp(5rem, 9vw, 8rem) 0; }
.software-section__head { display: grid; grid-template-columns: minmax(0, 1fr) minmax(300px, 0.7fr); align-items: end; gap: 3rem; margin-bottom: 3.5rem; }
.software-section h2, .software-close h2 { margin: 0; font-family: 'Outfit', var(--font-sans); font-size: clamp(2.35rem, 4.5vw, 4.35rem); line-height: 1; letter-spacing: -0.052em; }
.software-section__head > p, .software-capabilities__intro > p, .software-pricing__grid > div > p { margin: 0; color: #626a64; line-height: 1.7; }
.software-workflow { background: #f6f7f5; }
.software-steps { display: grid; grid-template-columns: repeat(3, 1fr); margin: 0; padding: 0; border-top: 1px solid #cfd2ce; list-style: none; }
.software-steps li { display: grid; grid-template-columns: auto 1fr; gap: 1rem; padding: 1.5rem 1.5rem 0 0; }
.software-steps li + li { padding-left: 1.5rem; border-left: 1px solid #cfd2ce; }
.software-steps span { display: grid; place-items: center; width: 30px; height: 30px; border-radius: 50%; background: #111311; color: #fff; font-size: 0.8rem; font-weight: 700; }
.software-steps h3 { margin: 0 0 0.45rem; font-size: 1.15rem; letter-spacing: -0.025em; }
.software-steps p { margin: 0; color: #636a65; font-size: 0.9rem; line-height: 1.62; }
.software-capabilities__grid { display: grid; grid-template-columns: 0.75fr 1.25fr; gap: clamp(3rem, 8vw, 8rem); }
.software-capabilities__intro { position: sticky; top: 120px; align-self: start; }
.software-capabilities__intro h2 { max-width: 10ch; margin-bottom: 1.5rem; }
.software-capabilities__intro > p { max-width: 480px; margin-bottom: 1.5rem; }
.software-text-link { display: inline-flex; align-items: center; gap: 0.5rem; font-weight: 650; text-decoration: underline; text-underline-offset: 4px; }
.software-capability-list { margin: 0; }
.software-capability-list > div { display: grid; grid-template-columns: 0.65fr 1fr; gap: 2rem; padding: 1.55rem 0; border-top: 1px solid #dfe1de; }
.software-capability-list > div:last-child { border-bottom: 1px solid #dfe1de; }
.software-capability-list dt { font-weight: 700; letter-spacing: -0.02em; }
.software-capability-list dd { margin: 0; color: #626a64; line-height: 1.65; }
.software-decision { background: #f6f7f5; }
.software-table-wrap { overflow-x: auto; border: 1px solid #d7dad6; border-radius: 18px; background: #fff; }
.software-table-wrap table { width: 100%; border-collapse: collapse; min-width: 760px; }
.software-table-wrap th, .software-table-wrap td { padding: 1.2rem 1.35rem; border-bottom: 1px solid #e3e5e2; text-align: left; vertical-align: top; }
.software-table-wrap th { color: #626a64; font-size: 0.75rem; font-weight: 650; }
.software-table-wrap td { font-size: 0.9rem; line-height: 1.55; }
.software-table-wrap tbody tr:last-child td { border-bottom: 0; }
.software-decision__note { margin: 1.25rem 0 0; color: #5f6761; font-size: 0.85rem; }
.software-decision__note a { font-weight: 650; text-decoration: underline; text-underline-offset: 3px; }
.software-pricing__grid { display: grid; grid-template-columns: 1fr 0.8fr; align-items: center; gap: clamp(3rem, 8vw, 8rem); }
.software-pricing h2 { max-width: 10ch; margin-bottom: 1.25rem; }
.software-pricing__grid > div > p:not(.software-kicker) { max-width: 600px; margin-bottom: 2rem; }
.software-plan { border-top: 1px solid #cfd2ce; }
.software-plan > div { display: flex; align-items: baseline; justify-content: space-between; gap: 1rem; padding: 1.1rem 0; border-bottom: 1px solid #cfd2ce; }
.software-plan span { color: #646b66; font-size: 0.84rem; }
.software-plan strong { font-size: 1rem; }
.tabular { font-variant-numeric: tabular-nums; }
.software-use-cases { padding-top: 0; }
.software-use-cases__links { display: grid; grid-template-columns: repeat(2, 1fr); border-top: 1px solid #d8dad7; }
.software-use-cases__links a { display: grid; grid-template-columns: 1fr auto; gap: 0.15rem 1rem; padding: 1.5rem 0; border-bottom: 1px solid #d8dad7; color: #111311; }
.software-use-cases__links a:nth-child(odd) { padding-right: 2rem; }
.software-use-cases__links a:nth-child(even) { padding-left: 2rem; border-left: 1px solid #d8dad7; }
.software-use-cases__links a:hover { opacity: 1; background: #f8f9f7; }
.software-use-cases__links span { font-weight: 700; }
.software-use-cases__links small { grid-column: 1; color: #68706a; font-size: 0.8rem; }
.software-use-cases__links svg { grid-column: 2; grid-row: 1 / 3; align-self: center; }
.software-close { padding: 5rem 0; background: #101310; color: #fff; }
.software-close__inner { display: flex; align-items: center; justify-content: space-between; gap: 2rem; }
.software-close h2 { color: #fff; }
.software-close p { margin: 0.6rem 0 0; color: #a7afa9; }

@media (max-width: 980px) {
  .software-hero__grid { grid-template-columns: 1fr; }
  .software-hero__copy { max-width: 760px; }
  .software-hero h1 { max-width: 11ch; }
  .software-capabilities__grid { grid-template-columns: 1fr; }
  .software-capabilities__intro { position: static; }
  .software-capabilities__intro h2 { max-width: 12ch; }
}
@media (max-width: 720px) {
  .software-hero { padding: 3.5rem 0 3rem; }
  .software-hero h1 { font-size: clamp(2.8rem, 14vw, 4rem); }
  .software-actions { align-items: stretch; }
  .software-hero .software-btn { flex: 1 1 100%; }
  .software-proof__inner, .software-close__inner { align-items: flex-start; flex-direction: column; padding-top: 1.4rem; padding-bottom: 1.4rem; }
  .software-proof ul { justify-content: flex-start; }
  .software-section__head { grid-template-columns: 1fr; gap: 1.25rem; margin-bottom: 2.5rem; }
  .software-steps { grid-template-columns: 1fr; }
  .software-steps li, .software-steps li + li { padding: 1.3rem 0; border-left: 0; border-bottom: 1px solid #cfd2ce; }
  .software-capability-list > div { grid-template-columns: 1fr; gap: 0.45rem; }
  .software-pricing__grid { grid-template-columns: 1fr; }
  .software-use-cases__links { grid-template-columns: 1fr; }
  .software-use-cases__links a:nth-child(odd), .software-use-cases__links a:nth-child(even) { padding: 1.3rem 0; border-left: 0; }
  .software-close .software-actions { width: 100%; }
  .software-close .software-btn { flex: 1 1 100%; }
}
@media (prefers-reduced-motion: reduce) {
  .software-btn { transition: none; }
}
</style>
