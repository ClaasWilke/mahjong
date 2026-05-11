import { Given, Then, When } from '@cucumber/cucumber'
import assert from 'node:assert'
import { createTileSet } from '../../../src/game/tile'
import type { Tile } from '../../../src/game/tile'
import { createWall, allWallTiles, rollDice, dealingPosition } from '../../../src/game/wall'
import type { Wall } from '../../../src/game/wall'

const SIDE_INDICES: Record<string, number> = { East: 0, South: 1, West: 2, North: 3 }

interface WallWorld {
  wall: Wall
  diceTotal: number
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

When('two dice are rolled', function (this: WallWorld) {
  this.diceTotal = rollDice()
})

Then(
  'the total is at least {int} and at most {int}',
  function (this: WallWorld, min: number, max: number) {
    assert.ok(
      this.diceTotal >= min && this.diceTotal <= max,
      `Dice total ${this.diceTotal} not in [${min}, ${max}]`
    )
  }
)

When('the dice total is {int}', function (this: WallWorld, total: number) {
  this.diceTotal = total
})

Then(
  'dealing starts at the {word} side, stack {int}',
  function (this: WallWorld, sideName: string, stack: number) {
    const pos = dealingPosition(this.diceTotal)
    assert.strictEqual(
      pos.sideIndex,
      SIDE_INDICES[sideName],
      `Expected side ${sideName} (${SIDE_INDICES[sideName]}), got ${pos.sideIndex}`
    )
    assert.strictEqual(pos.stackIndex, stack, `Expected stack ${stack}, got ${pos.stackIndex}`)
  }
)

Then('the dealing position points to a tile in the wall', function (this: WallWorld) {
  const pos = dealingPosition(this.diceTotal)
  const stack = this.wall.sides[pos.sideIndex][pos.stackIndex]
  assert.ok(stack !== undefined, `No stack at side ${pos.sideIndex}, stack ${pos.stackIndex}`)
  assert.ok(stack.bottom !== undefined && stack.top !== undefined, 'Stack is missing tiles')
})
