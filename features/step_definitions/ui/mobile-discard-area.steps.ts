import { When, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

Then('the mobile discard summary is visible within the viewport', async function (this: E2EWorld) {
  const summary = this.page.locator('[data-testid="mobile-discard-summary"]')
  await summary.waitFor({ state: 'visible' })
  const box = await summary.boundingBox()
  assert.ok(box, 'Mobile discard summary not found')
  const viewport = this.page.viewportSize()!
  assert.ok(box.x >= 0, `Summary starts off-screen left: x=${box.x}`)
  assert.ok(
    box.x + box.width <= viewport.width,
    `Summary extends off-screen right: right=${box.x + box.width}, viewport=${viewport.width}`
  )
})

Then('the wall tile count is visible on screen', async function (this: E2EWorld) {
  const count = this.page.locator(
    '[data-testid="mobile-discard-summary"] [data-testid="tile-count"]'
  )
  await count.waitFor({ state: 'visible' })
  const text = await count.textContent()
  assert.ok(text && text.trim().length > 0, 'Tile count element is empty')
})

When('I tap the mobile discard summary', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="mobile-discard-summary"]').click()
})

Then('the discard history overlay is open', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="discard-history-overlay"]').waitFor({ state: 'visible' })
})

Then(
  'the discard history overlay shows sections for all four players',
  async function (this: E2EWorld) {
    const players = ['west', 'south', 'north', 'east']
    for (const player of players) {
      const section = this.page.locator(
        `[data-testid="discard-history-section"][data-player="${player}"]`
      )
      await section.waitFor({ state: 'visible' })
    }
  }
)

When('I close the discard history overlay', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="discard-history-close"]').click()
})

Then('the discard history overlay is closed', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="discard-history-overlay"]').waitFor({ state: 'hidden' })
})
