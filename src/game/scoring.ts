import type { Tile, SuitTile, BonusTile } from './tile'
import type { DeclaredSet } from './match'
import { decomposeWinningHand, isSevenPairsHand } from './winning-hand'

export interface ScoreLine {
  label: string
  points: number
  tiles?: (Tile | BonusTile)[]
}

export interface ScoreBreakdown {
  lines: ScoreLine[]
  total: number
}

export interface ScoreContext {
  seatWind?: 'east' | 'south' | 'west' | 'north'
  prevailingWind?: 'east' | 'south' | 'west' | 'north'
  revealedBonusTiles?: BonusTile[]
}

function tileLabel(tile: Tile): string {
  if (tile.type === 'suit') {
    const suit = { bamboo: 'Bamboo', circles: 'Circle', characters: 'Character' }[tile.suit]
    return `${suit} ${tile.value}`
  }
  if (tile.type === 'wind') {
    const w = tile.wind
    return `${w.charAt(0).toUpperCase()}${w.slice(1)} Wind`
  }
  const d = tile.dragon
  return `${d.charAt(0).toUpperCase()}${d.slice(1)} Dragon`
}

function isTerminalOrHonour(tile: Tile): boolean {
  if (tile.type !== 'suit') return true
  return tile.value === 1 || tile.value === 9
}

function tilesMatch(a: Tile, b: Tile): boolean {
  if (a.type !== b.type) return false
  if (a.type === 'suit' && b.type === 'suit') return a.suit === b.suit && a.value === b.value
  if (a.type === 'wind' && b.type === 'wind') return a.wind === b.wind
  if (a.type === 'dragon' && b.type === 'dragon') return a.dragon === b.dragon
  return false
}

function isPung(meldOrSet: Tile[]): boolean {
  const tile = meldOrSet[0]
  return meldOrSet.length >= 3 && meldOrSet.every((t) => tilesMatch(t, tile))
}

function allTiles(declaredSets: DeclaredSet[], winnerHand: Tile[]): Tile[] {
  return [...declaredSets.flatMap((s) => s.tiles), ...winnerHand]
}

