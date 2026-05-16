import { Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

Then('the page title is {string}', async function (this: E2EWorld, expected: string) {
  const title = await this.page.title()
  assert.strictEqual(title, expected, `Expected page title "${expected}", got "${title}"`)
})

Then('the win banner contains {string}', async function (this: E2EWorld, text: string) {
  const banner = this.page.locator('[data-testid="win-banner"]')
  await banner.waitFor({ state: 'visible', timeout: 5000 })
  const content = await banner.textContent()
  assert.ok(content?.includes(text), `Expected win banner to contain "${text}", got "${content}"`)
})
