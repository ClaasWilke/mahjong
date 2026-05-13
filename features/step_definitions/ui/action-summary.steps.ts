import { Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

Then('the action summary reads {string}', async function (this: E2EWorld, expected: string) {
  const summary = this.page.locator('[data-testid="action-summary"]')
  await summary.waitFor({ state: 'visible' })
  const text = await summary.textContent()
  assert.strictEqual(text?.trim(), expected)
})

Then('the action summary contains {string}', async function (this: E2EWorld, partial: string) {
  await this.page.waitForFunction(
    (exp) =>
      document.querySelector('[data-testid="action-summary"]')?.textContent?.includes(exp) ?? false,
    partial,
    { timeout: 5000 }
  )
})
