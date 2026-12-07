import test from 'node:test'
import assert from 'node:assert/strict'
import { answerMarketingQuestion, matchMarketingAssistantIntent } from '../utils/marketingAssistant.ts'

test('understands the main Viewora question families', () => {
  assert.equal(matchMarketingAssistantIntent('How much will you charge for my property?'), 'pricing')
  assert.equal(matchMarketingAssistantIntent('Can you make an X4 panorama look sharper and fix the light?'), 'quality')
  assert.equal(matchMarketingAssistantIntent('Do you photograph a car showroom and the interiors?'), 'vehicles')
  assert.equal(matchMarketingAssistantIntent('Can you add auto link, hotspots and a floor plan?'), 'features')
  assert.equal(matchMarketingAssistantIntent('Can your photographer come and shoot my hotel?'), 'capture')
  assert.equal(matchMarketingAssistantIntent('How can I put the tour on my website?'), 'sharing')
  assert.equal(matchMarketingAssistantIntent('When will the finished tour be ready?'), 'turnaround')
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
