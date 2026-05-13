import { Given, When, Then } from '@cucumber/cucumber'
import { E2EWorld } from '../../support/e2e-world'

Given(
  'the game is set up with a pending Kong claim via the test hook',
  async function (this: E2EWorld) {
    await this.page.evaluate(() => {
      ;(
        window as Record<string, unknown> & { __devSetPendingKong?: () => void }
      ).__devSetPendingKong?.()
    })
    await this.page.locator('[data-testid="btn-kong"]').waitFor({ state: 'visible' })
  }
)

Then('I see the Kong button', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="btn-kong"]').waitFor({ state: 'visible' })
})

When('I click the Kong button', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="btn-kong"]').click()
})

Then('the Kong button is not visible', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="btn-kong"]').waitFor({ state: 'hidden' })
})
