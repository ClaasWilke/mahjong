import { Then } from '@cucumber/cucumber'
import { E2EWorld } from '../../support/e2e-world'

Then(
  'the NPC discard piles together show {int} tiles',
  async function (this: E2EWorld, count: number) {
    await this.page.waitForFunction(
      (expected) => {
        let total = 0
        for (const player of ['south', 'west', 'north']) {
          total += document.querySelectorAll(
            `[data-testid="discard-pile"][data-player="${player}"] [data-testid="tile"]`
          ).length
        }
        return total === expected
      },
      count,
      { timeout: 5000 }
    )
  }
)
