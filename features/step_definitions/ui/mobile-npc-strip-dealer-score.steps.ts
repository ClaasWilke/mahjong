import { Given, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

Given('the initial dealer is NPC South via the test hook', async function (this: E2EWorld) {
  await this.page.evaluate(() => {
    ;(
      window as Record<string, unknown> & { __devSetInitialDealer?: (idx: number) => void }
    ).__devSetInitialDealer?.(1)
  })
})

Then(
  'the mobile NPC strip for {string} shows a session score',
  async function (this: E2EWorld, player: string) {
    const strip = this.page.locator(`[data-testid="mobile-npc-strip"][data-player="${player}"]`)
    const score = strip.locator('[data-testid="mobile-npc-score"]')
    await score.waitFor({ state: 'visible', timeout: 5000 })
  }
)

Then(
  'the mobile NPC strip for {string} shows a dealer indicator',
  async function (this: E2EWorld, player: string) {
    const strip = this.page.locator(`[data-testid="mobile-npc-strip"][data-player="${player}"]`)
    const indicator = strip.locator('[data-testid="mobile-npc-dealer"]')
    assert.ok(await indicator.isVisible(), `Expected dealer indicator on ${player} strip`)
  }
)

Then(
  'the mobile NPC strip for {string} does not show a dealer indicator',
  async function (this: E2EWorld, player: string) {
    const strip = this.page.locator(`[data-testid="mobile-npc-strip"][data-player="${player}"]`)
    const indicator = strip.locator('[data-testid="mobile-npc-dealer"]')
    assert.ok(!(await indicator.isVisible()), `Expected no dealer indicator on ${player} strip`)
  }
)
