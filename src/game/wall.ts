import type { Tile } from './tile'

export interface Stack {
  bottom: Tile
  top: Tile
}

export type WallSide = Stack[]

export interface Wall {
  sides: [WallSide, WallSide, WallSide, WallSide]
}

export function createWall(tiles: Tile[]): Wall {
  const shuffled = [...tiles]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }

  const sides: [WallSide, WallSide, WallSide, WallSide] = [[], [], [], []]
  let idx = 0
  for (let side = 0; side < 4; side++) {
    for (let stack = 0; stack < 17; stack++) {
      sides[side].push({ bottom: shuffled[idx++], top: shuffled[idx++] })
    }
  }

  return { sides }
}

export function allWallTiles(wall: Wall): Tile[] {
  return wall.sides.flatMap((side) => side.flatMap((stack) => [stack.bottom, stack.top]))
}

export interface DealingPosition {
  sideIndex: number
  stackIndex: number
}

export function rollDice(): number {
  return Math.floor(Math.random() * 6) + 1 + Math.floor(Math.random() * 6) + 1
}

export function dealingPosition(diceTotal: number): DealingPosition {
  return {
    sideIndex: (diceTotal - 1) % 4,
    stackIndex: 17 - diceTotal,
  }
}
