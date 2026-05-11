import { Given, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

Given('I open the game', async function (this: E2EWorld) {
  await this.page.waitForLoadState('networkidle')
})

Then('I see the game board', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="game-board"]').waitFor({ state: 'visible' })
})

Then(
  "I see {int} face-up tiles in the human player's area",
  async function (this: E2EWorld, count: number) {
    const tiles = this.page.locator(
      '[data-testid="player-human"] [data-testid="tile"][data-face-up="true"]'
    )
    assert.strictEqual(await tiles.count(), count)
  }
)

Then('each face-up tile shows its actual face image', async function (this: E2EWorld) {
  const tiles = this.page.locator(
    '[data-testid="player-human"] [data-testid="tile"][data-face-up="true"]'
  )
  const count = await tiles.count()
  for (let i = 0; i < count; i++) {
    const src = await tiles.nth(i).getAttribute('src')
    assert.ok(src && !src.includes('brickback'), `Tile ${i} unexpectedly shows back image: ${src}`)
  }
})

Then(
  'I see {int} face-down tiles for each NPC player',
  async function (this: E2EWorld, count: number) {
    const npcs = this.page.locator('[data-testid="player-npc"]')
    assert.strictEqual(await npcs.count(), 3)
    for (let i = 0; i < 3; i++) {
      const tiles = npcs.nth(i).locator('[data-testid="tile"][data-face-up="false"]')
      assert.strictEqual(await tiles.count(), count, `NPC ${i} tile count mismatch`)
    }
  }
)

Then('each face-down tile shows the back image', async function (this: E2EWorld) {
  const tiles = this.page.locator(
    '[data-testid="player-npc"] [data-testid="tile"][data-face-up="false"]'
  )
  const count = await tiles.count()
  for (let i = 0; i < count; i++) {
    const src = await tiles.nth(i).getAttribute('src')
    assert.ok(src && src.includes('brickback'), `Tile ${i} does not show back image: ${src}`)
  }
})

Then('I see the wall on the board', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="wall"]').waitFor({ state: 'visible' })
})

Then('the wall shows {int} face-down tiles', async function (this: E2EWorld, count: number) {
  const tiles = this.page.locator('[data-testid="wall"] [data-testid="tile"][data-face-up="false"]')
  assert.strictEqual(await tiles.count(), count)
})
