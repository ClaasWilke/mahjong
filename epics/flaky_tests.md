# Flaky Tests

- `features/ui/pung-claim-turn-flow.feature:41` — "All NPCs take turns after the human claims a Pung on a mid-queue NPC's discard": occasionally times out (5 s) in a full E2E suite run; passes reliably in isolation. Likely a race condition in the NPC-turn queue timing.
