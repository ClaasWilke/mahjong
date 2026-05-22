import { Then, When } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

When('I open the NPC menu', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="settings-menu-button"]').click()
  await this.page.locator('[data-testid="settings-menu-dropdown"]').waitFor({ state: 'visible' })
})

Then('the inline difficulty selector is not visible', async function (this: E2EWorld) {
  const count = await this.page.locator('.difficulty-selector').count()
  assert.strictEqual(count, 0, 'Expected inline difficulty selector to be absent from the page')
})

Then(
  'the difficulty selector shows options {string}, {string}, and {string}',
  async function (this: E2EWorld, opt1: string, opt2: string, opt3: string) {
    const dropdown = this.page.locator('[data-testid="settings-menu-dropdown"]')
    await dropdown.waitFor({ state: 'visible' })
    for (const label of [opt1, opt2, opt3]) {
      const item = dropdown.getByRole('button', { name: label })
      assert.ok(
        await item.isVisible(),
        `Expected Settings menu to show difficulty option "${label}"`
      )
    }
  }
)

Then('{string} is the selected difficulty', async function (this: E2EWorld, label: string) {
  const labelToTestId: Record<string, string> = {
    Random: 'difficulty-option-random',
    Defensive: 'difficulty-option-defensive',
    Offensive: 'difficulty-option-offensive',
  }
  const testId = labelToTestId[label]
  assert.ok(testId, `Unknown difficulty label: "${label}"`)
  // Ensure Settings menu is open to inspect the selected state
  const dropdown = this.page.locator('[data-testid="settings-menu-dropdown"]')
  if (!(await dropdown.isVisible())) {
    await this.page.locator('[data-testid="settings-menu-button"]').click()
    await dropdown.waitFor({ state: 'visible' })
  }
  const btn = this.page.locator(`[data-testid="${testId}"]`)
  await btn.waitFor({ state: 'visible' })
  const selected = await btn.getAttribute('data-selected')
  assert.strictEqual(selected, 'true', `Expected "${label}" to be the selected difficulty`)
})

When('the player selects {string} difficulty', async function (this: E2EWorld, label: string) {
  const labelToTestId: Record<string, string> = {
    Random: 'difficulty-option-random',
    Defensive: 'difficulty-option-defensive',
    Offensive: 'difficulty-option-offensive',
  }
  const testId = labelToTestId[label]
  assert.ok(testId, `Unknown difficulty label: "${label}"`)
  await this.page.locator(`[data-testid="${testId}"]`).click()
})
