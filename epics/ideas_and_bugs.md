## Testing and Maintainability

- Search for flaky UI-tests and try to stabilize them - maybe you could even create a command or skill to rerun this task
  on a regular basis
  - Notes from previous test executions: The one E2E failure (Multiple discards accumulate) is a pre-existing flaky test
    unrelated to this fix — it passes in isolation and only fails when an NPC randomly claims the human's discarded tile
    during the full suite run.

## UI

- ~~E3-S56: the mouse-over effect for the mouse cursor is still there :(~~ fixed
