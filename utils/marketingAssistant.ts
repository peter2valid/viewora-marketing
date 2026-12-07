import { MARKETING_ASSISTANT_EN, type MarketingAssistantIntent } from './marketingAssistant.en.ts'

type AnswerIntent = Exclude<MarketingAssistantIntent, 'fallback'>

const INTENT_TERMS: ReadonlyArray<readonly [AnswerIntent, readonly string[]]> = [
  ['pricing', ['price', 'prices', 'pricing', 'prize', 'prce', 'prcing', 'cost', 'costs', 'quote', 'quotation', 'how much', 'budget', 'rate', 'rates', 'pay', 'payment', 'paystack', 'package']],
  ['vehicles', ['vehicle', 'vehicles', 'vehcle', 'car', 'cars', 'dealership', 'showroom', 'automotive', 'motor', 'interior 360', 'car spin', 'walkaround']],
  ['restart', ['restart', 'reset chat', 'start again', 'begin again', 'clear chat', 'new question', 'fresh start']],
  ['identity', ['what is viewora', 'who is viewora', 'who are you', 'what do you do', 'tell me about viewora', 'viewora meaning']],
  ['help', ['help', 'what can i ask', 'what can you do', 'show options', 'show me options', 'menu', 'what', 'how can you help']],
  ['autoLink', ['auto link', 'autolink', 'automatic link', 'link scenes automatically', 'connect scenes automatically', 'scene suggestion']],
  ['hotspots', ['hotspot', 'hotspots', 'information point', 'navigation point', 'clickable point', 'clickable label']],
  ['quality', ['quality', 'sharp', 'sharpen', 'crispy', 'clear', 'clarity', 'lighting', 'light', 'enhance', 'enhancement', 'resolution', '8k', 'colour', 'color', 'seam', 'stitch', 'noise', 'blurry', 'blur', 'hdr', 'exposure']],
  ['cameras', ['camera', 'cameras', 'insta360', 'x3', 'x4', 'x5', 'x6', 'ricoh', 'theta', 'gopro', 'equirectangular', 'panorama format']],
  ['demo', ['demo', 'example tour', 'sample tour', 'see a tour', 'live tour', 'show me a tour', 'walk me through']],
  ['freePlan', ['free', 'free plan', 'free trial', 'no card', 'without paying', 'start free', 'trial']],
  ['comparison', ['matterport', 'cloudpano', 'alternative', 'compare', 'comparison', 'versus', 'vs', 'photos vs tour', 'better than photos']],
  ['benefits', ['benefit', 'benefits', 'why virtual tour', 'why 360', 'is it worth', 'increase bookings', 'sell faster', 'more customers', 'more leads']],
  ['photoGallery', ['photo gallery', 'photo galleries', 'gallery software', 'normal photos', 'regular photos', 'still photos']],
  ['leads', ['lead', 'leads', 'lead capture', 'enquiry form', 'contact form', 'analytics', 'views', 'visitor data', 'conversion']],
  ['whiteLabel', ['white label', 'whitelabel', 'remove branding', 'my logo', 'custom branding', 'own brand', 'agency branding']],
  ['mobileVr', ['mobile', 'phone', 'android', 'iphone', 'ios', 'vr', 'headset', 'gyroscope', 'tablet', 'device support']],
  ['partners', ['partner', 'partners', 'partnership', 'api', 'developer', 'integration', 'reseller', 'agency platform', 'bulk tours']],
  ['accounts', ['account', 'sign up', 'signup', 'register', 'log in', 'login', 'password', 'forgot password', 'reset password', 'profile']],
  ['legal', ['privacy', 'personal data', 'data protection', 'terms', 'terms of service', 'refund', 'refund policy', 'legal', 'delete my data', 'consent']],
  ['support', ['support', 'not working', 'does not work', 'error', 'bug', 'broken', 'failed', 'failure', 'cannot open', 'cant open', 'problem', 'issue', 'upload stuck']],
  ['turnaround', ['how long', 'turnaround', 'delivery', 'deliver', 'ready', 'timeline', 'time frame', 'when can', 'availability', 'available', 'how many days', 'urgent']],
  ['preparation', ['prepare', 'preparation', 'before the shoot', 'ready for capture', 'clean', 'declutter', 'clutter', 'checklist', 'stage', 'staging', 'what should i do before']],
  ['features', ['feature', 'features', 'floor plan', 'plot map', 'guided journey', 'guided tour', 'navigation', 'label', 'dollhouse', 'map', 'scene category']],
  ['software', ['software', 'platform', 'builder', 'editor', 'create myself', 'upload panorama', 'upload image', 'make a tour', 'build a tour', 'build', 'dashboard', 'publish myself', 'publish the tour myself']],
  ['capture', ['photographer', 'photography', 'capture service', 'take photos', 'take pictures', 'shoot', 'come to', 'visit my', 'professional capture', 'hire someone']],
  ['hosting', ['host', 'hosting', 'subscription', 'keep online', 'stay online', 'how long can the tour stay online', 'monthly', 'annual', 'expire', 'storage']],
  ['sharing', ['share', 'sharing', 'whatsapp', 'email', 'embed', 'website', 'link', 'listing', 'social media', 'facebook', 'instagram', 'airbnb listing']],
  ['locations', ['location', 'locations', 'coverage area', 'nairobi', 'mombasa', 'diani', 'kisumu', 'nakuru', 'eldoret', 'kenya', 'east africa', 'africa', 'travel to']],
  ['industries', ['property type', 'type of space', 'hotel', 'hotels', 'hospital', 'hospitals', 'school', 'schools', 'land', 'home', 'homes', 'house', 'houses', 'apartment', 'apartments', 'airbnb', 'office', 'offices', 'shop', 'shops', 'restaurant', 'restaurants', 'warehouse', 'warehouses', 'gym', 'gyms', 'tourism', 'clinic', 'clinics', 'university', 'universities', 'church', 'churches', 'factory', 'factories', 'event venue', 'event venues']],
  ['gettingStarted', ['get started', 'start a tour', 'begin', 'first step', 'how do i start', 'i need a tour', 'want a tour', 'create my first tour']],
  ['contact', ['contact', 'sales', 'speak to', 'talk to', 'call', 'message', 'book', 'human', 'person', 'agent', 'representative', 'whatsapp sales']],
  ['greeting', ['hi', 'hello', 'hey', 'jambo', 'habari', 'good morning', 'good afternoon', 'good evening', 'are you there', 'niaje', 'sasa']],
]

