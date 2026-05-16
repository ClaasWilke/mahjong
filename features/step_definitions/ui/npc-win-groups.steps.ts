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

Then(
  'the tiles within the first winning hand group are stacked vertically',
  async function (this: E2EWorld) {
    const area = this.page.locator('[data-testid="winning-npc-hand"]')
    await area.waitFor({ state: 'visible' })
    const firstGroup = area.locator('[data-testid="hand-group"]').first()
    const tiles = firstGroup.locator('[data-testid="tile"]')
    const box0 = await tiles.nth(0).boundingBox()
    const box1 = await tiles.nth(1).boundingBox()
    assert.ok(box0 && box1, 'tiles should have bounding boxes')
    assert.ok(
      box0.y < box1.y,
      `Expected tiles to be stacked vertically (tile[0].y=${box0.y} < tile[1].y=${box1.y})`
    )
  }
)

Then(
  'the tiles within the first winning hand group are arranged horizontally',
  async function (this: E2EWorld) {
    const area = this.page.locator('[data-testid="winning-npc-hand"]')
    await area.waitFor({ state: 'visible' })
    const firstGroup = area.locator('[data-testid="hand-group"]').first()
    const tiles = firstGroup.locator('[data-testid="tile"]')
    const box0 = await tiles.nth(0).boundingBox()
    const box1 = await tiles.nth(1).boundingBox()
    assert.ok(box0 && box1, 'tiles should have bounding boxes')
    assert.ok(
      box0.x < box1.x,
      `Expected tiles to be arranged horizontally (tile[0].x=${box0.x} < tile[1].x=${box1.x})`
    )
  }
)
