import { Given, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import type { Match, WallState } from '../../../src/game/match'
import type { Tile } from '../../../src/game/tile'

interface KongReplacementWorld {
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

function tileMatches(a: Tile, b: Tile): boolean {
  if (a.type !== b.type) return false
  if (a.type === 'suit' && b.type === 'suit') return a.suit === b.suit && a.value === b.value
  if (a.type === 'wind' && b.type === 'wind') return a.wind === b.wind
  if (a.type === 'dragon' && b.type === 'dragon') return a.dragon === b.dragon
  return false
}

Given(
  'the upper tile at the wall end is {string}',
  function (this: KongReplacementWorld, code: string) {
    const tile = parseTile(code)
    const repIdx = this.match.nextReplacementIndex
    const sideIdx = Math.floor(repIdx / 34)
    const stackIdx = Math.floor((repIdx % 34) / 2)
    const newWall: WallState = this.match.wall.map((side, s) =>
      s !== sideIdx
        ? side
        : side.map((st, i) => (i !== stackIdx ? st : { top: tile, bottom: st.bottom }))
    ) as WallState
    this.match = { ...this.match, wall: newWall }
  }
)

Given(
  'the lower tile at the wall end is {string}',
  function (this: KongReplacementWorld, code: string) {
    const tile = parseTile(code)
    const repIdx = this.match.nextReplacementIndex
    const sideIdx = Math.floor(repIdx / 34)
    const stackIdx = Math.floor((repIdx % 34) / 2)
    const newWall: WallState = this.match.wall.map((side, s) =>
      s !== sideIdx
        ? side
        : side.map((st, i) => (i !== stackIdx ? st : { top: st.top, bottom: tile }))
    ) as WallState
    this.match = { ...this.match, wall: newWall }
  }
)

Then(
  "the human player's hand contains {string}",
  function (this: KongReplacementWorld, code: string) {
    const tile = parseTile(code)
    assert.ok(
      this.match.hands[0].some((t) => tileMatches(t, tile)),
      `Expected hand to contain "${code}" but it did not. Hand: ${JSON.stringify(this.match.hands[0])}`
    )
  }
)

Then(
  "the human player's hand does not contain {string}",
  function (this: KongReplacementWorld, code: string) {
    const tile = parseTile(code)
    assert.ok(
      !this.match.hands[0].some((t) => tileMatches(t, tile)),
      `Expected hand NOT to contain "${code}" but it did. Hand: ${JSON.stringify(this.match.hands[0])}`
    )
  }
)
