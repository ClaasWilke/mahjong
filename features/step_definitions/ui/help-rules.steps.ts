import { When, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

Then('I see a {string} menu button in the header', async function (this: E2EWorld, label: string) {
  const btn = this.page.locator(`[data-testid="help-menu-button"]`)
  assert.ok(await btn.isVisible(), `Expected a "${label}" menu button in the header`)
})

When('I open the Help menu', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="help-menu-button"]').click()
  await this.page.locator('[data-testid="help-menu-dropdown"]').waitFor({ state: 'visible' })
})

When('I click the {string} entry in the Help menu', async function (this: E2EWorld, label: string) {
  await this.page
    .locator('[data-testid="help-menu-dropdown"]')
    .getByRole('button', { name: label })
    .click()
})

Then('the Help menu contains a {string} entry', async function (this: E2EWorld, label: string) {
  const dropdown = this.page.locator('[data-testid="help-menu-dropdown"]')
  const item = dropdown.getByRole('button', { name: label })
  assert.ok(await item.isVisible(), `Expected Help menu to contain "${label}"`)
})

Then('the rules page is visible', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="rules-page"]').waitFor({ state: 'visible', timeout: 5000 })
})

Then('the rules page is not visible', async function (this: E2EWorld) {
  const page = this.page.locator('[data-testid="rules-page"]')
  assert.ok(!(await page.isVisible()), 'Expected rules page to be hidden')
})

Then(
  'the rules page contains a {string} section',
  async function (this: E2EWorld, heading: string) {
    const section = this.page.locator('[data-testid="rules-page"]').getByRole('heading', {
      name: heading,
    })
    assert.ok(await section.isVisible(), `Expected rules page to have a "${heading}" section`)
  }
)

Then('the rules page contains tile images', async function (this: E2EWorld) {
  const images = this.page.locator('[data-testid="rules-page"] [data-testid="tile"]')
  const count = await images.count()
  assert.ok(count > 0, `Expected at least one tile image in the rules page, got ${count}`)
})

Then('the rules page has a close button', async function (this: E2EWorld) {
  const btn = this.page.locator('[data-testid="btn-close-rules"]')
  assert.ok(await btn.isVisible(), 'Expected rules page to have a close button')
})

When('I close the rules page', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="btn-close-rules"]').click()
})
