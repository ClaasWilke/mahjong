# Flaky Tests

- **`pung-claim-turn-flow.feature` — multiple scenarios**: Step `Then the NPC discard piles together show 3 tiles` times out at 5 seconds. Affects "NPCs take their turns after the human claims a Pung on the last NPC's discard" and "All NPCs take turns after the human claims a Pung on a mid-queue NPC's discard". Suspected cause: NPC queue processing after the human discards takes slightly longer than 5 s under load, causing a timing flake.
