export type Suit = 'bamboo' | 'circles' | 'characters'
export type Wind = 'east' | 'north' | 'south' | 'west'
export type Dragon = 'green' | 'red' | 'white'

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

export type Tile = SuitTile | WindTile | DragonTile

const SUITS: Suit[] = ['bamboo', 'circles', 'characters']
const WINDS: Wind[] = ['east', 'north', 'south', 'west']
const DRAGONS: Dragon[] = ['green', 'red', 'white']

export function createTileSet(): Tile[] {
  const tiles: Tile[] = []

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

  return tiles
}
