# Flaky Tests

- `features/ui/pung-claim-turn-flow.feature` — "NPCs take their turns after the human claims a Pung on the last NPC's discard": occasionally times out waiting for 3 NPC discard tiles after the human's post-claim discard. Likely a timing issue with the NPC turn queue. Passes reliably on re-run.
