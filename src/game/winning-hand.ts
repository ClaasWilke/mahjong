import type { Tile, SuitTile } from './tile'
import { sortHand } from './hand'

function tilesEqual(a: Tile, b: Tile): boolean {
  if (a.type !== b.type) return false
  if (a.type === 'suit' && b.type === 'suit') return a.suit === b.suit && a.value === b.value
  if (a.type === 'wind' && b.type === 'wind') return a.wind === b.wind
  if (a.type === 'dragon' && b.type === 'dragon') return a.dragon === b.dragon
  return false
}

// Backtracking: always consume the first unused tile and try every meld that contains it.
// Because tiles are sorted, the first unused tile must belong to some meld or the
// decomposition is impossible — so we never need to skip it.
function canFormMelds(tiles: Tile[], used: boolean[], pos: number): boolean {
  while (pos < tiles.length && used[pos]) pos++
  if (pos === tiles.length) return true

  const tile = tiles[pos]
  used[pos] = true

  // Collect up to 3 identical tiles after pos (needed to detect Kongs)
  const same: number[] = []
  for (let i = pos + 1; i < tiles.length && same.length < 3; i++) {
    if (!used[i] && tilesEqual(tiles[i], tile)) same.push(i)
  }

  // Try kong: find 3 more identical tiles after pos (declared Kong meld = 4 tiles)
  if (same.length === 3) {
    used[same[0]] = used[same[1]] = used[same[2]] = true
    if (canFormMelds(tiles, used, pos + 1)) return true
    used[same[0]] = used[same[1]] = used[same[2]] = false
  }

  // Try triplet: find 2 more identical tiles after pos
  if (same.length >= 2) {
    used[same[0]] = true
    used[same[1]] = true
    if (canFormMelds(tiles, used, pos + 1)) return true
    used[same[0]] = false
    used[same[1]] = false
  }

  // Try sequence: suit tiles only, value+1 and value+2 in the same suit
  if (tile.type === 'suit') {
    const suit = (tile as SuitTile).suit
    const val = (tile as SuitTile).value
    let idx2 = -1
    for (let i = pos + 1; i < tiles.length; i++) {
      if (
        !used[i] &&
        tiles[i].type === 'suit' &&
        (tiles[i] as SuitTile).suit === suit &&
        (tiles[i] as SuitTile).value === val + 1
      ) {
        idx2 = i
        break
      }
    }
    if (idx2 !== -1) {
      let idx3 = -1
      for (let i = pos + 1; i < tiles.length; i++) {
        if (
          i !== idx2 &&
          !used[i] &&
          tiles[i].type === 'suit' &&
          (tiles[i] as SuitTile).suit === suit &&
          (tiles[i] as SuitTile).value === val + 2
        ) {
          idx3 = i
          break
        }
      }
      if (idx3 !== -1) {
        used[idx2] = true
        used[idx3] = true
        if (canFormMelds(tiles, used, pos + 1)) return true
        used[idx2] = false
        used[idx3] = false
      }
    }
  }

  used[pos] = false
  return false
}

export function isWinningHand(hand: Tile[], kongCount = 0): boolean {
  if (hand.length !== 14 + kongCount) return false
  const sorted = sortHand([...hand])

  for (let i = 0; i < sorted.length - 1; i++) {
    // Skip duplicate pair types to avoid redundant checks
    if (i > 0 && tilesEqual(sorted[i], sorted[i - 1])) continue
    if (tilesEqual(sorted[i], sorted[i + 1])) {
      const remaining = [...sorted.slice(0, i), ...sorted.slice(i + 2)]
      if (canFormMelds(remaining, new Array(remaining.length).fill(false), 0)) return true
    }
  }

  return false
}
