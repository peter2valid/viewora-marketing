// Copy and structure for the industry landing pages, kept out of the page
// files so each page is a short composition of components/industry/*.
//
// Rules for this file: no invented numbers or outcomes, no fixed turnaround
// times, no features the app does not have. Narration quoted in a journey
// must be the tour's own words.

export interface JourneyStage {
  label: string
  /** The room or scene in the tour. */
  room: string
  icon: string
  title: string
  text: string
  image: string
  alt: string
  /** Lines quoted word for word from the tour's own guided journey. */
  narration?: string[]
}

export interface IndustryPageCopy {
  quoteIndustry: string
  subnavLabel: string
  intro: { eyebrow: string; title: string; lead: string; secondary?: { label: string; href: string } }
  benefits: { heading: string; lead?: string; items: { icon: string; title: string; text: string }[] }
  useCases: { heading: string; items: { title: string; text: string; image: string; alt: string; caption?: string; link?: { label: string; to: string } }[] }
  faqHeading: string
  faqs: { q: string; a: string }[]
  cta: { heading: string; whatsappMessage: string; capture: { title: string; text: string }; platform: { title: string; text: string } }
}

const H = '/images/tours/halcyon'

// ── Healthcare (template A: human experience) ─────────────────────────────
export const HEALTHCARE: IndustryPageCopy & { journey: { heading: string; lead: string; stages: JourneyStage[] } } = {
  quoteIndustry: 'healthcare',
  subnavLabel: 'Healthcare',
  intro: {
    eyebrow: 'Hospital virtual tours · Kenya',
    title: 'Let patients know your hospital before they arrive.',
    lead: 'A 360° tour shows patients and families the way in, the consultation rooms and the wards before their first visit. We photograph your facility and publish a tour you can share on your website and on WhatsApp.',
    secondary: { label: 'Walk through a sample', href: '#experience' },
  },
  journey: {
    heading: 'Walk a patient through the visit, room by room.',
    lead: 'A guided journey is a narrated route through the tour. The visitor moves from scene to scene while the narration explains what happens there. This one follows an outpatient visit.',
    stages: [
      {
        label: 'Arrival', room: 'Entrance', icon: 'pin',
        title: 'Find the way in',
        text: 'Show the driveway, the parking and the door patients should use, including the closest space for people with limited mobility.',
        image: `${H}/1.jpg`, alt: 'Driveway and main entrance of the sample hospital, seen in 360°',
        narration: [
          'Follow the paved driveway straight ahead. The main entrance is the glass doors at the centre of the building.',
          'There’s a marked space for patients with limited mobility, right by the entrance, so you won’t have far to walk.',
        ],
      },
      {
        label: 'Consultation', room: 'Consultation room', icon: 'info',
        title: 'Meet the doctor’s room first',
        text: 'Patients see where they will sit, where an examination happens and what the room looks like, so the first appointment holds fewer surprises.',
        image: `${H}/2.jpg`, alt: 'Consultation room with an examination couch, seen in 360°',
        narration: [
          'This is the consultation room, where you’ll first sit down with your doctor.',
          'If an examination is needed, it happens right here, on this couch.',
        ],
      },
      {
        label: 'Theatre', room: 'Operating room', icon: 'hotspot',
        title: 'Show your standards',
        text: 'Let patients preparing for a procedure, and the families supporting them, see the theatre without anyone stepping inside it.',
        image: `${H}/3.jpg`, alt: 'Operating theatre with surgical lights, seen in 360°',
      },
      {
        label: 'Ward', room: 'Ward', icon: 'bed',
        title: 'Know where they will stay',
        text: 'Families planning an admission can see the beds, the space around them and what to bring.',
        image: `${H}/4.jpg`, alt: 'Hospital ward with beds and curtains, seen in 360°',
      },
      {
        label: 'Pharmacy', room: 'Pharmacy', icon: 'tag',
        title: 'End the visit in the right place',
        text: 'Point patients to the pharmacy before they leave, so collecting medicine is the easy last step.',
        image: `${H}/5.jpg`, alt: 'Pharmacy counter and shelves, seen in 360°',
      },
    ],
  },
  benefits: {
    heading: 'What a tour does for a healthcare facility.',
    lead: 'People choosing where to be treated want to know what they are walking into. A tour answers that before they call.',
    items: [
      { icon: 'compass', title: 'Calmer first visits', text: 'Patients who have already seen the entrance, reception and rooms arrive knowing where to go.' },
      { icon: 'pin', title: 'Directions that make sense', text: 'Parking, the accessible entrance and the way to reception, shown rather than described.' },
      { icon: 'hotspot', title: 'Show your facilities as they are', text: 'Theatres, wards, labs and imaging suites, presented honestly to patients comparing hospitals.' },
      { icon: 'globe', title: 'Reach patients beyond your town', text: 'Families upcountry and patients travelling from across the region can look around before deciding.' },
      { icon: 'list', title: 'Help insurers and HR teams', text: 'Corporate clients and insurance partners can review your facility without a site visit.' },
      { icon: 'key', title: 'Privacy built into the shoot', text: 'We capture spaces, not patients. You choose which areas appear, and review everything before it is published.' },
    ],
  },
  useCases: {
    heading: 'Tours for every kind of healthcare facility.',
    items: [
      { title: 'Private hospitals', text: 'Show each department, from maternity to the wards, so patients can see where they will be treated.', image: `${H}/4.jpg`, alt: 'Hospital ward, seen in 360°', caption: 'Sample tour · Ward' },
      { title: 'Specialist clinics', text: 'Dental, eye, fertility and physiotherapy clinics can show the treatment room before the booking.', image: `${H}/2.jpg`, alt: 'Consultation room, seen in 360°', caption: 'Sample tour · Consultation room' },
      { title: 'Diagnostic centres', text: 'Radiology suites, MRI and laboratories look less daunting once patients have seen them.', image: `${H}/3.jpg`, alt: 'Operating theatre, seen in 360°', caption: 'Sample tour · Operating room' },
      { title: 'Rehabilitation and wellness', text: 'Families comparing recovery centres can see the rooms and shared spaces for themselves.', image: `${H}/1.jpg`, alt: 'Hospital entrance and grounds, seen in 360°', caption: 'Sample tour · Entrance' },
      { title: 'Pharmacies and medical retail', text: 'Show the dispensary, the layout and the range before customers visit.', image: `${H}/5.jpg`, alt: 'Pharmacy, seen in 360°', caption: 'Sample tour · Pharmacy' },
    ],
  },
  faqHeading: 'Hospital virtual tours: questions',
  faqs: [
    { q: 'Will patients appear in the tour?', a: 'We plan the shoot around your schedule to photograph spaces, not people. Anyone who does appear can be removed or the scene reshot before publishing, and you review the whole tour first.' },
    { q: 'Which areas should a hospital include?', a: 'Most start with the entrance, reception, a consultation room, a ward and the pharmacy: the route a first-time patient takes. You can add theatres, imaging and maternity as you need them.' },
    { q: 'Can we leave some areas out?', a: 'Yes. You decide which spaces are captured, and any scene can be left out of the published tour.' },
    { q: 'What is a guided journey?', a: 'A narrated route through the tour. The visitor moves from scene to scene while text explains each stop, like the outpatient visit shown on this page.' },
    { q: 'How do patients see the tour?', a: 'Through a link you can share anywhere, including WhatsApp, or embedded on your website. It runs in the browser on phones and computers, with nothing to install.' },
    { q: 'How much does it cost?', a: 'It depends on the size of the facility and the number of areas. <a href="https://app.viewora.software/quote?src=site-faq&industry=healthcare">Get a quote</a> and we will price your hospital or clinic.' },
  ],
  cta: {
    heading: 'Show patients your hospital before they arrive.',
    whatsappMessage: 'Hi Viewora, I’d like a price for a 360° tour of our hospital or clinic.',
    capture: { title: 'We shoot your facility for you.', text: 'Our team plans the route, photographs each area in 360° and publishes the tour. You approve every scene first.' },
    platform: { title: 'Or build the tour yourself.', text: 'Already have a 360° camera? Upload your photos, link the rooms and publish from the Viewora platform.' },
  },
}

