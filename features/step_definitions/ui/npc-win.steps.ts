import { Given, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

Given('NPC South has won via the test hook', async function (this: E2EWorld) {
  await this.page.evaluate(() => {
    ;(window as Record<string, unknown> & { __devSetNpcWin?: () => void }).__devSetNpcWin?.()
  })
  await this.page.waitForSelector('[data-testid="win-banner"]')
})

Given('NPC West has won via the test hook', async function (this: E2EWorld) {
  await this.page.evaluate(() => {
    ;(
      window as Record<string, unknown> & { __devSetNpcWestWin?: () => void }
    ).__devSetNpcWestWin?.()
  })
  await this.page.waitForSelector('[data-testid="win-banner"]')
})

Given('NPC North has won via the test hook', async function (this: E2EWorld) {
  await this.page.evaluate(() => {
    ;(
      window as Record<string, unknown> & { __devSetNpcNorthWin?: () => void }
    ).__devSetNpcNorthWin?.()
  })
  await this.page.waitForSelector('[data-testid="win-banner"]')
})

Then(
  "I see the winning NPC's hand displayed with {int} face-up tiles",
  async function (this: E2EWorld, count: number) {
    const display = this.page.locator('[data-testid="winning-npc-hand"]')
    await display.waitFor({ state: 'visible' })
    const tiles = display.locator('[data-testid="tile"][data-face-up="true"]')
    assert.strictEqual(await tiles.count(), count)
  }
)
