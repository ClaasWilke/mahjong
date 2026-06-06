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

Then('each mobile NPC strip shows face-down tile images', async function (this: E2EWorld) {
  const strips = this.page.locator('[data-testid="mobile-npc-strip"]')
  for (let i = 0; i < 3; i++) {
    const hand = strips.nth(i).locator('[data-testid="mobile-npc-hand"]')
    await hand.waitFor({ state: 'attached' })
    const faceDown = hand.locator('[data-face-up="false"]')
    const count = await faceDown.count()
    assert.ok(count > 0, `Expected face-down tile images in NPC strip ${i}, found ${count}`)
  }
})

Then('each mobile NPC strip has a declared sets container', async function (this: E2EWorld) {
  const strips = this.page.locator('[data-testid="mobile-npc-strip"]')
  for (let i = 0; i < 3; i++) {
    const sets = strips.nth(i).locator('[data-testid="mobile-npc-sets"]')
    await sets.waitFor({ state: 'attached' })
  }
})
