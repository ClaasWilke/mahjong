import { Given, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { remainingWallTiles } from '../../../src/game/match'
import type { Match } from '../../../src/game/match'

interface NpcConcealedKongWorld {
  match: Match
  notedWallCount: number
}

Then(
  'NPC {string} has {int} declared sets',
  function (this: NpcConcealedKongWorld, name: string, count: number) {
    const NPC_INDEX: Record<string, number> = { South: 1, West: 2, North: 3 }
    assert.strictEqual(this.match.declaredSets[NPC_INDEX[name]].length, count)
  }
)

Given('I note the current tile count in the wall', function (this: NpcConcealedKongWorld) {
  this.notedWallCount = remainingWallTiles(this.match.wall).length
})

Then(
  'the wall has {int} fewer tiles than noted',
  function (this: NpcConcealedKongWorld, count: number) {
    const current = remainingWallTiles(this.match.wall).length
    assert.strictEqual(this.notedWallCount - current, count)
  }
)
