import { Given, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { startMatch, remainingWallTiles } from '../../../src/game/match'
import type { Match } from '../../../src/game/match'

interface DealingWorld {
  match: Match
}

Given('a match is started', function (this: DealingWorld) {
  this.match = startMatch()
})

Then(
  'players South, West, and North each have {int} tiles in hand',
  function (this: DealingWorld, count: number) {
    for (const playerIndex of [1, 2, 3]) {
      assert.strictEqual(
        this.match.hands[playerIndex].length,
        count,
        `Player ${playerIndex} has ${this.match.hands[playerIndex].length} tiles, expected ${count}`
      )
    }
  }
)

Then('the dealer East has {int} tiles in hand', function (this: DealingWorld, count: number) {
  assert.strictEqual(this.match.hands[0].length, count)
})

Then(
  'the {int} hands together contain {int} tiles',
  function (this: DealingWorld, _handCount: number, tileCount: number) {
    const total = this.match.hands.reduce((sum, hand) => sum + hand.length, 0)
    assert.strictEqual(total, tileCount)
  }
)

Then('no tile appears in more than one hand', function (this: DealingWorld) {
  const allTiles = this.match.hands.flat()
  const uniqueTiles = new Set(allTiles)
  assert.strictEqual(uniqueTiles.size, allTiles.length, 'Some tiles appear in multiple hands')
})

Then('{int} tiles remain in the wall', function (this: DealingWorld, count: number) {
  assert.strictEqual(remainingWallTiles(this.match.wall).length, count)
})
