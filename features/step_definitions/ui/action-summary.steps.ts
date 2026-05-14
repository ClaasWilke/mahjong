import { Then } from '@cucumber/cucumber'
import { E2EWorld } from '../../support/e2e-world'

Then('the action summary reads {string}', async function (this: E2EWorld, expected: string) {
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

Then('the action summary contains {string}', async function (this: E2EWorld, partial: string) {
  await this.page.waitForFunction(
    (exp) =>
      document.querySelector('[data-testid="action-log"]')?.textContent?.includes(exp) ?? false,
    partial,
    { timeout: 10000 }
  )
})
