import { Given, When, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

Given('the application is open', { timeout: 15000 }, async function (this: E2EWorld) {
  await this.page.waitForSelector('[data-testid="game-board"][data-dealing="false"]', {
    timeout: 12000,
  })
})

When('the user opens the Settings menu', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="settings-menu-button"]').click()
  await this.page.locator('[data-testid="settings-menu-dropdown"]').waitFor({ state: 'visible' })
})

Then(
  'a {string} toggle is visible in the Settings menu',
  async function (this: E2EWorld, label: string) {
    const dropdown = this.page.locator('[data-testid="settings-menu-dropdown"]')
    await dropdown.waitFor({ state: 'visible' })
    const btn = dropdown.getByRole('button', { name: new RegExp(label, 'i') })
    assert.ok(await btn.isVisible(), `Expected Settings menu to show "${label}" toggle`)
  }
)

Then('the {string} toggle is off', async function (this: E2EWorld, _label: string) {
  const btn = this.page.locator('[data-testid="bonus-tiles-toggle"]')
  await btn.waitFor({ state: 'visible' })
  const enabled = await btn.getAttribute('data-enabled')
  assert.strictEqual(enabled, 'false', 'Expected Bonus Tiles toggle to be off by default')
})

When('the user enables the {string} toggle', async function (this: E2EWorld, _label: string) {
  const btn = this.page.locator('[data-testid="bonus-tiles-toggle"]')
  const enabled = await btn.getAttribute('data-enabled')
  if (enabled !== 'true') {
    await btn.click()
    await this.page.locator('[data-testid="settings-menu-dropdown"]').waitFor({ state: 'hidden' })
  }
})

When('the user disables the {string} toggle', async function (this: E2EWorld, _label: string) {
  const btn = this.page.locator('[data-testid="bonus-tiles-toggle"]')
  const enabled = await btn.getAttribute('data-enabled')
  if (enabled !== 'false') {
    await btn.click()
    await this.page.locator('[data-testid="settings-menu-dropdown"]').waitFor({ state: 'hidden' })
  }
})

When('the user starts a new match', { timeout: 15000 }, async function (this: E2EWorld) {
  await this.page.locator('[data-testid="menu-button"]').click()
  await this.page.locator('[data-testid="menu-dropdown"]').waitFor({ state: 'visible' })
  await this.page.locator('[data-testid="menu-item-new-session"]').click()
  await this.page
    .locator('[data-testid="new-session-confirm-dialog"]')
    .waitFor({ state: 'visible' })
  await this.page.locator('[data-testid="btn-confirm-new-session"]').click()
  await this.page.waitForSelector('[data-testid="game-board"][data-dealing="false"]', {
    timeout: 12000,
  })
})

Then('no bonus tile areas are visible on the board', async function (this: E2EWorld) {
  const count = await this.page.locator('[data-testid="revealed-bonus-tiles"]').count()
  assert.strictEqual(count, 0, `Expected no revealed bonus tile areas, got ${count}`)
})

Then('all four players have a bonus tile area on the board', async function (this: E2EWorld) {
  const areas = this.page.locator('[data-testid="revealed-bonus-tiles"]')
  const count = await areas.count()
  assert.strictEqual(count, 4, `Expected 4 bonus tile areas, got ${count}`)
})

Then('the wall displays {int} stacks per side', async function (this: E2EWorld, count: number) {
  const sides = this.page.locator('[data-testid="wall-side"]')
  const sideCount = await sides.count()
  assert.strictEqual(sideCount, 4, `Expected 4 wall sides, got ${sideCount}`)
  for (let i = 0; i < sideCount; i++) {
    const stacks = sides.nth(i).locator('[data-testid="wall-stack"]')
    const stackCount = await stacks.count()
    assert.strictEqual(
      stackCount,
      count,
      `Wall side ${i} has ${stackCount} stacks, expected ${count}`
    )
  }
})
