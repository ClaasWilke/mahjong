import { When, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import {
  canDeclareConcealedKong,
  declareConcealedKong,
  remainingWallTiles,
} from '../../../src/game/match'
import type { Match } from '../../../src/game/match'

interface ConcealedKongWorld {
  match: Match
  wallTilesBeforeClaim: number
}

Then('the human player can declare a Concealed Kong', function (this: ConcealedKongWorld) {
  assert.ok(canDeclareConcealedKong(this.match), 'Expected canDeclareConcealedKong to be true')
})

Then('the human player cannot declare a Concealed Kong', function (this: ConcealedKongWorld) {
  assert.ok(!canDeclareConcealedKong(this.match), 'Expected canDeclareConcealedKong to be false')
})

When('the human player declares a Concealed Kong', function (this: ConcealedKongWorld) {
  this.wallTilesBeforeClaim = remainingWallTiles(this.match.wall).length
  this.match = declareConcealedKong(this.match)
})

Then('the declared set is marked as concealed', function (this: ConcealedKongWorld) {
  const sets = this.match.declaredSets[0]
  assert.ok(sets.length > 0, 'No declared sets found')
  assert.ok(sets[sets.length - 1].concealed === true, 'Last declared set is not marked concealed')
})
