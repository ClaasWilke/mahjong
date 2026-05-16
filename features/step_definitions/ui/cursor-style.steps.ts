import { Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

Then(
  'the element {string} has cursor {string}',
  async function (this: E2EWorld, selector: string, expectedCursor: string) {
    const element = this.page.locator(selector).first()
    await element.waitFor({ state: 'visible' })
    const cursor = await element.evaluate((el) => window.getComputedStyle(el).cursor)
    assert.strictEqual(
      cursor,
      expectedCursor,
      `Expected cursor "${expectedCursor}" on "${selector}", got "${cursor}"`
    )
  }
)
