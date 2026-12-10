import { TOURS, TOUR_INDUSTRIES, tourCount, tourImage, tourUrl, type TourIndustry } from './tours'

// One source for the site header. Desktop mega menus and the phone drill-down
// both read this, so a new page is added here once and appears in both.
//
// Rule: every `to` must be a page that exists today. Pages we would like
// later (industries hub, case studies, guided tours…) are listed in
// FUTURE_NAV_PAGES at the bottom, not linked.

export type NavIcon =
  | 'builder' | 'layers' | 'gallery' | 'tag' | 'api' | 'compare' | 'pin'
  | 'photography' | 'capture' | 'house' | 'key' | 'bed' | 'car' | 'school'
  | 'gym' | 'hospital' | 'tourism' | 'book' | 'question' | 'list' | 'info'
  | 'mail' | 'calendar' | 'compass' | 'play' | 'hotspot' | 'globe'

export interface NavLink {
  label: string
  to: string
  description?: string
  icon?: NavIcon
  /** Opens app.viewora.software or a live tour, not a marketing page. */
  external?: boolean
  /** Small fact on the right, e.g. "4 live tours". */
  meta?: string
}

export interface NavGroup {
  label: string
  links: NavLink[]
  /** 'rich' = icon + title + description. 'compact' = icon + title. 'plain' = text rows. */
  style?: 'rich' | 'compact' | 'plain'
}

export interface NavTour {
  name: string
  industry: string
  type: string
  href: string
  image: string
  alt: string
}

export interface NavFeature {
  eyebrow: string
  headline: string
  body: string
  cta: { label: string; to: string; external?: boolean; track?: string }
  image?: { src: string; alt: string; caption: string }
  /** A short list of plain links under the copy (e.g. cities). */
  links?: NavLink[]
}

export interface NavMenu {
  id: string
  label: string
  /** One line under the title in the phone drill-down. */
  summary: string
  /** Landing page for the whole section, shown as "Overview" on phones. */
  overview?: NavLink
  groups: NavGroup[]
  feature?: NavFeature
  tours?: NavTour[]
  layout: 'two-plus-feature' | 'three-plus-feature' | 'gallery'
}

export const APP_URL = 'https://app.viewora.software'
export const QUOTE_URL = `${APP_URL}/quote?src=site-header`
export const LOGIN_URL = `${APP_URL}/login`
export const REGISTER_URL = `${APP_URL}/register`

// The Explore menu shows the tours marked `featured` in utils/tours.ts.
export const NAV_TOURS: NavTour[] = TOURS.filter(t => t.featured).map(t => ({
  name: t.name,
  industry: TOUR_INDUSTRIES[t.industry].label,
  type: t.type,
  href: tourUrl(t),
  image: tourImage(t),
  alt: t.alt,
}))

const liveTours = (industry: TourIndustry) => {
  const n = tourCount(industry)
  return n ? `${n} live ${n === 1 ? 'tour' : 'tours'}` : undefined
}

