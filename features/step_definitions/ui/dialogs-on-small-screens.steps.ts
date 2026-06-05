import { Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

async function assertFitsViewport(world: E2EWorld, selector: string, label: string) {
  const el = world.page.locator(selector)
  await el.waitFor({ state: 'visible', timeout: 5000 })
  const box = await el.boundingBox()
  const viewport = world.page.viewportSize()
  assert.ok(box && viewport, `${label} or viewport not found`)
  assert.ok(
    box.x >= 0 && box.x + box.width <= viewport.width + 1,
    `${label} overflows the viewport: left=${box.x}, right=${box.x + box.width}, viewportWidth=${viewport.width}`
  )
}

Then('the rules page fits within the viewport', async function (this: E2EWorld) {
  await assertFitsViewport(this, '[data-testid="rules-page"]', 'Rules page')
})

Then('the rules page body is scrollable', async function (this: E2EWorld) {
  const body = this.page.locator('[data-testid="rules-page"] .rules-page__body')
  await body.waitFor({ state: 'visible', timeout: 5000 })
  const overflowY = await body.evaluate((el) => getComputedStyle(el).overflowY)
  assert.ok(
    overflowY === 'auto' || overflowY === 'scroll',
    `Expected rules page body to be scrollable, got overflowY="${overflowY}"`
  )
})

Then('the about dialog fits within the viewport', async function (this: E2EWorld) {
  await assertFitsViewport(this, '[data-testid="about-dialog"]', 'About dialog')
})

Then('the score dialog fits within the viewport', async function (this: E2EWorld) {
  await assertFitsViewport(this, '[data-testid="score-dialog"]', 'Score dialog')
})

Then('the detailed score dialog fits within the viewport', async function (this: E2EWorld) {
  await assertFitsViewport(this, '[data-testid="detailed-score-dialog"]', 'Detailed score dialog')
})
