// Real tours published from the vieworasoftware account, shown across the
// marketing site: the Explore menu, the Industries menu counts, /demo and the
// "Real tours" strip on each industry page. One list, so they never disagree.
//
// To add a tour: it must be published and public in the app. Save its share
// picture as public/images/tours/<slug>.jpg (1200×630, from
// https://api.viewora.software/p/<slug>/share), then add a row below.
//
// Left out on purpose (Dec 2026): "House" and "shamba" (test tours), the second
// "Onyx Apartment" (duplicate),
// "Lean Energy Solutions" (not public), and "KICC" (its picture carries a
// "CAMPUS 360" watermark; confirm it is our capture before adding it).

export type TourIndustry = 'real-estate' | 'hospitality' | 'short-term-rentals' | 'automotive' | 'fitness' | 'healthcare' | 'retail'

export interface Tour {
  slug: string
  name: string
  industry: TourIndustry
  /** What kind of tour it is, in a few words. */
  type: string
  /** Describes the opening picture, for alt text. */
  alt: string
  /** Shown in the Explore menu (keep to six, one per industry where possible). */
  featured?: boolean
  /** A demonstration tour, not a client's facility. Always labelled as such. */
  sample?: boolean
}

export const TOUR_INDUSTRIES: Record<TourIndustry, { label: string; page?: string }> = {
  'real-estate': { label: 'Real estate', page: '/real-estate-virtual-tours-kenya' },
  hospitality: { label: 'Hotels and hospitality', page: '/hotel-virtual-tours-kenya' },
  'short-term-rentals': { label: 'Short-term rentals', page: '/airbnb-virtual-tours-kenya' },
  automotive: { label: 'Car dealerships', page: '/car-dealership-virtual-tours-kenya' },
  fitness: { label: 'Gyms and fitness', page: '/gym-virtual-tours-kenya' },
  healthcare: { label: 'Healthcare', page: '/hospital-virtual-tours-kenya' },
  retail: { label: 'Retail and malls' },
}

const APP = 'https://app.viewora.software'

export const TOURS: Tour[] = [
  { slug: 'kings-boma-estate-7th-floor-unit', name: 'Kings Boma Estate, 7th floor', industry: 'real-estate', type: 'Apartment unit', alt: 'Kings Boma Estate apartment blocks and courtyard, seen in 360°', featured: true },
  { slug: 'kings-boma-estate-10th-floor-unit', name: 'Kings Boma Estate, 10th floor', industry: 'real-estate', type: 'Apartment unit', alt: 'Corridor and stairwell inside Kings Boma Estate, seen in 360°' },
  { slug: 'onyx-apartmentshouse-and-homes', name: 'Onyx Apartments', industry: 'real-estate', type: 'Residential walkthrough', alt: 'Open-air corridor at Onyx Apartments, seen in 360°' },
  { slug: 'azari-suites', name: 'Azari Suites', industry: 'hospitality', type: 'Hotel suites', alt: 'Kitchen in a suite at Azari Suites, seen in 360°', featured: true },
  { slug: 'ruby-lounge-panari-hotels', name: 'Ruby Lounge, Panari Hotel', industry: 'hospitality', type: 'Hotel lounge', alt: 'Entrance hall of the Ruby Lounge at Panari Hotel, seen in 360°' },
  { slug: 'simba-saloon', name: 'Simba Saloon', industry: 'hospitality', type: 'Restaurant and bar', alt: 'Covered entrance of Simba Saloon, seen in 360°' },
  { slug: 'thika-green-holiday-homes', name: 'Thika Green Holiday Homes', industry: 'short-term-rentals', type: 'Holiday homes', alt: 'Street outside Thika Green Holiday Homes, seen in 360°', featured: true },
  { slug: 'akira-showroom', name: 'Akira Showroom', industry: 'automotive', type: 'Showroom walkthrough', alt: 'Inside the Akira car showroom, seen in 360°', featured: true },
  { slug: 'audi', name: 'Audi at Akira', industry: 'automotive', type: 'Car tour', alt: 'A white Audi SUV in the Akira showroom, seen in 360°' },
  { slug: 'toyota', name: 'Toyota at Akira', industry: 'automotive', type: 'Car tour', alt: 'A black Toyota SUV in the Akira showroom, seen in 360°' },
  { slug: 'lexus', name: 'Lexus at Akira', industry: 'automotive', type: 'Car tour', alt: 'A white Lexus SUV in the Akira showroom, seen in 360°' },
  { slug: 'tour-18aca03c', name: 'Zelha Spin & Fitness', industry: 'fitness', type: 'Gym', alt: 'Street entrance of Zelha Spin & Fitness, seen in 360°', featured: true },
  // Sample panoramas assembled into a hospital tour with a guided journey.
  // Shown as a sample, never as a client facility.
  { slug: 'halcyon-hospital', name: 'Halcyon Hospital', industry: 'healthcare', type: 'Sample tour with a guided journey', alt: 'Treatment room with a surgical light in the Halcyon Hospital sample tour, seen in 360°', sample: true },
  { slug: 'bbs-mall', name: 'BBS Mall', industry: 'retail', type: 'Shopping mall', alt: 'Front of BBS Mall from the street, seen in 360°', featured: true },
]

// Pictures are saved by readable name where the slug is an id.
const IMAGE_FILE: Record<string, string> = { 'tour-18aca03c': 'zelha-spin-and-fitness' }

export const tourImage = (t: Tour) => `/images/tours/${IMAGE_FILE[t.slug] ?? t.slug}.jpg`
export const tourUrl = (t: Tour) => `${APP}/p/${t.slug}`
export const tourEmbedUrl = (t: Tour) => `${APP}/embed/${t.slug}`
export const toursFor = (industry: TourIndustry) => TOURS.filter(t => t.industry === industry)
export const tourCount = (industry: TourIndustry) => toursFor(industry).length
