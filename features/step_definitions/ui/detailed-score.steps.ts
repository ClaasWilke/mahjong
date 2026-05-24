import { When, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

When('I open the Match menu', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="menu-button"]').click()
  await this.page.locator('[data-testid="menu-dropdown"]').waitFor({ state: 'visible' })
})

Then('the Match menu contains a {string} entry', async function (this: E2EWorld, label: string) {
  const dropdown = this.page.locator('[data-testid="menu-dropdown"]')
  const item = dropdown.getByRole('button', { name: label })
  assert.ok(await item.isVisible(), `Expected Match menu to contain "${label}"`)
})

When('I click the {string} menu item', async function (this: E2EWorld, label: string) {
  await this.page
    .locator('[data-testid="menu-dropdown"]')
    .getByRole('button', { name: label })
    .click()
})

Then('the Detailed Score dialog is visible', async function (this: E2EWorld) {
  await this.page
    .locator('[data-testid="detailed-score-dialog"]')
    .waitFor({ state: 'visible', timeout: 5000 })
})

When('I close the Detailed Score dialog', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="btn-close-detailed-score"]').click()
})

Then('the Detailed Score dialog is not visible', async function (this: E2EWorld) {
  const dialog = this.page.locator('[data-testid="detailed-score-dialog"]')
  assert.ok(!(await dialog.isVisible()), 'Expected Detailed Score dialog to be hidden')
})

Then(
  'the Detailed Score table has {int} game rows',
  async function (this: E2EWorld, expected: number) {
    const rows = this.page.locator('[data-testid="game-row"]')
    await this.page.waitForFunction(
      (exp) => document.querySelectorAll('[data-testid="game-row"]').length === exp,
      expected,
      { timeout: 5000 }
    )
    const count = await rows.count()
    assert.strictEqual(count, expected, `Expected ${expected} game rows, got ${count}`)
  }
)

Then(
  'in game row {int} the score for wind {string} is {int}',
  async function (this: E2EWorld, rowNum: number, wind: string, expected: number) {
    const row = this.page.locator(`[data-testid="game-row"][data-game-index="${rowNum - 1}"]`)
    await row.waitFor({ state: 'visible' })
    const cell = row.locator(`[data-wind="${wind}"]`)
    const text = await cell.innerText()
    const value = parseInt(text.replace(/[^-\d]/g, ''), 10)
    assert.strictEqual(
      value,
      expected,
      `Game row ${rowNum} wind ${wind}: expected ${expected}, got ${value}`
    )
  }
)

Then(
  'the Detailed Score totals row shows {int} for wind {string}',
  async function (this: E2EWorld, expected: number, wind: string) {
    const cell = this.page.locator(`[data-testid="totals-row"] [data-wind="${wind}"]`)
    await cell.waitFor({ state: 'visible' })
    const text = await cell.innerText()
    const value = parseInt(text.replace(/[^-\d]/g, ''), 10)
    assert.strictEqual(
      value,
      expected,
      `Totals row wind ${wind}: expected ${expected}, got ${value}`
    )
  }
)

Then(
  'in game row {int} the cell for wind {string} has the dealer dot',
  async function (this: E2EWorld, rowNum: number, wind: string) {
    const row = this.page.locator(`[data-testid="game-row"][data-game-index="${rowNum - 1}"]`)
    await row.waitFor({ state: 'visible' })
    const dot = row.locator(`[data-wind="${wind}"] [data-testid="dealer-dot"]`)
    assert.ok(await dot.isVisible(), `Expected dealer dot in row ${rowNum} wind "${wind}"`)
  }
)

Then(
  'in game row {int} the cell for wind {string} does not have the dealer dot',
  async function (this: E2EWorld, rowNum: number, wind: string) {
    const row = this.page.locator(`[data-testid="game-row"][data-game-index="${rowNum - 1}"]`)
    await row.waitFor({ state: 'visible' })
    const dot = row.locator(`[data-wind="${wind}"] [data-testid="dealer-dot"]`)
    assert.ok(!(await dot.isVisible()), `Expected no dealer dot in row ${rowNum} wind "${wind}"`)
  }
)

Then(
  'the dealer dot in game row {int} has the tooltip {string}',
  async function (this: E2EWorld, rowNum: number, expectedTooltip: string) {
    const row = this.page.locator(`[data-testid="game-row"][data-game-index="${rowNum - 1}"]`)
    await row.waitFor({ state: 'visible' })
    const dot = row.locator('[data-testid="dealer-dot"]').first()
    const title = await dot.getAttribute('title')
    assert.strictEqual(
      title,
      expectedTooltip,
      `Dealer dot tooltip: expected "${expectedTooltip}", got "${title}"`
    )
  }
)
