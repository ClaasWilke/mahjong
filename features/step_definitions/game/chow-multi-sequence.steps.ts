import { When, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { findChowSequences, claimChow } from '../../../src/game/match'
import type { Match } from '../../../src/game/match'
import type { Tile } from '../../../src/game/tile'

interface ChowMultiWorld {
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

function tilesMatch(a: Tile, b: Tile): boolean {
  if (a.type !== b.type) return false
  if (a.type === 'suit' && b.type === 'suit') return a.suit === b.suit && a.value === b.value
  if (a.type === 'wind' && b.type === 'wind') return a.wind === b.wind
  if (a.type === 'dragon' && b.type === 'dragon') return a.dragon === b.dragon
  return false
}

Then(
  'the human player has {int} available Chow sequences',
  function (this: ChowMultiWorld, count: number) {
    assert.strictEqual(findChowSequences(this.match).length, count)
  }
)

When('the human player claims Chow sequence {int}', function (this: ChowMultiWorld, index: number) {
  this.match = claimChow(this.match, index)
})

Then(
  "the human player's first declared set contains tiles {string}",
  function (this: ChowMultiWorld, notation: string) {
    const expected = notation.trim().split(/\s+/).map(parseTile)
    const firstSet = this.match.declaredSets[0][0]
    assert.ok(firstSet, 'Expected at least one declared set')
    assert.strictEqual(firstSet.tiles.length, expected.length)
    for (let i = 0; i < expected.length; i++) {
      assert.ok(
        tilesMatch(firstSet.tiles[i], expected[i]),
        `Tile ${i}: expected ${JSON.stringify(expected[i])}, got ${JSON.stringify(firstSet.tiles[i])}`
      )
    }
  }
)
