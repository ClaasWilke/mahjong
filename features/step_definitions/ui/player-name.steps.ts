import { Given, When, Then } from '@cucumber/cucumber'
import { E2EWorld } from '../../support/e2e-world'

Then(
  'the human player label shows the name {string}',
  async function (this: E2EWorld, name: string) {
    const nameSpan = this.page.locator('[data-testid="player-name"]')
    await nameSpan.waitFor({ state: 'visible' })
    await this.page.waitForFunction(
      (expected) =>
        document.querySelector('[data-testid="player-name"]')?.textContent?.trim() === expected,
      name,
      { timeout: 5000 }
    )
  }
)

When('I click on the human player name', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="player-name"]').click()
})

Then('a name input field is visible in the human player label', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="player-name-input"]').waitFor({ state: 'visible' })
})

When('I set the human player name to {string}', async function (this: E2EWorld, name: string) {
  await this.page.locator('[data-testid="player-name"]').click()
  const input = this.page.locator('[data-testid="player-name-input"]')
  await input.waitFor({ state: 'visible' })
  await input.fill(name)
  await input.press('Enter')
})

When('I reload the page', async function (this: E2EWorld) {
  await this.page.reload()
  await this.page
    .locator('[data-testid="player-label"][data-wind="East"]')
    .waitFor({ state: 'visible' })
})

Then(
  'I can see the app header menu button labelled {string}',
  async function (this: E2EWorld, label: string) {
    const btn = this.page.locator('[data-testid="menu-button"]')
    await btn.waitFor({ state: 'visible' })
    const text = await btn.textContent()
    if (!text?.includes(label))
      throw new Error(`Expected menu button to contain "${label}", got: "${text}"`)
  }
)

When('I open the app header {string} dropdown', async function (this: E2EWorld, _label: string) {
  await this.page.locator('[data-testid="menu-button"]').click()
  await this.page.locator('[data-testid="menu-dropdown"]').waitFor({ state: 'visible' })
})

Then('I see the menu item {string}', async function (this: E2EWorld, item: string) {
  await this.page.waitForFunction(
    (expected) =>
      Array.from(
        document.querySelectorAll('[data-testid="menu-dropdown"] [data-testid^="menu-item"]')
      ).some((el) => el.textContent?.trim() === expected),
    item,
    { timeout: 5000 }
  )
})

When('I click the menu item {string}', async function (this: E2EWorld, item: string) {
  const items = this.page.locator('[data-testid="menu-dropdown"] [data-testid^="menu-item"]')
  const count = await items.count()
  for (let i = 0; i < count; i++) {
    const el = items.nth(i)
    const text = await el.textContent()
    if (text?.trim() === item) {
      await el.click()
      return
    }
  }
  throw new Error(`Menu item "${item}" not found`)
})

When(
  'I type {string} into the name input and confirm',
  async function (this: E2EWorld, text: string) {
    const input = this.page.locator('[data-testid="player-name-input"]')
    await input.waitFor({ state: 'visible' })
    await input.fill(text)
    await input.press('Enter')
  }
)
