import test from 'node:test'
import assert from 'node:assert/strict'
import { answerMarketingQuestion, matchMarketingAssistantIntent } from '../utils/marketingAssistant.ts'

test('understands the main Viewora question families', () => {
  const cases = [
    ['Hi there', 'greeting'],
    ['What is Viewora?', 'identity'],
    ['What can you do?', 'help'],
    ['How do I start my first tour?', 'gettingStarted'],
    ['Can I try it free without a card?', 'freePlan'],
    ['Show me a live tour demo', 'demo'],
    ['Will a 360 tour help me get more leads?', 'benefits'],
    ['How does this compare with Matterport?', 'comparison'],
    ['How much will you charge for my property?', 'pricing'],
    ['Can you make an X4 panorama look sharper and fix the light?', 'quality'],
    ['Which Insta360 camera can I use?', 'cameras'],
    ['Do you photograph a car showroom and the interiors?', 'vehicles'],
    ['Can you add auto link between my scenes?', 'autoLink'],
    ['How do information hotspots work?', 'hotspots'],
    ['Can I add a floor plan and guided journey?', 'features'],
    ['Can I build and publish the tour myself?', 'software'],
    ['Can your photographer come and shoot my hotel?', 'capture'],
    ['How should I declutter before the shoot?', 'preparation'],
    ['When will the finished tour be ready?', 'turnaround'],
    ['How long can the tour stay online?', 'hosting'],
    ['How can I put the tour on my website?', 'sharing'],
    ['Can I host regular photos in a gallery?', 'photoGallery'],
    ['Do you cover hospitals and schools?', 'industries'],
    ['Do your photographers travel to Nakuru?', 'locations'],
    ['Can the tour use my own logo and remove branding?', 'whiteLabel'],
    ['Does it work on iPhone with gyroscope?', 'mobileVr'],
    ['Can I see tour views and capture enquiries?', 'leads'],
    ['Do you have an API for agency partners?', 'partners'],
    ['I forgot my account password', 'accounts'],
    ['Where is your refund and privacy policy?', 'legal'],
    ['My upload is stuck and not working', 'support'],
    ['I want to speak to a sales person', 'contact'],
    ['Please clear chat and start again', 'restart'],
  ] as const

  for (const [question, intent] of cases) {
    assert.equal(matchMarketingAssistantIntent(question), intent, question)
  }
})

test('does not mistake letters inside a word for a greeting', () => {
  assert.equal(matchMarketingAssistantIntent('This panorama is blurry'), 'quality')
})

test('tolerates common typing mistakes', () => {
  assert.equal(matchMarketingAssistantIntent('What is the prcing?'), 'pricing')
  assert.equal(matchMarketingAssistantIntent('Can you add hotpsots?'), 'hotspots')
  assert.equal(matchMarketingAssistantIntent('Do you support vehcles?'), 'vehicles')
})

test('prefers pricing when a question asks for a vehicle price', () => {
  assert.equal(matchMarketingAssistantIntent('How much does a vehicle spin cost and can I get a quote?'), 'pricing')
})

test('returns an honest fallback instead of inventing an answer', async () => {
  const result = await answerMarketingQuestion('Who will win the match tomorrow?')
  assert.equal(result.intent, 'fallback')
  assert.equal(result.matched, false)
  assert.match(result.answer.body, /confirmed answer/)
})
