import { Given, Then } from '@cucumber/cucumber'
import assert from 'node:assert'
import { remainingWallTiles } from '../../../src/game/match'
import type { Match, WallState } from '../../../src/game/match'

interface WallExhaustedWorld {
  match: Match
}

Given('the wall has no tiles remaining', function (this: WallExhaustedWorld) {
  const emptyWall: WallState = this.match.wall.map((side) =>
    side.map(() => ({ top: null, bottom: null }))
  ) as WallState
  this.match = { ...this.match, wall: emptyWall }
})

Given('only one tile remains in the wall', function (this: WallExhaustedWorld) {
  let placedSideIdx = -1
  let placedStackIdx = -1
  const sparseWall: WallState = this.match.wall.map((side, sideIdx) =>
    side.map((stack, stackIdx) => {
      if (placedSideIdx === -1 && (stack.top !== null || stack.bottom !== null)) {
        placedSideIdx = sideIdx
        placedStackIdx = stackIdx
        return { top: stack.top ?? stack.bottom!, bottom: null }
      }
      return { top: null, bottom: null }
    })
  ) as WallState
  const nextDrawIndex = placedSideIdx * 34 + placedStackIdx * 2
  this.match = { ...this.match, wall: sparseWall, nextDrawIndex }
})

Then('the match status is {string}', function (this: WallExhaustedWorld, status: string) {
  assert.strictEqual(this.match.status, status)
})

Then('the wall is empty', function (this: WallExhaustedWorld) {
  assert.strictEqual(remainingWallTiles(this.match.wall).length, 0)
})
