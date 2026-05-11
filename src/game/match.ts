import { createTileSet } from './tile'
import type { Tile } from './tile'
import { createWall, dealingPosition, rollDice } from './wall'
import type { Wall, DealingPosition } from './wall'
import { sortHand } from './hand'

export interface WallStateStack {
  top: Tile | null
  bottom: Tile | null
}

export type WallState = [WallStateStack[], WallStateStack[], WallStateStack[], WallStateStack[]]

export interface Match {
  hands: [Tile[], Tile[], Tile[], Tile[]] // 0=East (dealer), 1=South, 2=West, 3=North
  wall: WallState
}

export function remainingWallTiles(wall: WallState): Tile[] {
  return wall.flatMap((side) =>
    side.flatMap((stack) => [stack.top, stack.bottom].filter((t): t is Tile => t !== null))
  )
}

function isDealt(tileLinearIdx: number, startIndex: number, dealtCount: number): boolean {
  return (tileLinearIdx - startIndex + 136) % 136 < dealtCount
}

function buildWallState(wall: Wall, startIndex: number, dealtCount: number): WallState {
  return wall.sides.map((side, sideIdx) =>
    side.map((stack, stackIdx) => {
      const topIdx = sideIdx * 34 + stackIdx * 2
      const bottomIdx = topIdx + 1
      return {
        top: isDealt(topIdx, startIndex, dealtCount) ? null : stack.top,
        bottom: isDealt(bottomIdx, startIndex, dealtCount) ? null : stack.bottom,
      }
    })
  ) as WallState
}

export function startMatch(): Match {
  const wall = createWall(createTileSet())
  const diceTotal = rollDice()
  const pos = dealingPosition(diceTotal)
  const startIndex = pos.sideIndex * 34 + pos.stackIndex * 2

  const all: Tile[] = wall.sides.flatMap((side) =>
    side.flatMap((stack) => [stack.top, stack.bottom])
  )
  const tiles = [...all.slice(startIndex), ...all.slice(0, startIndex)]

  const hands: [Tile[], Tile[], Tile[], Tile[]] = [[], [], [], []]
  let idx = 0

  for (let round = 0; round < 3; round++) {
    for (let p = 0; p < 4; p++) {
      for (let t = 0; t < 4; t++) {
        hands[p].push(tiles[idx++])
      }
    }
  }
  for (let p = 0; p < 4; p++) {
    hands[p].push(tiles[idx++])
  }
  hands[0].push(tiles[idx++])
  hands[0] = sortHand(hands[0])

  return { hands, wall: buildWallState(wall, startIndex, idx) }
}