export interface MarketingAssistantResponse {
  intent: MarketingAssistantIntent
  answer: (typeof MARKETING_ASSISTANT_EN.answers)[MarketingAssistantIntent]
  matched: boolean
}

function normalise(value: string): string {
  return value
    .toLocaleLowerCase('en-KE')
    .normalize('NFKD')
    .replace(/[^a-z0-9°]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function isWithinOneEdit(value: string, target: string): boolean {
  if (value === target) return true
  if (Math.abs(value.length - target.length) > 1) return false

  if (value.length === target.length) {
    const differences: number[] = []
    for (let index = 0; index < value.length; index += 1) {
      if (value[index] !== target[index]) differences.push(index)
      if (differences.length > 2) return false
    }
    if (differences.length === 1) return true
    if (differences.length !== 2) return false
    const [first, second] = differences
    return second === first + 1 && value[first] === target[second] && value[second] === target[first]
  }

  const [shorter, longer] = value.length < target.length ? [value, target] : [target, value]
  let shortIndex = 0
  let longIndex = 0
  let skipped = false
  while (shortIndex < shorter.length && longIndex < longer.length) {
    if (shorter[shortIndex] === longer[longIndex]) {
      shortIndex += 1
      longIndex += 1
      continue
    }
    if (skipped) return false
    skipped = true
    longIndex += 1
  }
  return true
}

function includesTerm(value: string, term: string): boolean {
  if (value === term || ` ${value} `.includes(` ${term} `)) return true
  if (term.length < 6 || term.includes(' ')) return false
  return value.split(' ').some(token => isWithinOneEdit(token, term))
}

export function matchMarketingAssistantIntent(question: string): MarketingAssistantIntent {
  const normalised = normalise(question)
  if (!normalised) return 'fallback'

  let best: { intent: AnswerIntent; score: number } | null = null
  for (const [intent, terms] of INTENT_TERMS) {
    const score = terms.reduce((total, term) => {
      if (!includesTerm(normalised, term)) return total
      return total + Math.max(1, term.split(' ').length * 2)
    }, 0)
    if (score > 0 && (!best || score > best.score)) best = { intent, score }
  }

  return best?.intent ?? 'fallback'
}

/**
 * Provider boundary for phase 2. The UI depends on this result shape, so a
 * server-side Flowise/RAG provider can replace the local verified catalogue
 * without exposing an API key or rewriting the component.
 */
export async function answerMarketingQuestion(question: string): Promise<MarketingAssistantResponse> {
  const intent = matchMarketingAssistantIntent(question)
  return {
    intent,
    answer: MARKETING_ASSISTANT_EN.answers[intent],
    matched: intent !== 'fallback',
  }
}
