import { When, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

const MENU_BUTTON_ID: Record<string, string> = {
  Match: 'menu-button',
  NPC: 'npc-menu-button',
  Help: 'help-menu-button',
  Language: 'language-menu-button',
}

const MENU_DROPDOWN_ID: Record<string, string> = {
  Match: 'menu-dropdown',
  NPC: 'npc-menu-dropdown',
  Help: 'help-menu-dropdown',
  Language: 'language-menu-dropdown',
}

When('I hover over the {string} menu button', async function (this: E2EWorld, label: string) {
  const testId = MENU_BUTTON_ID[label]
  assert.ok(testId, `Unknown menu label: "${label}"`)
  await this.page.locator(`[data-testid="${testId}"]`).hover()
})

When('I click the {string} menu button', async function (this: E2EWorld, label: string) {
  const testId = MENU_BUTTON_ID[label]
  assert.ok(testId, `Unknown menu label: "${label}"`)
  await this.page.locator(`[data-testid="${testId}"]`).click()
})

Then('the {string} menu dropdown is visible', async function (this: E2EWorld, label: string) {
  const testId = MENU_DROPDOWN_ID[label]
  assert.ok(testId, `Unknown menu label: "${label}"`)
  await this.page.locator(`[data-testid="${testId}"]`).waitFor({ state: 'visible', timeout: 3000 })
})

Then('the {string} menu dropdown is not visible', async function (this: E2EWorld, label: string) {
  const testId = MENU_DROPDOWN_ID[label]
  assert.ok(testId, `Unknown menu label: "${label}"`)
  const dropdown = this.page.locator(`[data-testid="${testId}"]`)
  assert.ok(!(await dropdown.isVisible()), `Expected "${label}" menu dropdown to be hidden`)
})
