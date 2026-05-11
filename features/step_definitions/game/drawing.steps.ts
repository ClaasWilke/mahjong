import { Given, When, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { drawTile, remainingWallTiles } from '../../../src/game/match'
import type { Match } from '../../../src/game/match'
import type { Tile } from '../../../src/game/tile'

interface DrawingWorld {
  match: Match
  drawnTile: Tile | null
}

Given("one tile has been removed from the human player's hand", function (this: DrawingWorld) {
  const [eastHand, ...rest] = this.match.hands
  this.match = { ...this.match, hands: [eastHand.slice(1), ...rest] as Match['hands'] }
})

When('the human player draws from the wall', function (this: DrawingWorld) {
  const result = drawTile(this.match)
  this.match = result.match
  this.drawnTile = result.drawnTile
})

Then('the human player has {int} tiles in hand', function (this: DrawingWorld, count: number) {
  assert.strictEqual(this.match.hands[0].length, count)
})

Then("the drawn tile is in the human player's hand", function (this: DrawingWorld) {
  assert.ok(
    this.match.hands[0].includes(this.drawnTile!),
    'Drawn tile not found in human player hand'
  )
})

Then('the drawn tile is not in the wall', function (this: DrawingWorld) {
  assert.ok(
    !remainingWallTiles(this.match.wall).includes(this.drawnTile!),
    'Drawn tile still present in wall'
  )
})
