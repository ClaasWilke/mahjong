import { Given, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

const NPC_WIND: Record<string, string> = {
  NPC1: 'South',
  NPC2: 'West',
  NPC3: 'North',
}

function parseTileName(name: string): Record<string, unknown> {
  const parts = name.split(' ')
  const suitName = parts[0].toLowerCase()
  const value = parseInt(parts[1])
  const suitMap: Record<string, string> = {
    bamboo: 'bamboo',
    circles: 'circles',
    characters: 'characters',
  }
  if (suitMap[suitName]) {
    return { type: 'suit', suit: suitMap[suitName], value }
  }
  throw new Error(`Unknown tile name: "${name}"`)
}

Given(
  '{word} has a declared Pung of {string}',
  async function (this: E2EWorld, npcName: string, tileName: string) {
    const wind = NPC_WIND[npcName]
    if (!wind) throw new Error(`Unknown NPC name: "${npcName}"`)
    const tile = parseTileName(tileName)
    await this.page.evaluate(
      ({ wind, tile }) => {
        const w = window as unknown as Record<string, unknown>
        ;(w.__devSetNpcDeclaredPung as (wind: string, tile: unknown) => void)(wind, tile)
      },
      { wind, tile }
    )
    await this.page.waitForTimeout(50)
  }
)

Then(
  "{word}'s declared sets area contains {int} face-up tiles",
  async function (this: E2EWorld, npcName: string, expectedCount: number) {
    const wind = NPC_WIND[npcName]
    if (!wind) throw new Error(`Unknown NPC name: "${npcName}"`)
    const container = this.page.locator(`[data-testid="npc-declared-sets"][data-wind="${wind}"]`)
    await container.waitFor({ state: 'visible' })
    const tiles = container.locator('[data-testid="tile"][data-face-up="true"]')
    const count = await tiles.count()
    assert.strictEqual(count, expectedCount)
  }
)

Then("{word}'s declared sets area is empty", async function (this: E2EWorld, npcName: string) {
  const wind = NPC_WIND[npcName]
  if (!wind) throw new Error(`Unknown NPC name: "${npcName}"`)
  const tiles = this.page.locator(
    `[data-testid="npc-declared-sets"][data-wind="${wind}"] [data-testid="tile"]`
  )
  const count = await tiles.count()
  assert.strictEqual(count, 0)
})
