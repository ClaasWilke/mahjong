import { When, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { E2EWorld } from '../../support/e2e-world'

interface LeaveWarningWorld extends E2EWorld {
  beforeunloadCancelled: boolean
}

When('I trigger the beforeunload event', async function (this: LeaveWarningWorld) {
  this.beforeunloadCancelled = await this.page.evaluate(() => {
    const event = new Event('beforeunload', { cancelable: true })
    window.dispatchEvent(event)
    return event.defaultPrevented
  })
})

Then('the beforeunload event is cancelled', function (this: LeaveWarningWorld) {
  assert.ok(this.beforeunloadCancelled, 'Expected the page to warn before leaving, but it did not')
})

Then('the beforeunload event is not cancelled', function (this: LeaveWarningWorld) {
  assert.ok(
    !this.beforeunloadCancelled,
    'Expected no leave warning, but the beforeunload event was cancelled'
  )
})
