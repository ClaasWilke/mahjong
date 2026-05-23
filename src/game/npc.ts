import { calculateShanten } from './shanten'
import type { Tile } from './tile'

export type NpcDifficulty = 'random' | 'defensive' | 'offensive' | 'expert'

// Expert shifts posture based on score standing: offensive when behind, defensive when ahead.
function resolvePosture(
  difficulty: NpcDifficulty,
  isAhead: boolean
): 'random' | 'defensive' | 'offensive' {
  if (difficulty === 'expert') return isAhead ? 'defensive' : 'offensive'
  return difficulty as 'random' | 'defensive' | 'offensive'
}

function tilesMatch(a: Tile, b: Tile): boolean {
  if (a.type !== b.type) return false
  if (a.type === 'suit' && b.type === 'suit') return a.suit === b.suit && a.value === b.value
  if (a.type === 'wind' && b.type === 'wind') return a.wind === b.wind
  if (a.type === 'dragon' && b.type === 'dragon') return a.dragon === b.dragon
  return false
}

// Counts how many other tiles in the hand connect to the tile at `index`.
// Connections: identical tiles (Pung/pair potential) and same-suit tiles
// within distance 2 (sequence potential).
function countConnections(hand: Tile[], index: number): number {
  const tile = hand[index]
  let count = 0
  for (let i = 0; i < hand.length; i++) {
    if (i === index) continue
    const other = hand[i]
    if (tilesMatch(tile, other)) {
      count++
    } else if (
      tile.type === 'suit' &&
      other.type === 'suit' &&
      tile.suit === other.suit &&
      Math.abs(tile.value - other.value) <= 2
    ) {
      count++
    }
  }
  return count
}

// Returns true if claiming a Kong on a discard is worth it.
// Defensive posture: skip when hand is near-tenpai (shanten ≤ 1) and fully concealed —
// forfeiting the All-Concealed bonus (+10 pts) outweighs the Kong's gain.
// Expert: resolves to defensive when ahead, offensive when behind.
export function shouldClaimKongOnDiscard(
  hand: Tile[],
  difficulty: NpcDifficulty = 'offensive',
  declaredMeldCount: number = 0,
  isAhead: boolean = false
): boolean {
  const posture = resolvePosture(difficulty, isAhead)
  if (posture !== 'defensive') return true
  if (declaredMeldCount > 0) return true // All-Concealed already lost
  return calculateShanten(hand, 0) > 1
}

// Defensive posture: never claim. Random: always claim.
// Offensive posture: refuse when in tenpai; otherwise require ≥ threshold connected tiles.
// Expert: resolves to defensive when ahead, offensive when behind.
export function shouldClaimPung(
  hand: Tile[],
  tile: Tile,
  difficulty: NpcDifficulty = 'offensive',
  declaredMeldCount: number = 0,
  isAhead: boolean = false
): boolean {
  const posture = resolvePosture(difficulty, isAhead)
  if (posture === 'defensive') return false
  if (posture === 'random') return true
  if (calculateShanten(hand, declaredMeldCount) === 0) return false
  let removed = 0
  const remaining = hand.filter((t) => {
    if (removed < 2 && tilesMatch(t, tile)) {
      removed++
      return false
    }
    return true
  })
  const connectedCount = remaining.filter((_, i) => countConnections(remaining, i) > 0).length
  // High-value Pungs (terminal/honour, worth 4 pts) use a lower threshold than simples (worth 2 pts)
  const threshold = isTerminalOrHonour(tile) ? 3 : 4
  return connectedCount >= threshold
}

