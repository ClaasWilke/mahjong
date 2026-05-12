import { Given, When, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

Given(
  'the human player has been given a winning hand via the test hook',
  async function (this: E2EWorld) {
    await this.page.evaluate(() => {
      ;(
        window as Record<string, unknown> & { __devSetWinningHand?: () => void }
      ).__devSetWinningHand?.()
    })
    await this.page.waitForSelector('[data-testid="btn-mahjong"]')
  }
)

Then('I see the Mahjong button', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="btn-mahjong"]').waitFor({ state: 'visible' })
})

When('I click the Mahjong button', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="btn-mahjong"]').click()
})

Then('I see a win banner', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="win-banner"]').waitFor({ state: 'visible' })
})

Then('the Mahjong button is not visible', async function (this: E2EWorld) {
  const count = await this.page.locator('[data-testid="btn-mahjong"]').count()
  assert.strictEqual(count, 0)
})
