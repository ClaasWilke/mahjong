import { Given, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

Given(
  'the session scores are set to fixed test values via the test hook',
  async function (this: E2EWorld) {
    await this.page.evaluate(() => {
      ;(
        window as Record<string, unknown> & {
          __devSetSessionScores?: (scores: [number, number, number, number]) => void
        }
      ).__devSetSessionScores?.([10, -4, 6, -12])
    })
    await this.page.waitForFunction(
      () =>
        document
          .querySelector('[data-testid="player-score"][data-wind="East"]')
          ?.textContent?.includes('10'),
      undefined,
      { timeout: 5000 }
    )
  }
)

Then(
  "I see {int} declared sets in the human player's meld area",
  async function (this: E2EWorld, count: number) {
    const sets = this.page.locator('[data-testid="declared-sets"] [data-testid="declared-set"]')
    assert.strictEqual(await sets.count(), count)
  }
)
