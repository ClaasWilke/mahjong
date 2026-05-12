import { Given } from '@cucumber/cucumber'
import { E2EWorld } from '../../support/e2e-world'

Given(
  "the game is set up so an NPC can win on the human's discard via the test hook",
  async function (this: E2EWorld) {
    await this.page.evaluate(() => {
      ;(
        window as Record<string, unknown> & { __devSetNpcMahjongOnDiscard?: () => void }
      ).__devSetNpcMahjongOnDiscard?.()
    })
    await this.page.locator('[data-testid="btn-discard"]').waitFor({ state: 'visible' })
  }
)

Given(
  "the game is set up so an NPC can claim Pung on the human's discard via the test hook",
  async function (this: E2EWorld) {
    await this.page.evaluate(() => {
      ;(
        window as Record<string, unknown> & { __devSetNpcPungOnDiscard?: () => void }
      ).__devSetNpcPungOnDiscard?.()
    })
    await this.page.locator('[data-testid="btn-discard"]').waitFor({ state: 'visible' })
  }
)
