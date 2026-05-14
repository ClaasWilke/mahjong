import { Given, When, Then } from '@cucumber/cucumber'
import { E2EWorld } from '../../support/e2e-world'

Given(
  'the game is set up with a pending Chow claim via the test hook',
  async function (this: E2EWorld) {
    await this.page.evaluate(() => {
      ;(
        window as Record<string, unknown> & { __devSetPendingChow?: () => void }
      ).__devSetPendingChow?.()
    })
    await this.page.locator('[data-testid="btn-chow"]').waitFor({ state: 'visible' })
  }
)

Then('I see the Chow button', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="btn-chow"]').waitFor({ state: 'visible' })
})

When('I click the Chow button', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="btn-chow"]').first().click()
})

Then('the Chow button is not visible', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="btn-chow"]').waitFor({ state: 'hidden' })
})
