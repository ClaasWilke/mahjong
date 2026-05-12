import { Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

Then('the action summary reads {string}', async function (this: E2EWorld, expected: string) {
  const summary = this.page.locator('[data-testid="action-summary"]')
  await summary.waitFor({ state: 'visible' })
  const text = await summary.textContent()
  assert.strictEqual(text?.trim(), expected)
})
