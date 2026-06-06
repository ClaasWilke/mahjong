import { Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

Then(
  'in the NPC {word} mobile strip the declared set tiles and face-down tiles are vertically aligned',
  async function (this: E2EWorld, player: string) {
    const strip = this.page.locator(`[data-testid="mobile-npc-strip"][data-player="${player}"]`)
    await strip.waitFor({ state: 'visible' })

    // Wait for a declared-set tile to appear in the strip
    await strip.locator('[data-testid="mobile-npc-sets"] img').first().waitFor({ state: 'visible' })

    const aligned = await this.page.evaluate((p) => {
      const stripEl = document.querySelector(`[data-testid="mobile-npc-strip"][data-player="${p}"]`)
      if (!stripEl) return false
      const setTile = stripEl.querySelector('[data-testid="mobile-npc-sets"] img')
      const handTile = stripEl.querySelector('[data-testid="mobile-npc-hand"] img')
      if (!setTile || !handTile) return false
      const setTop = setTile.getBoundingClientRect().top
      const handTop = handTile.getBoundingClientRect().top
      return Math.abs(setTop - handTop) <= 1
    }, player)

    assert.ok(
      aligned,
      `Expected declared set tiles and face-down tiles in NPC ${player} strip to be vertically aligned (within 1px)`
    )
  }
)
