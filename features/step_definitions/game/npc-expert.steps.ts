import { Given } from '@cucumber/cucumber'

interface NpcExpertWorld {
  isAhead?: boolean
}

Given('the NPC is behind on score', function (this: NpcExpertWorld) {
  this.isAhead = false
})

Given('the NPC is ahead on score', function (this: NpcExpertWorld) {
  this.isAhead = true
})
