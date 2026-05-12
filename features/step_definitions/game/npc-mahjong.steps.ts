import { Given, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import type { Match, WallState, WallStateStack } from '../../../src/game/match'
import type { Tile } from '../../../src/game/tile'

interface NpcMahjongWorld {
  match: Match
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

Given(
  'NPC {string} holds these 13 tiles: {string}',
  function (this: NpcMahjongWorld, name: string, notation: string) {
    const hand: Tile[] = notation.trim().split(/\s+/).map(parseTile)
    const idx = NPC_INDEX[name]
    const newHands = [...this.match.hands] as Match['hands']
    newHands[idx] = hand
    this.match = { ...this.match, hands: newHands }
  }
)

Given('the next wall tile is {string}', function (this: NpcMahjongWorld, code: string) {
  const tile = parseTile(code)
  const { nextDrawIndex, wall } = this.match
  const sideIdx = Math.floor(nextDrawIndex / 34)
  const stackIdx = Math.floor((nextDrawIndex % 34) / 2)
  const isTop = nextDrawIndex % 2 === 0

  const newWall: WallState = wall.map((side, s) =>
    s !== sideIdx
      ? side
      : side.map((st, i): WallStateStack => {
          if (i !== stackIdx) return st
          return isTop ? { top: tile, bottom: st.bottom } : { top: st.top, bottom: tile }
        })
  ) as WallState

  this.match = { ...this.match, wall: newWall }
})

Then('player {int} is the winner', function (this: NpcMahjongWorld, playerIndex: number) {
  assert.strictEqual(this.match.winner, playerIndex)
})
