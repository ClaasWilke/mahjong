import { Given, When, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

Given(
  'the game is set up with a pending Pung claim via the test hook',
  async function (this: E2EWorld) {
    await this.page.evaluate(() => {
      ;(
        window as Record<string, unknown> & { __devSetPendingPung?: () => void }
      ).__devSetPendingPung?.()
    })
    await this.page.locator('[data-testid="btn-pung"]').waitFor({ state: 'visible' })
  }
)

Then('I see the Pung button', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="btn-pung"]').waitFor({ state: 'visible' })
})

Then('I see the Skip button', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="btn-skip"]').waitFor({ state: 'visible' })
})

When('I click the Pung button', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="btn-pung"]').click()
})

When('I click the Skip button', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="btn-skip"]').click()
})

Then('the Pung button is not visible', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="btn-pung"]').waitFor({ state: 'hidden' })
})

Then('the Skip button is not visible', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="btn-skip"]').waitFor({ state: 'hidden' })
})

Then(
  "I see {int} declared set in the human player's meld area",
  async function (this: E2EWorld, count: number) {
    const sets = this.page.locator('[data-testid="declared-sets"] [data-testid="declared-set"]')
    assert.strictEqual(await sets.count(), count)
  }
)

Then("all tiles in the human player's meld area are face-up", async function (this: E2EWorld) {
  const tiles = this.page.locator('[data-testid="declared-sets"] [data-testid="tile"]')
  const count = await tiles.count()
  assert.ok(count > 0, 'No tiles found in meld area')
  for (let i = 0; i < count; i++) {
    assert.strictEqual(await tiles.nth(i).getAttribute('data-face-up'), 'true')
  }
})

Then(
  'the human player has {int} selectable tiles in hand',
  async function (this: E2EWorld, count: number) {
    const tiles = this.page.locator('[data-testid="player-human"] [data-testid="tile-in-hand"]')
    assert.strictEqual(await tiles.count(), count)
  }
)
