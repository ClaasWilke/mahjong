import { Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

Then(
  'the Draw button has a height of at least {int} pixels',
  async function (this: E2EWorld, minHeight: number) {
    const btn = this.page.locator('[data-testid="btn-draw"]')
    await btn.waitFor({ state: 'visible' })
    const box = await btn.boundingBox()
    assert.ok(box, 'Draw button has no bounding box')
    assert.ok(
      box.height >= minHeight,
      `Draw button height ${box.height}px is less than ${minHeight}px`
    )
  }
)

Then(
  'the Discard button has a height of at least {int} pixels',
  async function (this: E2EWorld, minHeight: number) {
    const btn = this.page.locator('[data-testid="btn-discard"]')
    await btn.waitFor({ state: 'visible' })
    const box = await btn.boundingBox()
    assert.ok(box, 'Discard button has no bounding box')
    assert.ok(
      box.height >= minHeight,
      `Discard button height ${box.height}px is less than ${minHeight}px`
    )
  }
)

Then(
  'the action bar gap is at least {int} pixels',
  async function (this: E2EWorld, minGap: number) {
    const gap = await this.page.evaluate(() => {
      const bar = document.querySelector<HTMLElement>('.action-bar')
      if (!bar) return null
      return parseInt(getComputedStyle(bar).gap, 10)
    })
    assert.ok(gap !== null, 'Action bar not found')
    assert.ok(gap >= minGap, `Action bar gap ${gap}px is less than ${minGap}px`)
  }
)
