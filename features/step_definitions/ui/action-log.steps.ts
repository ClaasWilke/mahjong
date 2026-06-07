import { Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

interface ActionLogCountWorld extends E2EWorld {
  recordedActionLogEntryCount: number
}

async function actionLogEntryCount(world: E2EWorld): Promise<number> {
  return world.page.locator('[data-testid="action-log"] [data-testid="action-log-entry"]').count()
}

Then('I see the action log panel', async function (this: E2EWorld) {
  await this.page.locator('[data-testid="action-log"]').waitFor({ state: 'visible' })
})

Then('I record the action log entry count', async function (this: ActionLogCountWorld) {
  this.recordedActionLogEntryCount = await actionLogEntryCount(this)
})

Then('the action log entry count is unchanged', async function (this: ActionLogCountWorld) {
  const expected = this.recordedActionLogEntryCount
  assert.strictEqual(typeof expected, 'number', 'Expected a previously recorded entry count')
  // Give the app a moment to (incorrectly) append duplicate entries before asserting.
  await this.page.waitForTimeout(500)
  const actual = await actionLogEntryCount(this)
  assert.strictEqual(
    actual,
    expected,
    `Expected the action log to still have ${expected} entries, but it has ${actual}`
  )
})

Then('the action log contains {string}', async function (this: E2EWorld, partial: string) {
  await this.page.waitForFunction(
    (exp) =>
      document.querySelector('[data-testid="action-log"]')?.textContent?.includes(exp) ?? false,
    partial,
    { timeout: 10000 }
  )
})

Then(
  'the action log first entry reads {string}',
  async function (this: E2EWorld, expected: string) {
    await this.page.waitForFunction(
      (exp) => {
        const entries = document.querySelectorAll(
          '[data-testid="action-log"] [data-testid="action-log-entry"]'
        )
        return entries[0]?.textContent?.trim() === exp
      },
      expected,
      { timeout: 10000 }
    )
  }
)

Then(
  'the action log first entry contains {string}',
  async function (this: E2EWorld, partial: string) {
    await this.page.waitForFunction(
      (exp) => {
        const entries = document.querySelectorAll(
          '[data-testid="action-log"] [data-testid="action-log-entry"]'
        )
        return entries[0]?.textContent?.trim().includes(exp) ?? false
      },
      partial,
      { timeout: 10000 }
    )
  }
)

Then('the action log last entry reads {string}', async function (this: E2EWorld, expected: string) {
  await this.page.waitForFunction(
    (exp) => {
      const entries = document.querySelectorAll(
        '[data-testid="action-log"] [data-testid="action-log-entry"]'
      )
      return entries[entries.length - 1]?.textContent?.trim() === exp
    },
    expected,
    { timeout: 10000 }
  )
})

Then(
  'the action log has at least {int} entries',
  async function (this: E2EWorld, minCount: number) {
    await this.page.waitForFunction(
      (min) =>
        (document.querySelectorAll('[data-testid="action-log"] [data-testid="action-log-entry"]')
          .length ?? 0) >= min,
      minCount,
      { timeout: 10000 }
    )
  }
)

Then(
  'the action log entry following {string} is {string}',
  async function (this: E2EWorld, after: string, expected: string) {
    await this.page.waitForFunction(
      ([a, b]) => {
        const entries = Array.from(
          document.querySelectorAll('[data-testid="action-log"] [data-testid="action-log-entry"]')
        ).map((el) => el.textContent?.trim() ?? '')
        const idx = entries.findIndex((t) => t.includes(a))
        if (idx === -1 || idx + 1 >= entries.length) return false
        return entries[idx + 1].includes(b)
      },
      [after, expected] as [string, string],
      { timeout: 10000 }
    )
  }
)

Then(
  'in the action log {string} appears before {string}',
  async function (this: E2EWorld, first: string, second: string) {
    await this.page.waitForFunction(
      ([a, b]) => {
        const entries = Array.from(
          document.querySelectorAll('[data-testid="action-log"] [data-testid="action-log-entry"]')
        ).map((el) => el.textContent?.trim() ?? '')
        const idxA = entries.findIndex((t) => t.includes(a))
        const idxB = entries.findIndex((t) => t.includes(b))
        return idxA !== -1 && idxB !== -1 && idxA < idxB
      },
      [first, second] as [string, string],
      { timeout: 10000 }
    )
  }
)
