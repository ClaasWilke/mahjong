import { When, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

When('I start a new match', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="btn-next-game"]').click()
})

Then(
  'the session score shown for {string} is {int}',
  async function (this: E2EWorld, wind: string, expected: number) {
    const score = this.page.locator(`[data-testid="player-score"][data-wind="${wind}"]`)
    await score.waitFor({ state: 'visible' })
    const text = await score.innerText()
    const value = parseInt(text.replace(/[^-\d]/g, ''), 10)
    assert.strictEqual(
      value,
      expected,
      `Session score for ${wind} was "${text}", expected ${expected}`
    )
  }
)

Then('the match is in the playing state', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="win-banner"]').waitFor({ state: 'hidden' })
  await this.page.locator('[data-testid="draw-banner"]').waitFor({ state: 'hidden' })
})
