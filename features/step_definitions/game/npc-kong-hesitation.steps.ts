import { Given, When, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { shouldClaimKongOnDiscard } from '../../../src/game/npc'
import type { NpcDifficulty } from '../../../src/game/npc'
import type { Tile } from '../../../src/game/tile'

interface NpcKongHesitationWorld {
  npcHand: Tile[]
  npcDifficulty?: NpcDifficulty
  npcDeclaredMeldCount?: number
  kongClaimDecision: boolean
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
  throw new Error(`Cannot parse tile: "${name}"`)
}

Given(
  'the NPC is considering claiming a Kong of {string}',
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  function (this: NpcKongHesitationWorld, _name: string) {
    // The specific tile is not needed for Kong hesitation logic — the decision depends
    // only on the hand's shanten and concealment state, not on the tile being claimed.
  }
)

When('the NPC evaluates whether to claim the Kong', function (this: NpcKongHesitationWorld) {
  this.kongClaimDecision = shouldClaimKongOnDiscard(
    this.npcHand,
    this.npcDifficulty ?? 'offensive',
    this.npcDeclaredMeldCount ?? 0,
    this.isAhead ?? false
  )
})

Then('the NPC should claim the Kong', function (this: NpcKongHesitationWorld) {
  assert.ok(this.kongClaimDecision, 'Expected NPC to claim the Kong but it decided not to')
})

Then('the NPC should not claim the Kong', function (this: NpcKongHesitationWorld) {
  assert.ok(!this.kongClaimDecision, 'Expected NPC to skip the Kong claim but it decided to claim')
})
