import { Given, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

Given(
  'the discard pile overflow layout is set up via the test hook',
  async function (this: E2EWorld) {
    await this.page.evaluate(() => {
      ;(
        window as Record<string, unknown> & { __devPrefillDiscardPileOverflow?: () => void }
      ).__devPrefillDiscardPileOverflow?.()
    })
    await this.page
      .locator('[data-testid="discard-pile"][data-player="east"] [data-testid="tile"]')
      .first()
      .waitFor({ state: 'visible' })
  }
)

Given('the game is set up for safe discards via the test hook', async function (this: E2EWorld) {
  await this.page.evaluate(() => {
    ;(
      window as Record<string, unknown> & { __devSetSafeDiscardGame?: () => void }
    ).__devSetSafeDiscardGame?.()
  })
  // Wait for the human's bamboo hand to be visible
  await this.page
    .locator('[data-testid="player-human"] [data-testid="tile-in-hand"]')
    .first()
    .waitFor({ state: 'visible' })
})

Then('I see discard pile areas for all 4 players', async function (this: E2EWorld) {
  const piles = this.page.locator('[data-testid="discard-pile"]')
  assert.strictEqual(await piles.count(), 4)
})

Then('all discard piles are empty', async function (this: E2EWorld) {
  const tiles = this.page.locator('[data-testid="discard-pile"] [data-testid="tile"]')
  assert.strictEqual(await tiles.count(), 0)
})

Then(
  /the human player's discard pile shows (\d+) tiles?/,
  async function (this: E2EWorld, countStr: string) {
    const pile = this.page.locator('[data-testid="discard-pile"][data-player="east"]')
    const tiles = pile.locator('[data-testid="tile"]')
    assert.strictEqual(await tiles.count(), parseInt(countStr, 10))
  }
)

Then(
  "the oldest tile in the human player's discard pile is below the newest tile",
  async function (this: E2EWorld) {
    const pile = this.page.locator('[data-testid="discard-pile"][data-player="east"]')
    const tiles = pile.locator('[data-testid="tile"]')
    const count = await tiles.count()
    const firstBox = await tiles.nth(0).boundingBox()
    const lastBox = await tiles.nth(count - 1).boundingBox()
    assert.ok(firstBox && lastBox, 'tiles should have bounding boxes')
    assert.ok(
      firstBox.y > lastBox.y,
      `oldest tile (y=${firstBox.y}) should be below newest tile (y=${lastBox.y})`
    )
  }
)

Then(
  "the oldest tile in the right-side NPC player's discard pile is to the right of the newest tile",
  async function (this: E2EWorld) {
    const pile = this.page.locator('[data-testid="discard-pile"][data-player="north"]')
    const tiles = pile.locator('[data-testid="tile"]')
    const count = await tiles.count()
    const firstBox = await tiles.nth(0).boundingBox()
    const lastBox = await tiles.nth(count - 1).boundingBox()
    assert.ok(firstBox && lastBox, 'tiles should have bounding boxes')
    assert.ok(
      firstBox.x > lastBox.x,
      `oldest tile (x=${firstBox.x}) should be to the right of newest tile (x=${lastBox.x})`
    )
  }
)

Given(
  'the NPC discard pile directions are set up via the test hook',
  async function (this: E2EWorld) {
    await this.page.evaluate(() => {
      ;(
        window as Record<string, unknown> & { __devPrefillNpcDiscardPiles?: () => void }
      ).__devPrefillNpcDiscardPiles?.()
    })
    await this.page
      .locator('[data-testid="discard-pile"][data-player="west"] [data-testid="tile"]')
      .first()
      .waitFor({ state: 'visible' })
  }
)

Then(
  "the oldest tile in the top NPC player's discard pile is to the right of the newest tile",
  async function (this: E2EWorld) {
    const pile = this.page.locator('[data-testid="discard-pile"][data-player="west"]')
    const tiles = pile.locator('[data-testid="tile"]')
    const count = await tiles.count()
    const firstBox = await tiles.nth(0).boundingBox()
    const lastBox = await tiles.nth(count - 1).boundingBox()
    assert.ok(firstBox && lastBox, 'tiles should have bounding boxes')
    assert.ok(
      firstBox.x > lastBox.x,
      `oldest tile (x=${firstBox.x}) should be to the right of newest tile (x=${lastBox.x})`
    )
  }
)

Then(
  "the oldest tile in the right-side NPC player's discard pile is below the newest tile",
  async function (this: E2EWorld) {
    const pile = this.page.locator('[data-testid="discard-pile"][data-player="north"]')
    const tiles = pile.locator('[data-testid="tile"]')
    const count = await tiles.count()
    const firstBox = await tiles.nth(0).boundingBox()
    const lastBox = await tiles.nth(count - 1).boundingBox()
    assert.ok(firstBox && lastBox, 'tiles should have bounding boxes')
    assert.ok(
      firstBox.y > lastBox.y,
      `oldest tile (y=${firstBox.y}) should be below newest tile (y=${lastBox.y})`
    )
  }
)
