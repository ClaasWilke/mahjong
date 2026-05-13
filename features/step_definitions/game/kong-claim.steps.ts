import { When, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { canClaimKong, claimKong, remainingWallTiles } from '../../../src/game/match'
import type { Match } from '../../../src/game/match'

interface KongWorld {
  match: Match
  wallTilesBeforeClaim: number
}

Then('the human player can claim a Kong', function (this: KongWorld) {
  assert.ok(canClaimKong(this.match), 'Expected canClaimKong to be true')
})

Then('the human player cannot claim a Kong', function (this: KongWorld) {
  assert.ok(!canClaimKong(this.match), 'Expected canClaimKong to be false')
})

When('the human player claims the Kong', function (this: KongWorld) {
  this.wallTilesBeforeClaim = remainingWallTiles(this.match.wall).length
  this.match = claimKong(this.match)
})

Then(
  'the wall has {int} fewer tile than before the Kong claim',
  function (this: KongWorld, count: number) {
    const current = remainingWallTiles(this.match.wall).length
    assert.strictEqual(this.wallTilesBeforeClaim - current, count)
  }
)
