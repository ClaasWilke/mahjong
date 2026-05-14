import { Given, When, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { canClaimMahjong, claimMahjong } from '../../../src/game/match'
import type { Match, DeclaredSet } from '../../../src/game/match'
import type { Tile } from '../../../src/game/tile'

interface MahjongOnDiscardWorld {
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
  'the human player has a declared Pung of {string}',
  function (this: MahjongOnDiscardWorld, tileCode: string) {
    const tile = parseTile(tileCode)
    const pung: DeclaredSet = { tiles: [tile, tile, tile] }
    const newDeclaredSets = [...this.match.declaredSets] as Match['declaredSets']
    newDeclaredSets[0] = [...this.match.declaredSets[0], pung]
    this.match = { ...this.match, declaredSets: newDeclaredSets }
  }
)

Given(
  'the human player has a declared Chow of {string}',
  function (this: MahjongOnDiscardWorld, notation: string) {
    const tiles = notation.trim().split(/\s+/).map(parseTile)
    const chow: DeclaredSet = { tiles }
    const newDeclaredSets = [...this.match.declaredSets] as Match['declaredSets']
    newDeclaredSets[0] = [...this.match.declaredSets[0], chow]
    this.match = { ...this.match, declaredSets: newDeclaredSets }
  }
)

Given(
  'the human player has a declared concealed Kong of {string}',
  function (this: MahjongOnDiscardWorld, tileCode: string) {
    const tile = parseTile(tileCode)
    const kong: DeclaredSet = { tiles: [tile, tile, tile, tile], concealed: true }
    const newDeclaredSets = [...this.match.declaredSets] as Match['declaredSets']
    newDeclaredSets[0] = [...this.match.declaredSets[0], kong]
    this.match = { ...this.match, declaredSets: newDeclaredSets }
  }
)

Then('the human player can claim Mahjong on the discard', function (this: MahjongOnDiscardWorld) {
  assert.ok(canClaimMahjong(this.match), 'Expected canClaimMahjong to be true')
})

Then(
  'the human player cannot claim Mahjong on the discard',
  function (this: MahjongOnDiscardWorld) {
    assert.ok(!canClaimMahjong(this.match), 'Expected canClaimMahjong to be false')
  }
)

When('the human player claims Mahjong on the discard', function (this: MahjongOnDiscardWorld) {
  this.match = claimMahjong(this.match)
})

Then('the match winner is the human player', function (this: MahjongOnDiscardWorld) {
  assert.strictEqual(this.match.winner, 0, 'Expected winner to be player 0 (human)')
})
