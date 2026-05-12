import { Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

Then(
  'I can see the player label for wind {string} displaying the name {string}',
  async function (this: E2EWorld, wind: string, name: string) {
    const label = this.page.locator(`[data-testid="player-label"][data-wind="${wind}"]`)
    await label.waitFor({ state: 'visible' })
    const text = await label.textContent()
    assert.ok(
      text?.includes(name),
      `Expected label for wind "${wind}" to contain "${name}", got: "${text}"`
    )
    assert.ok(
      text?.includes(wind),
      `Expected label for wind "${wind}" to contain "${wind}", got: "${text}"`
    )
  }
)
