import { Given, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

Given('I am on a phone-sized screen', async function (this: E2EWorld) {
  await this.page.setViewportSize({ width: 390, height: 844 })
})

Then('the page has no horizontal scroll', async function (this: E2EWorld) {
  const overflows = await this.page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth
  )
  assert.strictEqual(overflows, false, 'Page has unexpected horizontal scroll')
})

Then('the player hand is fully visible within the viewport', async function (this: E2EWorld) {
  const hand = this.page.locator('[data-testid="player-human"]')
  const box = await hand.boundingBox()
  assert.ok(box, 'Player hand element not found')
  const viewportWidth = this.page.viewportSize()!.width
  assert.ok(box.x >= 0, `Hand starts off-screen left: x=${box.x}`)
  assert.ok(
    box.x + box.width <= viewportWidth,
    `Hand extends off-screen right: right=${box.x + box.width}, viewport=${viewportWidth}`
  )
})

Then(
  'each tile in the player hand has a height of at least {int} pixels',
  async function (this: E2EWorld, minHeight: number) {
    const tiles = this.page.locator('[data-testid="player-human"] [data-testid="tile"]')
    const count = await tiles.count()
    assert.ok(count > 0, 'No hand tiles found')
    for (let i = 0; i < count; i++) {
      const box = await tiles.nth(i).boundingBox()
      assert.ok(box, `Tile ${i} has no bounding box`)
      assert.ok(
        box.height >= minHeight,
        `Tile ${i} height ${box.height}px is less than ${minHeight}px`
      )
    }
  }
)