// Returns all sequences the NPC can form using the discarded tile and tiles in hand.
function findChowSequences(hand: Tile[], tile: Tile): Tile[][] {
  if (tile.type !== 'suit') return []
  const { suit, value } = tile as { type: 'suit'; suit: string; value: number }
  const has = (v: number) =>
    hand.some(
      (t) =>
        t.type === 'suit' &&
        (t as { suit: string; value: number }).suit === suit &&
        (t as { suit: string; value: number }).value === v
    )
  const seq = (a: number, b: number, c: number): Tile[] => [
    { type: 'suit', suit, value: a } as Tile,
    { type: 'suit', suit, value: b } as Tile,
    { type: 'suit', suit, value: c } as Tile,
  ]
  const sequences: Tile[][] = []
  if (value >= 3 && has(value - 2) && has(value - 1))
    sequences.push(seq(value - 2, value - 1, value))
  if (value >= 2 && value <= 8 && has(value - 1) && has(value + 1))
    sequences.push(seq(value - 1, value, value + 1))
  if (value <= 7 && has(value + 1) && has(value + 2))
    sequences.push(seq(value, value + 1, value + 2))
  return sequences
}

// Returns true if claiming a Chow of `tile` from a discard is worth it.
// Defensive posture: never claim. Random: claim whenever a sequence exists.
// Offensive posture: tenpai protection applies; only claim when a sequence lowers shanten.
// Expert: resolves to defensive when ahead, offensive when behind.
export function shouldClaimChow(
  hand: Tile[],
  tile: Tile,
  difficulty: NpcDifficulty = 'offensive',
  declaredMeldCount: number = 0,
  isAhead: boolean = false
): boolean {
  const posture = resolvePosture(difficulty, isAhead)
  if (posture === 'defensive') return false
  const sequences = findChowSequences(hand, tile)
  if (sequences.length === 0) return false
  if (posture === 'random') return true
  const currentShanten = calculateShanten(hand, declaredMeldCount)
  if (currentShanten === 0) return false
  for (const seq of sequences) {
    const toRemove = seq.filter((t) => !tilesMatch(t, tile))
    let remaining = [...hand]
    for (const t of toRemove) {
      const idx = remaining.findIndex((r) => tilesMatch(r, t))
      if (idx !== -1) remaining.splice(idx, 1)
    }
    if (calculateShanten(remaining, declaredMeldCount + 1) < currentShanten) return true
  }
  return false
}

function tileKey(tile: Tile): string {
  if (tile.type === 'suit') return `${tile.suit}-${tile.value}`
  if (tile.type === 'wind') return `wind-${tile.wind}`
  return `dragon-${tile.dragon}`
}

function isSimple(tile: Tile): boolean {
  return tile.type === 'suit' && tile.value >= 2 && tile.value <= 8
}

function isTerminalOrHonour(tile: Tile): boolean {
  if (tile.type !== 'suit') return true
  return tile.value === 1 || tile.value === 9
}

function isSafe(tile: Tile, knownDiscards: Tile[]): boolean {
  const key = tileKey(tile)
  return knownDiscards.filter((t) => tileKey(t) === key).length >= 3
}

// Returns true if discarding `tile` would feed an opponent who has ≥2 declared melds in the
// same suit, indicating they are concentrating on that suit and tile may complete their hand.
function isOpponentDangerous(tile: Tile, opponentDeclaredSets: Tile[][][]): boolean {
  if (tile.type !== 'suit') return false
  const tileSuit = (tile as { type: 'suit'; suit: string }).suit
  for (const sets of opponentDeclaredSets) {
    const suitMatchCount = sets.filter((set) =>
      set.every((t) => t.type === 'suit' && (t as { suit: string }).suit === tileSuit)
    ).length
    if (suitMatchCount >= 2) return true
  }
  return false
}

// Returns the dominant suit if ≥9 tiles of one suit are in the hand (Full Flush threshold).
function dominantSuit(hand: Tile[]): string | null {
  const counts: Record<string, number> = {}
  for (const tile of hand) {
    if (tile.type === 'suit') counts[tile.suit] = (counts[tile.suit] ?? 0) + 1
  }
  for (const [suit, n] of Object.entries(counts)) {
    if (n >= 9) return suit
  }
  return null
}

