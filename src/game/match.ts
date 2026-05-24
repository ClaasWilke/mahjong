import { createTileSet, isBonusTile } from './tile'
import type { Tile, BonusTile } from './tile'
import { createWall, dealingPosition, rollDice } from './wall'
import type { Wall, DealingPosition } from './wall'
import { sortHand } from './hand'
import { canWinWithHand } from './winning-hand'
import { pickDiscardIndex, shouldClaimPung, shouldClaimChow, shouldClaimKongOnDiscard } from './npc'
import type { NpcDifficulty, WindContext } from './npc'
import { calculateShanten } from './shanten'

export interface WallStateStack {
  top: Tile | BonusTile | null
  bottom: Tile | BonusTile | null
}

export type WallState = [WallStateStack[], WallStateStack[], WallStateStack[], WallStateStack[]]

export interface DeclaredSet {
  tiles: Tile[]
  concealed?: boolean
}

export interface PendingClaim {
  npcPlayerIndex: number
  tile: Tile
  remainingNpcTurns: number[]
}

export type LastAction =
  | { kind: 'draw'; playerIndex: number }
  | { kind: 'bonus-draw'; playerIndex: number; bonusTiles: BonusTile[] }
  | { kind: 'discard'; playerIndex: number; tile: Tile; drawnBonusTiles?: BonusTile[] }
  | { kind: 'pung'; playerIndex: number }
  | { kind: 'chow'; playerIndex: number }
  | { kind: 'kong'; playerIndex: number }
  | { kind: 'mahjong'; playerIndex: number }

export interface Match {
  hands: [Tile[], Tile[], Tile[], Tile[]] // 0=East (dealer), 1=South, 2=West, 3=North
  wall: WallState
  nextDrawIndex: number // linear index (0–135) of the next tile to draw from the wall front
  nextReplacementIndex: number // linear index of the next replacement tile (drawn from wall end after Kong)
  discardPiles: [Tile[], Tile[], Tile[], Tile[]]
  status: 'playing' | 'draw' | 'win'
  winner: number | null // player index (0=East/human, 1–3=NPCs), null when no winner
  declaredSets: [DeclaredSet[], DeclaredSet[], DeclaredSet[], DeclaredSet[]]
  pendingClaim: PendingClaim | null
  humanMustDiscard: boolean
  lastDiscardPlayerIndex: number | null
  lastAction: LastAction | null
  difficulty: NpcDifficulty
  dealerIndex: number
  prevailingWind: 'east' | 'south' | 'west' | 'north'
  sessionScores: [number, number, number, number]
  bonusTilesEnabled: boolean
  revealedBonusTiles: [BonusTile[], BonusTile[], BonusTile[], BonusTile[]]
}

function declaredKongCount(sets: DeclaredSet[]): number {
  return sets.filter((s) => s.tiles.length === 4).length
}

function tilesMatch(a: Tile, b: Tile): boolean {
  if (a.type !== b.type) return false
  if (a.type === 'suit' && b.type === 'suit') return a.suit === b.suit && a.value === b.value
  if (a.type === 'wind' && b.type === 'wind') return a.wind === b.wind
  if (a.type === 'dragon' && b.type === 'dragon') return a.dragon === b.dragon
  return false
}

export function canClaimKong(match: Match): boolean {
  if (!match.pendingClaim) return false
  const { tile } = match.pendingClaim
  if (match.hands[0].filter((t) => tilesMatch(t, tile)).length >= 3) return true
  // Melded Kong: player has a declared Pung of the discarded tile
  return match.declaredSets[0].some(
    (set) => set.tiles.length === 3 && !set.concealed && set.tiles.every((t) => tilesMatch(t, tile))
  )
}

export function canClaimPung(match: Match): boolean {
  if (!match.pendingClaim) return false
  if (canClaimKong(match)) return false
  const { tile } = match.pendingClaim
  return match.hands[0].filter((t) => tilesMatch(t, tile)).length >= 2
}

export function claimPung(match: Match): Match {
  if (!match.pendingClaim) return match
  const { npcPlayerIndex, tile } = match.pendingClaim
  let removed = 0
  const newHand = match.hands[0].filter((t) => {
    if (removed < 2 && tilesMatch(t, tile)) {
      removed++
      return false
    }
    return true
  })
  const newDiscardPiles = [...match.discardPiles] as [Tile[], Tile[], Tile[], Tile[]]
  newDiscardPiles[npcPlayerIndex] = match.discardPiles[npcPlayerIndex].slice(0, -1)
  const newDeclaredSets = [...match.declaredSets] as [
    DeclaredSet[],
    DeclaredSet[],
    DeclaredSet[],
    DeclaredSet[],
  ]
  newDeclaredSets[0] = [...match.declaredSets[0], { tiles: [tile, tile, tile] }]
  if (canWinWithHand(newHand, newDeclaredSets[0].length)) {
    return {
      ...match,
      hands: [newHand, match.hands[1], match.hands[2], match.hands[3]],
      discardPiles: newDiscardPiles,
      declaredSets: newDeclaredSets,
      pendingClaim: null,
      humanMustDiscard: false,
      status: 'win',
      winner: 0,
      lastDiscardPlayerIndex: null,
      lastAction: { kind: 'mahjong', playerIndex: 0 },
    }
  }
  return {
    ...match,
    hands: [newHand, match.hands[1], match.hands[2], match.hands[3]],
    discardPiles: newDiscardPiles,
    declaredSets: newDeclaredSets,
    pendingClaim: null,
    humanMustDiscard: true,
    lastDiscardPlayerIndex: null,
    lastAction: { kind: 'pung', playerIndex: 0 },
  }
}

function wallTilesPerSide(wall: WallState): number {
  return wall[0].length * 2
}

function wallTotalTiles(wall: WallState): number {
  return wallTilesPerSide(wall) * 4
}

function drawFromWallEnd(match: Match): {
  wall: WallState
  tile: Tile | BonusTile
  nextReplacementIndex: number
} {
  const repIdx = match.nextReplacementIndex
  const tps = wallTilesPerSide(match.wall)
  const total = wallTotalTiles(match.wall)
  const sideIdx = Math.floor(repIdx / tps)
  const stackIdx = Math.floor((repIdx % tps) / 2)
  const isTop = repIdx % 2 === 0
  const stack = match.wall[sideIdx][stackIdx]
  const tile = isTop ? stack.top : stack.bottom
  if (!tile) throw new Error(`No replacement tile at wall index ${repIdx}`)
  const newStack: WallStateStack = isTop
    ? { top: null, bottom: stack.bottom }
    : { top: stack.top, bottom: null }
  const wall = match.wall.map((side, s) =>
    s !== sideIdx ? side : side.map((st, i) => (i !== stackIdx ? st : newStack))
  ) as WallState
  return { wall, tile, nextReplacementIndex: isTop ? repIdx + 1 : (repIdx - 3 + total) % total }
}

