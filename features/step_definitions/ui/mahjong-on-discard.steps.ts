import { Given } from '@cucumber/cucumber'
import { E2EWorld } from '../../support/e2e-world'

Given(
  'the game is set up with a pending Mahjong-on-discard claim via the test hook',
  async function (this: E2EWorld) {
    await this.page.evaluate(() => {
      ;(
        window as Record<string, unknown> & { __devSetPendingMahjongDiscard?: () => void }
      ).__devSetPendingMahjongDiscard?.()
    })
    await this.page.locator('[data-testid="btn-mahjong"]').waitFor({ state: 'visible' })
  }
)
