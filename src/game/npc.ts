import type { Tile } from './tile'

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

// Returns true if claiming a Pung of `tile` from a discard is worth it.
// After removing the 2 matching tiles, the remaining hand must have at least
// 4 connected tiles (≥2 pairs or partial sequences still in hand). Without
// that structure, locking in a Pung just forces discarding a useful tile.
export function shouldClaimPung(hand: Tile[], tile: Tile): boolean {
  let removed = 0
  const remaining = hand.filter((t) => {
    if (removed < 2 && tilesMatch(t, tile)) {
      removed++
      return false
    }
    return true
  })
  const connectedCount = remaining.filter((_, i) => countConnections(remaining, i) > 0).length
  return connectedCount >= 4
}

// Returns the index of the tile the NPC should discard: the one with the
// fewest connections to other tiles in the hand (most isolated). Ties are
// broken randomly so the NPC does not always discard in the same order.
export function pickDiscardIndex(hand: Tile[]): number {
  const connections = hand.map((_, i) => countConnections(hand, i))
  const min = Math.min(...connections)
  const candidates = connections.reduce<number[]>((acc, c, i) => {
    if (c === min) acc.push(i)
    return acc
  }, [])
  return candidates[Math.floor(Math.random() * candidates.length)]
}
