import type { Tile, BonusTile, Flower } from './tile'

export type Orientation = 'n' | 'e' | 's' | 'w'

const FLOWER_FILE: Record<Flower, string> = {
  plum: 'plumb',
  orchid: 'orchid',
  chrysanthemum: 'chrys',
  bamboo: 'bamboo',
}

export function tileImageSrc(tile: Tile | BonusTile, orientation: Orientation): string {
  if (tile.type === 'suit') {
    const prefix = tile.suit === 'bamboo' ? 'bamboo' : tile.suit === 'circles' ? 'lotus' : 'letter'
    return `/bricks/${prefix}${tile.value}${orientation}.gif`
  }
  if (tile.type === 'wind') {
    return `/bricks/wind${tile.wind[0]}${orientation}.gif`
  }
  if (tile.type === 'flower') {
    return `/bricks/flower_${FLOWER_FILE[tile.flower]}${orientation}.gif`
  }
  if (tile.type === 'season') {
    return `/bricks/season_${tile.season}${orientation}.gif`
  }
  return `/bricks/dragon${tile.dragon[0]}${orientation}.gif`
}

export function backImageSrc(orientation: Orientation): string {
  return `/bricks/brickback${orientation}.gif`
}
