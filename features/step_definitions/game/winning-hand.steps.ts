import { Given, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { isWinningHand } from '../../../src/game/winning-hand'
import type { Tile } from '../../../src/game/tile'

interface WinningHandWorld {
  hand: Tile[]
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

Given('a hand: {string}', function (this: WinningHandWorld, notation: string) {
  this.hand = notation.trim().split(/\s+/).map(parseTile)
})

Then('the hand is a winning hand', function (this: WinningHandWorld) {
  assert.ok(
    isWinningHand(this.hand),
    `Expected a winning hand but got: ${JSON.stringify(this.hand)}`
  )
})

Then('the hand is not a winning hand', function (this: WinningHandWorld) {
  assert.ok(
    !isWinningHand(this.hand),
    `Expected a non-winning hand but got: ${JSON.stringify(this.hand)}`
  )
})
