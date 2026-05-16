import { Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

Then(
  'the deal position indicator shows {string}',
  async function (this: E2EWorld, expected: string) {
    const indicator = this.page.locator('[data-testid="deal-position"]')
    await indicator.waitFor({ state: 'visible' })
    const text = await indicator.textContent()
    assert.strictEqual(
      text?.trim(),
      expected,
      `Expected deal position to show "${expected}", got "${text?.trim()}"`
    )
  }
)
