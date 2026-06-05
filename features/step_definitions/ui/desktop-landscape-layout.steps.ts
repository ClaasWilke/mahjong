import { Given, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

Given('I am on a desktop-sized screen', async function (this: E2EWorld) {
  await this.page.setViewportSize({ width: 1280, height: 800 })
})

Given('I am on a tablet in landscape mode', async function (this: E2EWorld) {
  await this.page.setViewportSize({ width: 1024, height: 768 })
})

Then('the action log is positioned beside the board', async function (this: E2EWorld) {
  const board = this.page.locator('[data-testid="game-board"]')
  const log = this.page.locator('[data-testid="action-log"]')
  const boardBox = await board.boundingBox()
  const logBox = await log.boundingBox()
  assert.ok(boardBox && logBox, 'Board or action log not found')
  // "Beside" means the log top is above or at the board's vertical midpoint.
  const boardCenterY = boardBox.y + boardBox.height / 2
  assert.ok(
    logBox.y <= boardCenterY,
    `Action log appears below the board (logTop=${logBox.y}, boardCenterY=${boardCenterY})`
  )
})

Then('the mobile NPC strips are not visible', async function (this: E2EWorld) {
  const strips = this.page.locator('[data-testid="mobile-npc-strip"]')
  const count = await strips.count()
  for (let i = 0; i < count; i++) {
    const visible = await strips.nth(i).isVisible()
    assert.ok(!visible, `Mobile NPC strip ${i} is unexpectedly visible`)
  }
})
