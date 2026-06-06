import { Given, Then, When } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

// Maps friendly names to the fixed data-wind position attributes
const WIND_FROM_NAME: Record<string, string> = {
  human: 'East',
  East: 'East',
  South: 'South',
  West: 'West',
  North: 'North',
}

Then('the round indicator shows {string}', async function (this: E2EWorld, expected: string) {
  const indicator = this.page.locator('[data-testid="round-indicator"]')
  await indicator.waitFor({ state: 'visible' })
  const text = await indicator.textContent()
  assert.strictEqual(
    text?.trim(),
    expected,
    `Expected round indicator to show "${expected}", got "${text?.trim()}"`
  )
})

Then('exactly one player area shows a dealer indicator', async function (this: E2EWorld) {
  const indicators = this.page.locator('[data-testid="dealer-indicator"]')
  const count = await indicators.count()
  assert.strictEqual(count, 1, `Expected exactly 1 dealer indicator but found ${count}`)
})

Then(
  'the {word} player area does not show a dealer indicator',
  async function (this: E2EWorld, name: string) {
    const wind = WIND_FROM_NAME[name] ?? name
    const label = this.page.locator(`[data-testid="player-label"][data-wind="${wind}"]`)
    await label.waitFor({ state: 'visible' })
    const indicator = label.locator('[data-testid="dealer-indicator"]')
    assert.ok(
      !(await indicator.isVisible()),
      `Expected the ${wind} player label NOT to show a dealer indicator`
    )
  }
)

Then(
  'the {word} player area shows a dealer indicator',
  async function (this: E2EWorld, name: string) {
    const wind = WIND_FROM_NAME[name] ?? name
    const label = this.page.locator(`[data-testid="player-label"][data-wind="${wind}"]`)
    await label.waitFor({ state: 'visible' })
    const indicator = label.locator('[data-testid="dealer-indicator"]')
    assert.ok(
      await indicator.isVisible(),
      `Expected the ${wind} player label to show a dealer indicator`
    )
  }
)

Then('the win banner shows a {string} button', async function (this: E2EWorld, label: string) {
  const banner = this.page.locator('[data-testid="win-banner"]')
  await banner.waitFor({ state: 'visible' })
  const btn = banner.getByRole('button', { name: label })
  assert.ok(await btn.isVisible(), `Expected win banner to have a "${label}" button`)
})

When('I click the {string} button', async function (this: E2EWorld, label: string) {
  await this.page.getByRole('button', { name: label }).click()
  await this.page.waitForFunction(
    () =>
      document.querySelector('[data-testid="game-board"][data-dealing="true"]') !== null ||
      document.querySelector('[data-testid="session-over-banner"]') !== null,
    { timeout: 5000 }
  )
})

Given('the initial dealer is the human player via the test hook', async function (this: E2EWorld) {
  await this.page.evaluate(() => {
    ;(
      window as Record<string, unknown> & { __devSetInitialDealer?: (idx: number) => void }
    ).__devSetInitialDealer?.(0)
  })
})

Given('the initial dealer is the North player via the test hook', async function (this: E2EWorld) {
  await this.page.evaluate(() => {
    ;(
      window as Record<string, unknown> & { __devSetInitialDealer?: (idx: number) => void }
    ).__devSetInitialDealer?.(3)
  })
})

Given(
  'the East Round last deal is set up via the test hook',
  { timeout: 15000 },
  async function (this: E2EWorld) {
    await this.page.evaluate(() => {
      ;(
        window as Record<string, unknown> & { __devSetEastRoundLastDeal?: () => void }
      ).__devSetEastRoundLastDeal?.()
    })
    await this.page.waitForSelector('[data-testid="game-board"][data-dealing="false"]', {
      timeout: 12000,
    })
  }
)
