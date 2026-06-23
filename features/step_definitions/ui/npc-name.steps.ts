import { When, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

function npcNameSpan(page: E2EWorld['page'], wind: string) {
  return page.locator(`[data-testid="player-label"][data-wind="${wind}"] [data-testid="npc-name"]`)
}

When('I click on the NPC South name', async function (this: E2EWorld) {
  await npcNameSpan(this.page, 'South').click()
})

Then('an NPC name input field is visible', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="npc-name-input"]').waitFor({ state: 'visible' })
})

When(
  'I set the NPC {word} name to {string}',
  async function (this: E2EWorld, wind: string, name: string) {
    await npcNameSpan(this.page, wind).click()
    const input = this.page.locator('[data-testid="npc-name-input"]')
    await input.waitFor({ state: 'visible' })
    await input.fill(name)
    await input.press('Enter')
  }
)

Then(
  'the NPC {word} label shows the name {string}',
  async function (this: E2EWorld, wind: string, name: string) {
    const span = npcNameSpan(this.page, wind)
    await span.waitFor({ state: 'visible' })
    await this.page.waitForFunction(
      ([w, expected]) =>
        document
          .querySelector(`[data-testid="player-label"][data-wind="${w}"] [data-testid="npc-name"]`)
          ?.textContent?.trim() === expected,
      [wind, name],
      { timeout: 5000 }
    )
  }
)

Then(
  'the NPC {word} label does not show the name {string}',
  async function (this: E2EWorld, wind: string, name: string) {
    const span = npcNameSpan(this.page, wind)
    await span.waitFor({ state: 'visible' })
    const actual = await span.textContent()
    assert.notStrictEqual(actual?.trim(), name, `Expected NPC ${wind} label to not show "${name}"`)
  }
)