function handleBonusDraws(
  match: Match,
  initialTile: Tile | BonusTile,
  playerIndex: number
): { match: Match; finalTile: Tile; bonusTiles: BonusTile[] } {
  let current = match
  const bonusTiles: BonusTile[] = []
  let tile: Tile | BonusTile = initialTile

  while (isBonusTile(tile)) {
    bonusTiles.push(tile)
    const newRevealed = [...current.revealedBonusTiles] as Match['revealedBonusTiles']
    newRevealed[playerIndex] = [...newRevealed[playerIndex], tile]
    current = { ...current, revealedBonusTiles: newRevealed }
    const rep = drawFromWallEnd(current)
    current = { ...current, wall: rep.wall, nextReplacementIndex: rep.nextReplacementIndex }
    tile = rep.tile
  }

  return { match: current, finalTile: tile as Tile, bonusTiles }
}

function drawReplacement(
  match: Match,
  playerIndex: number
): { match: Match; replacementTile: Tile } {
  const rep = drawFromWallEnd(match)
  const mid = { ...match, wall: rep.wall, nextReplacementIndex: rep.nextReplacementIndex }
  const { match: final, finalTile } = handleBonusDraws(mid, rep.tile, playerIndex)
  return { match: final, replacementTile: finalTile }
}

export function claimKong(match: Match): Match {
  if (!match.pendingClaim) return match
  const { npcPlayerIndex, tile } = match.pendingClaim

  const meldedPungIndex = match.declaredSets[0].findIndex(
    (set) => set.tiles.length === 3 && !set.concealed && set.tiles.every((t) => tilesMatch(t, tile))
  )
  const isMeldedKong = meldedPungIndex !== -1

  let newHand: Tile[]
  const newDeclaredSets = [...match.declaredSets] as [
    DeclaredSet[],
    DeclaredSet[],
    DeclaredSet[],
    DeclaredSet[],
  ]

  if (isMeldedKong) {
    newHand = match.hands[0]
    newDeclaredSets[0] = match.declaredSets[0].map((set, i) =>
      i === meldedPungIndex ? { tiles: [tile, tile, tile, tile] } : set
    )
  } else {
    let removed = 0
    newHand = match.hands[0].filter((t) => {
      if (removed < 3 && tilesMatch(t, tile)) {
        removed++
        return false
      }
      return true
    })
    newDeclaredSets[0] = [...match.declaredSets[0], { tiles: [tile, tile, tile, tile] }]
  }

  const newDiscardPiles = [...match.discardPiles] as [Tile[], Tile[], Tile[], Tile[]]
  newDiscardPiles[npcPlayerIndex] = match.discardPiles[npcPlayerIndex].slice(0, -1)

  const { match: repMatch, replacementTile } = drawReplacement(match, 0)
  const finalHand = sortHand([...newHand, replacementTile])

  return {
    ...repMatch,
    hands: [finalHand, repMatch.hands[1], repMatch.hands[2], repMatch.hands[3]],
    discardPiles: newDiscardPiles,
    declaredSets: newDeclaredSets,
    pendingClaim: null,
    humanMustDiscard: true,
    lastDiscardPlayerIndex: null,
    lastAction: { kind: 'kong', playerIndex: 0 },
  }
}

export function canDeclareConcealedKong(match: Match): boolean {
  if (match.pendingClaim) return false
  if (match.humanMustDiscard) return false
  const hand = match.hands[0]
  const nSets = match.declaredSets[0].length
  if (hand.length !== 14 - 3 * nSets) return false
  for (const tile of hand) {
    if (hand.filter((t) => tilesMatch(t, tile)).length >= 4) return true
  }
  return false
}

export function declareConcealedKong(match: Match): Match {
  if (!canDeclareConcealedKong(match)) return match
  const hand = match.hands[0]
  const kongTile = hand.find((tile) => hand.filter((t) => tilesMatch(t, tile)).length >= 4)!

  let removed = 0
  const newHand = hand.filter((t) => {
    if (removed < 4 && tilesMatch(t, kongTile)) {
      removed++
      return false
    }
    return true
  })

  const newDeclaredSets = [...match.declaredSets] as [
    DeclaredSet[],
    DeclaredSet[],
    DeclaredSet[],
    DeclaredSet[],
  ]
  newDeclaredSets[0] = [
    ...match.declaredSets[0],
    { tiles: [kongTile, kongTile, kongTile, kongTile], concealed: true },
  ]

  const { match: repMatch, replacementTile } = drawReplacement(match, 0)
  const finalHand = sortHand([...newHand, replacementTile])

  return {
    ...repMatch,
    hands: [finalHand, repMatch.hands[1], repMatch.hands[2], repMatch.hands[3]],
    declaredSets: newDeclaredSets,
    humanMustDiscard: true,
    lastAction: { kind: 'kong', playerIndex: 0 },
  }
}

export function canDeclarePromotedKong(match: Match): boolean {
  if (match.pendingClaim) return false
  if (match.humanMustDiscard) return false
  const hand = match.hands[0]
  const nSets = match.declaredSets[0].length
  if (hand.length !== 14 - 3 * nSets) return false
  return match.declaredSets[0].some(
    (set) =>
      set.tiles.length === 3 &&
      set.tiles.every((t) => tilesMatch(t, set.tiles[0])) &&
      hand.some((t) => tilesMatch(t, set.tiles[0]))
  )
}

export function declarePromotedKong(match: Match): Match {
  if (!canDeclarePromotedKong(match)) return match
  const hand = match.hands[0]
  const pungSetIndex = match.declaredSets[0].findIndex(
    (set) =>
      set.tiles.length === 3 &&
      set.tiles.every((t) => tilesMatch(t, set.tiles[0])) &&
      hand.some((t) => tilesMatch(t, set.tiles[0]))
  )
  const pungTile = match.declaredSets[0][pungSetIndex].tiles[0]

  let removed = false
  const newHand = hand.filter((t) => {
    if (!removed && tilesMatch(t, pungTile)) {
      removed = true
      return false
    }
    return true
  })

  const newDeclaredSets = [...match.declaredSets] as [
    DeclaredSet[],
    DeclaredSet[],
    DeclaredSet[],
    DeclaredSet[],
  ]
  newDeclaredSets[0] = match.declaredSets[0].map((set, i) =>
    i === pungSetIndex ? { tiles: [pungTile, pungTile, pungTile, pungTile] } : set
  )

  const { match: repMatch, replacementTile } = drawReplacement(match, 0)
  const finalHand = sortHand([...newHand, replacementTile])

  return {
    ...repMatch,
    hands: [finalHand, repMatch.hands[1], repMatch.hands[2], repMatch.hands[3]],
    declaredSets: newDeclaredSets,
    humanMustDiscard: true,
    lastAction: { kind: 'kong', playerIndex: 0 },
  }
}