export const NAV_MENUS: NavMenu[] = [
  {
    id: 'platform',
    label: 'Platform',
    summary: 'Software to build, host and share 360° tours.',
    overview: { label: 'How Viewora works', to: '/product' },
    layout: 'two-plus-feature',
    groups: [
      {
        label: 'Create',
        style: 'rich',
        links: [
          { label: 'Virtual tour software', to: '/360-virtual-tour-software', icon: 'builder', description: 'Turn 360° photos into a tour with hotspots and linked scenes.' },
          { label: 'How it works', to: '/product', icon: 'layers', description: 'From upload to a shareable link, step by step.' },
          { label: 'Photo galleries', to: '/photo-gallery-software', icon: 'gallery', description: 'Publish a photo set when a full tour is not needed.' },
          { label: 'Free plan', to: '/free-virtual-tour-software', icon: 'tag', description: 'What you can publish without paying.' },
        ],
      },
      {
        label: 'Publish and compare',
        style: 'rich',
        links: [
          { label: 'Embed and partner API', to: '/partners', icon: 'api', description: 'Put tours on your website or listings platform.' },
          { label: 'Virtual showroom software', to: '/virtual-showroom-software', icon: 'car', description: 'Publish interactive showrooms and vehicle experiences.' },
          { label: 'Matterport alternative', to: '/matterport-alternative', icon: 'compare', description: 'Works with the 360° camera you already have.' },
          { label: 'Built in Kenya', to: '/virtual-tour-software-kenya', icon: 'pin', description: 'Local support, priced for the Kenyan market.' },
        ],
      },
    ],
    feature: {
      eyebrow: 'Viewora Platform',
      headline: 'Build beyond the frame.',
      body: 'Create, customise and publish 360° tours from one place. This one is live on Viewora now.',
      cta: { label: 'See how it works', to: '/product' },
      image: { src: '/images/tours/azari-suites.jpg', alt: 'A suite at Azari Suites, published as a Viewora tour', caption: 'Azari Suites · live tour' },
    },
  },
  {
    id: 'services',
    label: 'Services',
    summary: 'Viewora Capture: we shoot and build the tour for you.',
    overview: { label: '360° photography service', to: '/360-photography-service-kenya' },
    layout: 'two-plus-feature',
    groups: [
      {
        label: 'Capture and production',
        style: 'rich',
        links: [
          { label: '360° photography', to: '/360-photography-service-kenya', icon: 'photography', description: 'We visit, shoot and deliver a finished, published tour.' },
          { label: 'Hire a tour photographer', to: '/virtual-tour-photographer-kenya', icon: 'capture', description: 'Book a 360° photographer for your property or business.' },
          { label: 'Real estate photography', to: '/real-estate-photography-kenya', icon: 'house', description: 'Listings, show houses and new developments.' },
          { label: 'Airbnb and short-let photography', to: '/airbnb-photography-kenya', icon: 'key', description: 'Let guests see the whole place before they book.' },
        ],
      },
      {
        label: 'Where we shoot',
        style: 'compact',
        links: [
          { label: 'Nairobi', to: '/360-photography-nairobi', icon: 'pin' },
          { label: 'Mombasa and Diani', to: '/360-photography-mombasa', icon: 'pin' },
          { label: 'See finished tours', to: '/demo', icon: 'play' },
        ],
      },
    ],
    feature: {
      eyebrow: 'Viewora Capture',
      headline: 'Your space. Captured in full.',
      body: 'From the shoot on site to the published tour, our team handles the production.',
      cta: { label: 'Get a quote', to: QUOTE_URL, external: true, track: 'nav_get_quote_menu' },
      image: { src: '/images/tours/thika-green-holiday-homes.jpg', alt: 'Street outside Thika Green Holiday Homes, shot by Viewora', caption: 'Thika Green Holiday Homes' },
    },
  },
  {
    id: 'industries',
    label: 'Industries',
    summary: 'How different businesses use 360° tours.',
    overview: { label: 'Virtual tours in Kenya', to: '/virtual-tours-kenya' },
    layout: 'three-plus-feature',
    groups: [
      {
        label: 'Property and stays',
        style: 'compact',
        links: [
          { label: 'Real estate', to: '/real-estate-virtual-tours-kenya', icon: 'house', meta: liveTours('real-estate') },
          { label: 'Airbnb and short-lets', to: '/airbnb-virtual-tours-kenya', icon: 'key', meta: liveTours('short-term-rentals') },
          { label: 'Hotels and resorts', to: '/hotel-virtual-tours-kenya', icon: 'bed', meta: liveTours('hospitality') },
        ],
      },
      {
        label: 'Institutions',
        style: 'compact',
        links: [
          { label: 'Schools and universities', to: '/school-virtual-tours-kenya', icon: 'school' },
          { label: 'Hospitals and clinics', to: '/hospital-virtual-tours-kenya', icon: 'hospital' },
        ],
      },
      {
        label: 'Commercial and leisure',
        style: 'compact',
        links: [
          { label: 'Car dealerships', to: '/car-dealership-virtual-tours-kenya', icon: 'car', meta: liveTours('automotive') },
          { label: 'Gyms and fitness', to: '/gym-virtual-tours-kenya', icon: 'gym', meta: liveTours('fitness') },
          { label: 'Tourism and safari', to: '/tourism-virtual-tours-kenya', icon: 'tourism' },
          { label: 'Retail and malls', to: '/demo?industry=retail', icon: 'tag', meta: liveTours('retail') },
        ],
      },
    ],
    feature: {
      eyebrow: 'By location',
      headline: 'Every space has a different story.',
      body: 'Tours for businesses across Kenya and the wider region.',
      cta: { label: 'Virtual tours in Kenya', to: '/virtual-tours-kenya' },
      links: [
        { label: 'Nairobi', to: '/virtual-tours-nairobi' },
        { label: 'Mombasa', to: '/virtual-tours-mombasa' },
        { label: 'Kisumu', to: '/virtual-tours-kisumu' },
        { label: 'Nakuru', to: '/virtual-tours-nakuru' },
        { label: 'Eldoret', to: '/virtual-tours-eldoret' },
        { label: 'East Africa', to: '/virtual-tours-east-africa' },
        { label: 'Africa', to: '/virtual-tours-africa' },
      ],
    },
  },
  {
    id: 'explore',
    label: 'Explore',
    summary: 'Step inside real tours published on Viewora.',
    overview: { label: 'All live tours', to: '/demo' },
    layout: 'gallery',
    tours: NAV_TOURS,
    groups: [
      {
        label: 'Explore',
        style: 'compact',
        links: [
          { label: 'All live tours', to: '/demo', icon: 'compass' },
          { label: 'Request a guided demo', to: '/request-demo', icon: 'calendar' },
        ],
      },
    ],
    feature: {
      eyebrow: 'Live tours',
      headline: 'Step inside.',
      body: `${TOURS.filter(t => !t.sample).length} real places, published on Viewora. Each one opens the full tour.`,
      cta: { label: 'Explore all tours', to: '/demo' },
    },
  },
  {
    id: 'resources',
    label: 'Resources',
    summary: 'Guides, answers and the people behind Viewora.',
    overview: { label: 'Blog and guides', to: '/blog' },
    layout: 'two-plus-feature',
    groups: [
      {
        label: 'Learn',
        style: 'compact',
        links: [
          { label: 'Blog and guides', to: '/blog', icon: 'book' },
          { label: 'What is a virtual tour?', to: '/what-is-a-virtual-tour', icon: 'globe' },
          { label: 'Benefits of virtual tours', to: '/benefits-of-virtual-tours', icon: 'hotspot' },
          { label: 'Virtual tours vs photos', to: '/virtual-tours-vs-photos', icon: 'compare' },
          { label: 'Questions and answers', to: '/faq', icon: 'question' },
          { label: 'Glossary', to: '/glossary', icon: 'list' },
        ],
      },
      {
        label: 'Company',
        style: 'compact',
        links: [
          { label: 'About Viewora', to: '/about', icon: 'info' },
          { label: 'Contact us', to: '/contact', icon: 'mail' },
          { label: 'Request a demo', to: '/request-demo', icon: 'calendar' },
          { label: 'Partners', to: '/partners', icon: 'api' },
        ],
      },
    ],
    feature: {
      eyebrow: 'Start here',
      headline: 'A better way to experience spaces.',
      body: 'What a virtual tour is, what it costs to make, and where it helps most.',
      cta: { label: 'Read the guide', to: '/what-is-a-virtual-tour' },
    },
  },
]

export const NAV_DIRECT = [
  { label: 'Pricing', to: '/pricing', summary: 'Software plans, and how shoot quotes work.' },
  { label: 'Contact', to: '/contact', summary: 'Talk to the Viewora team about your space or project.' },
]

/** Proposed pages that are NOT linked yet. Add a link only once the page exists. */
export const FUTURE_NAV_PAGES = [
  '/platform (hub)', '/platform/guided-tours', '/platform/custom-branding', '/platform/hosting',
  '/services/360-video', '/services/google-street-view', '/services/multi-location',
  '/industries (hub)', '/industries/restaurants', '/industries/offices', '/industries/retail',
  '/industries/events', '/industries/industrial', '/industries/museums', '/retail-virtual-tours-kenya',
  '/case-studies', '/explore/guided-experiences', '/explore/360-videos', '/help', '/docs',
]
