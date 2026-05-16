import { Then, When } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

When('I open the NPC menu', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="npc-menu-button"]').click()
  await this.page.locator('[data-testid="npc-menu-dropdown"]').waitFor({ state: 'visible' })
})

Then('the inline difficulty selector is not visible', async function (this: E2EWorld) {
  const count = await this.page.locator('.difficulty-selector').count()
  assert.strictEqual(count, 0, 'Expected inline difficulty selector to be absent from the page')
})

Then(
  'the difficulty selector shows options {string}, {string}, and {string}',
  async function (this: E2EWorld, opt1: string, opt2: string, opt3: string) {
    const select = this.page.locator('[data-testid="difficulty-select"]')
    await select.waitFor({ state: 'visible' })
    const options = await select.locator('option').allTextContents()
    const expected = [opt1, opt2, opt3]
    for (const label of expected) {
      assert.ok(
        options.includes(label),
        `Expected option "${label}" but found: ${JSON.stringify(options)}`
      )
    }
  }
)

Then('{string} is the selected difficulty', async function (this: E2EWorld, label: string) {
  const select = this.page.locator('[data-testid="difficulty-select"]')
  const selected = await select.inputValue()
  const labelToValue: Record<string, string> = {
    Random: 'random',
    Defensive: 'defensive',
    Offensive: 'offensive',
  }
  assert.strictEqual(
    selected,
    labelToValue[label],
    `Expected selected difficulty "${label}" (${labelToValue[label]}) but got "${selected}"`
  )
})

When('the player selects {string} difficulty', async function (this: E2EWorld, label: string) {
  const select = this.page.locator('[data-testid="difficulty-select"]')
  const labelToValue: Record<string, string> = {
    Random: 'random',
    Defensive: 'defensive',
    Offensive: 'offensive',
  }
  await select.selectOption(labelToValue[label])
})
