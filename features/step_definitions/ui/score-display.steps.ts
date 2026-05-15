import { Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

Then('I see a score breakdown in the win banner', async function (this: E2EWorld) {
  const breakdown = this.page.locator('[data-testid="win-banner"] [data-testid="score-breakdown"]')
  await breakdown.waitFor({ state: 'visible' })
})

Then(
  'the score breakdown contains a {string} line',
  async function (this: E2EWorld, label: string) {
    const breakdown = this.page.locator('[data-testid="score-breakdown"]')
    await breakdown.waitFor({ state: 'visible' })
    const text = await breakdown.innerText()
    assert.ok(text.includes(label), `Score breakdown does not contain "${label}". Got: ${text}`)
  }
)

Then('the score breakdown shows a total', async function (this: E2EWorld) {
  const total = this.page.locator('[data-testid="score-total"]')
  await total.waitFor({ state: 'visible' })
})

Then('the score total shown is at least {int}', async function (this: E2EWorld, min: number) {
  const total = this.page.locator('[data-testid="score-total"]')
  await total.waitFor({ state: 'visible' })
  const text = await total.innerText()
  const value = parseInt(text.replace(/\D/g, ''), 10)
  assert.ok(value >= min, `Score total ${value} is less than expected minimum ${min}`)
})
