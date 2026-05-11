import { Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

Then(
  'the NPC discard piles together show {int} tiles',
  async function (this: E2EWorld, count: number) {
    let total = 0
    for (const player of ['south', 'west', 'north']) {
      total += await this.page
        .locator(`[data-testid="discard-pile"][data-player="${player}"] [data-testid="tile"]`)
        .count()
    }
    assert.strictEqual(total, count)
  }
)
