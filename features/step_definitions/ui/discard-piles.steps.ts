import { Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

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
