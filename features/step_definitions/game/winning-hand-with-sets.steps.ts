import { Given, When, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { canWinWithHand } from '../../../src/game/winning-hand'
import type { Tile } from '../../../src/game/tile'

interface WinWithSetsWorld {
  declaredCount: number
  remainingHand: Tile[]
  claimTile: Tile
  result: boolean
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

Given('the player has {int} declared sets', function (this: WinWithSetsWorld, count: number) {
  this.declaredCount = count
})

Given('the remaining hand is {string}', function (this: WinWithSetsWorld, tileList: string) {
  this.remainingHand = tileList.split(',').map((s) => parseTile(s.trim()))
})

When(
  'the player considers claiming {string} for Mahjong',
  function (this: WinWithSetsWorld, name: string) {
    this.claimTile = parseTile(name)
    this.result = canWinWithHand([...this.remainingHand, this.claimTile], this.declaredCount)
  }
)

Then('the claim completes a winning hand', function (this: WinWithSetsWorld) {
  assert.ok(this.result, 'Expected the claim to complete a winning hand but it did not')
})

Then('the claim does not complete a winning hand', function (this: WinWithSetsWorld) {
  assert.ok(!this.result, 'Expected the claim NOT to complete a winning hand but it did')
})
