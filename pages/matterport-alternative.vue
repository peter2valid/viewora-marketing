<template>
  <div>
    <SeoHero
      title="The Affordable Matterport Alternative"
      subtitle="Viewora creates browser-based 360° tours from standard equirectangular images and starts free. Compare that workflow with Matterport's spatial-capture platform and choose the tool that fits your project."
      badge="Matterport Alternative"
    />

    <SeoContent>
      <h2>Why Professionals Are Switching from Matterport to Viewora</h2>
      <p>
        Matterport pioneered spatial digital twins and remains a strong choice when 3D meshes, measurements, and floor-plan workflows are central to a project. Viewora focuses on lightweight, photo-based 360° tours that can be created from standard equirectangular images.
      </p>
      <p>
        Viewora is a <strong>Matterport alternative for marketing and showcasing spaces</strong>, with high-resolution panorama support, interactive hotspots, lead capture, and shareable browser links. The two products solve overlapping but different jobs, so the right choice depends on the output you need.
      </p>

      <h2>Matterport vs Viewora: Side-by-Side Comparison</h2>

      <div class="comparison-table-wrap">
        <table class="comparison-table">
          <thead>
            <tr>
              <th>Feature</th>
              <th>Matterport</th>
              <th class="highlight-col">Viewora</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Entry point</td>
              <td>Paid plans and eligible free options vary</td>
              <td class="highlight-col">Free to start</td>
            </tr>
            <tr>
              <td>Capture input</td>
              <td>Supported phones, 360° cameras, and Matterport cameras vary by workflow</td>
              <td class="highlight-col">Standard equirectangular images from compatible 360° cameras</td>
            </tr>
            <tr>
              <td>Core workflow</td>
              <td>Capture and process a spatial digital twin</td>
              <td class="highlight-col">Upload panoramas, connect scenes, and publish</td>
            </tr>
            <tr>
              <td>Primary output</td>
              <td>3D spatial model with virtual walkthrough</td>
              <td class="highlight-col">Photo-based 360° virtual walkthrough</td>
            </tr>
            <tr>
              <td>Lead capture</td>
              <td>Depends on plan, integrations, and implementation</td>
              <td class="highlight-col">Yes — capture name, phone, email</td>
            </tr>
            <tr>
              <td>Shareable browser link</td>
              <td>Yes</td>
              <td class="highlight-col">Yes</td>
            </tr>
            <tr>
              <td>AI auto-link hotspots</td>
              <td>Yes (automatic)</td>
              <td class="highlight-col">Yes — AI detects doorways</td>
            </tr>
            <tr>
              <td>VR / stereo mode</td>
              <td>Yes</td>
              <td class="highlight-col">Yes</td>
            </tr>
            <tr>
              <td>Loading approach</td>
              <td>Spatial model and image assets</td>
              <td class="highlight-col">Progressive panorama delivery</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Compare the Full Cost of Each Workflow</h2>
      <p>
        Subscription tiers, supported hardware, active-space limits, and optional services change over time. Before choosing a platform, compare:
      </p>
      <ul>
        <li><strong>Capture equipment:</strong> whether your existing camera or phone is supported</li>
        <li><strong>Hosting:</strong> the number of active spaces or tours included in the plan</li>
        <li><strong>Deliverables:</strong> whether you need 3D measurements, floor plans, or a marketing walkthrough</li>
        <li><strong>Team workflow:</strong> capture time, processing, editing, and client handoff</li>
      </ul>
      <p>
        Viewora can be the simpler option when the goal is an interactive, branded walkthrough rather than a measurable 3D model. Check each provider's current pricing page before making a budget decision.
      </p>

      <h2>What You Lose by Leaving Matterport</h2>
      <p>
        We'll be honest — Matterport does some things Viewora does not:
      </p>
      <ul>
        <li><strong>True 3D mesh:</strong> Matterport creates a full 3D spatial model of a space, useful for architecture and construction measurements. Viewora creates photo-realistic 360° tours but not a spatial 3D mesh.</li>
        <li><strong>Dollhouse view:</strong> Matterport's famous overhead "dollhouse" view of a property's floor plan. Viewora does not have this.</li>
        <li><strong>Floor plan generation:</strong> Matterport can automatically generate floor plans. Viewora does not.</li>
      </ul>
      <p>
        If you need 3D measurements, as-built documentation, or architectural floor plans, Matterport may be the better fit. If you need <strong>a high-quality visual tour to market or showcase a space</strong>, Viewora offers a focused photo-based workflow.
      </p>

      <h2>Why Real Estate Professionals Choose Viewora</h2>

      <h3>It Works on the Connections Your Clients Actually Have</h3>
      <p>
        Viewora uses progressive panorama delivery so the viewer can begin rendering before every high-resolution image asset has finished downloading. Actual speed still depends on the tour, device, and network connection.
      </p>

      <h3>WhatsApp is Your Sales Channel</h3>
      <p>
        Viewora tour links are designed to be shared in channels such as WhatsApp, email, and social media. Published pages include social metadata so supported services can generate a useful title, description, and image preview.
      </p>

      <h3>Any Camera Works</h3>
      <p>
        You do not need a proprietary Viewora camera. Compatible equirectangular images from cameras such as Ricoh Theta and Insta360 models can be uploaded, so teams can choose capture hardware that matches their quality and budget requirements.
      </p>

      <h2>How to Migrate from Matterport to Viewora</h2>
      <ol>
        <li><strong>Check export availability</strong> — if your Matterport plan and project permissions allow equirectangular panorama exports, those JPEGs can be used in Viewora.</li>
        <li><strong>Upload to Viewora</strong> — drag your panoramas into the editor. The AI auto-link feature will detect doorways and suggest navigation hotspots.</li>
        <li><strong>Add your hotspots and branding</strong> — recreate any info hotspots from your Matterport tour. Add your agency logo and brand colours.</li>
        <li><strong>Publish and update your listings</strong> — replace Matterport embed codes with Viewora embed codes on your website.</li>
      </ol>
      <p>
        Migration time depends on whether panorama exports are available, the number of scenes, and how many hotspots or brand elements need to be recreated.
      </p>
    </SeoContent>

    <SeoFAQ
      heading="Matterport Alternative — Frequently Asked Questions"
      :faqs="faqs"
    />

    <SeoCTA />
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'default' })

