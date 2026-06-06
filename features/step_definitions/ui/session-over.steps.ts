import { Given, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

Given(
  'the session is in the last deal of the North Round via the test hook',
  { timeout: 15000 },
  async function (this: E2EWorld) {
    await this.page.evaluate(() => {
      ;(
        window as Record<string, unknown> & {
          __devSetNorthRoundLastDeal?: () => void
        }
      ).__devSetNorthRoundLastDeal?.()
    })
    await this.page.waitForSelector('[data-testid="game-board"][data-dealing="false"]', {
      timeout: 12000,
    })
  }
)

Then('the Session Over banner is visible', async function (this: E2EWorld) {
  await this.page
    .locator('[data-testid="session-over-banner"]')
    .waitFor({ state: 'visible', timeout: 5000 })
})

Then('the Session Over banner is not visible', async function (this: E2EWorld) {
  const banner = this.page.locator('[data-testid="session-over-banner"]')
  assert.ok(!(await banner.isVisible()), 'Expected Session Over banner to be hidden')
})

Then(
  'the Session Over banner shows a score for {string}',
  async function (this: E2EWorld, wind: string) {
    const cell = this.page.locator(`[data-testid="session-over-banner"] [data-wind="${wind}"]`)
    assert.ok(await cell.isVisible(), `Expected session over banner to show a score for ${wind}`)
  }
)

Then('the Session Over banner announces a winner', async function (this: E2EWorld) {
  const winner = this.page.locator('[data-testid="session-winner"]')
  await winner.waitFor({ state: 'visible' })
  const text = await winner.textContent()
  assert.ok(text && text.trim().length > 0, 'Expected session winner text to be non-empty')
})

Then('the game board is visible', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="game-board"]').waitFor({ state: 'visible' })
})

Then('the Session Over overlay has a backdrop', async function (this: E2EWorld) {
  await this.page
    .locator('[data-testid="session-over-overlay"]')
    .waitFor({ state: 'visible', timeout: 5000 })
})
