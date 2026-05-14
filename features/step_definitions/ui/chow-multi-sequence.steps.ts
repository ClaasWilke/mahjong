import { Given, When, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

Given(
  'the game is set up with a pending multi-sequence Chow claim via the test hook',
  async function (this: E2EWorld) {
    await this.page.evaluate(() => {
      ;(
        window as Record<string, unknown> & { __devSetPendingMultiChow?: () => void }
      ).__devSetPendingMultiChow?.()
    })
    await this.page.locator('[data-testid="btn-chow"]').first().waitFor({ state: 'visible' })
  }
)

Then('I see {int} Chow buttons', async function (this: E2EWorld, count: number) {
  await this.page.waitForFunction(
    (n) => document.querySelectorAll('[data-testid="btn-chow"]').length === n,
    count,
    { timeout: 5000 }
  )
})

Then('the Chow buttons are labelled differently', async function (this: E2EWorld) {
  await this.page.waitForFunction(
    () => {
      const buttons = Array.from(document.querySelectorAll('[data-testid="btn-chow"]'))
      if (buttons.length < 2) return false
      const labels = buttons.map((b) => b.textContent?.trim())
      return labels[0] !== labels[1]
    },
    undefined,
    { timeout: 5000 }
  )
})

When('I click the first Chow button', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="btn-chow"]').nth(0).click()
})

When('I click the second Chow button', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="btn-chow"]').nth(1).click()
})
