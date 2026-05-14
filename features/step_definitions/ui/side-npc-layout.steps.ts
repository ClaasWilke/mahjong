import { Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

const GAP_THRESHOLD = 24

Then('the South NPC area is directly adjacent to the wall', async function (this: E2EWorld) {
  const southArea = this.page
    .locator('[data-testid="player-label"][data-wind="South"]')
    .locator('xpath=..')
  const wall = this.page.locator('[data-testid="wall"]')

  const southBox = await southArea.boundingBox()
  const wallBox = await wall.boundingBox()

  assert.ok(southBox, 'South NPC area not found')
  assert.ok(wallBox, 'Wall not found')

  const gap = wallBox.x - (southBox.x + southBox.width)
  assert.ok(
    gap <= GAP_THRESHOLD,
    `Gap between South NPC and wall is ${gap}px, expected ≤ ${GAP_THRESHOLD}px`
  )
})

Then('the North NPC area is directly adjacent to the wall', async function (this: E2EWorld) {
  const northArea = this.page
    .locator('[data-testid="player-label"][data-wind="North"]')
    .locator('xpath=..')
  const wall = this.page.locator('[data-testid="wall"]')

  const northBox = await northArea.boundingBox()
  const wallBox = await wall.boundingBox()

  assert.ok(northBox, 'North NPC area not found')
  assert.ok(wallBox, 'Wall not found')

  const gap = northBox.x - (wallBox.x + wallBox.width)
  assert.ok(
    gap <= GAP_THRESHOLD,
    `Gap between wall and North NPC is ${gap}px, expected ≤ ${GAP_THRESHOLD}px`
  )
})
