import { When, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { canClaimChow, claimChow } from '../../../src/game/match'
import type { Match } from '../../../src/game/match'

interface ChowWorld {
  match: Match
}

Then('the human player can claim a Chow', function (this: ChowWorld) {
  assert.ok(canClaimChow(this.match), 'Expected canClaimChow to be true')
})

Then('the human player cannot claim a Chow', function (this: ChowWorld) {
  assert.ok(!canClaimChow(this.match), 'Expected canClaimChow to be false')
})

When('the human player claims the Chow', function (this: ChowWorld) {
  this.match = claimChow(this.match)
})
