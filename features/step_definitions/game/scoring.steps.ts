import { When, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { calculateScore } from '../../../src/game/scoring'
import type { ScoreBreakdown } from '../../../src/game/scoring'
import type { DeclaredSet } from '../../../src/game/match'
import type { Tile } from '../../../src/game/tile'

interface ScoringWorld {
  breakdown: ScoreBreakdown
}

function parseTile(name: string): Tile {
  const suitMatch = name.match(/^(bamboo|circles|characters)-([1-9])$/)
  if (suitMatch) {
    const suit = suitMatch[1] as 'bamboo' | 'circles' | 'characters'
    return { type: 'suit', suit, value: parseInt(suitMatch[2]) }
  }
  const windMatch = name.match(/^(East|South|West|North) Wind$/)
  if (windMatch)
    return {
      type: 'wind',
      wind: windMatch[1].toLowerCase() as Tile extends { wind: infer W } ? W : never,
    }
  const dragonMatch = name.match(/^(Green|Red|White) Dragon$/)
  if (dragonMatch)
    return { type: 'dragon', dragon: dragonMatch[1].toLowerCase() as 'green' | 'red' | 'white' }
  throw new Error(`Cannot parse tile: "${name}"`)
}

function makePung(name: string): DeclaredSet {
  const tile = parseTile(name)
  return { tiles: [tile, tile, tile] }
}

function makeKong(name: string, concealed: boolean): DeclaredSet {
  const tile = parseTile(name)
  return concealed
    ? { tiles: [tile, tile, tile, tile], concealed: true }
    : { tiles: [tile, tile, tile, tile] }
}

function makeChow(name: string): DeclaredSet {
  // "bamboo-3-4-5" → three consecutive suit tiles
  const parts = name.split('-')
  const suit = parts[0] as 'bamboo' | 'circles' | 'characters'
  const tiles: Tile[] = parts.slice(1).map((v) => ({ type: 'suit', suit, value: parseInt(v) }))
  return { tiles }
}

When('I calculate the score for a hand with no declared sets', function (this: ScoringWorld) {
  this.breakdown = calculateScore([])
})

When(
  'I calculate the score for a hand with a declared Pung of {string}',
  function (this: ScoringWorld, name: string) {
    this.breakdown = calculateScore([makePung(name)])
  }
)

When(
  'I calculate the score for a hand with a melded Kong of {string}',
  function (this: ScoringWorld, name: string) {
    this.breakdown = calculateScore([makeKong(name, false)])
  }
)

When(
  'I calculate the score for a hand with a concealed Kong of {string}',
  function (this: ScoringWorld, name: string) {
    this.breakdown = calculateScore([makeKong(name, true)])
  }
)

When(
  'I calculate the score for a hand with a declared Chow of {string}',
  function (this: ScoringWorld, name: string) {
    this.breakdown = calculateScore([makeChow(name)])
  }
)

When(
  'I calculate the score for a hand with a declared Pung of {string} and a declared Pung of {string}',
  function (this: ScoringWorld, name1: string, name2: string) {
    this.breakdown = calculateScore([makePung(name1), makePung(name2)])
  }
)

When(
  'I calculate the score for a hand with a concealed Pung of {string} in hand',
  function (this: ScoringWorld, name: string) {
    const tile = parseTile(name)
    // Full 14-tile winning hand: Pung(tile) + 3 filler Chows + Pair(East Wind)
    // Fillers use values/suits that don't overlap with any test tile
    const east: Tile = { type: 'wind', wind: 'east' }
    const hand: Tile[] = [
      tile,
      tile,
      tile,
      { type: 'suit', suit: 'bamboo', value: 1 },
      { type: 'suit', suit: 'bamboo', value: 2 },
      { type: 'suit', suit: 'bamboo', value: 3 },
      { type: 'suit', suit: 'circles', value: 4 },
      { type: 'suit', suit: 'circles', value: 5 },
      { type: 'suit', suit: 'circles', value: 6 },
      { type: 'suit', suit: 'characters', value: 7 },
      { type: 'suit', suit: 'characters', value: 8 },
      { type: 'suit', suit: 'characters', value: 9 },
      east,
      east,
    ]
    this.breakdown = calculateScore([], hand)
  }
)

When(
  'I calculate the score for a hand with a declared Pung of {string} and a concealed Pung of {string} in hand',
  function (this: ScoringWorld, name1: string, name2: string) {
    const tile2 = parseTile(name2)
    const east: Tile = { type: 'wind', wind: 'east' }
    // 11-tile in-hand portion (1 declared set): Pung(tile2) + 2 filler Chows + Pair(East Wind)
    const hand: Tile[] = [
      tile2,
      tile2,
      tile2,
      { type: 'suit', suit: 'circles', value: 4 },
      { type: 'suit', suit: 'circles', value: 5 },
      { type: 'suit', suit: 'circles', value: 6 },
      { type: 'suit', suit: 'characters', value: 7 },
      { type: 'suit', suit: 'characters', value: 8 },
      { type: 'suit', suit: 'characters', value: 9 },
      east,
      east,
    ]
    this.breakdown = calculateScore([makePung(name1)], hand)
  }
)

When(
  'I calculate the score for a winning hand of {string}',
  function (this: ScoringWorld, tileList: string) {
    const tiles = tileList.split(',').map((s) => parseTile(s.trim()))
    this.breakdown = calculateScore([], tiles)
  }
)

Then(
  'the breakdown does not contain a line labelled {string}',
  function (this: ScoringWorld, label: string) {
    const found = this.breakdown.lines.some((l) => l.label === label)
    assert.ok(!found, `Expected breakdown NOT to contain "${label}" but it did`)
  }
)

Then(/^the breakdown has (\d+) lines?$/, function (this: ScoringWorld, countStr: string) {
  assert.strictEqual(this.breakdown.lines.length, parseInt(countStr, 10))
})

Then('the breakdown contains {string}', function (this: ScoringWorld, text: string) {
  const m = text.match(/^(.+): (\d+) pts$/)
  assert.ok(m, `Invalid format: "${text}"`)
  const [, label, pointsStr] = m
  const expectedPoints = parseInt(pointsStr, 10)
  const found = this.breakdown.lines.some((l) => l.label === label && l.points === expectedPoints)
  assert.ok(
    found,
    `Breakdown does not contain "${text}". Got: ${JSON.stringify(this.breakdown.lines)}`
  )
})

Then('the total is {int}', function (this: ScoringWorld, expected: number) {
  assert.strictEqual(this.breakdown.total, expected)
})
