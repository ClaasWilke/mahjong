# Flaky Tests

- `features/ui/bonus-tile-action-log.feature` — "Then the action log entry following '(bonus tile)' is 'discarded'" times out intermittently (5 s limit); likely a timing issue with the NPC turn delay after a bonus-tile replacement draw.