export function skipClaim(match: Match): Match {
  return { ...match, pendingClaim: null }
}

export function findChowSequences(match: Match): Tile[][] {
  if (!match.pendingClaim) return []
  if (match.pendingClaim.npcPlayerIndex !== 3) return [] // only North (plays just before human)
  const { tile } = match.pendingClaim
  if (tile.type !== 'suit') return []
  const { suit, value } = tile
  const hand = match.hands[0]
  const hasSuit = (v: number) =>
    hand.some((t) => t.type === 'suit' && t.suit === suit && t.value === v)
  const sequences: Tile[][] = []
  if (value >= 3 && hasSuit(value - 2) && hasSuit(value - 1))
    sequences.push([
      { type: 'suit', suit, value: value - 2 },
      { type: 'suit', suit, value: value - 1 },
      tile,
    ])
  if (value >= 2 && value <= 8 && hasSuit(value - 1) && hasSuit(value + 1))
    sequences.push([
      { type: 'suit', suit, value: value - 1 },
      tile,
      { type: 'suit', suit, value: value + 1 },
    ])
  if (value <= 7 && hasSuit(value + 1) && hasSuit(value + 2))
    sequences.push([
      tile,
      { type: 'suit', suit, value: value + 1 },
      { type: 'suit', suit, value: value + 2 },
    ])
  return sequences
}

export function canClaimChow(match: Match): boolean {
  return findChowSequences(match).length > 0
}

export function claimChow(match: Match, sequenceIndex = 0): Match {
  const sequences = findChowSequences(match)
  if (sequences.length === 0 || !match.pendingClaim) return match
  const { npcPlayerIndex, tile } = match.pendingClaim
  const sequence = sequences[Math.min(sequenceIndex, sequences.length - 1)]
  const toRemove = sequence.filter((t) => !tilesMatch(t, tile))
  const hand = [...match.hands[0]]
  for (const t of toRemove) {
    const idx = hand.findIndex((h) => tilesMatch(h, t))
    if (idx !== -1) hand.splice(idx, 1)
  }
  const newDiscardPiles = [...match.discardPiles] as [Tile[], Tile[], Tile[], Tile[]]
  newDiscardPiles[npcPlayerIndex] = match.discardPiles[npcPlayerIndex].slice(0, -1)
  const newDeclaredSets = [...match.declaredSets] as [
    DeclaredSet[],
    DeclaredSet[],
    DeclaredSet[],
    DeclaredSet[],
  ]
  newDeclaredSets[0] = [...match.declaredSets[0], { tiles: sequence }]
  if (canWinWithHand(hand, newDeclaredSets[0].length)) {
    return {
      ...match,
      hands: [hand, match.hands[1], match.hands[2], match.hands[3]],
      discardPiles: newDiscardPiles,
      declaredSets: newDeclaredSets,
      pendingClaim: null,
      humanMustDiscard: false,
      status: 'win',
      winner: 0,
      lastDiscardPlayerIndex: null,
      lastAction: { kind: 'mahjong', playerIndex: 0 },
    }
  }
  return {
    ...match,
    hands: [hand, match.hands[1], match.hands[2], match.hands[3]],
    discardPiles: newDiscardPiles,
    declaredSets: newDeclaredSets,
    pendingClaim: null,
    humanMustDiscard: true,
    lastDiscardPlayerIndex: null,
    lastAction: { kind: 'chow', playerIndex: 0 },
  }
}

export function remainingWallTiles(wall: WallState): (Tile | BonusTile)[] {
  return wall.flatMap((side) =>
    side.flatMap((stack) =>
      [stack.top, stack.bottom].filter((t): t is Tile | BonusTile => t !== null)
    )
  )
}

function isDealt(
  tileLinearIdx: number,
  startIndex: number,
  dealtCount: number,
  totalTiles: number
): boolean {
  return (tileLinearIdx - startIndex + totalTiles) % totalTiles < dealtCount
}

function buildWallState(wall: Wall, startIndex: number, dealtCount: number): WallState {
  const tps = wall.sides[0].length * 2
  const total = tps * 4
  return wall.sides.map((side, sideIdx) =>
    side.map((stack, stackIdx) => {
      const topIdx = sideIdx * tps + stackIdx * 2
      const bottomIdx = topIdx + 1
      return {
        top: isDealt(topIdx, startIndex, dealtCount, total) ? null : stack.top,
        bottom: isDealt(bottomIdx, startIndex, dealtCount, total) ? null : stack.bottom,
      }
    })
  ) as WallState
}

export function drawTile(match: Match): { match: Match; drawnTile: Tile | null } {
  if (remainingWallTiles(match.wall).filter((t) => !isBonusTile(t)).length === 0) {
    return { match: { ...match, status: 'draw' }, drawnTile: null }
  }

  const { nextDrawIndex, wall } = match
  const tps = wallTilesPerSide(wall)
  const total = wallTotalTiles(wall)
  const sideIdx = Math.floor(nextDrawIndex / tps)
  const stackIdx = Math.floor((nextDrawIndex % tps) / 2)
  const isTop = nextDrawIndex % 2 === 0

  const stack = wall[sideIdx][stackIdx]
  const rawTile = isTop ? stack.top : stack.bottom
  if (!rawTile) return { match: { ...match, status: 'draw' }, drawnTile: null }

  const newStack: WallStateStack = isTop
    ? { top: null, bottom: stack.bottom }
    : { top: stack.top, bottom: null }

  const wallAfterDraw: WallState = wall.map((side, s) =>
    s !== sideIdx ? side : side.map((st, i) => (i !== stackIdx ? st : newStack))
  ) as WallState

  const matchAfterDraw: Match = {
    ...match,
    wall: wallAfterDraw,
    nextDrawIndex: (nextDrawIndex + 1) % total,
  }

  const {
    match: matchAfterBonus,
    finalTile,
    bonusTiles,
  } = handleBonusDraws(matchAfterDraw, rawTile, 0)

  const newHand = sortHand([...matchAfterBonus.hands[0], finalTile])
  if (canWinWithHand(newHand, matchAfterBonus.declaredSets[0].length)) {
    return {
      match: {
        ...matchAfterBonus,
        hands: [
          newHand,
          matchAfterBonus.hands[1],
          matchAfterBonus.hands[2],
          matchAfterBonus.hands[3],
        ],
        status: 'win',
        winner: 0,
        lastDiscardPlayerIndex: null,
        lastAction: { kind: 'mahjong', playerIndex: 0 },
      },
      drawnTile: finalTile,
    }
  }
  return {
    match: {
      ...matchAfterBonus,
      hands: [
        newHand,
        matchAfterBonus.hands[1],
        matchAfterBonus.hands[2],
        matchAfterBonus.hands[3],
      ],
      lastDiscardPlayerIndex: null,
      lastAction:
        bonusTiles.length > 0
          ? { kind: 'bonus-draw', playerIndex: 0, bonusTiles }
          : { kind: 'draw', playerIndex: 0 },
    },
    drawnTile: finalTile,
  }
}

