import { When, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { npcTurn } from '../../../src/game/match'
import type { Match } from '../../../src/game/match'

interface NpcWorld {
  match: Match
}

const NPC_INDEX: Record<string, number> = { South: 1, West: 2, North: 3 }

When('NPC {string} takes a turn', function (this: NpcWorld, name: string) {
  this.match = npcTurn(this.match, NPC_INDEX[name])
})

When('all NPCs take their turns', function (this: NpcWorld) {
  this.match = npcTurn(this.match, 1)
  this.match = npcTurn(this.match, 2)
  this.match = npcTurn(this.match, 3)
})

Then(
  'NPC {string} has {int} tiles in hand',
  function (this: NpcWorld, name: string, count: number) {
    assert.strictEqual(this.match.hands[NPC_INDEX[name]].length, count)
  }
)

Then(
  /NPC "(South|West|North)"'s discard pile contains (\d+) tiles?/,
  function (this: NpcWorld, name: string, countStr: string) {
    assert.strictEqual(this.match.discardPiles[NPC_INDEX[name]].length, parseInt(countStr, 10))
  }
)
