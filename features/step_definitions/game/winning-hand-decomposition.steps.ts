import { Given, When, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { decomposeWinningHand } from '../../../src/game/winning-hand'
import type { Tile } from '../../../src/game/tile'

interface DecomposeWorld {
  hand: Tile[]
  result: { melds: Tile[][]; pair: Tile[] } | null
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

Given('a winning hand of {string}', function (this: DecomposeWorld, tileList: string) {
  this.hand = tileList.split(',').map((s) => parseTile(s.trim()))
})

When('I decompose the winning hand', function (this: DecomposeWorld) {
  this.result = decomposeWinningHand(this.hand)
})

Then('the decomposition has {int} melds and 1 pair', function (this: DecomposeWorld, n: number) {
  assert.ok(this.result !== null, 'Expected a valid decomposition but got null')
  assert.strictEqual(
    this.result.melds.length,
    n,
    `Expected ${n} melds but got ${this.result.melds.length}`
  )
  assert.strictEqual(this.result.pair.length, 2, 'Expected pair to have 2 tiles')
})

Then('the pair tile is {string}', function (this: DecomposeWorld, name: string) {
  assert.ok(this.result !== null, 'Expected a valid decomposition but got null')
  const expected = parseTile(name)
  assert.ok(
    this.result.pair.every((t) => tilesMatch(t, expected)),
    `Expected pair of "${name}" but got ${JSON.stringify(this.result.pair)}`
  )
})