const WINDS = ['east', 'south', 'west', 'north'] as const

function npcWindContext(match: Match, playerIndex: number): WindContext {
  const seatWind = WINDS[(playerIndex - match.dealerIndex + 4) % 4]
  return { seatWind, prevailingWind: match.prevailingWind }
}

function opponentDeclaredSetsFor(match: Match, playerIndex: number): Tile[][][] {
  return match.declaredSets
    .filter((_, i) => i !== playerIndex)
    .map((sets) => sets.map((s) => s.tiles))
}

export function startMatch(
  dealerIndex = 0,
  prevailingWind: 'east' | 'south' | 'west' | 'north' = 'east',
  bonusTilesEnabled = false
): Match {
  const wall = createWall(createTileSet(bonusTilesEnabled))
  const diceTotal = rollDice()
  const pos = dealingPosition(diceTotal)
  const tps = wall.sides[0].length * 2
  const total = tps * 4
  const startIndex = pos.sideIndex * tps + pos.stackIndex * 2

  const all = wall.sides.flatMap((side) => side.flatMap((stack) => [stack.top, stack.bottom]))
  const allTiles = [...all.slice(startIndex), ...all.slice(0, startIndex)]

  const hands: [Tile[], Tile[], Tile[], Tile[]] = [[], [], [], []]
  const revealedBonusTiles: [BonusTile[], BonusTile[], BonusTile[], BonusTile[]] = [[], [], [], []]
  let liveIdx = 0 // advances through allTiles from the live (draw) end

  // Initialise repIdx at the top tile of the last stack before startIndex (same
  // formula used for nextReplacementIndex in the return statement below).
  const rawRep = (startIndex - 1 + total) % total
  const repS = Math.floor(rawRep / tps)
  const repK = Math.floor((rawRep % tps) / 2)
  let repIdx = repS * tps + repK * 2 // always even (top tile)
  const consumedDeadIndices: number[] = []

  // Draw one tile from the dead (replacement) end and advance repIdx.
  const drawFromDeadEnd = (): Tile | BonusTile => {
    const allTilesPos = (repIdx - startIndex + total) % total
    const tile = allTiles[allTilesPos]
    consumedDeadIndices.push(repIdx)
    const isTop = repIdx % 2 === 0
    repIdx = isTop ? repIdx + 1 : (repIdx - 3 + total) % total
    return tile
  }

  // Deal regular tiles; any bonus tile encountered is set aside and a replacement
  // is drawn from the dead end (matching the in-play bonus draw mechanic).
  const dealTileForPlayer = (playerIndex: number): Tile => {
    while (liveIdx < allTiles.length) {
      const t = allTiles[liveIdx++]
      if (!isBonusTile(t)) return t as Tile
      revealedBonusTiles[playerIndex].push(t as BonusTile)
      let rep = drawFromDeadEnd()
      while (isBonusTile(rep)) {
        revealedBonusTiles[playerIndex].push(rep as BonusTile)
        rep = drawFromDeadEnd()
      }
      return rep as Tile
    }
    throw new Error('Not enough regular tiles to deal')
  }

  for (let round = 0; round < 3; round++) {
    for (let p = 0; p < 4; p++) {
      for (let t = 0; t < 4; t++) {
        hands[p].push(dealTileForPlayer(p))
      }
    }
  }
  for (let p = 0; p < 4; p++) {
    hands[p].push(dealTileForPlayer(p))
  }
  hands[dealerIndex].push(dealTileForPlayer(dealerIndex))
  hands[0] = sortHand(hands[0])

  // Build the wall state, then null out any dead-end slots consumed during dealing.
  let wallState = buildWallState(wall, startIndex, liveIdx)
  for (const di of consumedDeadIndices) {
    const ds = Math.floor(di / tps)
    const dk = Math.floor((di % tps) / 2)
    const dTop = di % 2 === 0
    wallState = wallState.map((side, si) =>
      si !== ds
        ? side
        : side.map((stack, ki) => {
            if (ki !== dk) return stack
            return dTop ? { top: null, bottom: stack.bottom } : { top: stack.top, bottom: null }
          })
    ) as WallState
  }

  return {
    hands,
    wall: wallState,
    nextDrawIndex: (startIndex + liveIdx) % total,
    nextReplacementIndex: repIdx,
    discardPiles: [[], [], [], []],
    status: 'playing',
    winner: null,
    declaredSets: [[], [], [], []],
    pendingClaim: null,
    humanMustDiscard: false,
    lastDiscardPlayerIndex: null,
    lastAction: null,
    difficulty: 'offensive',
    dealerIndex,
    prevailingWind,
    sessionScores: [0, 0, 0, 0],
    bonusTilesEnabled,
    revealedBonusTiles,
  }
}

export function setDifficulty(match: Match, difficulty: NpcDifficulty): Match {
  return { ...match, difficulty }
}

export function setSessionScores(match: Match, scores: [number, number, number, number]): Match {
  return { ...match, sessionScores: scores }
}

// Expert NPC is "ahead" when their session score exceeds the average of all other players.
function npcIsAhead(match: Match, playerIndex: number): boolean {
  const s = match.sessionScores
  const others = s.filter((_, i) => i !== playerIndex)
  const avg = others.reduce((a, b) => a + b, 0) / others.length
  return s[playerIndex] > avg
}

