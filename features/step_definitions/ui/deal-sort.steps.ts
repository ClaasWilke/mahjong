import { When, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

function sortKeyFromSrc(src: string): number {
  const bamboo = /bamboo(\d)n\.gif/.exec(src)
  if (bamboo) return parseInt(bamboo[1])
  const lotus = /lotus(\d)n\.gif/.exec(src)
  if (lotus) return 100 + parseInt(lotus[1])
  const letter = /letter(\d)n\.gif/.exec(src)
  if (letter) return 200 + parseInt(letter[1])
  if (/winden\.gif/.exec(src)) return 300
  if (/windsn\.gif/.exec(src)) return 301
  if (/windwn\.gif/.exec(src)) return 302
  if (/windnn\.gif/.exec(src)) return 303
  if (/dragongn\.gif/.exec(src)) return 400
  if (/dragonrn\.gif/.exec(src)) return 401
  if (/dragonwn\.gif/.exec(src)) return 402
  return 999
}

When('the dealing advances to step {int}', async function (this: E2EWorld, step: number) {
  await this.page.evaluate((n: number) => {
    const w = window as unknown as Record<string, unknown>
    if (typeof w.__devSetDealingIndex === 'function') {
      ;(w.__devSetDealingIndex as (n: number) => void)(n)
    }
  }, step)
  // Wait for the tiles to appear
  await this.page.waitForFunction(
    () =>
      (
        document.querySelectorAll(
          '[data-testid="tile-in-hand"] img'
        ) as NodeListOf<HTMLImageElement>
      ).length > 0
  )
})

Then('the visible tiles in the human hand are in sorted order', async function (this: E2EWorld) {
  const srcs = await this.page.evaluate(() =>
    Array.from(
      document.querySelectorAll(
        '[data-testid="player-human"] [data-testid="tile-in-hand"] img'
      ) as NodeListOf<HTMLImageElement>
    ).map((img) => img.src)
  )
  assert.ok(srcs.length > 0, 'Expected at least one tile to be visible mid-deal')
  const keys = srcs.map(sortKeyFromSrc)
  for (let i = 1; i < keys.length; i++) {
    assert.ok(
      keys[i] >= keys[i - 1],
      `Tile at index ${i} (key ${keys[i]}) is before tile at index ${i - 1} (key ${keys[i - 1]}). Srcs: ${srcs.join(', ')}`
    )
  }
})
