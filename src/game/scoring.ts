import type { Tile } from './tile'
import type { DeclaredSet } from './match'
import { decomposeWinningHand } from './winning-hand'

export interface ScoreLine {
  label: string
  points: number
  tiles?: Tile[]
}

export interface ScoreBreakdown {
  lines: ScoreLine[]
  total: number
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

function tileIdentityKey(tile: Tile): string {
  if (tile.type === 'suit') return `${tile.suit}-${tile.value}`
  if (tile.type === 'wind') return `wind-${tile.wind}`
  return `dragon-${tile.dragon}`
}

export function calculateScore(
  declaredSets: DeclaredSet[],
  winnerHand: Tile[] = []
): ScoreBreakdown {
  const lines: ScoreLine[] = [{ label: 'Base', points: 8 }]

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

  // Score concealed Pungs remaining in the winner's hand.
  // Use the actual winning decomposition so tiles shared between a Chow and the pair
  // are never mistaken for a Pung (e.g. Chow 7-9 + Pair 9 share three copies of 9).
  if (winnerHand.length > 0) {
    const decomposed = decomposeWinningHand(winnerHand)
    if (decomposed) {
      for (const meld of decomposed.melds) {
        const tile = meld[0]
        if (meld.every((t) => tilesMatch(t, tile))) {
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
  }

  const total = lines.reduce((sum, line) => sum + line.points, 0)
  return { lines, total }
}

// Returns a 4-element array of point deltas (positive = gain, negative = loss).
// Each loser pays the winner the full score; winner gains score × 3.
export function calculatePayments(score: number, winnerIndex: number): number[] {
  return [0, 1, 2, 3].map((i) => (i === winnerIndex ? score * 3 : -score))
}