export function npcTurn(match: Match, playerIndex: number): Match {
  // Dealer's first turn: already has 14 tiles, skip the draw and just discard
  const nDeclared = match.declaredSets[playerIndex].length
  if (match.hands[playerIndex].length >= 14 - 3 * nDeclared) {
    const hand = match.hands[playerIndex]
    const discardIdx = pickDiscardIndex(
      hand,
      match.difficulty,
      match.discardPiles.flat(),
      npcWindContext(match, playerIndex),
      nDeclared,
      opponentDeclaredSetsFor(match, playerIndex),
      remainingWallTiles(match.wall).length,
      npcIsAhead(match, playerIndex)
    )
    const discardedTile = hand[discardIdx]
    const finalHand = hand.filter((_, i) => i !== discardIdx)
    const newHands = [...match.hands] as [Tile[], Tile[], Tile[], Tile[]]
    newHands[playerIndex] = finalHand
    const newDiscardPiles = [...match.discardPiles] as [Tile[], Tile[], Tile[], Tile[]]
    newDiscardPiles[playerIndex] = [...match.discardPiles[playerIndex], discardedTile]
    const newStatus = remainingWallTiles(match.wall).length === 0 ? 'draw' : match.status
    return {
      ...match,
      hands: newHands,
      discardPiles: newDiscardPiles,
      status: newStatus,
      winner: null,
      pendingClaim:
        newStatus === 'playing'
          ? {
              npcPlayerIndex: playerIndex,
              tile: discardedTile,
              remainingNpcTurns: [1, 2, 3].filter((n) => n > playerIndex),
            }
          : null,
      lastDiscardPlayerIndex: playerIndex,
      lastAction: { kind: 'discard', playerIndex, tile: discardedTile },
    }
  }

  if (remainingWallTiles(match.wall).filter((t) => !isBonusTile(t)).length === 0) {
    return { ...match, status: 'draw' }
  }

  const { nextDrawIndex, wall } = match
  const tps = wallTilesPerSide(wall)
  const total = wallTotalTiles(wall)
  const sideIdx = Math.floor(nextDrawIndex / tps)
  const stackIdx = Math.floor((nextDrawIndex % tps) / 2)
  const isTop = nextDrawIndex % 2 === 0

  const stack = wall[sideIdx][stackIdx]
  const rawTile = isTop ? stack.top : stack.bottom
  if (!rawTile) return { ...match, status: 'draw' }

  const newStack: WallStateStack = isTop
    ? { top: null, bottom: stack.bottom }
    : { top: stack.top, bottom: null }

  const wallAfterDraw: WallState = wall.map((side, s) =>
    s !== sideIdx ? side : side.map((st, i) => (i !== stackIdx ? st : newStack))
  ) as WallState

  const matchAfterDraw: Match = {
    ...match,
    wall: wallAfterDraw,
    nextDrawIndex: (nextDrawIndex + 1) % total,
  }

  const {
    match: mb,
    finalTile,
    bonusTiles,
  } = handleBonusDraws(matchAfterDraw, rawTile, playerIndex)

  const hand = [...mb.hands[playerIndex], finalTile]

  // NPC declares Mahjong immediately on a winning draw
  if (canWinWithHand(hand, mb.declaredSets[playerIndex].length)) {
    const newHands = [...mb.hands] as [Tile[], Tile[], Tile[], Tile[]]
    newHands[playerIndex] = hand
    return {
      ...mb,
      hands: newHands,
      status: 'win',
      winner: playerIndex,
      pendingClaim: null,
      lastAction: { kind: 'mahjong', playerIndex },
    }
  }

  // NPC declares a Concealed Kong when holding four identical tiles
  const kongTile = hand.find((tile) => hand.filter((t) => tilesMatch(t, tile)).length >= 4)
  if (kongTile) {
    let removed = 0
    const handAfterKong = hand.filter((t) => {
      if (removed < 4 && tilesMatch(t, kongTile)) {
        removed++
        return false
      }
      return true
    })

    const newDeclaredSets = [...mb.declaredSets] as [
      DeclaredSet[],
      DeclaredSet[],
      DeclaredSet[],
      DeclaredSet[],
    ]
    newDeclaredSets[playerIndex] = [
      ...mb.declaredSets[playerIndex],
      { tiles: [kongTile, kongTile, kongTile, kongTile], concealed: true },
    ]

    const { match: kongRepMatch, replacementTile: kongRepTile } = drawReplacement(mb, playerIndex)
    const handWithReplacement = [...handAfterKong, kongRepTile]

    if (canWinWithHand(handWithReplacement, newDeclaredSets[playerIndex].length)) {
      const newHands = [...kongRepMatch.hands] as [Tile[], Tile[], Tile[], Tile[]]
      newHands[playerIndex] = handWithReplacement
      return {
        ...kongRepMatch,
        hands: newHands,
        declaredSets: newDeclaredSets,
        status: 'win',
        winner: playerIndex,
        pendingClaim: null,
        lastDiscardPlayerIndex: null,
        lastAction: { kind: 'mahjong', playerIndex },
      }
    }

    const kongDiscardIdx = pickDiscardIndex(
      handWithReplacement,
      kongRepMatch.difficulty,
      kongRepMatch.discardPiles.flat(),
      npcWindContext(kongRepMatch, playerIndex),
      newDeclaredSets[playerIndex].length,
      opponentDeclaredSetsFor(kongRepMatch, playerIndex),
      remainingWallTiles(kongRepMatch.wall).length,
      npcIsAhead(kongRepMatch, playerIndex)
    )
    const kongDiscardedTile = handWithReplacement[kongDiscardIdx]
    const kongFinalHand = handWithReplacement.filter((_, i) => i !== kongDiscardIdx)

    const kongNewHands = [...kongRepMatch.hands] as [Tile[], Tile[], Tile[], Tile[]]
    kongNewHands[playerIndex] = kongFinalHand

    const kongNewDiscardPiles = [...kongRepMatch.discardPiles] as [Tile[], Tile[], Tile[], Tile[]]
    kongNewDiscardPiles[playerIndex] = [
      ...kongRepMatch.discardPiles[playerIndex],
      kongDiscardedTile,
    ]

    const kongNewStatus =
      remainingWallTiles(kongRepMatch.wall).filter((t) => !isBonusTile(t)).length === 0
        ? 'draw'
        : kongRepMatch.status

    return {
      ...kongRepMatch,
      hands: kongNewHands,
      discardPiles: kongNewDiscardPiles,
      declaredSets: newDeclaredSets,
      status: kongNewStatus,
      winner: null,
      pendingClaim:
        kongNewStatus === 'playing'
          ? {
              npcPlayerIndex: playerIndex,
              tile: kongDiscardedTile,
              remainingNpcTurns: [1, 2, 3].filter((n) => n > playerIndex),
            }
          : null,
      lastDiscardPlayerIndex: playerIndex,
      lastAction: { kind: 'discard', playerIndex, tile: kongDiscardedTile },
    }
  }

  // NPC promotes a declared Pung to a Kong when drawing the matching fourth tile
  const pungSetIndex = mb.declaredSets[playerIndex].findIndex(
    (set) =>
      set.tiles.length === 3 &&
      set.tiles.every((t) => tilesMatch(t, set.tiles[0])) &&
      tilesMatch(set.tiles[0], finalTile)
  )
  if (pungSetIndex !== -1) {
    const pungTile = finalTile

    let removedFromHand = false
    const handAfterPromotion = hand.filter((t) => {
      if (!removedFromHand && tilesMatch(t, pungTile)) {
        removedFromHand = true
        return false
      }
      return true
    })

    const promDeclaredSets = [...mb.declaredSets] as [
      DeclaredSet[],
      DeclaredSet[],
      DeclaredSet[],
      DeclaredSet[],
    ]
    promDeclaredSets[playerIndex] = mb.declaredSets[playerIndex].map((set, i) =>
      i === pungSetIndex ? { tiles: [pungTile, pungTile, pungTile, pungTile] } : set
    )

    const { match: promRepMatch, replacementTile: promRepTile } = drawReplacement(mb, playerIndex)
    const handWithPromReplacement = [...handAfterPromotion, promRepTile]

    if (canWinWithHand(handWithPromReplacement, promDeclaredSets[playerIndex].length)) {
      const promWinHands = [...promRepMatch.hands] as [Tile[], Tile[], Tile[], Tile[]]
      promWinHands[playerIndex] = handWithPromReplacement
      return {
        ...promRepMatch,
        hands: promWinHands,
        declaredSets: promDeclaredSets,
        status: 'win',
        winner: playerIndex,
        pendingClaim: null,
        lastDiscardPlayerIndex: null,
        lastAction: { kind: 'mahjong', playerIndex },
      }
    }

    const promDiscardIdx = pickDiscardIndex(
      handWithPromReplacement,
      promRepMatch.difficulty,
      promRepMatch.discardPiles.flat(),
      npcWindContext(promRepMatch, playerIndex),
      promDeclaredSets[playerIndex].length,
      opponentDeclaredSetsFor(promRepMatch, playerIndex),
      remainingWallTiles(promRepMatch.wall).length,
      npcIsAhead(promRepMatch, playerIndex)
    )
    const promDiscardedTile = handWithPromReplacement[promDiscardIdx]
    const promFinalHand = handWithPromReplacement.filter((_, i) => i !== promDiscardIdx)

    const promNewHands = [...promRepMatch.hands] as [Tile[], Tile[], Tile[], Tile[]]
    promNewHands[playerIndex] = promFinalHand

    const promNewDiscardPiles = [...promRepMatch.discardPiles] as [Tile[], Tile[], Tile[], Tile[]]
    promNewDiscardPiles[playerIndex] = [
      ...promRepMatch.discardPiles[playerIndex],
      promDiscardedTile,
    ]

    const promNewStatus =
      remainingWallTiles(promRepMatch.wall).filter((t) => !isBonusTile(t)).length === 0
        ? 'draw'
        : promRepMatch.status

    return {
      ...promRepMatch,
      hands: promNewHands,
      discardPiles: promNewDiscardPiles,
      declaredSets: promDeclaredSets,
      status: promNewStatus,
      winner: null,
      pendingClaim:
        promNewStatus === 'playing'
          ? {
              npcPlayerIndex: playerIndex,
              tile: promDiscardedTile,
              remainingNpcTurns: [1, 2, 3].filter((n) => n > playerIndex),
            }
          : null,
      lastDiscardPlayerIndex: playerIndex,
      lastAction: { kind: 'discard', playerIndex, tile: promDiscardedTile },
    }
  }

  const discardIdx = pickDiscardIndex(
    hand,
    mb.difficulty,
    mb.discardPiles.flat(),
    npcWindContext(mb, playerIndex),
    mb.declaredSets[playerIndex].length,
    opponentDeclaredSetsFor(mb, playerIndex),
    remainingWallTiles(mb.wall).length,
    npcIsAhead(mb, playerIndex)
  )
  const discardedTile = hand[discardIdx]
  const finalHandAfterDiscard = hand.filter((_, i) => i !== discardIdx)

  const newHands = [...mb.hands] as [Tile[], Tile[], Tile[], Tile[]]
  newHands[playerIndex] = finalHandAfterDiscard

  const newDiscardPiles = [...mb.discardPiles] as [Tile[], Tile[], Tile[], Tile[]]
  newDiscardPiles[playerIndex] = [...mb.discardPiles[playerIndex], discardedTile]

  const newStatus =
    remainingWallTiles(mb.wall).filter((t) => !isBonusTile(t)).length === 0 ? 'draw' : mb.status

  return {
    ...mb,
    hands: newHands,
    discardPiles: newDiscardPiles,
    status: newStatus,
    winner: null,
    pendingClaim:
      newStatus === 'playing'
        ? {
            npcPlayerIndex: playerIndex,
            tile: discardedTile,
            remainingNpcTurns: [1, 2, 3].filter((n) => n > playerIndex),
          }
        : null,
    lastDiscardPlayerIndex: playerIndex,
    lastAction: {
      kind: 'discard',
      playerIndex,
      tile: discardedTile,
      ...(bonusTiles.length > 0 ? { drawnBonusTiles: bonusTiles } : {}),
    },
  }
}

