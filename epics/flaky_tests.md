- (Multiple discards accumulate) is a pre-existing flaky test
  unrelated to this fix — it passes in isolation and only fails when an NPC randomly claims the human's discarded tile
  during the full suite run.
- flaky timing test (NPC turn delay)
