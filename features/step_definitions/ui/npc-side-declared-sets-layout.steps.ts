import { Then } from '@cucumber/cucumber'
import { E2EWorld } from '../../support/e2e-world'

Then(
  'the NPC {word} declared set tiles are arranged vertically',
  async function (this: E2EWorld, wind: string) {
    await this.page.waitForFunction(
      (w) => {
        const set = document.querySelector(
          `[data-testid="npc-declared-sets"][data-wind="${w}"] .npc-declared-set`
        )
        if (!set) return false
        return window.getComputedStyle(set).flexDirection === 'column'
      },
      wind,
      { timeout: 5000 }
    )
  }
)

Then(
  'the NPC {word} declared set tiles are arranged horizontally',
  async function (this: E2EWorld, wind: string) {
    await this.page.waitForFunction(
      (w) => {
        const set = document.querySelector(
          `[data-testid="npc-declared-sets"][data-wind="${w}"] .npc-declared-set`
        )
        if (!set) return false
        return window.getComputedStyle(set).flexDirection === 'row'
      },
      wind,
      { timeout: 5000 }
    )
  }
)