export function canClaimMahjong(match: Match): boolean {
  if (!match.pendingClaim) return false
  const { tile } = match.pendingClaim
  return canWinWithHand([...match.hands[0], tile], match.declaredSets[0].length)
}

export function claimMahjong(match: Match): Match {
  if (!canClaimMahjong(match)) return match
  const { npcPlayerIndex, tile } = match.pendingClaim!
  const newDiscardPiles = [...match.discardPiles] as [Tile[], Tile[], Tile[], Tile[]]
  newDiscardPiles[npcPlayerIndex] = match.discardPiles[npcPlayerIndex].slice(0, -1)
  return {
    ...match,
    hands: [sortHand([...match.hands[0], tile]), match.hands[1], match.hands[2], match.hands[3]],
    discardPiles: newDiscardPiles,
    pendingClaim: null,
    status: 'win',
    winner: 0,
    lastDiscardPlayerIndex: null,
    lastAction: { kind: 'mahjong', playerIndex: 0 },
  }
}

export function canDeclareWin(match: Match): boolean {
  return canWinWithHand(match.hands[0], match.declaredSets[0].length)
}

export function declareMahjong(match: Match): Match {
  if (!canDeclareWin(match)) return match
  return { ...match, status: 'win', winner: 0, lastAction: { kind: 'mahjong', playerIndex: 0 } }
}

