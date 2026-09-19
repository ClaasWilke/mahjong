import { When, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { readFileSync } from 'node:fs'
import { E2EWorld } from '../../support/e2e-world'

const { version: appVersion } = JSON.parse(readFileSync('package.json', 'utf-8')) as {
  version: string
}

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

Then('the about dialog shows the current app version', async function (this: E2EWorld) {
  const dialog = this.page.locator('[data-testid="about-dialog"]')
  const content = await dialog.textContent()
  assert.ok(
    content?.includes(appVersion),
    `Expected about dialog to show version "${appVersion}", got: ${content}`
  )
})

Then('the about dialog shows the author {string}', async function (this: E2EWorld, author: string) {
  const dialog = this.page.locator('[data-testid="about-dialog"]')
  const content = await dialog.textContent()
  assert.ok(
    content?.includes(author),
    `Expected about dialog to show author "${author}", got: ${content}`
  )
})

Then(
  'the about dialog shows a GitHub link to {string}',
  async function (this: E2EWorld, url: string) {
    const link = this.page.locator('[data-testid="about-github-link"]')
    assert.ok(await link.isVisible(), 'Expected about dialog to show a GitHub link')
    const href = await link.getAttribute('href')
    assert.strictEqual(href, url, `Expected GitHub link href to be "${url}", got: ${href}`)
  }
)

Then('the about dialog has a close button', async function (this: E2EWorld) {
  const btn = this.page.locator('[data-testid="btn-close-about"]')
  assert.ok(await btn.isVisible(), 'Expected about dialog to have a close button')
})

When('I close the about dialog', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="btn-close-about"]').click()
})
