import { Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

const SAVE_KEY = 'savedMatch'

interface SavedMatchState {
  version: number
  match: { status: string; dealerIndex: number; hands: unknown[][]; discardPiles: unknown[][] }
  dealerIndex: number
  actionLog: string[]
}

async function readSavedMatchState(world: E2EWorld): Promise<SavedMatchState> {
  const raw = await world.page.evaluate((key) => localStorage.getItem(key), SAVE_KEY)
  assert.ok(raw, 'Expected a saved match state in browser storage')
  return JSON.parse(raw as string) as SavedMatchState
}

async function waitForSavedField(
  world: E2EWorld,
  path: string[],
  expected: unknown,
  timeout = 10000
) {
  await world.page.waitForFunction(
    ({ key, path, expected }: { key: string; path: string[]; expected: unknown }) => {
      const raw = localStorage.getItem(key)
      if (!raw) return false
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        let value: any = JSON.parse(raw)
        for (const segment of path) value = value?.[segment]
        return JSON.stringify(value) === JSON.stringify(expected)
      } catch {
        return false
      }
    },
    { key: SAVE_KEY, path, expected },
    { timeout }
  )
}

Then(
  'the saved match state in browser storage has status {string}',
  async function (this: E2EWorld, status: string) {
    await waitForSavedField(this, ['match', 'status'], status)
    const saved = await readSavedMatchState(this)
    assert.strictEqual(saved.match.status, status)
  }
)

Then(
  'the saved match state in browser storage records the current dealer',
  async function (this: E2EWorld) {
    const saved = await readSavedMatchState(this)
    assert.strictEqual(typeof saved.dealerIndex, 'number')
    assert.strictEqual(saved.dealerIndex, saved.match.dealerIndex)
  }
)

Then(
  'the saved match state in browser storage shows {int} tiles in the human hand',
  async function (this: E2EWorld, count: number) {
    await waitForSavedField(this, ['match', 'hands', '0', 'length'], count)
    const saved = await readSavedMatchState(this)
    assert.strictEqual(saved.match.hands[0].length, count)
  }
)

Then(
  'the saved match state in browser storage shows {int} tile in the human discard pile',
  async function (this: E2EWorld, count: number) {
    await waitForSavedField(this, ['match', 'discardPiles', '0', 'length'], count)
    const saved = await readSavedMatchState(this)
    assert.strictEqual(saved.match.discardPiles[0].length, count)
  }
)

Then(
  'the saved match state in browser storage action log contains {string}',
  async function (this: E2EWorld, text: string) {
    await this.page.waitForFunction(
      ({ key, text }: { key: string; text: string }) => {
        const raw = localStorage.getItem(key)
        if (!raw) return false
        try {
          const saved = JSON.parse(raw)
          return (
            Array.isArray(saved.actionLog) &&
            saved.actionLog.some((entry: string) => entry.includes(text))
          )
        } catch {
          return false
        }
      },
      { key: SAVE_KEY, text },
      { timeout: 10000 }
    )
  }
)
