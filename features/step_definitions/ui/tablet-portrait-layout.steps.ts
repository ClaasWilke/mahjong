import { Given, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

Given('I am on a tablet in portrait mode', async function (this: E2EWorld) {
  await this.page.setViewportSize({ width: 768, height: 1024 })
})

Then('the wall display is visible on screen', async function (this: E2EWorld) {
  const wall = this.page.locator('[data-testid="wall"]')
  await wall.waitFor({ state: 'visible' })
  const box = await wall.boundingBox()
  assert.ok(box, 'Wall element not found')
  const viewport = this.page.viewportSize()!
  assert.ok(box.x >= 0, `Wall starts off-screen left: x=${box.x}`)
  assert.ok(
    box.x + box.width <= viewport.width,
    `Wall extends off-screen right: right=${box.x + box.width}, viewport=${viewport.width}`
  )
})

Then('the top NPC player area is visible on screen', async function (this: E2EWorld) {
  const top = this.page.locator('[data-wind="West"]').first()
  await top.waitFor({ state: 'visible' })
  const box = await top.boundingBox()
  assert.ok(box, 'Top NPC player area not found')
  assert.ok(box.x + box.width > 0, 'Top NPC player area is off-screen')
})

Then('the action log is visible on screen', async function (this: E2EWorld) {
  const log = this.page.locator('[data-testid="action-log"]')
  await log.waitFor({ state: 'visible' })
  const box = await log.boundingBox()
  assert.ok(box, 'Action log not found')
  const viewport = this.page.viewportSize()!
  assert.ok(box.x >= 0, `Action log starts off-screen: x=${box.x}`)
  assert.ok(
    box.x + box.width <= viewport.width,
    `Action log extends off-screen: right=${box.x + box.width}, viewport=${viewport.width}`
  )
})

Then('the action log is not positioned beside the board', async function (this: E2EWorld) {
  const board = this.page.locator('[data-testid="game-board"]')
  const log = this.page.locator('[data-testid="action-log"]')
  const boardBox = await board.boundingBox()
  const logBox = await log.boundingBox()
  assert.ok(boardBox && logBox, 'Board or action log not found')
  // "Beside" means the log's top edge is roughly aligned with the board's top edge
  // and it starts to the right of the board. "Below" means the log top is clearly
  // below the board's centre y.
  const boardCenterY = boardBox.y + boardBox.height / 2
  assert.ok(
    logBox.y > boardCenterY,
    `Action log appears beside the board (logTop=${logBox.y}, boardCenterY=${boardCenterY})`
  )
})
