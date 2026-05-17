import { Given, When, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

Given('the human player has 13 tiles via the test hook', async function (this: E2EWorld) {
  await this.page.evaluate(() => {
    ;(
      window as Record<string, unknown> & { __devGiveHuman13Tiles?: () => void }
    ).__devGiveHuman13Tiles?.()
  })
  await this.page.waitForSelector('[data-testid="btn-draw"]')
})

When('I open the Language menu', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="language-menu-button"]').click()
  await this.page.locator('[data-testid="language-menu-dropdown"]').waitFor({ state: 'visible' })
})

Then('I see the language option {string}', async function (this: E2EWorld, option: string) {
  const dropdown = this.page.locator('[data-testid="language-menu-dropdown"]')
  await dropdown.waitFor({ state: 'visible' })
  const text = await dropdown.innerText()
  assert.ok(text.includes(option), `Language dropdown does not contain "${option}". Got: ${text}`)
})

When('I select the language {string}', async function (this: E2EWorld, lang: string) {
  await this.page.locator('[data-testid="language-menu-button"]').click()
  await this.page.locator('[data-testid="language-menu-dropdown"]').waitFor({ state: 'visible' })
  const testId = lang === 'Deutsch' ? 'language-option-de' : 'language-option-en'
  await this.page.locator(`[data-testid="${testId}"]`).click()
})

Then(
  'the app header has a menu button labelled {string}',
  async function (this: E2EWorld, label: string) {
    await this.page.waitForFunction(
      (expected) =>
        Array.from(document.querySelectorAll('.app-header button')).some(
          (el) => el.textContent?.trim() === expected
        ),
      label,
      { timeout: 5000 }
    )
  }
)

Then('the round indicator reads {string}', async function (this: E2EWorld, text: string) {
  await this.page.waitForFunction(
    (expected) =>
      document.querySelector('[data-testid="round-indicator"]')?.textContent?.trim() === expected,
    text,
    { timeout: 5000 }
  )
})

Then('the draw button is labelled {string}', async function (this: E2EWorld, label: string) {
  await this.page.waitForFunction(
    (expected) =>
      document.querySelector('[data-testid="btn-draw"]')?.textContent?.trim() === expected,
    label,
    { timeout: 5000 }
  )
})