// ── Automotive (template B: product discovery) ────────────────────────────
const T = '/images/tours'
export const AUTOMOTIVE: IndustryPageCopy = {
  quoteIndustry: 'vehicles',
  subnavLabel: 'Car dealerships',
  intro: {
    eyebrow: 'Car dealership virtual tours · Kenya',
    title: 'Your showroom, open on every buyer’s phone.',
    lead: 'Buyers can walk through your showroom and turn each car around before they visit. We photograph your floor and stock in 360° and publish tours you can share on your site, your listings and WhatsApp.',
    secondary: { label: 'Try a real car', href: '#vehicles' },
  },
  benefits: {
    heading: 'Why dealerships put their floor online.',
    lead: 'Most buyers decide which yards to visit from their phone. A tour gives them a reason to choose yours.',
    items: [
      { icon: 'car', title: 'Every angle, on demand', text: 'Buyers turn the car, step around it and look inside, instead of asking for more photos.' },
      { icon: 'pin', title: 'Sell to buyers upcountry', text: 'Customers in Nakuru, Kisumu or Eldoret can inspect stock in Nairobi before they travel.' },
      { icon: 'hotspot', title: 'Point out what matters', text: 'Hotspots call out the features worth seeing: the dashboard, the seats, the boot.' },
      { icon: 'compare', title: 'Stand out from flat listings', text: 'Most listings carry a handful of photos. Yours carries the whole car and the whole showroom.' },
      { icon: 'mail', title: 'Built for WhatsApp enquiries', text: 'Every tour link shows a preview picture when shared, which suits how car enquiries happen in Kenya.' },
      { icon: 'layers', title: 'Fleet and car hire', text: 'Let corporate clients look over the vehicles they are hiring before they sign.' },
    ],
  },
  useCases: {
    heading: 'Built for every kind of vehicle business.',
    items: [
      { title: 'New car showrooms', text: 'Put the whole floor online and give each model its own view, so buyers arrive knowing what they want to see.', image: `${T}/akira-showroom.jpg`, alt: 'Inside the Akira showroom, seen in 360°', caption: 'Akira Showroom · live tour' },
      { title: 'Used car dealers', text: 'Show the real condition of each car to back up your price and answer questions before they are asked.', image: `${T}/audi.jpg`, alt: 'Audi SUV at Akira, seen in 360°', caption: 'Audi at Akira · live tour' },
      { title: 'Car hire and fleets', text: 'Corporate clients inspect the fleet online and approve the vehicles without a site visit.', image: `${T}/toyota.jpg`, alt: 'Toyota SUV at Akira, seen in 360°', caption: 'Toyota at Akira · live tour' },
      { title: 'Importers and marketplaces', text: 'Add 360° views to every listing on your own site through the Viewora Partner API.', image: `${T}/lexus.jpg`, alt: 'Lexus SUV at Akira, seen in 360°', caption: 'Lexus at Akira · live tour', link: { label: 'See the Partner API', to: '/partners' } },
    ],
  },
  faqHeading: 'Car dealership virtual tours: questions',
  faqs: [
    { q: 'Can each car have its own tour, not just the showroom?', a: 'Yes. Each vehicle can have its own view with hotspots on its features, alongside a walkthrough of the whole showroom.' },
    { q: 'Can buyers open the tour on WhatsApp?', a: 'Yes. A tour link shows a preview picture when shared on WhatsApp, and opens in the phone’s browser with nothing to install.' },
    { q: 'Do we need special equipment?', a: 'Any 360° camera works if you want to shoot it yourself. Or book Viewora Capture and our photographer shoots the showroom and stock for you.' },
    { q: 'How soon is the tour ready after the shoot?', a: 'It depends on how many cars and spaces we capture. We agree the timing with you in the quote.' },
    { q: 'Does it work for car hire and fleet businesses?', a: 'Yes. Car hire companies use tours to let corporate clients review the fleet before renting.' },
    { q: 'We run a car marketplace. Can we add this to our listings?', a: 'Yes. The <a href="/partners">Viewora Partner API</a> lets your system upload photos and get a 360° view back for each listing.' },
  ],
  cta: {
    heading: 'Put your showroom on every buyer’s phone.',
    whatsappMessage: 'Hi Viewora, I’d like a price for a 360° shoot of our showroom and cars.',
    capture: { title: 'We shoot your floor and stock.', text: 'Our photographer captures the showroom and each car in 360°, and we publish the tours for you to share.' },
    platform: { title: 'Or shoot it yourself.', text: 'Use your own 360° camera and the Viewora platform to publish showroom and car tours.' },
  },
}
