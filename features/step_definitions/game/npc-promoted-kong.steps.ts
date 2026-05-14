import { Given } from '@cucumber/cucumber'
import type { Match, DeclaredSet } from '../../../src/game/match'
import type { Tile } from '../../../src/game/tile'

interface NpcPromotedKongWorld {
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
  'NPC {string} has a declared Pung of {string}',
  function (this: NpcPromotedKongWorld, name: string, tileCode: string) {
    const idx = NPC_INDEX[name]
    const tile = parseTile(tileCode)
    const pung: DeclaredSet = { tiles: [tile, tile, tile] }
    const newDeclaredSets = [...this.match.declaredSets] as Match['declaredSets']
    newDeclaredSets[idx] = [...this.match.declaredSets[idx], pung]
    this.match = { ...this.match, declaredSets: newDeclaredSets }
  }
)

Given(
  'NPC {string} has a declared Chow of {string}',
  function (this: NpcPromotedKongWorld, name: string, notation: string) {
    const idx = NPC_INDEX[name]
    const tiles: Tile[] = notation.trim().split(/\s+/).map(parseTile)
    const chow: DeclaredSet = { tiles }
    const newDeclaredSets = [...this.match.declaredSets] as Match['declaredSets']
    newDeclaredSets[idx] = [...this.match.declaredSets[idx], chow]
    this.match = { ...this.match, declaredSets: newDeclaredSets }
  }
)

Given(
  'NPC {string} holds these tiles: {string}',
  function (this: NpcPromotedKongWorld, name: string, notation: string) {
    const idx = NPC_INDEX[name]
    const hand: Tile[] = notation.trim().split(/\s+/).map(parseTile)
    const newHands = [...this.match.hands] as Match['hands']
    newHands[idx] = hand
    this.match = { ...this.match, hands: newHands }
  }
)
