import { Given, When, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { canDeclareWin, declareMahjong } from '../../../src/game/match'
import type { Match } from '../../../src/game/match'
import type { Tile } from '../../../src/game/tile'

interface MahjongWorld {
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

Given("the human player's hand is {string}", function (this: MahjongWorld, notation: string) {
  const hand: Tile[] = notation.trim().split(/\s+/).map(parseTile)
  this.match = {
    ...this.match,
    hands: [hand, this.match.hands[1], this.match.hands[2], this.match.hands[3]],
  }
})

Then('the human player can declare Mahjong', function (this: MahjongWorld) {
  assert.ok(canDeclareWin(this.match), 'Expected canDeclareWin to be true')
})

Then('the human player cannot declare Mahjong', function (this: MahjongWorld) {
  assert.ok(!canDeclareWin(this.match), 'Expected canDeclareWin to be false')
})

When('the human player declares Mahjong', function (this: MahjongWorld) {
  this.match = declareMahjong(this.match)
})
