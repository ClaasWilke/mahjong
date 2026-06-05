# Flaky Tests

- `features/ui/bonus-tile-action-log.feature` — "Then the action log entry following '(bonus tile)' is 'discarded'" times out intermittently (5 s limit); likely a timing issue with the NPC turn delay after a bonus-tile replacement draw.
- `features/ui/pung-claim-turn-flow.feature` — "All NPCs take turns after the human claims a Pung on a mid-queue NPC's discard" times out intermittently (5 s limit); likely a timing issue with NPC turns resuming after the human's post-claim discard.
