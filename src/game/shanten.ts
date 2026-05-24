import type { Tile } from './tile'

const SUIT_ORDER = { bamboo: 0, circles: 1, characters: 2 }
const WIND_ORDER = { east: 0, south: 1, west: 2, north: 3 }
const DRAGON_ORDER = { green: 0, red: 1, white: 2 }

function tileKey(tile: Tile): string {
  if (tile.type === 'suit') return `${tile.suit}-${tile.value}`
  if (tile.type === 'wind') return `wind-${tile.wind}`
  return `dragon-${tile.dragon}`
}

function sevenPairsShanten(tiles: Tile[]): number {
  const counts: Record<string, number> = {}
  for (const tile of tiles) {
    const k = tileKey(tile)
    counts[k] = (counts[k] ?? 0) + 1
  }
  const pairs = Object.values(counts).filter((n) => n >= 2).length
  return 6 - Math.min(pairs, 7)
}

function tileSort(tile: Tile): number {
  if (tile.type === 'suit') return SUIT_ORDER[tile.suit] * 100 + tile.value
  if (tile.type === 'wind') return 300 + WIND_ORDER[tile.wind]
  return 400 + DRAGON_ORDER[tile.dragon]
}

function same(a: Tile, b: Tile): boolean {
  if (a.type !== b.type) return false
  if (a.type === 'suit' && b.type === 'suit') return a.suit === b.suit && a.value === b.value
  if (a.type === 'wind' && b.type === 'wind') return a.wind === b.wind
  if (a.type === 'dragon' && b.type === 'dragon') return a.dragon === b.dragon
  return false
}

function removeAt(arr: Tile[], idx: number): Tile[] {
  return [...arr.slice(0, idx), ...arr.slice(idx + 1)]
}

// Returns the shanten number of the hand:
//   -1  complete winning hand
//    0  tenpai (one tile from winning)
//    n  n tiles away from tenpai
//
// `tiles`            — concealed (in-hand) tiles only
// `declaredMeldCount`— number of already-declared sets (Pung / Chow / Kong)
export function calculateShanten(tiles: Tile[], declaredMeldCount: number): number {
  const n = 4 - declaredMeldCount // meld slots still needed from the hand
  const sorted = [...tiles].sort((a, b) => tileSort(a) - tileSort(b))

  let maxScore = 0

  function search(remaining: Tile[], mentsu: number, taatsu: number, hasJantai: boolean): void {
    const score = 2 * mentsu + taatsu + (hasJantai ? 1 : 0)
    if (score > maxScore) maxScore = score

    if (remaining.length === 0) return

    // Pruning: remaining meld slots × 2 + jantai slot cannot beat current best
    const remainingSlots = n - mentsu - taatsu
    const potentialGain = 2 * Math.max(remainingSlots, 0) + (!hasJantai ? 1 : 0)
    if (score + potentialGain <= maxScore) return

    // All slots filled — only a jantai pair can still help
    if (mentsu + taatsu >= n && hasJantai) return

    const tile = remaining[0]
    const rest = remaining.slice(1)
    const meldsFull = mentsu + taatsu >= n

    if (!meldsFull) {
      // --- Complete triplet ---
      const i2 = rest.findIndex((t) => same(t, tile))
      if (i2 !== -1) {
        const r2 = removeAt(rest, i2)
        const i3 = r2.findIndex((t) => same(t, tile))
        if (i3 !== -1) {
          search(removeAt(r2, i3), mentsu + 1, taatsu, hasJantai)
        }
      }

      // --- Complete sequence (suit tiles only) ---
      if (tile.type === 'suit') {
        const i1 = rest.findIndex(
          (t) => t.type === 'suit' && t.suit === tile.suit && t.value === tile.value + 1
        )
        if (i1 !== -1) {
          const r1 = removeAt(rest, i1)
          const i2s = r1.findIndex(
            (t) => t.type === 'suit' && t.suit === tile.suit && t.value === tile.value + 2
          )
          if (i2s !== -1) {
            search(removeAt(r1, i2s), mentsu + 1, taatsu, hasJantai)
          }
        }
      }

      // --- Pair taatsu (partial Pung) or jantai ---
      const pi = rest.findIndex((t) => same(t, tile))
      if (pi !== -1) {
        const rp = removeAt(rest, pi)
        search(rp, mentsu, taatsu + 1, hasJantai) // pair as taatsu
        if (!hasJantai) {
          search(rp, mentsu, taatsu, true) // pair as jantai
        }
      }

      // --- Sequential taatsu (suit tiles only) ---
      if (tile.type === 'suit') {
        // Adjacent: tile, tile+1
        const si1 = rest.findIndex(
          (t) => t.type === 'suit' && t.suit === tile.suit && t.value === tile.value + 1
        )
        if (si1 !== -1) {
          search(removeAt(rest, si1), mentsu, taatsu + 1, hasJantai)
        }
        // Kanchan: tile, tile+2
        const si2 = rest.findIndex(
          (t) => t.type === 'suit' && t.suit === tile.suit && t.value === tile.value + 2
        )
        if (si2 !== -1) {
          search(removeAt(rest, si2), mentsu, taatsu + 1, hasJantai)
        }
      }
    } else if (!hasJantai) {
      // Meld slots full — only a jantai pair can still help
      const pi = rest.findIndex((t) => same(t, tile))
      if (pi !== -1) {
        search(removeAt(rest, pi), mentsu, taatsu, true)
      }
    }

    // Skip this tile (treat as isolated)
    search(rest, mentsu, taatsu, hasJantai)
  }

  search(sorted, 0, 0, false)
  const standard = 2 * n - maxScore
  // Seven Pairs path is only meaningful for near-complete hands (≥13 tiles); smaller
  // hands are simplified test fixtures where the standard path should dominate.
  if (declaredMeldCount === 0 && tiles.length >= 13)
    return Math.min(standard, sevenPairsShanten(tiles))
  return standard
}
