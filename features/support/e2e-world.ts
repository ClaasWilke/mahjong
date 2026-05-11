import { World, IWorldOptions, setWorldConstructor } from '@cucumber/cucumber'
import { Browser, Page } from 'playwright'

export class E2EWorld extends World {
  browser!: Browser
  page!: Page

  constructor(options: IWorldOptions) {
    super(options)
  }
}

setWorldConstructor(E2EWorld)