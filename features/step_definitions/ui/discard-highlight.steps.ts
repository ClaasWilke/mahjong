import { Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

Then('exactly one discarded tile is highlighted across all piles', async function (this: E2EWorld) {
  const highlighted = this.page.locator('[data-testid="discard-pile"] [data-last-discarded="true"]')
  await highlighted.first().waitFor({ state: 'visible' })
  assert.strictEqual(await highlighted.count(), 1)
})

Then('no discarded tile is highlighted', async function (this: E2EWorld) {
  const highlighted = this.page.locator('[data-last-discarded="true"]')
  assert.strictEqual(await highlighted.count(), 0)
})