// Counts tile types that appear ≥2 times in the hand (pairs/triplets).
function pairGroupCount(hand: Tile[]): number {
  const counts: Record<string, number> = {}
  for (const tile of hand) counts[tileKey(tile)] = (counts[tileKey(tile)] ?? 0) + 1
  return Object.values(counts).filter((n) => n >= 2).length
}

function hasPairInHand(hand: Tile[], index: number): boolean {
  const tile = hand[index]
  return hand.some((other, i) => i !== index && tilesMatch(tile, other))
}

// Estimates the maximum scoring potential of a hand if completed optimally.
// Used as a tiebreaker among shanten-equal discard candidates.
function pungScoreValue(tile: Tile): number {
  if (tile.type === 'dragon') return 8 // concealed Dragon Pung
  if (tile.type !== 'suit') return 4 // concealed Wind Pung
  return tile.value === 1 || tile.value === 9 ? 4 : 2 // terminal vs simple
}

function estimateHandScorePotential(hand: Tile[], windContext: WindContext = {}): number {
  const counts: Record<string, number> = {}
  for (const tile of hand) counts[tileKey(tile)] = (counts[tileKey(tile)] ?? 0) + 1

  let score = 0

  // Weighted Pung potential: each tile contributes pungValue × min(count, 3) / 3
  for (const [key, count] of Object.entries(counts)) {
    const tile = hand.find((t) => tileKey(t) === key)!
    score += pungScoreValue(tile) * (Math.min(count, 3) / 3)
  }

  // Wind bonuses for seat/prevailing wind pairs or triplets
  const { seatWind, prevailingWind } = windContext
  for (const [key, count] of Object.entries(counts)) {
    if (count < 2) continue
    const tile = hand.find((t) => tileKey(t) === key)!
    if (tile.type === 'wind') {
      if (seatWind && tile.wind === seatWind) score += 2
      if (prevailingWind && tile.wind === prevailingWind) score += 2
    }
  }

  // Flush bonuses
  const suitTiles = hand.filter((t) => t.type === 'suit')
  const honours = hand.filter((t) => t.type !== 'suit')
  const suits = new Set(suitTiles.map((t) => (t as { suit: string }).suit))
  if (suits.size === 1 && honours.length === 0)
    score += 12 // Full Flush
  else if (suits.size === 1 && honours.length > 0) score += 4 // Half Flush

  return score
}

export interface WindContext {
  seatWind?: string
  prevailingWind?: string
}

