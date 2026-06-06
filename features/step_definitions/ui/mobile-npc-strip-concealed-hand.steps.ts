import { Given, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

Given('NPC South has a revealed bonus tile via the test hook', async function (this: E2EWorld) {
  await this.page.evaluate(() => {
    ;(
      window as Record<string, unknown> & { __devSetNpcSouthBonusTile?: () => void }
    ).__devSetNpcSouthBonusTile?.()
  })
})

Then(
  'the mobile NPC strip for {string} shows face-down tile images',
  async function (this: E2EWorld, player: string) {
    const hand = this.page
      .locator(`[data-testid="mobile-npc-strip"][data-player="${player}"]`)
      .locator('[data-testid="mobile-npc-hand"]')
    await hand.waitFor({ state: 'visible', timeout: 5000 })
    const faceDown = hand.locator('[data-face-up="false"]')
    const count = await faceDown.count()
    assert.ok(count > 0, `Expected face-down tile images in ${player} strip, found ${count}`)
  }
)

Then(
  'the mobile NPC strip for {string} does not show the tile count number',
  async function (this: E2EWorld, player: string) {
    const strip = this.page.locator(`[data-testid="mobile-npc-strip"][data-player="${player}"]`)
    const countEl = strip.locator('[data-testid="mobile-npc-tile-count"]')
    assert.ok(!(await countEl.isVisible()), `Expected no tile count number in ${player} strip`)
  }
)

Then(
  'the mobile NPC strip for {string} shows face-up tile images',
  async function (this: E2EWorld, player: string) {
    const hand = this.page
      .locator(`[data-testid="mobile-npc-strip"][data-player="${player}"]`)
      .locator('[data-testid="mobile-npc-hand"]')
    await hand.waitFor({ state: 'visible', timeout: 5000 })
    const faceUp = hand.locator('[data-face-up="true"]')
    const count = await faceUp.count()
    assert.ok(count > 0, `Expected face-up tile images in ${player} strip, found ${count}`)
  }
)

Then(
  'the mobile NPC strip for {string} shows a bonus tile',
  async function (this: E2EWorld, player: string) {
    const strip = this.page.locator(`[data-testid="mobile-npc-strip"][data-player="${player}"]`)
    const bonus = strip.locator('[data-testid="mobile-npc-bonus-tile"]')
    await bonus.first().waitFor({ state: 'visible', timeout: 5000 })
  }
)
