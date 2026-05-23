import { Given, When, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { shouldClaimPung } from '../../../src/game/npc'
import type { Tile } from '../../../src/game/tile'

import type { NpcDifficulty } from '../../../src/game/npc'

interface NpcClaimWorld {
  npcHand: Tile[]
  discardTile: Tile
  claimDecision: boolean
  npcDifficulty?: NpcDifficulty
  npcDeclaredMeldCount?: number
  isAhead?: boolean
}

function parseTile(name: string): Tile {
  const suitMatch = name.match(/^(bamboo|circles|characters)-([1-9])$/)
  if (suitMatch) {
    const suit = suitMatch[1] as 'bamboo' | 'circles' | 'characters'
    return { type: 'suit', suit, value: parseInt(suitMatch[2]) }
  }
  const windMatch = name.match(/^(East|South|West|North) Wind$/)
  if (windMatch)
    return { type: 'wind', wind: windMatch[1].toLowerCase() as 'east' | 'south' | 'west' | 'north' }
  const dragonMatch = name.match(/^(Green|Red|White) Dragon$/)
  if (dragonMatch)
    return { type: 'dragon', dragon: dragonMatch[1].toLowerCase() as 'green' | 'red' | 'white' }
  // Bare wind names without "Wind" suffix (e.g. "east-wind" shorthand)
  const bareWind = name.match(/^(east|south|west|north)-wind$/)
  if (bareWind) return { type: 'wind', wind: bareWind[1] as 'east' | 'south' | 'west' | 'north' }
  // Dragon shorthand: "green-dragon", "red-dragon", "white-dragon"
  const bareDragon = name.match(/^(green|red|white)-dragon$/)
  if (bareDragon) return { type: 'dragon', dragon: bareDragon[1] as 'green' | 'red' | 'white' }
  throw new Error(`Cannot parse tile: "${name}"`)
}

Given('the NPC has {int} declared meld(s)', function (this: NpcClaimWorld, count: number) {
  this.npcDeclaredMeldCount = count
})

Given('the NPC is considering claiming {string}', function (this: NpcClaimWorld, name: string) {
  this.discardTile = parseTile(name)
})

When('the NPC evaluates whether to claim the Pung', function (this: NpcClaimWorld) {
  this.claimDecision = shouldClaimPung(
    this.npcHand,
    this.discardTile,
    this.npcDifficulty ?? 'offensive',
    this.npcDeclaredMeldCount ?? 0,
    this.isAhead ?? false
  )
})

Then('the NPC should claim the Pung', function (this: NpcClaimWorld) {
  assert.ok(this.claimDecision, 'Expected NPC to claim the Pung but it decided not to')
})

Then('the NPC should not claim the Pung', function (this: NpcClaimWorld) {
  assert.ok(!this.claimDecision, 'Expected NPC to skip the Pung claim but it decided to claim')
})
