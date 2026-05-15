import { Given, When, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { calculatePayments } from '../../../src/game/scoring'

const NPC_NAME_TO_INDEX: Record<string, number> = {
  South: 1,
  West: 2,
  North: 3,
}

let score = 0
let winnerIndex = 0
let deltas: number[] = []

Given('a match score of {int} points won by the human player', function (points: number) {
  score = points
  winnerIndex = 0
})

Given(
  'a match score of {int} points won by NPC {word}',
  function (points: number, npcName: string) {
    score = points
    winnerIndex = NPC_NAME_TO_INDEX[npcName]
  }
)

When('payments are calculated', function () {
  deltas = calculatePayments(score, winnerIndex)
})

Then("the human player's delta is {int}", function (expected: number) {
  assert.strictEqual(deltas[0], expected)
})

Then("each NPC player's delta is {int}", function (expected: number) {
  for (let i = 1; i <= 3; i++) {
    assert.strictEqual(deltas[i], expected, `NPC ${i} delta was ${deltas[i]}, expected ${expected}`)
  }
})

Then("NPC South's delta is {int}", function (expected: number) {
  assert.strictEqual(deltas[1], expected)
})

Then("each other NPC's delta is {int}", function (expected: number) {
  // winner is South (index 1); other NPCs are West (2) and North (3), plus human (0)
  for (const i of [0, 2, 3]) {
    if (i !== winnerIndex) {
      assert.strictEqual(
        deltas[i],
        expected,
        `Player ${i} delta was ${deltas[i]}, expected ${expected}`
      )
    }
  }
})

Then('the sum of all deltas is zero', function () {
  const sum = deltas.reduce((a, b) => a + b, 0)
  assert.strictEqual(sum, 0, `Sum of deltas was ${sum}, expected 0`)
})
