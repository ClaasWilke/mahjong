import { When, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

Then('the New Session confirmation dialog is visible', async function (this: E2EWorld) {
  await this.page
    .locator('[data-testid="new-session-confirm-dialog"]')
    .waitFor({ state: 'visible', timeout: 5000 })
})

Then('the New Session confirmation dialog is not visible', async function (this: E2EWorld) {
  const dialog = this.page.locator('[data-testid="new-session-confirm-dialog"]')
  assert.ok(!(await dialog.isVisible()), 'Expected New Session confirmation dialog to be hidden')
})

When('I confirm the New Session dialog', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="btn-confirm-new-session"]').click()
})

When('I cancel the New Session dialog', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="btn-cancel-new-session"]').click()
})
