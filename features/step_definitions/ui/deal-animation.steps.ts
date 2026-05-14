import { Given, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

Given('the game page loads with a slow deal animation', async function (this: E2EWorld) {
  await this.page.addInitScript(() => {
    ;(window as Record<string, unknown>).__devDealDelay = 60000
  })
  await this.page.reload()
  await this.page.waitForSelector('[data-testid="game-board"]')
})

Then('the board is in dealing state', async function (this: E2EWorld) {
  await this.page
    .locator('[data-testid="game-board"][data-dealing="true"]')
    .waitFor({ state: 'visible', timeout: 3000 })
})

Then('the board is not in dealing state', async function (this: E2EWorld) {
  await this.page
    .locator('[data-testid="game-board"][data-dealing="false"]')
    .waitFor({ state: 'visible', timeout: 3000 })
})

Then('tile selection is blocked', async function (this: E2EWorld) {
  const clickableTiles = this.page.locator(
    '[data-testid="player-human"] [data-testid="tile-in-hand"].tile-in-hand--clickable'
  )
  const count = await clickableTiles.count()
  assert.strictEqual(count, 0, 'no human tiles should be clickable during the deal')
})
