import { Given, When, Then } from '@cucumber/cucumber'
import { E2EWorld } from '../../support/e2e-world'

Given('NPC turns are delayed so their moves are visible', async function (this: E2EWorld) {
  await this.page.evaluate(() => {
    ;(window as unknown as Record<string, unknown>).__devNpcTurnDelay = 500
  })
})

Given('a pending claim exists with NPC turns still to play', async function (this: E2EWorld) {
  await this.page.evaluate(() => {
    ;(window as unknown as Record<string, () => void>).__devSetPendingClaimRemainingNpcs()
  })
  await this.page.locator('[data-testid="btn-skip"]').waitFor({ state: 'visible' })
})

Given("it is the human player's turn to draw", async function (this: E2EWorld) {
  await this.page.evaluate(() => {
    ;(window as unknown as Record<string, () => void>).__devSetHumanReadyToDraw()
  })
  await this.page.waitForFunction(() => {
    const board = document.querySelector('[data-testid="game-board"]')
    return board && board.getAttribute('data-dealing') === 'false'
  })
})

When('the human player skips the claim', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="btn-skip"]').click()
})

Then('the Draw button is visible', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="btn-draw"]').waitFor({ state: 'visible', timeout: 5000 })
})
