export type Suit = 'bamboo' | 'circles' | 'characters'
export type Wind = 'east' | 'north' | 'south' | 'west'
export type Dragon = 'green' | 'red' | 'white'
export type Flower = 'plum' | 'orchid' | 'chrysanthemum' | 'bamboo'
export type Season = 'spring' | 'summer' | 'autumn' | 'winter'

export interface SuitTile {
  type: 'suit'
  suit: Suit
  value: number
}

export interface WindTile {
  type: 'wind'
  wind: Wind
}

export interface DragonTile {
  type: 'dragon'
  dragon: Dragon
}

export interface FlowerTile {
  type: 'flower'
  flower: Flower
  number: 1 | 2 | 3 | 4
}

export interface SeasonTile {
  type: 'season'
  season: Season
  number: 1 | 2 | 3 | 4
}

export type BonusTile = FlowerTile | SeasonTile

export type Tile = SuitTile | WindTile | DragonTile

export function isBonusTile(tile: Tile | BonusTile): tile is BonusTile {
  return tile.type === 'flower' || tile.type === 'season'
}

const SUITS: Suit[] = ['bamboo', 'circles', 'characters']
const WINDS: Wind[] = ['east', 'north', 'south', 'west']
const DRAGONS: Dragon[] = ['green', 'red', 'white']
const FLOWERS: Flower[] = ['plum', 'orchid', 'chrysanthemum', 'bamboo']
const SEASONS: Season[] = ['spring', 'summer', 'autumn', 'winter']

export function createTileSet(bonusTilesEnabled = false): (Tile | BonusTile)[] {
  const tiles: (Tile | BonusTile)[] = []

  for (const suit of SUITS) {
    for (let value = 1; value <= 9; value++) {
      for (let i = 0; i < 4; i++) {
        tiles.push({ type: 'suit', suit, value })
      }
    }
  }

  for (const wind of WINDS) {
    for (let i = 0; i < 4; i++) {
      tiles.push({ type: 'wind', wind })
    }
  }

  for (const dragon of DRAGONS) {
    for (let i = 0; i < 4; i++) {
      tiles.push({ type: 'dragon', dragon })
    }
  }

  if (bonusTilesEnabled) {
    FLOWERS.forEach((flower, i) =>
      tiles.push({ type: 'flower', flower, number: (i + 1) as 1 | 2 | 3 | 4 })
    )
    SEASONS.forEach((season, i) =>
      tiles.push({ type: 'season', season, number: (i + 1) as 1 | 2 | 3 | 4 })
    )
  }

  return tiles
}
