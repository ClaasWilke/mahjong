import { Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

Then(
  "the winning NPC's concealed hand is shown in {int} groups",
  async function (this: E2EWorld, expected: number) {
    const area = this.page.locator('[data-testid="winning-npc-hand"]')
    await area.waitFor({ state: 'visible' })
    const groups = area.locator('[data-testid="player-npc"] [data-testid="hand-group"]')
    const count = await groups.count()
    assert.strictEqual(count, expected, `Expected ${expected} hand groups but found ${count}`)
  }
)
