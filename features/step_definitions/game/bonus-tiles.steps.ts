import { Given, When, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { createTileSet, isBonusTile } from '../../../src/game/tile'
import type { Tile, BonusTile } from '../../../src/game/tile'
import { startMatch, npcTurn } from '../../../src/game/match'
import type { Match, WallState } from '../../../src/game/match'

interface BonusWorld {
  tiles: (Tile | BonusTile)[]
  match: Match
}

const BONUS_TILE_MAP: Record<string, BonusTile> = {
  Plum: { type: 'flower', flower: 'plum', number: 1 },
  Orchid: { type: 'flower', flower: 'orchid', number: 2 },
  Chrysanthemum: { type: 'flower', flower: 'chrysanthemum', number: 3 },
  Bamboo: { type: 'flower', flower: 'bamboo', number: 4 },
  Spring: { type: 'season', season: 'spring', number: 1 },
  Summer: { type: 'season', season: 'summer', number: 2 },
  Autumn: { type: 'season', season: 'autumn', number: 3 },
  Winter: { type: 'season', season: 'winter', number: 4 },
}

function bonusTileFromName(name: string): BonusTile {
  const tile = BONUS_TILE_MAP[name]
  if (!tile) throw new Error(`Unknown bonus tile name: "${name}"`)
  return tile
}

function bonusTileMatchesName(tile: BonusTile, name: string): boolean {
  const expected = bonusTileFromName(name)
  return JSON.stringify(tile) === JSON.stringify(expected)
}

function patchWallAt(wall: WallState, idx: number, tile: Tile | BonusTile): WallState {
  const tps = wall[0].length * 2
  const sideIdx = Math.floor(idx / tps)
  const stackIdx = Math.floor((idx % tps) / 2)
  const isTop = idx % 2 === 0
  return wall.map((side, si) =>
    si !== sideIdx
      ? side
      : side.map((st, ki) => {
          if (ki !== stackIdx) return st
          return isTop ? { top: tile, bottom: st.bottom } : { top: st.top, bottom: tile }
        })
  ) as WallState
}

// ── Tile set ──────────────────────────────────────────────────────────────────

When('I create the default tile set', function (this: BonusWorld) {
  this.tiles = createTileSet()
})

When('I create a tile set with bonus tiles enabled', function (this: BonusWorld) {
  this.tiles = createTileSet(true)
})

Then('the tile set contains {int} tiles', function (this: BonusWorld, count: number) {
  assert.strictEqual(this.tiles.length, count)
})

Then('the tile set contains no bonus tiles', function (this: BonusWorld) {
  const bonusCount = this.tiles.filter((t) => isBonusTile(t)).length
  assert.strictEqual(bonusCount, 0, `Expected no bonus tiles, got ${bonusCount}`)
})

Then('the tile set contains the bonus tile {string}', function (this: BonusWorld, name: string) {
  const expected = bonusTileFromName(name)
  const found = this.tiles.some((t) => JSON.stringify(t) === JSON.stringify(expected))
  assert.ok(found, `Expected tile set to contain bonus tile "${name}"`)
})

Then('every bonus tile appears exactly once', function (this: BonusWorld) {
  for (const [name, expected] of Object.entries(BONUS_TILE_MAP)) {
    const count = this.tiles.filter((t) => JSON.stringify(t) === JSON.stringify(expected)).length
    assert.strictEqual(count, 1, `Expected "${name}" to appear exactly once, got ${count}`)
  }
})

// ── Wall ──────────────────────────────────────────────────────────────────────

Given('a match started without bonus tiles', function (this: BonusWorld) {
  this.match = startMatch(0, 'east', false)
})

Given('a match started with bonus tiles enabled', function (this: BonusWorld) {
  this.match = startMatch(0, 'east', true)
})

Then('each side of the wall has {int} stacks', function (this: BonusWorld, count: number) {
  for (let i = 0; i < 4; i++) {
    assert.strictEqual(
      this.match.wall[i].length,
      count,
      `Wall side ${i} has ${this.match.wall[i].length} stacks, expected ${count}`
    )
  }
})

// ── Bonus tile at draw position ───────────────────────────────────────────────

Given(
  'the next drawable tile is the bonus tile {string}',
  function (this: BonusWorld, name: string) {
    const bt = bonusTileFromName(name)
    this.match = { ...this.match, wall: patchWallAt(this.match.wall, this.match.nextDrawIndex, bt) }
  }
)

Given(
  'the next two drawable tiles are bonus tiles {string} then {string}',
  function (this: BonusWorld, name1: string, name2: string) {
    const bt1 = bonusTileFromName(name1)
    const bt2 = bonusTileFromName(name2)
    const total = this.match.wall[0].length * 8
    const repIdx = this.match.nextReplacementIndex
    const repIsTop = repIdx % 2 === 0
    const nextRepIdx = repIsTop ? repIdx + 1 : (repIdx - 3 + total) % total
    const regularTile: Tile = { type: 'suit', suit: 'bamboo', value: 1 }
    let wall = this.match.wall
    wall = patchWallAt(wall, this.match.nextDrawIndex, bt1)
    wall = patchWallAt(wall, repIdx, bt2)
    wall = patchWallAt(wall, nextRepIdx, regularTile)
    this.match = { ...this.match, wall }
  }
)

// ── NPC turn ──────────────────────────────────────────────────────────────────

When('NPC 1 takes a turn', function (this: BonusWorld) {
  this.match = npcTurn(this.match, 1)
})

// ── Assertions ────────────────────────────────────────────────────────────────

Then(
  'the {string} bonus tile is set aside for the human player',
  function (this: BonusWorld, name: string) {
    const found = this.match.revealedBonusTiles[0].some((bt) => bonusTileMatchesName(bt, name))
    assert.ok(found, `Expected "${name}" in human player's revealed bonus tiles`)
  }
)

Then('no bonus tile is set aside for NPC 1', function (this: BonusWorld) {
  assert.strictEqual(
    this.match.revealedBonusTiles[1].length,
    0,
    `Expected no bonus tiles for NPC 1, got ${this.match.revealedBonusTiles[1].length}`
  )
})

Then('the {string} bonus tile is set aside for NPC 1', function (this: BonusWorld, name: string) {
  const found = this.match.revealedBonusTiles[1].some((bt) => bonusTileMatchesName(bt, name))
  assert.ok(found, `Expected "${name}" in NPC 1's revealed bonus tiles`)
})

Then(
  "the human player's hand does not contain the {string} bonus tile",
  function (this: BonusWorld, name: string) {
    const expected = bonusTileFromName(name)
    const found = this.match.hands[0].some((t) => JSON.stringify(t) === JSON.stringify(expected))
    assert.ok(!found, `Expected human player's hand to not contain bonus tile "${name}"`)
  }
)

Then(
  "NPC 1's hand does not contain the {string} bonus tile",
  function (this: BonusWorld, name: string) {
    const expected = bonusTileFromName(name)
    const found = this.match.hands[1].some((t) => JSON.stringify(t) === JSON.stringify(expected))
    assert.ok(!found, `Expected NPC 1's hand to not contain bonus tile "${name}"`)
  }
)

Then(
  'the last action is a bonus draw by player {int}',
  function (this: BonusWorld, playerIndex: number) {
    assert.ok(this.match.lastAction, 'Expected lastAction to be set')
    assert.strictEqual(this.match.lastAction.kind, 'bonus-draw')
    assert.strictEqual(this.match.lastAction.playerIndex, playerIndex)
  }
)

Then(
  'both {string} and {string} are set aside for the human player',
  function (this: BonusWorld, name1: string, name2: string) {
    const found1 = this.match.revealedBonusTiles[0].some((bt) => bonusTileMatchesName(bt, name1))
    const found2 = this.match.revealedBonusTiles[0].some((bt) => bonusTileMatchesName(bt, name2))
    assert.ok(found1, `Expected "${name1}" in human player's revealed bonus tiles`)
    assert.ok(found2, `Expected "${name2}" in human player's revealed bonus tiles`)
  }
)
