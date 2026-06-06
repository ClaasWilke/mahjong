import { Given, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

Given(
  'the human player has four declared Pungs via the test hook',
  async function (this: E2EWorld) {
    await this.page.evaluate(() => {
      ;(
        window as Record<string, unknown> & { __devSetHumanFourPungs?: () => void }
      ).__devSetHumanFourPungs?.()
    })
    await this.page
      .locator('[data-testid="declared-sets"] [data-testid="declared-set"]')
      .nth(3)
      .waitFor({ state: 'visible', timeout: 5000 })
  }
)

Then(
  'the declared sets area does not overflow the viewport horizontally',
  async function (this: E2EWorld) {
    const overflow = await this.page.evaluate(() => {
      const el = document.querySelector('[data-testid="declared-sets"]') as HTMLElement | null
      if (!el) return false
      return el.scrollWidth > el.offsetWidth
    })
    assert.ok(!overflow, 'Expected declared-sets to not overflow horizontally')
  }
)

Then('the declared sets span more than one visual row', async function (this: E2EWorld) {
  const multiRow = await this.page.evaluate(() => {
    const sets = Array.from(
      document.querySelectorAll('[data-testid="declared-set"]')
    ) as HTMLElement[]
    if (sets.length < 2) return false
    const tops = sets.map((el) => el.getBoundingClientRect().top)
    return tops.some((t) => t !== tops[0])
  })
  assert.ok(multiRow, 'Expected declared sets to span more than one visual row')
})
