<template>
  <IndustryPage>
    <IndustryIntro v-bind="P.intro" :quote-industry="P.quoteIndustry" />
    <IndustryImmersiveExperience
      :tour="halcyon"
      eager
      start-label="Walk through Halcyon Health Care Centre"
      caption="A live hospital tour with a narrated guided journey, built on Viewora."
    />

    <IndustrySubnav :label="P.subnavLabel" :quote-industry="P.quoteIndustry" :links="subnav" />

    <IndustryGuidedJourney
      :heading="P.journey.heading"
      :lead="P.journey.lead"
      :stages="P.journey.stages"
      :tour-href="tourUrl(halcyon)"
      tour-label="Take the guided outpatient visit"
    />

    <IndustryBenefits v-bind="P.benefits" soft />

    <IndustryUseCaseShowcase :heading="P.useCases.heading" :items="P.useCases.items" />

    <IndustryEditorial heading="Hospital virtual tours in Kenya and East Africa">
      <h3>Why patients look before they book</h3>
      <p>
        Choosing where to be treated is one of the bigger decisions a family makes. Patients comparing hospitals in Nairobi,
        clinics in Mombasa or specialist centres in Kisumu want to know whether the place is clean, modern and easy to find.
        A <NuxtLink to="/virtual-tours-kenya">360° virtual tour</NuxtLink> lets them see for themselves, from the gate to the ward.
      </p>
      <h3>Patients who travel for care</h3>
      <p>
        Kenya receives patients from Uganda, Tanzania, South Sudan, the DR Congo and beyond. For someone deciding from another
        country, a tour of the actual rooms they will use is a clearer answer than a brochure, and it can be shared with the
        relatives helping them decide.
      </p>
      <h3>Privacy and consent</h3>
      <p>
        Healthcare spaces are sensitive. We photograph infrastructure, waiting areas, consulting rooms and public spaces, and
        plan the shoot so patients are not captured. You choose which areas are included and approve every scene before the
        tour is published.
      </p>
    </IndustryEditorial>

    <IndustryCaptureWorkflow
      lead="When you book a shoot, our team handles the production around your hospital's routine. You review the tour, scene by scene, before anyone else sees it."
    />

    <IndustryFaq :heading="P.faqHeading" :faqs="P.faqs" />

    <IndustryContextualCta v-bind="P.cta" :quote-industry="P.quoteIndustry" />
  </IndustryPage>
</template>

<script setup lang="ts">
import { HEALTHCARE as P } from '~/utils/industryPages'
import { TOURS, tourUrl } from '~/utils/tours'

definePageMeta({ layout: 'default' })

const halcyon = TOURS.find(t => t.slug === 'halcyon-hospital')!
const subnav = [
  { id: 'experience', label: 'Experience' },
  { id: 'journey', label: 'Guided journey' },
  { id: 'benefits', label: 'Benefits' },
  { id: 'use-cases', label: 'Facilities' },
  { id: 'how-it-works', label: 'How it works' },
  { id: 'faq', label: 'FAQ' },
]

useSeoMeta({
  title: 'Hospital Virtual Tours Kenya | Build Patient Trust',
  description: 'Give patients confidence with immersive 360° virtual tours of your Kenyan hospital or clinic. Build trust, reduce anxiety, and attract medical tourism.',
  ogTitle: 'Hospital Virtual Tours Kenya | Healthcare Marketing',
  ogDescription: 'The trusted virtual tour platform for hospitals and clinics in Kenya. Transparent, immersive, patient-focused.',
  ogImage: 'https://viewora.software/images/tours/halcyon-hospital.jpg',
  ogImageAlt: 'Interactive 360 degree tour of Halcyon Health Care Centre in Kenya',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogUrl: 'https://viewora.software/hospital-virtual-tours-kenya',
  twitterCard: 'summary_large_image',
  twitterImage: 'https://viewora.software/images/tours/halcyon-hospital.jpg',
  twitterImageAlt: 'Interactive 360 degree tour of Halcyon Health Care Centre in Kenya',
})

useBreadcrumb('Hospital Virtual Tours Kenya', '/hospital-virtual-tours-kenya')

useHead({
  link: [{ rel: 'canonical', href: 'https://viewora.software/hospital-virtual-tours-kenya' }],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        "name": "Viewora Healthcare",
        "applicationCategory": "HealthcareMarketingApplication",
        "operatingSystem": "Web",
        "description": "360° virtual tour software for hospitals, clinics, and medical centers in Kenya and East Africa.",
        "offers": {
          "@type": "Offer",
          "price": "0.00",
          "priceCurrency": "KES"
        }
      })
    }
  ]
})
</script>
