import { Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

Then(
  'the {word} player area is highlighted as active',
  async function (this: E2EWorld, wind: string) {
    const label = this.page.locator(
      `[data-active="true"] [data-testid="player-label"][data-wind="${wind}"]`
    )
    await label.waitFor({ state: 'visible' })
    const count = await label.count()
    assert.strictEqual(count, 1)
  }
)

Then('no player area is highlighted as active', async function (this: E2EWorld) {
  const count = await this.page.locator('[data-active="true"]').count()
  assert.strictEqual(count, 0)
})
