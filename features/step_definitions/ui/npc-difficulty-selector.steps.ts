import { Then, When } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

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
