import { createTileSet } from './tile'
import type { Tile } from './tile'
import { createWall, dealingPosition, rollDice } from './wall'
import type { Wall, DealingPosition } from './wall'
import { sortHand } from './hand'
import { isWinningHand } from './winning-hand'

export interface WallStateStack {
  top: Tile | null
  bottom: Tile | null
}

export type WallState = [WallStateStack[], WallStateStack[], WallStateStack[], WallStateStack[]]

export interface Match {
  hands: [Tile[], Tile[], Tile[], Tile[]] // 0=East (dealer), 1=South, 2=West, 3=North
  wall: WallState
  nextDrawIndex: number // linear index (0–135) of the next tile to draw from the wall
  discardPiles: [Tile[], Tile[], Tile[], Tile[]]
  status: 'playing' | 'draw' | 'win'
  winner: number | null // player index (0=East/human, 1–3=NPCs), null when no winner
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

export function drawTile(match: Match): { match: Match; drawnTile: Tile | null } {
  if (remainingWallTiles(match.wall).length === 0) {
    return { match: { ...match, status: 'draw' }, drawnTile: null }
  }

  const { nextDrawIndex, wall } = match
  const sideIdx = Math.floor(nextDrawIndex / 34)
  const stackIdx = Math.floor((nextDrawIndex % 34) / 2)
  const isTop = nextDrawIndex % 2 === 0

  const stack = wall[sideIdx][stackIdx]
  const drawnTile = isTop ? stack.top : stack.bottom
  if (!drawnTile) throw new Error(`No tile at draw index ${nextDrawIndex}`)

  const newStack: WallStateStack = isTop
    ? { top: null, bottom: stack.bottom }
    : { top: stack.top, bottom: null }

  const newWall: WallState = wall.map((side, s) =>
    s !== sideIdx ? side : side.map((st, i) => (i !== stackIdx ? st : newStack))
  ) as WallState

  return {
    match: {
      ...match,
      hands: [
        sortHand([...match.hands[0], drawnTile]),
        match.hands[1],
        match.hands[2],
        match.hands[3],
      ],
      wall: newWall,
      nextDrawIndex: (nextDrawIndex + 1) % 136,
    },
    drawnTile,
  }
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

  return {
    hands,
    wall: buildWallState(wall, startIndex, idx),
    nextDrawIndex: (startIndex + idx) % 136,
    discardPiles: [[], [], [], []],
    status: 'playing',
    winner: null,
  }
}

export function npcTurn(match: Match, playerIndex: number): Match {
  if (remainingWallTiles(match.wall).length === 0) {
    return { ...match, status: 'draw' }
  }

  const { nextDrawIndex, wall } = match
  const sideIdx = Math.floor(nextDrawIndex / 34)
  const stackIdx = Math.floor((nextDrawIndex % 34) / 2)
  const isTop = nextDrawIndex % 2 === 0

  const stack = wall[sideIdx][stackIdx]
  const drawnTile = isTop ? stack.top : stack.bottom
  if (!drawnTile) throw new Error(`No tile at draw index ${nextDrawIndex}`)

  const newStack: WallStateStack = isTop
    ? { top: null, bottom: stack.bottom }
    : { top: stack.top, bottom: null }

  const newWall: WallState = wall.map((side, s) =>
    s !== sideIdx ? side : side.map((st, i) => (i !== stackIdx ? st : newStack))
  ) as WallState

  const hand = [...match.hands[playerIndex], drawnTile]

  // NPC declares Mahjong immediately on a winning draw
  if (isWinningHand(hand)) {
    const newHands = [...match.hands] as [Tile[], Tile[], Tile[], Tile[]]
    newHands[playerIndex] = hand
    return {
      ...match,
      hands: newHands,
      wall: newWall,
      nextDrawIndex: (nextDrawIndex + 1) % 136,
      status: 'win',
      winner: playerIndex,
    }
  }

  const discardIdx = Math.floor(Math.random() * hand.length)
  const discardedTile = hand[discardIdx]
  const finalHand = hand.filter((_, i) => i !== discardIdx)

  const newHands = [...match.hands] as [Tile[], Tile[], Tile[], Tile[]]
  newHands[playerIndex] = finalHand

  const newDiscardPiles = [...match.discardPiles] as [Tile[], Tile[], Tile[], Tile[]]
  newDiscardPiles[playerIndex] = [...match.discardPiles[playerIndex], discardedTile]

  const newStatus = remainingWallTiles(newWall).length === 0 ? 'draw' : match.status

  return {
    ...match,
    hands: newHands,
    wall: newWall,
    nextDrawIndex: (nextDrawIndex + 1) % 136,
    discardPiles: newDiscardPiles,
    status: newStatus,
    winner: null,
  }
}

export function canDeclareWin(match: Match): boolean {
  return match.hands[0].length === 14 && isWinningHand(match.hands[0])
}

export function declareMahjong(match: Match): Match {
  if (!canDeclareWin(match)) return match
  return { ...match, status: 'win', winner: 0 }
}

export function discardTile(match: Match, index: number): Match {
  const tile = match.hands[0][index]
  const newHand = match.hands[0].filter((_, i) => i !== index)
  return {
    ...match,
    hands: [newHand, match.hands[1], match.hands[2], match.hands[3]],
    discardPiles: [
      [...match.discardPiles[0], tile],
      match.discardPiles[1],
      match.discardPiles[2],
      match.discardPiles[3],
    ],
  }
}
