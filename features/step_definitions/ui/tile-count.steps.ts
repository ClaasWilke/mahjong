import { Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

Then('I see the remaining tile count as {int}', async function (this: E2EWorld, count: number) {
  const counter = this.page.locator('[data-testid="tile-count"]')
  await counter.waitFor({ state: 'visible' })
  assert.strictEqual((await counter.textContent())?.trim(), count.toString())
})
