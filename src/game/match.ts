import { createTileSet } from './tile'
import type { Tile } from './tile'
import { createWall, dealingPosition, rollDice } from './wall'
import type { Wall, DealingPosition } from './wall'

export interface Match {
  hands: [Tile[], Tile[], Tile[], Tile[]] // 0=East (dealer), 1=South, 2=West, 3=North
  remainingWall: Tile[]
}

function wallTilesFromPosition(wall: Wall, pos: DealingPosition): Tile[] {
  const all: Tile[] = wall.sides.flatMap((side) =>
    side.flatMap((stack) => [stack.top, stack.bottom])
  )
  const startIndex = pos.sideIndex * 34 + pos.stackIndex * 2
  return [...all.slice(startIndex), ...all.slice(0, startIndex)]
}

export function startMatch(): Match {
  const wall = createWall(createTileSet())
  const diceTotal = rollDice()
  const pos = dealingPosition(diceTotal)
  const tiles = wallTilesFromPosition(wall, pos)

  const hands: [Tile[], Tile[], Tile[], Tile[]] = [[], [], [], []]
  let idx = 0

  // 3 rounds of 4 tiles to each player → 12 tiles each
  for (let round = 0; round < 3; round++) {
    for (let p = 0; p < 4; p++) {
      for (let t = 0; t < 4; t++) {
        hands[p].push(tiles[idx++])
      }
    }
  }

  // 1 more tile to each player → 13 tiles each
  for (let p = 0; p < 4; p++) {
    hands[p].push(tiles[idx++])
  }

  // 1 extra for the dealer → East has 14
  hands[0].push(tiles[idx++])

  return { hands, remainingWall: tiles.slice(idx) }
}
