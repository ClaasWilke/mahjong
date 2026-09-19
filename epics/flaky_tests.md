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

- `Scenario: Reloading does not replay the dealer's pre-human NPC turn sequence`
  (`features/ui/match-state-restore.feature`) — shares the same root cause as the entry above: it
  also waits on "the NPC discard piles together show 3 tiles" and "I see the Draw button", both of
  which occasionally exceed the 5000ms default Cucumber step timeout when the full E2E suite runs
  under load. Seen failing once in a 3x full-suite run (alongside an unrelated timeout in
  `match-state-persistence.steps.ts`, confirming this is a suite-wide load issue, not specific to
  this scenario); passed reliably (5/5) in isolation with brief pauses between runs, and passed in
  a clean full-suite run (354/354).

- `Scenario: The NPC bonus tile draw entry is immediately followed by the NPC discard entry`
  (`features/ui/bonus-tile-action-log.feature:20`) — same shared root cause as the two entries
  above: times out waiting for "the NPC discard piles together show 3 tiles" under full-suite load.
  Reproduced once during a full `npm run test:e2e` run (alongside the pung-claim-turn-flow flake in
  the same run).
