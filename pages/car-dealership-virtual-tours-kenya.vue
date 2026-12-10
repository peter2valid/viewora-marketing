<template>
  <IndustryPage>
    <IndustryIntro v-bind="P.intro" :quote-industry="P.quoteIndustry" />
    <IndustryImmersiveExperience
      :tour="akira"
      eager
      start-label="Walk the Akira showroom"
      caption="A live showroom tour, shot by Viewora."
      hint="Drag to look around. Tap the arrows on the floor to walk the showroom."
    />

    <IndustrySubnav :label="P.subnavLabel" :quote-industry="P.quoteIndustry" :links="subnav" />

    <!-- Real cars: spins and interiors, loaded only when asked for -->
    <SeoCarSpinShowcase />

    <IndustryUseCaseShowcase :heading="P.useCases.heading" :items="P.useCases.items" soft flip />

    <IndustryBenefits v-bind="P.benefits" />

    <IndustryEditorial heading="Selling cars online in Kenya">
      <h3>Buyers start on their phones</h3>
      <p>
        Buyers in Nairobi, Mombasa and Eldoret research their next car on their phone long before they visit a yard.
        <NuxtLink to="/virtual-showroom-software">Virtual showroom software</NuxtLink> turns that research into a visit to your showroom:
        they can look over each car from every side, step inside and see the rest of your stock.
      </p>
      <h3>New, used, hire and import</h3>
      <p>
        New car showrooms can show model variants and trims. Used car dealers can show the real condition of each car to back
        up the price. Car hire companies can let corporate clients review the fleet before they sign, and importers can show
        cars waiting in bonded yards.
      </p>
      <h3>Standing out on Mombasa Road</h3>
      <p>
        With hundreds of dealers competing for the same buyers, a listing with a few flat photos looks like every other one.
        A tour of the actual car, and of the showroom it sits in, gives buyers a reason to call you first.
      </p>
      <h3>Run a marketplace or dealer group?</h3>
      <p>
        Add 360° views to every listing on your own site and app. Your system uploads the photos through our API and Viewora
        builds the view. <NuxtLink to="/partners">See the Viewora Partner API</NuxtLink>.
      </p>
    </IndustryEditorial>

    <SeoRealTours industry="automotive" heading="More from a real showroom" :exclude="['toyota', 'lexus']" />

    <IndustryCaptureWorkflow
      heading="From showroom floor to a published tour."
      lead="When you book a shoot, our photographer captures the showroom and each car, and we build and publish the tours. You check them before they go live."
    />

    <IndustryFaq :heading="P.faqHeading" :faqs="P.faqs" />

    <IndustryContextualCta v-bind="P.cta" :quote-industry="P.quoteIndustry" />
  </IndustryPage>
</template>

<script setup lang="ts">
import { AUTOMOTIVE as P } from '~/utils/industryPages'
import { TOURS } from '~/utils/tours'

definePageMeta({ layout: 'default' })

const akira = TOURS.find(t => t.slug === 'akira-showroom')!
const subnav = [
  { id: 'experience', label: 'Showroom' },
  { id: 'vehicles', label: 'Cars' },
  { id: 'use-cases', label: 'Who it is for' },
  { id: 'benefits', label: 'Benefits' },
  { id: 'how-it-works', label: 'How it works' },
  { id: 'faq', label: 'FAQ' },
]

useSeoMeta({
  title: 'Car Dealership Virtual Tours Kenya',
  description: 'Boost car sales at your Kenyan dealership with 360° virtual showroom tours. Let buyers inspect every vehicle online and arrive ready to buy.',
  ogTitle: 'Car Dealership Virtual Tours Kenya | 24/7 Online Showroom',
  ogDescription: 'The virtual tour solution built for car dealerships in Kenya. Immersive 360° tours that convert online browsers into serious buyers.',
  ogImage: 'https://viewora.software/images/tours/akira-showroom.jpg',
  ogImageAlt: 'Interactive 360° virtual tour inside Akira car showroom in Kenya',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogUrl: 'https://viewora.software/car-dealership-virtual-tours-kenya',
  twitterCard: 'summary_large_image',
  twitterImage: 'https://viewora.software/images/tours/akira-showroom.jpg',
  twitterImageAlt: 'Interactive 360° virtual tour inside Akira car showroom in Kenya',
  robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
})

useBreadcrumb('Car Dealership Virtual Tours Kenya', '/car-dealership-virtual-tours-kenya')

useHead({
  link: [{ rel: 'canonical', href: 'https://viewora.software/car-dealership-virtual-tours-kenya' }],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "ImageObject",
            "@id": "https://viewora.software/car-dealership-virtual-tours-kenya#primaryimage",
            "contentUrl": "https://viewora.software/images/tours/akira-showroom.jpg",
            "width": 1200,
            "height": 630,
            "caption": "Akira car showroom in an interactive 360° Viewora virtual tour",
            "creator": { "@id": "https://viewora.software/#organization" },
            "copyrightHolder": { "@id": "https://viewora.software/#organization" }
          },
          {
            "@type": "WebPage",
            "@id": "https://viewora.software/car-dealership-virtual-tours-kenya#webpage",
            "url": "https://viewora.software/car-dealership-virtual-tours-kenya",
            "name": "Car Dealership Virtual Tours Kenya",
            "description": "Interactive 360° virtual showroom and vehicle tours for car dealerships in Kenya.",
            "isPartOf": { "@id": "https://viewora.software/#website" },
            "primaryImageOfPage": { "@id": "https://viewora.software/car-dealership-virtual-tours-kenya#primaryimage" },
            "mainEntity": { "@id": "https://viewora.software/car-dealership-virtual-tours-kenya#service" }
          },
          {
            "@type": "Service",
            "@id": "https://viewora.software/car-dealership-virtual-tours-kenya#service",
            "name": "360° virtual tours for car dealerships",
            "serviceType": "Automotive showroom and vehicle virtual tour creation",
            "url": "https://viewora.software/car-dealership-virtual-tours-kenya",
            "provider": { "@id": "https://viewora.software/#organization" },
            "areaServed": { "@type": "Country", "name": "Kenya" }
          },
          {
            "@type": "SoftwareApplication",
            "@id": "https://viewora.software/car-dealership-virtual-tours-kenya#software",
            "name": "Viewora Automotive",
            "applicationCategory": "BusinessApplication",
            "applicationSubCategory": "Automotive virtual tour software",
            "operatingSystem": "Web",
            "url": "https://viewora.software/car-dealership-virtual-tours-kenya",
            "description": "360° virtual tour software for car dealerships and showrooms in Kenya.",
            "image": { "@id": "https://viewora.software/car-dealership-virtual-tours-kenya#primaryimage" },
            "offers": {
              "@type": "Offer",
              "price": "0",
              "priceCurrency": "KES",
              "availability": "https://schema.org/InStock",
              "url": "https://viewora.software/pricing"
            }
          }
        ]
      })
    }
  ]
})
</script>
