import { Given, When, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { npcCanClaimKong, npcClaimKong, remainingWallTiles } from '../../../src/game/match'
import type { Match } from '../../../src/game/match'
import type { Tile } from '../../../src/game/tile'

interface NpcKongWorld {
  match: Match
  wallTilesBeforeNpcKongClaim: number
}

const NPC_INDEX: Record<string, number> = { South: 1, West: 2, North: 3 }

function parseTile(code: string): Tile {
  if (/^b[1-9]$/.test(code)) return { type: 'suit', suit: 'bamboo', value: parseInt(code[1]) }
  if (/^c[1-9]$/.test(code)) return { type: 'suit', suit: 'circles', value: parseInt(code[1]) }
  if (/^m[1-9]$/.test(code)) return { type: 'suit', suit: 'characters', value: parseInt(code[1]) }
  if (code === 'we') return { type: 'wind', wind: 'east' }
  if (code === 'ws') return { type: 'wind', wind: 'south' }
  if (code === 'ww') return { type: 'wind', wind: 'west' }
  if (code === 'wn') return { type: 'wind', wind: 'north' }
  if (code === 'dg') return { type: 'dragon', dragon: 'green' }
  if (code === 'dr') return { type: 'dragon', dragon: 'red' }
  if (code === 'dw') return { type: 'dragon', dragon: 'white' }
  throw new Error(`Unknown tile code: "${code}"`)
}

Given('the human player has discarded {string}', function (this: NpcKongWorld, code: string) {
  const tile = parseTile(code)
  const newDiscardPiles = [...this.match.discardPiles] as Match['discardPiles']
  newDiscardPiles[0] = [...this.match.discardPiles[0], tile]
  this.match = {
    ...this.match,
    discardPiles: newDiscardPiles,
    lastDiscardPlayerIndex: 0,
  }
})

Given(
  'NPC {string} has just discarded {string}',
  function (this: NpcKongWorld, name: string, code: string) {
    const idx = NPC_INDEX[name]
    const tile = parseTile(code)
    const newDiscardPiles = [...this.match.discardPiles] as Match['discardPiles']
    newDiscardPiles[idx] = [...this.match.discardPiles[idx], tile]
    this.match = {
      ...this.match,
      discardPiles: newDiscardPiles,
      lastDiscardPlayerIndex: idx,
    }
  }
)

Then('NPC {string} can claim a Kong on the discard', function (this: NpcKongWorld, name: string) {
  assert.ok(npcCanClaimKong(this.match, NPC_INDEX[name]), 'Expected npcCanClaimKong to be true')
})

Then(
  'NPC {string} cannot claim a Kong on the discard',
  function (this: NpcKongWorld, name: string) {
    assert.ok(!npcCanClaimKong(this.match, NPC_INDEX[name]), 'Expected npcCanClaimKong to be false')
  }
)

When('NPC {string} claims a Kong on the discard', function (this: NpcKongWorld, name: string) {
  this.wallTilesBeforeNpcKongClaim = remainingWallTiles(this.match.wall).length
  this.match = npcClaimKong(this.match, NPC_INDEX[name])
})

Then(
  'NPC {string} has {int} declared set of {int} tiles',
  function (this: NpcKongWorld, name: string, sets: number, tilesPerSet: number) {
    const declared = this.match.declaredSets[NPC_INDEX[name]]
    assert.strictEqual(declared.length, sets)
    for (const set of declared) {
      assert.strictEqual(set.tiles.length, tilesPerSet)
    }
  }
)

Then(
  "the human player's discard pile contains {int} tiles",
  function (this: NpcKongWorld, count: number) {
    assert.strictEqual(this.match.discardPiles[0].length, count)
  }
)

Then(
  'the wall has {int} fewer tile than before the NPC Kong claim',
  function (this: NpcKongWorld, count: number) {
    const current = remainingWallTiles(this.match.wall).length
    assert.strictEqual(this.wallTilesBeforeNpcKongClaim - current, count)
  }
)
