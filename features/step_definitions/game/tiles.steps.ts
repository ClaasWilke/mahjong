import { Given, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { createTileSet } from '../../../src/game/tile'
import type { Tile } from '../../../src/game/tile'

interface TileWorld {
  tiles: Tile[]
}

Given('a new tile set is created', function (this: TileWorld) {
  this.tiles = createTileSet()
})

Then('it contains exactly {int} tiles', function (this: TileWorld, count: number) {
  assert.strictEqual(this.tiles.length, count)
})

Then(
  'it contains 4 copies of each {word} tile from 1 to 9',
  function (this: TileWorld, suit: string) {
    for (let value = 1; value <= 9; value++) {
      const count = this.tiles.filter(
        (t) => t.type === 'suit' && t.suit === suit && t.value === value
      ).length
      assert.strictEqual(count, 4, `Expected 4 copies of ${suit} ${value}, got ${count}`)
    }
  }
)

Then('it contains 4 copies of each wind tile', function (this: TileWorld) {
  for (const wind of ['east', 'north', 'south', 'west'] as const) {
    const count = this.tiles.filter((t) => t.type === 'wind' && t.wind === wind).length
    assert.strictEqual(count, 4, `Expected 4 copies of ${wind} wind, got ${count}`)
  }
})

Then('it contains 4 copies of each dragon tile', function (this: TileWorld) {
  for (const dragon of ['green', 'red', 'white'] as const) {
    const count = this.tiles.filter((t) => t.type === 'dragon' && t.dragon === dragon).length
    assert.strictEqual(count, 4, `Expected 4 copies of ${dragon} dragon, got ${count}`)
  }
})
