import { Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

Then('the deal-position indicator has a tooltip', async function (this: E2EWorld) {
  const title = await this.page.locator('[data-testid="deal-position"]').getAttribute('title')
  assert.ok(
    title && title.length > 0,
    'Expected deal-position indicator to have a non-empty title attribute'
  )
})

Then('the deal-position tooltip contains {string}', async function (this: E2EWorld, text: string) {
  const title = await this.page.locator('[data-testid="deal-position"]').getAttribute('title')
  assert.ok(
    title?.includes(text),
    `Expected deal-position tooltip to contain "${text}", got: "${title}"`
  )
})