export function npcCanClaimMahjong(match: Match, playerIndex: number): boolean {
  if (match.lastDiscardPlayerIndex === null || match.lastDiscardPlayerIndex === playerIndex)
    return false
  const pile = match.discardPiles[match.lastDiscardPlayerIndex]
  if (pile.length === 0) return false
  const tile = pile[pile.length - 1]
  return canWinWithHand([...match.hands[playerIndex], tile], match.declaredSets[playerIndex].length)
}

export function npcClaimMahjong(match: Match, playerIndex: number): Match {
  const discardingPlayer = match.lastDiscardPlayerIndex!
  const pile = match.discardPiles[discardingPlayer]
  const tile = pile[pile.length - 1]
  const newDiscardPiles = [...match.discardPiles] as [Tile[], Tile[], Tile[], Tile[]]
  newDiscardPiles[discardingPlayer] = pile.slice(0, -1)
  const newHands = [...match.hands] as [Tile[], Tile[], Tile[], Tile[]]
  newHands[playerIndex] = [...match.hands[playerIndex], tile]
  return {
    ...match,
    hands: newHands,
    discardPiles: newDiscardPiles,
    status: 'win',
    winner: playerIndex,
    pendingClaim: null,
    lastDiscardPlayerIndex: null,
    lastAction: { kind: 'mahjong', playerIndex },
  }
}

export function npcCanClaimPung(match: Match, playerIndex: number): boolean {
  if (match.lastDiscardPlayerIndex === null || match.lastDiscardPlayerIndex === playerIndex)
    return false
  const pile = match.discardPiles[match.lastDiscardPlayerIndex]
  if (pile.length === 0) return false
  const tile = pile[pile.length - 1]
  const hand = match.hands[playerIndex]
  if (hand.filter((t) => tilesMatch(t, tile)).length < 2) return false
  return shouldClaimPung(
    hand,
    tile,
    match.difficulty,
    match.declaredSets[playerIndex].length,
    npcIsAhead(match, playerIndex)
  )
}

export function npcClaimPung(match: Match, playerIndex: number): Match {
  const discardingPlayer = match.lastDiscardPlayerIndex!
  const pile = match.discardPiles[discardingPlayer]
  const tile = pile[pile.length - 1]

  let removed = 0
  const handAfterClaim = match.hands[playerIndex].filter((t) => {
    if (removed < 2 && tilesMatch(t, tile)) {
      removed++
      return false
    }
    return true
  })

  const discardIdx = pickDiscardIndex(
    handAfterClaim,
    match.difficulty,
    match.discardPiles.flat(),
    npcWindContext(match, playerIndex),
    match.declaredSets[playerIndex].length + 1,
    opponentDeclaredSetsFor(match, playerIndex),
    remainingWallTiles(match.wall).length,
    npcIsAhead(match, playerIndex)
  )
  const discardedTile = handAfterClaim[discardIdx]
  const finalHand = handAfterClaim.filter((_, i) => i !== discardIdx)

  const newHands = [...match.hands] as [Tile[], Tile[], Tile[], Tile[]]
  newHands[playerIndex] = finalHand

  const newDiscardPiles = [...match.discardPiles] as [Tile[], Tile[], Tile[], Tile[]]
  newDiscardPiles[discardingPlayer] = pile.slice(0, -1)
  newDiscardPiles[playerIndex] = [...match.discardPiles[playerIndex], discardedTile]

  const newDeclaredSets = [...match.declaredSets] as [
    DeclaredSet[],
    DeclaredSet[],
    DeclaredSet[],
    DeclaredSet[],
  ]
  newDeclaredSets[playerIndex] = [...match.declaredSets[playerIndex], { tiles: [tile, tile, tile] }]

  return {
    ...match,
    hands: newHands,
    discardPiles: newDiscardPiles,
    declaredSets: newDeclaredSets,
    pendingClaim: {
      npcPlayerIndex: playerIndex,
      tile: discardedTile,
      remainingNpcTurns: [1, 2, 3].filter((n) => n > playerIndex),
    },
    lastDiscardPlayerIndex: playerIndex,
    lastAction: { kind: 'discard', playerIndex, tile: discardedTile },
  }
}

// Chow can only be claimed from the left-hand neighbor (the player who discards just before this player).
export function npcCanClaimChow(match: Match, playerIndex: number): boolean {
  const leftNeighbor = (playerIndex + 3) % 4
  if (match.lastDiscardPlayerIndex !== leftNeighbor) return false
  const pile = match.discardPiles[leftNeighbor]
  if (pile.length === 0) return false
  const tile = pile[pile.length - 1]
  const hand = match.hands[playerIndex]
  return shouldClaimChow(
    hand,
    tile,
    match.difficulty,
    match.declaredSets[playerIndex].length,
    npcIsAhead(match, playerIndex)
  )
}

export function npcClaimChow(match: Match, playerIndex: number): Match {
  const discardingPlayer = match.lastDiscardPlayerIndex!
  const pile = match.discardPiles[discardingPlayer]
  const tile = pile[pile.length - 1]
  const hand = match.hands[playerIndex]
  const declaredMeldCount = match.declaredSets[playerIndex].length

  if (tile.type !== 'suit') return match
  const { suit, value } = tile as { type: 'suit'; suit: string; value: number }
  const has = (v: number) =>
    hand.some(
      (t) =>
        t.type === 'suit' &&
        (t as { suit: string; value: number }).suit === suit &&
        (t as { suit: string; value: number }).value === v
    )
  const seqOf = (a: number, b: number, c: number): Tile[] => [
    { type: 'suit', suit, value: a } as Tile,
    { type: 'suit', suit, value: b } as Tile,
    { type: 'suit', suit, value: c } as Tile,
  ]
  const sequences: Tile[][] = []
  if (value >= 3 && has(value - 2) && has(value - 1))
    sequences.push(seqOf(value - 2, value - 1, value))
  if (value >= 2 && value <= 8 && has(value - 1) && has(value + 1))
    sequences.push(seqOf(value - 1, value, value + 1))
  if (value <= 7 && has(value + 1) && has(value + 2))
    sequences.push(seqOf(value, value + 1, value + 2))
  if (sequences.length === 0) return match

  let bestSeq = sequences[0]
  let bestShanten = Infinity
  for (const seq of sequences) {
    const toRemove = seq.filter((t) => !tilesMatch(t, tile))
    let remaining = [...hand]
    for (const t of toRemove) {
      const idx = remaining.findIndex((r) => tilesMatch(r, t))
      if (idx !== -1) remaining.splice(idx, 1)
    }
    const sh = calculateShanten(remaining, declaredMeldCount + 1)
    if (sh < bestShanten) {
      bestShanten = sh
      bestSeq = seq
    }
  }

  const toRemove = bestSeq.filter((t) => !tilesMatch(t, tile))
  const handAfterClaim = [...hand]
  for (const t of toRemove) {
    const idx = handAfterClaim.findIndex((h) => tilesMatch(h, t))
    if (idx !== -1) handAfterClaim.splice(idx, 1)
  }

  const newDeclaredSets = [...match.declaredSets] as [
    DeclaredSet[],
    DeclaredSet[],
    DeclaredSet[],
    DeclaredSet[],
  ]
  newDeclaredSets[playerIndex] = [...match.declaredSets[playerIndex], { tiles: bestSeq }]

  const discardIdx = pickDiscardIndex(
    handAfterClaim,
    match.difficulty,
    match.discardPiles.flat(),
    npcWindContext(match, playerIndex),
    newDeclaredSets[playerIndex].length,
    opponentDeclaredSetsFor(match, playerIndex),
    remainingWallTiles(match.wall).length,
    npcIsAhead(match, playerIndex)
  )
  const discardedTile = handAfterClaim[discardIdx]
  const finalHand = handAfterClaim.filter((_, i) => i !== discardIdx)

  const newHands = [...match.hands] as [Tile[], Tile[], Tile[], Tile[]]
  newHands[playerIndex] = finalHand

  const newDiscardPiles = [...match.discardPiles] as [Tile[], Tile[], Tile[], Tile[]]
  newDiscardPiles[discardingPlayer] = pile.slice(0, -1)
  newDiscardPiles[playerIndex] = [...match.discardPiles[playerIndex], discardedTile]

  return {
    ...match,
    hands: newHands,
    discardPiles: newDiscardPiles,
    declaredSets: newDeclaredSets,
    pendingClaim: {
      npcPlayerIndex: playerIndex,
      tile: discardedTile,
      remainingNpcTurns: [1, 2, 3].filter((n) => n > playerIndex),
    },
    lastDiscardPlayerIndex: playerIndex,
    lastAction: { kind: 'discard', playerIndex, tile: discardedTile },
  }
}

