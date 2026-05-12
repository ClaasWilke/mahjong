import { When, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

When("I click the drawn tile in the human player's area", async function (this: E2EWorld) {
  const tile = this.page.locator(
    '[data-testid="player-human"] [data-testid="tile-in-hand"][data-drawn="true"]'
  )
  await tile.waitFor({ state: 'visible' })
  await tile.click()
})

Then("the drawn tile in the human player's area is highlighted", async function (this: E2EWorld) {
  const tile = this.page.locator(
    '[data-testid="player-human"] [data-testid="tile-in-hand"][data-drawn="true"]'
  )
  await tile.waitFor({ state: 'visible' })
  const count = await tile.count()
  assert.strictEqual(count, 1)
})

Then("no tile in the human player's area is highlighted as drawn", async function (this: E2EWorld) {
  const tiles = this.page.locator(
    '[data-testid="player-human"] [data-testid="tile-in-hand"][data-drawn="true"]'
  )
  const count = await tiles.count()
  assert.strictEqual(count, 0)
})
