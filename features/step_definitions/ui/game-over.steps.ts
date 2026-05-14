import { Given, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

Given('the human player is ready to draw via the test hook', async function (this: E2EWorld) {
  await this.page.evaluate(() => {
    ;(
      window as Record<string, unknown> & { __devSetHumanReadyToDraw?: () => void }
    ).__devSetHumanReadyToDraw?.()
  })
})

Given('the next draw position has been nulled via the test hook', async function (this: E2EWorld) {
  await this.page.evaluate(() => {
    ;(
      window as Record<string, unknown> & { __devNullNextDrawPosition?: () => void }
    ).__devNullNextDrawPosition?.()
  })
})

Given('the wall has been exhausted via the test hook', async function (this: E2EWorld) {
  await this.page.evaluate(() => {
    ;(window as Record<string, unknown> & { __devExhaustWall?: () => void }).__devExhaustWall?.()
  })
  await this.page.waitForSelector('[data-testid="draw-banner"]')
})

Then('I see a draw result banner', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="draw-banner"]').waitFor({ state: 'visible' })
})

Then('the Draw button is not visible', async function (this: E2EWorld) {
  const count = await this.page.locator('[data-testid="btn-draw"]').count()
  assert.strictEqual(count, 0)
})

Then('the Discard button is not visible', async function (this: E2EWorld) {
  const count = await this.page.locator('[data-testid="btn-discard"]').count()
  assert.strictEqual(count, 0)
})
