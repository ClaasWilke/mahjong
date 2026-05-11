import { Given, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { createTileSet } from '../../../src/game/tile'
import type { Tile } from '../../../src/game/tile'
import { createWall, allWallTiles } from '../../../src/game/wall'
import type { Wall } from '../../../src/game/wall'

interface WallWorld {
  wall: Wall
}

function tileKey(t: Tile): string {
  if (t.type === 'suit') return `suit:${t.suit}:${t.value}`
  if (t.type === 'wind') return `wind:${t.wind}`
  return `dragon:${t.dragon}`
}

Given('a standard tile set is shuffled into a wall', function (this: WallWorld) {
  this.wall = createWall(createTileSet())
})

Then('the wall contains exactly {int} tiles', function (this: WallWorld, count: number) {
  assert.strictEqual(allWallTiles(this.wall).length, count)
})

Then('the wall contains the same tiles as the standard tile set', function (this: WallWorld) {
  const wallKeys = allWallTiles(this.wall).map(tileKey).sort()
  const setKeys = createTileSet().map(tileKey).sort()
  assert.deepStrictEqual(wallKeys, setKeys)
})

Then('the wall has {int} sides', function (this: WallWorld, count: number) {
  assert.strictEqual(this.wall.sides.length, count)
})

Then('each side has {int} stacks', function (this: WallWorld, count: number) {
  for (const side of this.wall.sides) {
    assert.strictEqual(side.length, count)
  }
})

Then('each stack contains {int} tiles', function (this: WallWorld, count: number) {
  for (const side of this.wall.sides) {
    for (const stack of side) {
      const tilesInStack = [stack.bottom, stack.top].filter(Boolean).length
      assert.strictEqual(tilesInStack, count)
    }
  }
})
