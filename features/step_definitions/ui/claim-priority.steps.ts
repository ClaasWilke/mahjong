import { Given } from '@cucumber/cucumber'
import { E2EWorld } from '../../support/e2e-world'

Given(
  'the game is set up where both Mahjong and Pung are claimable via the test hook',
  async function (this: E2EWorld) {
    await this.page.evaluate(() => {
      ;(
        window as Record<string, unknown> & { __devSetPendingPungAndMahjong?: () => void }
      ).__devSetPendingPungAndMahjong?.()
    })
    await this.page.locator('[data-testid="btn-mahjong"]').waitFor({ state: 'visible' })
  }
)

Given(
  'the game is set up where both Pung and Chow are claimable via the test hook',
  async function (this: E2EWorld) {
    await this.page.evaluate(() => {
      ;(
        window as Record<string, unknown> & { __devSetPendingPungAndChow?: () => void }
      ).__devSetPendingPungAndChow?.()
    })
    await this.page.locator('[data-testid="btn-pung"]').waitFor({ state: 'visible' })
  }
)
