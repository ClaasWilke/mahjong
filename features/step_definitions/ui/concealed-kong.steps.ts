import { Given, When, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

Given('the game is set up for a Concealed Kong via the test hook', async function (this: E2EWorld) {
  await this.page.evaluate(() => {
    ;(
      window as Record<string, unknown> & { __devSetConcealedKong?: () => void }
    ).__devSetConcealedKong?.()
  })
  await this.page.locator('[data-testid="btn-concealed-kong"]').waitFor({ state: 'visible' })
})

Then('I see the Concealed Kong button', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="btn-concealed-kong"]').waitFor({ state: 'visible' })
})

When('I click the Concealed Kong button', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="btn-concealed-kong"]').click()
})

Then(
  'the declared Concealed Kong has {int} face-down tiles',
  async function (this: E2EWorld, count: number) {
    const faceDownTiles = this.page.locator(
      '[data-testid="declared-sets"] [data-testid="declared-set"] [data-testid="tile"][data-face-up="false"]'
    )
    assert.strictEqual(await faceDownTiles.count(), count)
  }
)
