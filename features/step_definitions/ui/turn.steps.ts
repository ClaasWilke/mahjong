import { When, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

When(
  "I click on tile {int} in the human player's area",
  async function (this: E2EWorld, index: number) {
    const tiles = this.page.locator('[data-testid="player-human"] [data-testid="tile-in-hand"]')
    await tiles.nth(index).click()
  }
)

Then(
  "tile {int} in the human player's area is selected",
  async function (this: E2EWorld, index: number) {
    const tile = this.page
      .locator('[data-testid="player-human"] [data-testid="tile-in-hand"]')
      .nth(index)
    await tile.waitFor({ state: 'visible' })
    assert.strictEqual(await tile.getAttribute('data-selected'), 'true')
  }
)

Then(
  "tile {int} in the human player's area is not selected",
  async function (this: E2EWorld, index: number) {
    const tile = this.page
      .locator('[data-testid="player-human"] [data-testid="tile-in-hand"]')
      .nth(index)
    assert.notStrictEqual(await tile.getAttribute('data-selected'), 'true')
  }
)

Then('I see the Discard button', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="btn-discard"]').waitFor({ state: 'visible' })
})

When('I click the Discard button', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="btn-discard"]').click()
})

Then('I see the Draw button', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="btn-draw"]').waitFor({ state: 'visible' })
})

When('I click the Draw button', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="btn-draw"]').click()
})

When('I skip any pending claims', async function (this: E2EWorld) {
  const skipBtn = this.page.locator('[data-testid="btn-skip"]')
  while (await skipBtn.isVisible()) {
    await skipBtn.click()
    await this.page.waitForTimeout(150)
  }
})
