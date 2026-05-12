import { Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

Then(
  'I see the winning hand displayed with {int} face-up tiles',
  async function (this: E2EWorld, count: number) {
    const display = this.page.locator('[data-testid="winning-hand"]')
    await display.waitFor({ state: 'visible' })
    const tiles = display.locator('[data-testid="tile"][data-face-up="true"]')
    assert.strictEqual(await tiles.count(), count)
  }
)

Then('the winning hand display is not visible', async function (this: E2EWorld) {
  const count = await this.page.locator('[data-testid="winning-hand"]').count()
  assert.strictEqual(count, 0)
})
