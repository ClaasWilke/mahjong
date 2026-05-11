import type { Tile } from './tile'

const SUIT_ORDER = { bamboo: 0, circles: 1, characters: 2 }
const WIND_ORDER = { east: 0, south: 1, west: 2, north: 3 }
const DRAGON_ORDER = { green: 0, red: 1, white: 2 }

function tileKey(tile: Tile): number {
  if (tile.type === 'suit') return SUIT_ORDER[tile.suit] * 100 + tile.value
  if (tile.type === 'wind') return 300 + WIND_ORDER[tile.wind]
  return 400 + DRAGON_ORDER[tile.dragon]
}

export function sortHand(hand: Tile[]): Tile[] {
  return [...hand].sort((a, b) => tileKey(a) - tileKey(b))
}
