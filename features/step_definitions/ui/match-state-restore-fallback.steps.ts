import { Given, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

const SAVE_KEY = 'savedMatch'

Given('there is no saved match in browser storage', async function (this: E2EWorld) {
  await this.page.evaluate((key) => localStorage.removeItem(key), SAVE_KEY)
})

Given(
  'a saved match from an incompatible app version is stored in browser storage',
  async function (this: E2EWorld) {
    await this.page.evaluate(
      (key) =>
        localStorage.setItem(key, JSON.stringify({ version: 999, match: { status: 'playing' } })),
      SAVE_KEY
    )
  }
)

Given('corrupted match data is stored in browser storage', async function (this: E2EWorld) {
  await this.page.evaluate((key) => localStorage.setItem(key, '{not valid json'), SAVE_KEY)
})

Then('a fresh match starts', async function (this: E2EWorld) {
  await this.page.waitForSelector('[data-testid="game-board"][data-dealing="false"]', {
    timeout: 12000,
  })
  const tiles = this.page.locator(
    '[data-testid="player-human"] [data-testid="tile"][data-face-up="true"]'
  )
  await tiles.first().waitFor({ state: 'visible' })
  assert.strictEqual(await tiles.count(), 14)
  await this.page.waitForFunction(
    () =>
      document
        .querySelector('[data-testid="action-log"]')
        ?.textContent?.includes('dealt tiles from the wall') ?? false,
    undefined,
    { timeout: 10000 }
  )
})
