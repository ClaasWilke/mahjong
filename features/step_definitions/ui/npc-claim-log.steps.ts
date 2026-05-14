import { Given } from '@cucumber/cucumber'
import { E2EWorld } from '../../support/e2e-world'

Given(
  'the game is set up for an NPC Pung claim via the test hook',
  async function (this: E2EWorld) {
    await this.page.evaluate(() => {
      ;(
        window as Record<string, unknown> & { __devSetNpcPungOnDiscard?: () => void }
      ).__devSetNpcPungOnDiscard?.()
    })
    await this.page
      .locator('[data-testid="player-human"] [data-testid="tile-in-hand"]')
      .first()
      .waitFor({ state: 'visible' })
  }
)

Given(
  'the game is set up for an NPC Kong claim via the test hook',
  async function (this: E2EWorld) {
    await this.page.evaluate(() => {
      ;(
        window as Record<string, unknown> & { __devSetNpcKongOnDiscard?: () => void }
      ).__devSetNpcKongOnDiscard?.()
    })
    await this.page
      .locator('[data-testid="player-human"] [data-testid="tile-in-hand"]')
      .first()
      .waitFor({ state: 'visible' })
  }
)
