import { Given, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

Given('the game is set up for safe discards via the test hook', async function (this: E2EWorld) {
  await this.page.evaluate(() => {
    ;(
      window as Record<string, unknown> & { __devSetSafeDiscardGame?: () => void }
    ).__devSetSafeDiscardGame?.()
  })
  // Wait for the human's bamboo hand to be visible
  await this.page
    .locator('[data-testid="player-human"] [data-testid="tile-in-hand"]')
    .first()
    .waitFor({ state: 'visible' })
})

Then('I see discard pile areas for all 4 players', async function (this: E2EWorld) {
  const piles = this.page.locator('[data-testid="discard-pile"]')
  assert.strictEqual(await piles.count(), 4)
})

Then('all discard piles are empty', async function (this: E2EWorld) {
  const tiles = this.page.locator('[data-testid="discard-pile"] [data-testid="tile"]')
  assert.strictEqual(await tiles.count(), 0)
})

Then(
  /the human player's discard pile shows (\d+) tiles?/,
  async function (this: E2EWorld, countStr: string) {
    const pile = this.page.locator('[data-testid="discard-pile"][data-player="east"]')
    const tiles = pile.locator('[data-testid="tile"]')
    assert.strictEqual(await tiles.count(), parseInt(countStr, 10))
  }
)
