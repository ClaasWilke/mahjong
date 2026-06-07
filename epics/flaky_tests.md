# Flaky Tests

- `Scenario: An NPC draws and then discards, keeping 13 tiles in hand` (`features/game/npc-turns.feature:5`) —
  occasionally fails with the NPC's hand at 10 tiles instead of 13. Likely caused by NPC turn logic
  reacting to randomly-dealt hand contents (e.g. claiming/Konging during the turn under test, which
  changes the hand size). Reproduced once on a clean `npm test` run; passed on immediate re-run.

- `Scenario: All NPCs take turns after the human claims a Pung on a mid-queue NPC's discard`
  (`features/ui/pung-claim-turn-flow.feature:41`) — occasionally times out (5000ms) waiting for
  "the NPC discard piles together show 3 tiles". Likely a timing issue when the full E2E suite runs
  under load (NPC turn delays + many concurrent scenarios), since 3 isolated re-runs all passed.
  Reproduced once during a full `npm run test:e2e` run; passed reliably (3/3) when run in isolation.
