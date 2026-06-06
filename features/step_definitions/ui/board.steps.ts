import { Given, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

Given('I open the game', { timeout: 15000 }, async function (this: E2EWorld) {
  await this.page.waitForLoadState('networkidle')
  await this.page.waitForSelector('[data-testid="game-board"][data-dealing="false"]', {
    timeout: 12000,
  })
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

Then('the wall has {int} sides', async function (this: E2EWorld, count: number) {
  const sides = this.page.locator('[data-testid="wall-side"]')
  assert.strictEqual(await sides.count(), count)
})

Then('each side has {int} stack positions', async function (this: E2EWorld, count: number) {
  const sides = this.page.locator('[data-testid="wall-side"]')
  const sideCount = await sides.count()
  for (let i = 0; i < sideCount; i++) {
    const stacks = sides.nth(i).locator('[data-testid="wall-stack"]')
    assert.strictEqual(await stacks.count(), count, `Wall side ${i} has wrong stack count`)
  }
})

Then('the game is dealing', async function (this: E2EWorld) {
  await this.page.waitForSelector('[data-testid="game-board"][data-dealing="true"]', {
    timeout: 5000,
  })
})

Then('the wall has empty stack positions where tiles were dealt', async function (this: E2EWorld) {
  const emptyStacks = await this.page
    .locator('[data-testid="wall-stack"]:not(:has([data-testid="tile"]))')
    .count()
  assert.ok(emptyStacks > 0, `Expected empty wall stacks but found ${emptyStacks}`)
})
