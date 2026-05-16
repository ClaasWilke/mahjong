import { Given } from '@cucumber/cucumber'
import { E2EWorld } from '../../support/e2e-world'

Given(
  "the game is set up for a human Pung claim on the last NPC's discard via the test hook",
  async function (this: E2EWorld) {
    await this.page.evaluate(() => {
      ;(
        window as Record<string, unknown> & { __devSetHumanPungLastNpc?: () => void }
      ).__devSetHumanPungLastNpc?.()
    })
    await this.page
      .locator('[data-testid="player-human"] [data-testid="tile-in-hand"]')
      .first()
      .waitFor({ state: 'visible' })
  }
)

Given(
  "the game is set up for a human Chow claim on the last NPC's discard via the test hook",
  async function (this: E2EWorld) {
    await this.page.evaluate(() => {
      ;(
        window as Record<string, unknown> & { __devSetHumanChowLastNpc?: () => void }
      ).__devSetHumanChowLastNpc?.()
    })
    await this.page
      .locator('[data-testid="player-human"] [data-testid="tile-in-hand"]')
      .first()
      .waitFor({ state: 'visible' })
  }
)

Given(
  "the game is set up for a human Pung claim on a mid-queue NPC's discard via the test hook",
  async function (this: E2EWorld) {
    await this.page.evaluate(() => {
      ;(
        window as Record<string, unknown> & { __devSetHumanPungMidNpc?: () => void }
      ).__devSetHumanPungMidNpc?.()
    })
    await this.page
      .locator('[data-testid="player-human"] [data-testid="tile-in-hand"]')
      .first()
      .waitFor({ state: 'visible' })
  }
)
