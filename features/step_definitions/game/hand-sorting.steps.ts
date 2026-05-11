import { Given, When, Then, DataTable } from '@cucumber/cucumber'
import assert from 'node:assert'
import { sortHand } from '../../../src/game/hand'
import { startMatch } from '../../../src/game/match'
import type { Match } from '../../../src/game/match'
import type { Tile, Suit, Wind, Dragon } from '../../../src/game/tile'

interface SortingWorld {
  hand: Tile[]
  sorted: Tile[]
  match: Match
}

function parseTile(name: string): Tile {
  const [first, second] = name.trim().split(' ')
  if (second === 'wind') return { type: 'wind', wind: first as Wind }
  if (second === 'dragon') return { type: 'dragon', dragon: first as Dragon }
  return { type: 'suit', suit: first as Suit, value: parseInt(second) }
}

Given('a hand of tiles:', function (this: SortingWorld, dataTable: DataTable) {
  this.hand = dataTable.hashes().map((row) => parseTile(row['tile']))
})

When('the hand is sorted', function (this: SortingWorld) {
  this.sorted = sortHand(this.hand)
})

Then('the tiles appear in this order:', function (this: SortingWorld, dataTable: DataTable) {
  const expected = dataTable.hashes().map((row) => parseTile(row['tile']))
  assert.deepStrictEqual(this.sorted, expected)
})

Then("the dealer East's hand tiles are in ascending sort order", function (this: SortingWorld) {
  const hand = this.match.hands[0]
  assert.deepStrictEqual(hand, sortHand(hand))
})
