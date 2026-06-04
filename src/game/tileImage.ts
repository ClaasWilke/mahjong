import type { Tile, BonusTile, Flower } from './tile'

export type Orientation = 'n' | 'e' | 's' | 'w'

const FLOWER_FILE: Record<Flower, string> = {
  plum: 'plumb',
  orchid: 'orchid',
  chrysanthemum: 'chrys',
  bamboo: 'bamboo',
}

export function brickSrc(filename: string): string {
  return `${import.meta.env.BASE_URL}bricks/${filename}`
}

export function tileImageSrc(tile: Tile | BonusTile, orientation: Orientation): string {
  if (tile.type === 'suit') {
    const prefix = tile.suit === 'bamboo' ? 'bamboo' : tile.suit === 'circles' ? 'lotus' : 'letter'
    return brickSrc(`${prefix}${tile.value}${orientation}.gif`)
  }
  if (tile.type === 'wind') {
    return brickSrc(`wind${tile.wind[0]}${orientation}.gif`)
  }
  if (tile.type === 'flower') {
    return brickSrc(`flower_${FLOWER_FILE[tile.flower]}${orientation}.gif`)
  }
  if (tile.type === 'season') {
    return brickSrc(`season_${tile.season}${orientation}.gif`)
  }
  return brickSrc(`dragon${tile.dragon[0]}${orientation}.gif`)
}

export function backImageSrc(orientation: Orientation): string {
  return brickSrc(`brickback${orientation}.gif`)
}
