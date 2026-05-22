import { When, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

Then('the about dialog is visible', async function (this: E2EWorld) {
  await this.page
    .locator('[data-testid="about-dialog"]')
    .waitFor({ state: 'visible', timeout: 5000 })
})

Then('the about dialog is not visible', async function (this: E2EWorld) {
  const dialog = this.page.locator('[data-testid="about-dialog"]')
  assert.ok(!(await dialog.isVisible()), 'Expected about dialog to be hidden')
})

Then('the about dialog contains the text {string}', async function (this: E2EWorld, text: string) {
  const dialog = this.page.locator('[data-testid="about-dialog"]')
  const content = await dialog.textContent()
  assert.ok(content?.includes(text), `Expected about dialog to contain "${text}", got: ${content}`)
})

Then(
  'the about dialog shows the version {string}',
  async function (this: E2EWorld, version: string) {
    const dialog = this.page.locator('[data-testid="about-dialog"]')
    const content = await dialog.textContent()
    assert.ok(
      content?.includes(version),
      `Expected about dialog to show version "${version}", got: ${content}`
    )
  }
)

Then('the about dialog shows the author {string}', async function (this: E2EWorld, author: string) {
  const dialog = this.page.locator('[data-testid="about-dialog"]')
  const content = await dialog.textContent()
  assert.ok(
    content?.includes(author),
    `Expected about dialog to show author "${author}", got: ${content}`
  )
})

Then('the about dialog has a close button', async function (this: E2EWorld) {
  const btn = this.page.locator('[data-testid="btn-close-about"]')
  assert.ok(await btn.isVisible(), 'Expected about dialog to have a close button')
})

When('I close the about dialog', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="btn-close-about"]').click()
})
