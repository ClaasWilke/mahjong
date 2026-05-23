import { Given, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { calculateShanten } from '../../../src/game/shanten'
import type { Tile } from '../../../src/game/tile'

interface ShantenWorld {
  shantenTiles: Tile[]
  shantenDeclaredMelds: number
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
      wind: windMatch[1].toLowerCase() as 'east' | 'south' | 'west' | 'north',
    }
  const dragonMatch = name.match(/^(Green|Red|White) Dragon$/)
  if (dragonMatch)
    return {
      type: 'dragon',
      dragon: dragonMatch[1].toLowerCase() as 'green' | 'red' | 'white',
    }
  throw new Error(`Cannot parse tile: "${name}"`)
}

Given(
  'a tile hand of {string} with {int} declared melds',
  function (this: ShantenWorld, tileList: string, declaredMelds: number) {
    this.shantenTiles = tileList.split(',').map((s) => parseTile(s.trim()))
    this.shantenDeclaredMelds = declaredMelds
  }
)

Then('the shanten number is {int}', function (this: ShantenWorld, expected: number) {
  const actual = calculateShanten(this.shantenTiles, this.shantenDeclaredMelds)
  assert.strictEqual(actual, expected, `Expected shanten ${expected} but got ${actual}`)
})
