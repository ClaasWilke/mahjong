import { Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

Then(
  'I can see the player label for wind {string} displaying the name {string}',
  async function (this: E2EWorld, wind: string, name: string) {
    const label = this.page.locator(`[data-testid="player-label"][data-wind="${wind}"]`)
    await label.waitFor({ state: 'visible' })
    const text = await label.textContent()
    assert.ok(
      text?.includes(name),
      `Expected label for wind "${wind}" to contain "${name}", got: "${text}"`
    )
    assert.ok(
      text?.includes(wind),
      `Expected label for wind "${wind}" to contain "${wind}", got: "${text}"`
    )
  }
)

Then(
  'the player label for wind {string} includes the text {string}',
  async function (this: E2EWorld, wind: string, expectedText: string) {
    const label = this.page.locator(`[data-testid="player-label"][data-wind="${wind}"]`)
    await label.waitFor({ state: 'visible' })
    const text = await label.textContent()
    assert.ok(
      text?.includes(expectedText),
      `Expected label for wind "${wind}" to include "${expectedText}", got: "${text}"`
    )
  }
)

Then(
  'each NPC player label shows a name that is not {string}, {string}, or {string}',
  async function (
    this: E2EWorld,
    placeholder1: string,
    placeholder2: string,
    placeholder3: string
  ) {
    const placeholders = [placeholder1, placeholder2, placeholder3]
    for (const wind of ['South', 'West', 'North']) {
      const nameSpan = this.page.locator(
        `[data-testid="player-label"][data-wind="${wind}"] [data-testid="npc-name"]`
      )
      await nameSpan.waitFor({ state: 'visible' })
      const name = await nameSpan.textContent()
      assert.ok(
        name && !placeholders.includes(name.trim()),
        `Expected NPC label for wind "${wind}" to have a random name, got: "${name}"`
      )
    }
  }
)

Then('all three NPC player labels show different names', async function (this: E2EWorld) {
  const names: string[] = []
  for (const wind of ['South', 'West', 'North']) {
    const nameSpan = this.page.locator(
      `[data-testid="player-label"][data-wind="${wind}"] [data-testid="npc-name"]`
    )
    await nameSpan.waitFor({ state: 'visible' })
    const name = await nameSpan.textContent()
    names.push(name?.trim() ?? '')
  }
  const unique = new Set(names)
  assert.strictEqual(
    unique.size,
    3,
    `Expected all three NPC names to be different, got: ${names.join(', ')}`
  )
})
