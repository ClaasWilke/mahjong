import { Given, When, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { pickDiscardIndex } from '../../../src/game/npc'
import type { NpcDifficulty } from '../../../src/game/npc'
import type { Tile } from '../../../src/game/tile'

interface NpcDiscardWorld {
  npcHand: Tile[]
  discardedTile: Tile
  npcDifficulty?: NpcDifficulty
  knownDiscards?: Tile[]
  seatWind?: string
  prevailingWind?: string
  opponentDeclaredSets?: Tile[][][]
  tilesRemaining?: number
  isAhead?: boolean
}

function parseTile(name: string): Tile {
  const suitMatch = name.match(/^(bamboo|circles|characters)-([1-9])$/)
  if (suitMatch) {
    const suit = suitMatch[1] as 'bamboo' | 'circles' | 'characters'
    return { type: 'suit', suit, value: parseInt(suitMatch[2]) }
  }
  const windMatch = name.match(/^(East|South|West|North) Wind$/)
  if (windMatch)
    return { type: 'wind', wind: windMatch[1].toLowerCase() as 'east' | 'south' | 'west' | 'north' }
  const dragonMatch = name.match(/^(Green|Red|White) Dragon$/)
  if (dragonMatch)
    return { type: 'dragon', dragon: dragonMatch[1].toLowerCase() as 'green' | 'red' | 'white' }
  throw new Error(`Cannot parse tile: "${name}"`)
}

function tilesMatch(a: Tile, b: Tile): boolean {
  if (a.type !== b.type) return false
  if (a.type === 'suit' && b.type === 'suit') return a.suit === b.suit && a.value === b.value
  if (a.type === 'wind' && b.type === 'wind') return a.wind === b.wind
  if (a.type === 'dragon' && b.type === 'dragon') return a.dragon === b.dragon
  return false
}

Given('an NPC hand of {string}', function (this: NpcDiscardWorld, tileList: string) {
  this.npcHand = tileList.split(',').map((s) => parseTile(s.trim()))
})

Given(
  'these tiles have already been discarded: {string}',
  function (this: NpcDiscardWorld, tileList: string) {
    this.knownDiscards = tileList.split(',').map((s) => parseTile(s.trim()))
  }
)

Given('the NPC seat wind is {string}', function (this: NpcDiscardWorld, wind: string) {
  this.seatWind = wind.toLowerCase()
})

Given('the prevailing wind is {string}', function (this: NpcDiscardWorld, wind: string) {
  this.prevailingWind = wind.toLowerCase()
})

// Parses "tile1, tile2, tile3 | tile4, tile5, tile6" into one opponent's declared sets.
// Each "|"-separated group is one declared meld. Multiple Given steps accumulate opponents.
Given('an opponent has declared: {string}', function (this: NpcDiscardWorld, setsString: string) {
  const sets = setsString
    .split('|')
    .map((group) => group.split(',').map((s) => parseTile(s.trim())))
  this.opponentDeclaredSets = [...(this.opponentDeclaredSets ?? []), sets]
})

Given(
  'there are {int} tiles remaining on the wall',
  function (this: NpcDiscardWorld, count: number) {
    this.tilesRemaining = count
  }
)

When('the NPC picks a tile to discard', function (this: NpcDiscardWorld) {
  const idx = pickDiscardIndex(
    this.npcHand,
    this.npcDifficulty ?? 'offensive',
    this.knownDiscards ?? [],
    {
      seatWind: this.seatWind,
      prevailingWind: this.prevailingWind,
    },
    0,
    this.opponentDeclaredSets ?? [],
    this.tilesRemaining ?? 136,
    this.isAhead ?? false
  )
  this.discardedTile = this.npcHand[idx]
})

Then('the discarded tile is {string}', function (this: NpcDiscardWorld, name: string) {
  const expected = parseTile(name)
  assert.ok(
    tilesMatch(this.discardedTile, expected),
    `Expected to discard "${name}" but discarded ${JSON.stringify(this.discardedTile)}`
  )
})