export function npcCanClaimKong(match: Match, playerIndex: number): boolean {
  if (match.lastDiscardPlayerIndex === null || match.lastDiscardPlayerIndex === playerIndex)
    return false
  const pile = match.discardPiles[match.lastDiscardPlayerIndex]
  if (pile.length === 0) return false
  const tile = pile[pile.length - 1]
  const hasThreeInHand = match.hands[playerIndex].filter((t) => tilesMatch(t, tile)).length >= 3
  // Melded Kong: NPC has a declared Pung of the discarded tile
  const hasDeclaredPung = match.declaredSets[playerIndex].some(
    (set) => set.tiles.length === 3 && !set.concealed && set.tiles.every((t) => tilesMatch(t, tile))
  )
  if (!hasThreeInHand && !hasDeclaredPung) return false
  return shouldClaimKongOnDiscard(
    match.hands[playerIndex],
    match.difficulty,
    match.declaredSets[playerIndex].length,
    npcIsAhead(match, playerIndex)
  )
}

export function npcClaimKong(match: Match, playerIndex: number): Match {
  const discardingPlayer = match.lastDiscardPlayerIndex!
  const pile = match.discardPiles[discardingPlayer]
  const tile = pile[pile.length - 1]

  const meldedPungIndex = match.declaredSets[playerIndex].findIndex(
    (set) => set.tiles.length === 3 && !set.concealed && set.tiles.every((t) => tilesMatch(t, tile))
  )
  const isMeldedKong = meldedPungIndex !== -1

  let handAfterClaim: Tile[]
  const newDeclaredSets = [...match.declaredSets] as [
    DeclaredSet[],
    DeclaredSet[],
    DeclaredSet[],
    DeclaredSet[],
  ]

  if (isMeldedKong) {
    handAfterClaim = match.hands[playerIndex]
    newDeclaredSets[playerIndex] = match.declaredSets[playerIndex].map((set, i) =>
      i === meldedPungIndex ? { tiles: [tile, tile, tile, tile] } : set
    )
  } else {
    let removed = 0
    handAfterClaim = match.hands[playerIndex].filter((t) => {
      if (removed < 3 && tilesMatch(t, tile)) {
        removed++
        return false
      }
      return true
    })
    newDeclaredSets[playerIndex] = [
      ...match.declaredSets[playerIndex],
      { tiles: [tile, tile, tile, tile] },
    ]
  }

  const newDiscardPiles = [...match.discardPiles] as [Tile[], Tile[], Tile[], Tile[]]
  newDiscardPiles[discardingPlayer] = pile.slice(0, -1)

  const { match: repMatch, replacementTile } = drawReplacement(match, playerIndex)
  const handWithReplacement = [...handAfterClaim, replacementTile]

  if (canWinWithHand(handWithReplacement, newDeclaredSets[playerIndex].length)) {
    const newHands = [...repMatch.hands] as [Tile[], Tile[], Tile[], Tile[]]
    newHands[playerIndex] = handWithReplacement
    return {
      ...repMatch,
      hands: newHands,
      discardPiles: newDiscardPiles,
      declaredSets: newDeclaredSets,
      status: 'win',
      winner: playerIndex,
      pendingClaim: null,
      lastDiscardPlayerIndex: null,
      lastAction: { kind: 'mahjong', playerIndex },
    }
  }

  const discardIdx = pickDiscardIndex(
    handWithReplacement,
    repMatch.difficulty,
    repMatch.discardPiles.flat(),
    npcWindContext(repMatch, playerIndex),
    newDeclaredSets[playerIndex].length,
    opponentDeclaredSetsFor(repMatch, playerIndex),
    remainingWallTiles(repMatch.wall).length,
    npcIsAhead(repMatch, playerIndex)
  )
  const discardedTile = handWithReplacement[discardIdx]
  const finalHand = handWithReplacement.filter((_, i) => i !== discardIdx)

  const newHands = [...repMatch.hands] as [Tile[], Tile[], Tile[], Tile[]]
  newHands[playerIndex] = finalHand
  newDiscardPiles[playerIndex] = [...repMatch.discardPiles[playerIndex], discardedTile]

  return {
    ...repMatch,
    hands: newHands,
    discardPiles: newDiscardPiles,
    declaredSets: newDeclaredSets,
    pendingClaim: {
      npcPlayerIndex: playerIndex,
      tile: discardedTile,
      remainingNpcTurns: [1, 2, 3].filter((n) => n > playerIndex),
    },
    lastDiscardPlayerIndex: playerIndex,
    lastAction: { kind: 'discard', playerIndex, tile: discardedTile },
  }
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
    humanMustDiscard: false,
    lastDiscardPlayerIndex: 0,
    lastAction: { kind: 'discard', playerIndex: 0, tile },
  }
}
