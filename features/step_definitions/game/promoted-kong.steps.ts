import { When, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import {
  canDeclarePromotedKong,
  declarePromotedKong,
  remainingWallTiles,
} from '../../../src/game/match'
import type { Match } from '../../../src/game/match'

interface PromotedKongWorld {
  match: Match
  wallTilesBeforeClaim: number
}

Then('the human player can declare a Promoted Kong', function (this: PromotedKongWorld) {
  assert.ok(canDeclarePromotedKong(this.match), 'Expected canDeclarePromotedKong to be true')
})

Then('the human player cannot declare a Promoted Kong', function (this: PromotedKongWorld) {
  assert.ok(!canDeclarePromotedKong(this.match), 'Expected canDeclarePromotedKong to be false')
})

When('the human player declares a Promoted Kong', function (this: PromotedKongWorld) {
  this.wallTilesBeforeClaim = remainingWallTiles(this.match.wall).length
  this.match = declarePromotedKong(this.match)
})

Then('the declared Kong is not marked as concealed', function (this: PromotedKongWorld) {
  const sets = this.match.declaredSets[0]
  const kong = sets.find((s) => s.tiles.length === 4)
  assert.ok(kong, 'No 4-tile declared set found')
  assert.ok(!kong.concealed, 'Expected the Kong to not be marked concealed')
})
