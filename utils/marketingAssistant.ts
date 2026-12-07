import { MARKETING_ASSISTANT_EN, type MarketingAssistantIntent } from './marketingAssistant.en.ts'

type AnswerIntent = Exclude<MarketingAssistantIntent, 'fallback'>

const INTENT_TERMS: ReadonlyArray<readonly [AnswerIntent, readonly string[]]> = [
  ['vehicles', ['vehicle', 'vehicles', 'car', 'cars', 'dealership', 'showroom', 'automotive', 'motor', 'interior 360', 'car spin']],
  ['pricing', ['price', 'prices', 'pricing', 'cost', 'costs', 'quote', 'quotation', 'how much', 'budget', 'rate', 'rates', 'pay', 'package']],
  ['quality', ['quality', 'sharp', 'sharpen', 'crispy', 'clear', 'clarity', 'lighting', 'enhance', 'enhancement', 'resolution', '8k', 'colour', 'color', 'seam', 'stitch']],
  ['turnaround', ['how long', 'turnaround', 'delivery', 'deliver', 'ready', 'timeline', 'time frame', 'when can', 'availability', 'available', 'days']],
  ['preparation', ['prepare', 'preparation', 'before the shoot', 'ready for capture', 'clean', 'declutter', 'clutter', 'checklist', 'stage', 'staging']],
  ['features', ['feature', 'features', 'hotspot', 'hotspots', 'floor plan', 'plot map', 'guided journey', 'guided tour', 'gallery', 'navigation', 'auto link', 'autolink', 'label']],
  ['software', ['software', 'platform', 'builder', 'editor', 'create myself', 'upload panorama', 'make a tour', 'build a tour', 'dashboard']],
  ['capture', ['photographer', 'photography', 'capture service', 'take photos', 'shoot', 'camera', 'come to', 'visit my', 'professional capture']],
  ['hosting', ['host', 'hosting', 'subscription', 'keep online', 'stay online', 'plan', 'monthly', 'annual']],
  ['sharing', ['share', 'sharing', 'whatsapp', 'email', 'embed', 'website', 'link', 'listing', 'social media']],
  ['industries', ['property type', 'type of space', 'hotel', 'hospital', 'school', 'land', 'home', 'house', 'apartment', 'airbnb', 'office', 'shop', 'restaurant', 'warehouse', 'gym', 'tourism']],
  ['contact', ['contact', 'sales', 'speak to', 'talk to', 'call', 'message', 'book', 'get started', 'start a tour', 'human', 'person']],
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

export function matchMarketingAssistantIntent(question: string): MarketingAssistantIntent {
  const normalised = normalise(question)
  if (!normalised) return 'fallback'

  let best: { intent: AnswerIntent; score: number } | null = null
  for (const [intent, terms] of INTENT_TERMS) {
    const score = terms.reduce((total, term) => {
      if (!normalised.includes(term)) return total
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
