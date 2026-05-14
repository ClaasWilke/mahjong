import { Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

Then('I see the action log panel', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="action-log"]').waitFor({ state: 'visible' })
})

Then('the action log contains {string}', async function (this: E2EWorld, partial: string) {
  await this.page.waitForFunction(
    (exp) =>
      document.querySelector('[data-testid="action-log"]')?.textContent?.includes(exp) ?? false,
    partial,
    { timeout: 10000 }
  )
})

Then('the action log last entry reads {string}', async function (this: E2EWorld, expected: string) {
  await this.page.waitForFunction(
    (exp) => {
      const entries = document.querySelectorAll(
        '[data-testid="action-log"] [data-testid="action-log-entry"]'
      )
      return entries[entries.length - 1]?.textContent?.trim() === exp
    },
    expected,
    { timeout: 10000 }
  )
})

Then(
  'the action log has at least {int} entries',
  async function (this: E2EWorld, minCount: number) {
    await this.page.waitForFunction(
      (min) =>
        (document.querySelectorAll('[data-testid="action-log"] [data-testid="action-log-entry"]')
          .length ?? 0) >= min,
      minCount,
      { timeout: 10000 }
    )
  }
)
