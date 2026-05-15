import { Given } from '@cucumber/cucumber'
import type { NpcDifficulty } from '../../../src/game/npc'

interface NpcDifficultyWorld {
  npcDifficulty?: NpcDifficulty
}

Given('the NPC difficulty is {string}', function (this: NpcDifficultyWorld, difficulty: string) {
  this.npcDifficulty = difficulty as NpcDifficulty
})
