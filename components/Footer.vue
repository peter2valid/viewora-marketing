<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-main">
        <div class="footer-brand">
          <div class="footer-logo">Viewora</div>
          <p class="footer-desc">Interactive 360° tours for spaces that need to be understood before they are visited.</p>
          <p class="footer-origin">Built in Nairobi. Used worldwide.</p>
          <div class="footer-social">
            <a href="https://web.facebook.com/profile.php?id=61590019696257" target="_blank" rel="noopener" aria-label="Viewora on Facebook">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
            </a>
            <a href="https://www.instagram.com/vieworasoftware/" target="_blank" rel="noopener" aria-label="Viewora on Instagram">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>
            </a>
            <a href="https://www.tiktok.com/@viewora.software" target="_blank" rel="noopener" aria-label="Viewora on TikTok">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.85a8.16 8.16 0 0 0 4.77 1.52V6.9a4.85 4.85 0 0 1-1-.21z"/></svg>
            </a>
          </div>
        </div>

        <FooterGroup title="Platform" :links="platformLinks" />
        <FooterGroup title="Resources" :links="resourceLinks" />
        <FooterGroup title="Capture service" :links="captureLinks" />
        <FooterGroup title="Industries" :links="industryLinks" />
        <FooterGroup title="Company" :links="companyLinks" />
      </div>

      <div class="footer-bottom">
        <p>&copy; {{ new Date().getFullYear() }} Viewora. All rights reserved.</p>
        <p class="footer-payment">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>
          Payments processed securely by Paystack
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const platformLinks = [
  { label: 'How it works', to: '/product' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Virtual tour software', to: '/360-virtual-tour-software' },
  { label: 'Virtual showrooms', to: '/virtual-showroom-software' },
  { label: 'Photo galleries', to: '/photo-gallery-software' },
  { label: 'Partner API', to: '/partners' },
  { label: 'Self-hosting', to: '/self-hosting' },
]

const resourceLinks = [
  { label: 'Blog and guides', to: '/blog' },
  { label: 'FAQ', to: '/faq' },
  { label: 'What is a virtual tour?', to: '/what-is-a-virtual-tour' },
  { label: 'Benefits of virtual tours', to: '/benefits-of-virtual-tours' },
  { label: 'Glossary', to: '/glossary' },
]

const captureLinks = [
  { label: 'Get a quote', to: 'https://app.viewora.software/quote?src=site-footer' },
  { label: 'Photography service Kenya', to: '/360-photography-service-kenya' },
  { label: 'Nairobi', to: '/360-photography-nairobi' },
  { label: 'Mombasa and Diani', to: '/360-photography-mombasa' },
  { label: 'Hire a photographer', to: '/virtual-tour-photographer-kenya' },
]

const industryLinks = [
  { label: 'Real estate', to: '/real-estate-virtual-tours-kenya' },
  { label: 'Airbnb and short stays', to: '/airbnb-virtual-tours-kenya' },
  { label: 'Hotels and resorts', to: '/hotel-virtual-tours-kenya' },
  { label: 'Car dealerships', to: '/car-dealership-virtual-tours-kenya' },
  { label: 'Schools and universities', to: '/school-virtual-tours-kenya' },
]

const companyLinks = [
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
  { label: 'Sign in', to: 'https://app.viewora.software/login' },
  { label: 'Create account', to: 'https://app.viewora.software/register' },
  { label: 'Privacy', to: '/legal/privacy' },
  { label: 'Terms', to: '/legal/terms' },
]
</script>

<style scoped>
.footer { background: #090a0a; color: #fff; }

.footer-main {
  display: grid;
  grid-template-columns: minmax(14rem, 1.6fr) repeat(5, minmax(7.5rem, 1fr));
  gap: clamp(1.5rem, 3vw, 3rem);
  padding: clamp(4rem, 7vw, 6rem) 0 3.5rem;
}

.footer-logo { margin-bottom: 1.1rem; font-family: 'Outfit', var(--font-display); font-size: 1.25rem; font-weight: 700; }
.footer-desc { max-width: 19rem; color: #aeb6be; font-size: 0.9rem; line-height: 1.7; }
.footer-origin { margin-top: 0.9rem; color: #6f7983; font-size: 0.78rem; }

.footer-social { display: flex; gap: 0.6rem; margin-top: 1.4rem; }
.footer-social a {
  width: 34px;
  height: 34px;
  display: grid;
  place-items: center;
  border: 1px solid #252828;
  border-radius: 50%;
  color: #aeb6be;
}
.footer-social a:hover { border-color: var(--accent); color: var(--accent); opacity: 1; }
.footer-social svg { width: 15px; height: 15px; }

.footer-bottom {
  display: flex;
  justify-content: space-between;
  gap: 1.5rem;
  padding: 1.5rem 0 2rem;
  border-top: 1px solid #222525;
  color: #78828c;
  font-size: 0.78rem;
}

.footer-payment { display: flex; align-items: center; gap: 0.5rem; }
.footer-payment svg { width: 15px; height: 15px; }

@media (max-width: 1100px) {
  .footer-main { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .footer-brand { grid-column: span 3; }
}

@media (max-width: 640px) {
  .footer-main { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0; }
  .footer-brand { grid-column: span 2; }
  .footer-social { margin-bottom: 2rem; }
  .footer-bottom { flex-direction: column; }
}
</style>
