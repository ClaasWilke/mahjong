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

Then('the tile count shows the tooltip {string}', async function (this: E2EWorld, tooltip: string) {
  await this.page.waitForFunction(
    (expected) =>
      document.querySelector('[data-testid="tile-count"]')?.getAttribute('title') === expected,
    tooltip,
    { timeout: 5000 }
  )
})
