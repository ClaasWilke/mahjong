import { Given, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import type { Match } from '../../../src/game/match'
import type { Tile } from '../../../src/game/tile'

interface ClaimWinWorld {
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

Given(
  'the human player has a declared pung of {string}',
  function (this: ClaimWinWorld, tileCode: string) {
    const tile = parseTile(tileCode)
    const newDeclaredSets = [...this.match.declaredSets] as Match['declaredSets']
    newDeclaredSets[0] = [...this.match.declaredSets[0], { tiles: [tile, tile, tile] }]
    this.match = { ...this.match, declaredSets: newDeclaredSets }
  }
)

Then('the human player must discard a tile', function (this: ClaimWinWorld) {
  assert.strictEqual(this.match.humanMustDiscard, true)
})
