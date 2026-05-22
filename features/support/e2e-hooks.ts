import { Before, After } from '@cucumber/cucumber'
import { chromium } from 'playwright'
import { E2EWorld } from './e2e-world'

const BASE_URL = 'http://localhost:5173'

Before(async function (this: E2EWorld) {
  this.browser = await chromium.launch()
  this.page = await this.browser.newPage()
  await this.page.addInitScript(() => {
    ;(window as unknown as Record<string, unknown>).__devDealDelay = 0
    ;(window as unknown as Record<string, unknown>).__devInitialDealer = 0
    ;(window as unknown as Record<string, unknown>).__devNpcTurnDelay = 0
  })
  await this.page.goto(BASE_URL)
})

After(async function (this: E2EWorld) {
  await this.page?.close()
  await this.browser?.close()
})