const faqs = [
  {
    q: 'Is Viewora as good as Matterport for real estate?',
    a: 'Viewora is a strong fit for marketing and showcasing properties through photo-based 360° tours with interactive hotspots, lead capture, and analytics. Matterport is the stronger fit when 3D mesh generation, measurements, or floor-plan workflows are required.',
  },
  {
    q: 'Can I use my existing Matterport content in Viewora?',
    a: 'If your Matterport account and capture workflow allow you to export equirectangular panorama images, those files can be uploaded to Viewora. Export availability depends on your Matterport plan and project permissions.',
  },
  {
    q: 'What 360° camera should I buy instead of the Matterport Pro3?',
    a: 'Ricoh Theta and Insta360 cameras are common choices because they produce equirectangular images that Viewora can use. Compare current resolution, low-light quality, workflow, and local availability before choosing a model.',
  },
  {
    q: 'Does Viewora have the Matterport "dollhouse" 3D view?',
    a: 'No. Viewora is a 360° photo-based tour platform, not a 3D spatial scanner. We do not generate the overhead dollhouse view that Matterport is famous for. If the 3D model and floor plan features are essential for your workflow, Matterport remains the best tool for that use case.',
  },
  {
    q: 'How much does Viewora cost compared to Matterport?',
    a: 'Viewora has a free tier and does not require proprietary Viewora hardware. Matterport pricing, hosting limits, and compatible capture options vary by plan, so compare the providers\' current pricing pages against the deliverables you need.',
  },
]

useSeoMeta({
  title: 'Matterport Alternative — Photo-Based 360° Tours',
  description: 'Compare Viewora and Matterport workflows. Create browser-based 360° tours from compatible equirectangular images, add hotspots, and start free.',
  ogTitle: 'Matterport Alternative | Viewora Virtual Tours',
  ogDescription: 'Compare a photo-based 360° tour workflow with Matterport spatial digital twins. Upload compatible panoramas and start free.',
  ogImage: 'https://viewora.software/og-image.jpg',
  ogUrl: 'https://viewora.software/matterport-alternative',
  twitterCard: 'summary_large_image',
})

useHead({
  link: [{ rel: 'canonical', href: 'https://viewora.software/matterport-alternative' }],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Matterport Alternative — Viewora',
        description: 'Viewora is a photo-based Matterport alternative for browser-based 360° virtual tours. Upload compatible equirectangular panoramas, connect scenes, and start free.',
        url: 'https://viewora.software/matterport-alternative',
        mainEntity: {
          '@type': 'SoftwareApplication',
          name: 'Viewora',
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web',
          url: 'https://viewora.software',
          offers: buildPricingOffers(),
        },
      }),
    },
  ],
})
</script>