export function calculateScore(
  declaredSets: DeclaredSet[],
  winnerHand: Tile[] = [],
  context: ScoreContext = {}
): ScoreBreakdown {
  const lines: ScoreLine[] = [{ label: 'Base', points: 8 }]

  // ── Per-set scoring ──────────────────────────────────────────────────────────
  for (const set of declaredSets) {
    const tile = set.tiles[0]
    // Chows (sequences) score 0 in basic scoring
    if (!set.tiles.every((t) => tilesMatch(t, tile))) continue

    const isKong = set.tiles.length === 4
    const isConcealed = set.concealed ?? false
    const highValue = isTerminalOrHonour(tile)
    const name = tileLabel(tile)

    let points: number
    let label: string

    if (isKong && isConcealed) {
      points = highValue ? 16 : 8
      label = `Concealed Kong of ${name}`
    } else if (isKong) {
      points = highValue ? 8 : 4
      label = `Kong of ${name}`
    } else {
      points = highValue ? 4 : 2
      label = `Pung of ${name}`
    }

    lines.push({ label, points, tiles: set.tiles })
  }

  // ── Concealed Pungs in hand ──────────────────────────────────────────────────
  // Use the actual winning decomposition so tiles shared between a Chow and the pair
  // are never mistaken for a Pung (e.g. Chow 7-9 + Pair 9 share three copies of 9).
  const decomposed = winnerHand.length > 0 ? decomposeWinningHand(winnerHand) : null
  if (decomposed) {
    for (const meld of decomposed.melds) {
      const tile = meld[0]
      if (isPung(meld)) {
        const highValue = isTerminalOrHonour(tile)
        const name = tileLabel(tile)
        lines.push({
          label: `Concealed Pung of ${name}`,
          points: highValue ? 8 : 4,
          tiles: meld,
        })
      }
    }
  }

  // ── Special hand bonuses (only meaningful for a complete winning hand) ────────
  if (winnerHand.length > 0) {
    const isSevenPairs = declaredSets.length === 0 && isSevenPairsHand(winnerHand)
    if (isSevenPairs) lines.push({ label: 'Seven Pairs', points: 4 })

    // All Concealed: no melded (non-concealed) declared sets
    if (!declaredSets.some((s) => !(s.concealed ?? false)))
      lines.push({ label: 'All Concealed', points: 10 })

    // All Pungs: every meld (declared + hand) is a triplet or quad — no sequences
    // (Seven Pairs melds are 2-tile pairs so isPung returns false — naturally excluded)
    const hasDeclaredChow = declaredSets.some((s) => !isPung(s.tiles) && s.tiles.length < 4)
    const handAllPungs = decomposed !== null && decomposed.melds.every((m) => isPung(m))
    if (!hasDeclaredChow && handAllPungs) lines.push({ label: 'All Pungs', points: 6 })

    // Full Flush / Half Flush
    const tiles = allTiles(declaredSets, winnerHand)
    const suitTiles = tiles.filter((t) => t.type === 'suit') as SuitTile[]
    const honorTiles = tiles.filter((t) => t.type !== 'suit')
    const suits = new Set(suitTiles.map((t) => t.suit))
    if (suits.size === 1 && honorTiles.length === 0) {
      lines.push({ label: 'Full Flush', points: 12 })
    } else if (suits.size === 1 && honorTiles.length > 0 && suitTiles.length > 0) {
      lines.push({ label: 'Half Flush', points: 4 })
    }

    // All Honours / All Terminals & Honours (mutually exclusive — higher bonus wins)
    if (suitTiles.length === 0) {
      lines.push({ label: 'All Honours', points: 8 })
    } else if (tiles.every(isTerminalOrHonour)) {
      lines.push({ label: 'All Terminals & Honours', points: 4 })
    }

    // Three Dragons: Pungs of all three dragon types
    const allPungMelds = [
      ...declaredSets.filter((s) => isPung(s.tiles)).map((s) => s.tiles),
      ...(decomposed?.melds.filter((m) => isPung(m)) ?? []),
    ]
    const allPungTiles = allPungMelds.map((m) => m[0])
    const dragonTypes = ['red', 'green', 'white'] as const
    if (dragonTypes.every((d) => allPungTiles.some((t) => t.type === 'dragon' && t.dragon === d)))
      lines.push({
        label: 'Three Dragons',
        points: 16,
        tiles: dragonTypes.map(
          (d) => allPungTiles.find((t) => t.type === 'dragon' && t.dragon === d)!
        ),
      })

    // Four Winds: Pungs of all four wind types
    const windTypes = ['east', 'south', 'west', 'north'] as const
    if (windTypes.every((w) => allPungTiles.some((t) => t.type === 'wind' && t.wind === w)))
      lines.push({
        label: 'Four Winds',
        points: 16,
        tiles: windTypes.map((w) => allPungTiles.find((t) => t.type === 'wind' && t.wind === w)!),
      })

    // Seat Wind Pung / Prevailing Wind Pung
    const { seatWind, prevailingWind } = context
    if (seatWind) {
      const meld = allPungMelds.find(
        (m) => m[0].type === 'wind' && (m[0] as { wind: string }).wind === seatWind
      )
      if (meld) lines.push({ label: 'Seat Wind', points: 2, tiles: meld })
    }
    if (prevailingWind) {
      const meld = allPungMelds.find(
        (m) => m[0].type === 'wind' && (m[0] as { wind: string }).wind === prevailingWind
      )
      if (meld) lines.push({ label: 'Prevailing Wind', points: 2, tiles: meld })
    }

    // Pair bonuses: Dragon Pair, Seat Wind Pair, Prevailing Wind Pair
    // For Seven Pairs all 7 pairs are eligible; for standard hands only the jantai pair.
    const pairsToCheck = isSevenPairs
      ? [...(decomposed?.melds ?? []), ...(decomposed?.pair ? [decomposed.pair] : [])]
      : decomposed?.pair
        ? [decomposed.pair]
        : []
    for (const pair of pairsToCheck) {
      const pairTile = pair[0]
      if (pairTile.type === 'dragon') lines.push({ label: 'Dragon Pair', points: 2, tiles: pair })
      if (seatWind && pairTile.type === 'wind' && (pairTile as { wind: string }).wind === seatWind)
        lines.push({ label: 'Seat Wind Pair', points: 2, tiles: pair })
      if (
        prevailingWind &&
        pairTile.type === 'wind' &&
        (pairTile as { wind: string }).wind === prevailingWind
      )
        lines.push({ label: 'Prevailing Wind Pair', points: 2, tiles: pair })
    }
  }

  // ── Bonus tile scoring ───────────────────────────────────────────────────────
  const WIND_SEAT: Record<string, number> = { east: 1, south: 2, west: 3, north: 4 }
  const { revealedBonusTiles } = context
  if (revealedBonusTiles && revealedBonusTiles.length > 0) {
    const seatPos = context.seatWind ? WIND_SEAT[context.seatWind] : 0
    for (const bt of revealedBonusTiles) {
      const isOwn = seatPos > 0 && bt.number === seatPos
      if (bt.type === 'flower') {
        const name = bt.flower.charAt(0).toUpperCase() + bt.flower.slice(1)
        lines.push({
          label: isOwn ? `Own Flower: ${name}` : `Flower: ${name}`,
          points: isOwn ? 2 : 1,
          tiles: [bt],
        })
      } else {
        const name = bt.season.charAt(0).toUpperCase() + bt.season.slice(1)
        lines.push({
          label: isOwn ? `Own Season: ${name}` : `Season: ${name}`,
          points: isOwn ? 2 : 1,
          tiles: [bt],
        })
      }
    }
  }

  const total = lines.reduce((sum, line) => sum + line.points, 0)
  return { lines, total }
}

// Returns a 4-element array of point deltas (positive = gain, negative = loss).
// Each loser pays the winner the full score; winner gains score × 3.
export function calculatePayments(score: number, winnerIndex: number): number[] {
  return [0, 1, 2, 3].map((i) => (i === winnerIndex ? score * 3 : -score))
}
