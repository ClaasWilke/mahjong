import { When, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { discardTile } from '../../../src/game/match'
import type { Match } from '../../../src/game/match'
import type { Tile } from '../../../src/game/tile'

interface DiscardingWorld {
  match: Match
  discardedTile: Tile | null
}

When(
  'the human player discards the tile at position {int}',
  function (this: DiscardingWorld, index: number) {
    this.discardedTile = this.match.hands[0][index]
    this.match = discardTile(this.match, index)
  }
)

Then("that tile is not in the human player's hand", function (this: DiscardingWorld) {
  assert.ok(
    !this.match.hands[0].includes(this.discardedTile!),
    'Discarded tile still present in hand'
  )
})

Then(
  "the human player's discard pile contains {int} tile",
  function (this: DiscardingWorld, count: number) {
    assert.strictEqual(this.match.discardPiles[0].length, count)
  }
)
