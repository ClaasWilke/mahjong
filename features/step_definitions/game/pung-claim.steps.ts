import { Given, When, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { canClaimPung, claimPung, skipClaim } from '../../../src/game/match'
import type { Match } from '../../../src/game/match'
import type { Tile } from '../../../src/game/tile'

interface PungWorld {
  match: Match
}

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

const npcIndex: Record<string, number> = { South: 1, West: 2, North: 3 }

Given(
  'NPC {string} has discarded {string}',
  function (this: PungWorld, npcName: string, tileCode: string) {
    const idx = npcIndex[npcName]
    if (idx === undefined) throw new Error(`Unknown NPC: "${npcName}"`)
    const tile = parseTile(tileCode)
    const newDiscardPiles = [...this.match.discardPiles] as Match['discardPiles']
    newDiscardPiles[idx] = [...this.match.discardPiles[idx], tile]
    this.match = {
      ...this.match,
      discardPiles: newDiscardPiles,
      pendingClaim: {
        npcPlayerIndex: idx,
        tile,
        remainingNpcTurns: [1, 2, 3].filter((n) => n > idx),
      },
    }
  }
)

Then('the human player can claim a Pung', function (this: PungWorld) {
  assert.ok(canClaimPung(this.match), 'Expected canClaimPung to be true')
})

Then('the human player cannot claim a Pung', function (this: PungWorld) {
  assert.ok(!canClaimPung(this.match), 'Expected canClaimPung to be false')
})

When('the human player claims the Pung', function (this: PungWorld) {
  this.match = claimPung(this.match)
})

When('the human player skips the claim', function (this: PungWorld) {
  this.match = skipClaim(this.match)
})

Then(
  'the human player has {int} declared set of {int} tiles',
  function (this: PungWorld, sets: number, tilesPerSet: number) {
    const declared = this.match.declaredSets[0]
    assert.strictEqual(declared.length, sets)
    for (const set of declared) {
      assert.strictEqual(set.tiles.length, tilesPerSet)
    }
  }
)
