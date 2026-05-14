import { Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

Then(
  'the declared sets container is rendered before the hand tiles',
  async function (this: E2EWorld) {
    const result = await this.page.evaluate(() => {
      const parent = document.querySelector('[data-testid="player-human"]')
      if (!parent) return false
      const children = Array.from(parent.children)
      const setsIdx = children.findIndex((el) => el.getAttribute('data-testid') === 'declared-sets')
      const tileIdx = children.findIndex((el) => el.getAttribute('data-testid') === 'tile-in-hand')
      return setsIdx !== -1 && tileIdx !== -1 && setsIdx < tileIdx
    })
    assert.ok(
      result,
      'declared-sets container should appear before tile-in-hand elements in the DOM'
    )
  }
)
