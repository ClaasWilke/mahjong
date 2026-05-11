import type { Tile } from './tile'

export type Orientation = 'n' | 'e' | 's' | 'w'

export function tileImageSrc(tile: Tile, orientation: Orientation): string {
  if (tile.type === 'suit') {
    const prefix = tile.suit === 'bamboo' ? 'bamboo' : tile.suit === 'circles' ? 'lotus' : 'letter'
    return `/bricks/${prefix}${tile.value}${orientation}.gif`
  }
  if (tile.type === 'wind') {
    return `/bricks/wind${tile.wind[0]}${orientation}.gif`
  }
  return `/bricks/dragon${tile.dragon[0]}${orientation}.gif`
}

export function backImageSrc(orientation: Orientation): string {
  return `/bricks/brickback${orientation}.gif`
}
