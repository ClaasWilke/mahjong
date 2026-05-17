import { Given, When, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

Given(
  'the human player has won with a declared Pung via the test hook',
  async function (this: E2EWorld) {
    await this.page.evaluate(() => {
      const w = window as unknown as Record<string, unknown>
      if (typeof w.__devSetWinWithDeclaredPung === 'function') {
        ;(w.__devSetWinWithDeclaredPung as () => void)()
      }
    })
  }
)

When('I click {string}', async function (this: E2EWorld, label: string) {
  await this.page.getByRole('button', { name: label }).click()
})

When('I close the score dialog', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="score-dialog-close"]').click()
})

Then('the win banner has a {string} button', async function (this: E2EWorld, label: string) {
  const btn = this.page.locator('[data-testid="win-banner"]').getByRole('button', { name: label })
  await btn.waitFor({ state: 'visible' })
})

Then('the score dialog is visible', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="score-dialog"]').waitFor({ state: 'visible' })
})

Then('the score dialog is not visible', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="score-dialog"]').waitFor({ state: 'hidden' })
})

Then('the score dialog contains a {string} line', async function (this: E2EWorld, label: string) {
  const dialog = this.page.locator('[data-testid="score-dialog"]')
  await dialog.waitFor({ state: 'visible' })
  const text = await dialog.innerText()
  assert.ok(text.includes(label), `Score dialog does not contain "${label}". Got: ${text}`)
})

Then('the score dialog shows the total score', async function (this: E2EWorld) {
  const total = this.page.locator('[data-testid="score-dialog"] [data-testid="score-total"]')
  await total.waitFor({ state: 'visible' })
})

Then('the score total shown is at least {int}', async function (this: E2EWorld, min: number) {
  const total = this.page.locator('[data-testid="score-dialog"] [data-testid="score-total"]')
  await total.waitFor({ state: 'visible' })
  const text = await total.innerText()
  const value = parseInt(text.replace(/\D/g, ''), 10)
  assert.ok(value >= min, `Score total ${value} is less than expected minimum ${min}`)
})

Then('the score dialog shows a payment summary', async function (this: E2EWorld) {
  const summary = this.page.locator('[data-testid="score-dialog"] [data-testid="payment-summary"]')
  await summary.waitFor({ state: 'visible' })
})

Then('the score dialog contains at least one tile image', async function (this: E2EWorld) {
  const dialog = this.page.locator('[data-testid="score-dialog"]')
  await dialog.waitFor({ state: 'visible' })
  const images = dialog.locator('img[data-testid="tile"]')
  const count = await images.count()
  assert.ok(count > 0, `Expected at least one tile image in the score dialog, found ${count}`)
})

Given(
  'the human player has won with a declared East Wind Pung via the test hook',
  async function (this: E2EWorld) {
    await this.page.evaluate(() => {
      const w = window as unknown as Record<string, unknown>
      if (typeof w.__devSetWinWithEastWindPung === 'function') {
        ;(w.__devSetWinWithEastWindPung as () => void)()
      }
    })
  }
)

Then('the banner score matches the breakdown total', async function (this: E2EWorld) {
  const bannerScore = this.page.locator('[data-testid="banner-score"]')
  await bannerScore.waitFor({ state: 'visible' })
  const bannerText = await bannerScore.innerText()
  const bannerValue = parseInt(bannerText.replace(/\D/g, ''), 10)

  const dialog = this.page.locator('[data-testid="score-dialog"]')
  await dialog.waitFor({ state: 'visible' })
  const breakdownTotal = this.page.locator(
    '[data-testid="score-dialog"] [data-testid="score-total"]'
  )
  await breakdownTotal.waitFor({ state: 'visible' })
  const breakdownText = await breakdownTotal.innerText()
  const breakdownValue = parseInt(breakdownText.replace(/\D/g, ''), 10)

  assert.strictEqual(
    bannerValue,
    breakdownValue,
    `Banner shows ${bannerValue} pts but breakdown total is ${breakdownValue} pts`
  )
})
