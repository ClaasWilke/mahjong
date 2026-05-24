import { Then } from '@cucumber/cucumber'
import { E2EWorld } from '../../support/e2e-world'

Then(
  'the NPC discard piles together show {int} tiles',
  async function (this: E2EWorld, count: number) {
    // Wait until no NPC turns are pending AND the discard count matches.
    // Checking both conditions atomically prevents a TOCTOU race where
    // pendingNpcTurns is already null before the new turn queue is set.
    await this.page.waitForFunction(
      (expected) => {
        const board = document.querySelector('[data-testid="game-board"]')
        if (!board) return false
        if (board.getAttribute('data-pending-npc-turns') === 'true') return false
        let total = 0
        for (const player of ['south', 'west', 'north']) {
          total += document.querySelectorAll(
            `[data-testid="discard-pile"][data-player="${player}"] [data-testid="tile"]`
          ).length
        }
        return total === expected
      },
      count,
      { timeout: 15000 }
    )
  }
)
