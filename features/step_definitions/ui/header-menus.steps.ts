import { When, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

When('I open the Settings menu', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="settings-menu-button"]').click()
  await this.page.locator('[data-testid="settings-menu-dropdown"]').waitFor({ state: 'visible' })
})

Then('the Settings menu contains {string}', async function (this: E2EWorld, label: string) {
  const dropdown = this.page.locator('[data-testid="settings-menu-dropdown"]')
  await dropdown.waitFor({ state: 'visible' })
  const item = dropdown.getByRole('button', { name: label })
  assert.ok(await item.isVisible(), `Expected Settings menu to contain "${label}"`)
})

When(
  'I click the {string} item in the Settings menu',
  async function (this: E2EWorld, label: string) {
    await this.page
      .locator('[data-testid="settings-menu-dropdown"]')
      .getByRole('button', { name: label })
      .click()
  }
)
