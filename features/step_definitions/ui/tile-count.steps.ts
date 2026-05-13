import { Then } from '@cucumber/cucumber'
import { E2EWorld } from '../../support/e2e-world'

Then('I see the remaining tile count as {int}', async function (this: E2EWorld, count: number) {
  await this.page.waitForFunction(
    (expected) =>
      document.querySelector('[data-testid="tile-count"]')?.textContent?.trim() ===
      String(expected),
    count,
    { timeout: 5000 }
  )
})
