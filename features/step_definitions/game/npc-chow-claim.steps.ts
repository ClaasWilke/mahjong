import { Given, When, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { shouldClaimChow } from '../../../src/game/npc'
import type { NpcDifficulty } from '../../../src/game/npc'
import type { Tile } from '../../../src/game/tile'

interface NpcChowClaimWorld {
  npcHand: Tile[]
  npcDifficulty?: NpcDifficulty
  npcDeclaredMeldCount?: number
  chowDiscardTile: Tile
  chowClaimDecision: boolean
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
  throw new Error(`Cannot parse tile: "${name}"`)
}

Given(
  'the NPC is considering claiming the Chow for {string}',
  function (this: NpcChowClaimWorld, name: string) {
    this.chowDiscardTile = parseTile(name)
  }
)

When('the NPC evaluates whether to claim the Chow', function (this: NpcChowClaimWorld) {
  this.chowClaimDecision = shouldClaimChow(
    this.npcHand,
    this.chowDiscardTile,
    this.npcDifficulty ?? 'offensive',
    this.npcDeclaredMeldCount ?? 0
  )
})

Then('the NPC should claim the Chow', function (this: NpcChowClaimWorld) {
  assert.ok(this.chowClaimDecision, 'Expected NPC to claim the Chow but it decided not to')
})

Then('the NPC should not claim the Chow', function (this: NpcChowClaimWorld) {
  assert.ok(!this.chowClaimDecision, 'Expected NPC to skip the Chow claim but it decided to claim')
})
