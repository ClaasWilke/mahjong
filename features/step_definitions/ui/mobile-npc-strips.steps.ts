import { Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

Then('I see 3 mobile NPC strips on screen', async function (this: E2EWorld) {
  const strips = this.page.locator('[data-testid="mobile-npc-strip"]')
  await strips.first().waitFor({ state: 'visible' })
  assert.strictEqual(await strips.count(), 3)
})

Then('each mobile NPC strip shows a player name', async function (this: E2EWorld) {
  const strips = this.page.locator('[data-testid="mobile-npc-strip"]')
  for (let i = 0; i < 3; i++) {
    const name = strips.nth(i).locator('[data-testid="mobile-npc-name"]')
    const text = await name.textContent()
    assert.ok(text && text.trim().length > 0, `NPC strip ${i} has no name`)
  }
})

Then("each mobile NPC strip shows the NPC's tile count", async function (this: E2EWorld) {
  const strips = this.page.locator('[data-testid="mobile-npc-strip"]')
  for (let i = 0; i < 3; i++) {
    const count = strips.nth(i).locator('[data-testid="mobile-npc-tile-count"]')
    const text = await count.textContent()
    assert.ok(text && /\d+/.test(text), `NPC strip ${i} tile count has no number: "${text}"`)
  }
})

Then('each mobile NPC strip has a declared sets container', async function (this: E2EWorld) {
  const strips = this.page.locator('[data-testid="mobile-npc-strip"]')
  for (let i = 0; i < 3; i++) {
    const sets = strips.nth(i).locator('[data-testid="mobile-npc-sets"]')
    await sets.waitFor({ state: 'attached' })
  }
})