// Returns the index of the tile the NPC should discard.
// Late-wall mode (defensive ≤20 tiles, offensive ≤10 tiles): discard safe tiles only;
// fall back to normal logic if no safe tile is available.
// Normal mode — tile whose removal minimises the remaining hand's shanten number;
// among ties:
//   1. safe tiles (3 copies already discarded — dead, no Pung/pair possible) first
//   2. opponent-dangerous tiles avoided (defensive only: suits where any opponent has ≥2 declared melds)
//   3. Full Flush pursuit: off-suit tiles first
//   4. All Pungs pursuit: non-pair tiles first
//   5. seat/prevailing-wind tiles retained (not discarded when avoidable)
//   6. simples before terminals/honours (higher Pung-scoring potential)
// Random: any tile chosen at random.
export function pickDiscardIndex(
  hand: Tile[],
  difficulty: NpcDifficulty = 'offensive',
  knownDiscards: Tile[] = [],
  windContext: WindContext = {},
  declaredMeldCount: number = 0,
  opponentDeclaredSets: Tile[][][] = [],
  tilesRemaining: number = 136,
  isAhead: boolean = false
): number {
  const posture = resolvePosture(difficulty, isAhead)
  if (posture === 'random') {
    return Math.floor(Math.random() * hand.length)
  }

  // Late-wall mode: override shanten logic and only consider safe tiles
  const lateWallThreshold = posture === 'defensive' ? 20 : 10
  const inLateWall = tilesRemaining <= lateWallThreshold
  const safeIndices = hand.map((_, i) => i).filter((i) => isSafe(hand[i], knownDiscards))

  let candidates: number[]
  if (inLateWall && safeIndices.length > 0) {
    candidates = safeIndices
  } else {
    const shantenValues = hand.map((_, i) =>
      calculateShanten(
        hand.filter((__, j) => j !== i),
        declaredMeldCount
      )
    )
    const minShanten = Math.min(...shantenValues)
    candidates = shantenValues.reduce<number[]>((acc, s, i) => {
      if (s === minShanten) acc.push(i)
      return acc
    }, [])
    const safeCandidates = candidates.filter((i) => isSafe(hand[i], knownDiscards))
    if (safeCandidates.length > 0) candidates = safeCandidates
  }
  const afterSafety = candidates

  // Opponent danger (defensive posture only): avoid suits where any opponent has ≥2 declared melds
  const safeDangerCandidates =
    posture === 'defensive'
      ? afterSafety.filter((i) => !isOpponentDangerous(hand[i], opponentDeclaredSets))
      : []
  const afterDanger = safeDangerCandidates.length > 0 ? safeDangerCandidates : afterSafety

  // Full Flush pursuit: if ≥9 tiles of one suit, discard off-suit tiles first
  const suit = dominantSuit(hand)
  const flushCandidates = suit
    ? afterDanger.filter(
        (i) => hand[i].type !== 'suit' || (hand[i] as { suit: string }).suit !== suit
      )
    : []
  const afterFlush = flushCandidates.length > 0 ? flushCandidates : afterDanger

  // All Pungs pursuit: if ≥4 pairs/triplets, discard non-pair tiles first
  const allPungsCandidates =
    pairGroupCount(hand) >= 4 ? afterFlush.filter((i) => !hasPairInHand(hand, i)) : []
  const afterAllPungs = allPungsCandidates.length > 0 ? allPungsCandidates : afterFlush

  // Wind retention: avoid discarding seat/prevailing wind tiles when alternatives exist
  const { seatWind, prevailingWind } = windContext
  const nonWindCandidates = afterAllPungs.filter((i) => {
    const t = hand[i]
    if (t.type !== 'wind') return true
    if (seatWind && t.wind === seatWind) return false
    if (prevailingWind && t.wind === prevailingWind) return false
    return true
  })
  const afterWind = nonWindCandidates.length > 0 ? nonWindCandidates : afterAllPungs

  const simpleCandidates = afterWind.filter((i) => isSimple(hand[i]))
  const afterSimples = simpleCandidates.length > 0 ? simpleCandidates : afterWind

  // Dragon retention (offensive posture only — S125): among non-simple candidates, avoid
  // discarding a dragon tile when non-dragon alternatives exist.
  const nonDragonCandidates =
    posture === 'offensive' ? afterSimples.filter((i) => hand[i].type !== 'dragon') : []
  const afterDragonRetention = nonDragonCandidates.length > 0 ? nonDragonCandidates : afterSimples

  // Score-projected discard (offensive posture only — S123): prefer the discard path that
  // leaves the hand with the highest estimated scoring potential.
  let afterScoreProjection = afterDragonRetention
  if (posture === 'offensive' && afterDragonRetention.length > 1) {
    const projectedScores = afterDragonRetention.map((i) =>
      estimateHandScorePotential(
        hand.filter((_, j) => j !== i),
        windContext
      )
    )
    const maxProjected = Math.max(...projectedScores)
    const scoreCandidates = afterDragonRetention.filter(
      (_, j) => projectedScores[j] === maxProjected
    )
    if (scoreCandidates.length < afterDragonRetention.length) afterScoreProjection = scoreCandidates
  }

  // Final tiebreaker: fewest connections — among equally-ranked tiles discard the
  // most isolated one (preserves prior behaviour when shanten values are tied).
  const connCounts = afterScoreProjection.map((i) => countConnections(hand, i))
  const minConn = Math.min(...connCounts)
  const finalCandidates = afterScoreProjection.filter((_, j) => connCounts[j] === minConn)
  return finalCandidates[Math.floor(Math.random() * finalCandidates.length)]
}
