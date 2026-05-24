import { Given } from '@cucumber/cucumber'
import { E2EWorld } from '../../support/e2e-world'

Given(
  'the game is set up for a bonus tile draw by the human via the test hook',
  async function (this: E2EWorld) {
    await this.page.evaluate(() => {
      ;(
        window as Record<string, unknown> & { __devSetBonusTileForHumanDraw?: () => void }
      ).__devSetBonusTileForHumanDraw?.()
    })
    await this.page
      .locator('[data-testid="player-human"] [data-testid="tile-in-hand"]')
      .first()
      .waitFor({ state: 'visible' })
  }
)

Given(
  'the game is set up so the first NPC will draw a bonus tile via the test hook',
  async function (this: E2EWorld) {
    await this.page.evaluate(() => {
      ;(
        window as Record<string, unknown> & { __devSetBonusTileForNpcDraw?: () => void }
      ).__devSetBonusTileForNpcDraw?.()
    })
    await this.page
      .locator('[data-testid="player-human"] [data-testid="tile-in-hand"]')
      .first()
      .waitFor({ state: 'visible' })
  }
)
