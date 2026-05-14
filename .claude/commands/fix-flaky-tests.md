Investigate and fix the flaky E2E tests listed in `epics/flaky_tests.md`.

## Steps

### 1. Read the flaky test list

Read `epics/flaky_tests.md`. List every entry you find and state what you understand about each one (scenario name, suspected cause if noted).

### 2. Locate each test in the feature files

For each flaky entry, find the exact scenario in `features/ui/` by grepping for keywords from the description. Note the feature file, the scenario name, and the step definitions it uses.

### 3. Reproduce the flakiness

Start the dev server (`npm run dev` in the background) and run the full E2E suite (`npm run test:e2e`) **three times in succession**. For each run note how many scenarios failed and which ones. This establishes a baseline and confirms which tests are still flaky.

Stop the dev server when done.

### 4. Diagnose the root cause

For each still-flaky test, read the relevant:

- Feature file scenario (exact steps)
- Step definition(s) — especially any `waitFor` calls, timing assumptions, or assertions about counts
- Source code touched by those steps (component, game logic)

Think about _why_ the test is non-deterministic:

- Does it depend on random NPC behavior (e.g., an NPC claiming a tile changes the game state)?
- Does it have a timing/race condition (e.g., asserting before an async update completes)?
- Is the test setup too broad (starting from a full random game instead of a controlled state)?

Write a one-sentence root-cause diagnosis for each flaky test before attempting a fix.

### 5. Apply fixes

Fix the root cause — prefer fixing the test over adding arbitrary waits. Common approaches:

- **NPC interference**: use a dev hook or direct state injection to put the game in a controlled state before the test's action, so NPC behavior cannot interfere.
- **Timing**: replace hard-coded `sleep`/`timeout` with `waitFor` on a reliable DOM condition (e.g., wait for a specific button or tile count to appear).
- **Broad setup**: scope the scenario to a deterministic path (e.g., inject an exact hand rather than relying on random dealing).

If a test is genuinely unreliable by design and cannot be fixed without major refactoring, document that clearly and leave it in `flaky_tests.md` with an updated note — do not silently leave broken tests.

### 6. Verify the fix

With the dev server running again, run the full E2E suite three more times. A fix is only accepted if **all three runs pass** (or the flaky scenario passes in all three runs if you are running a subset).

If a run still flakes, return to step 4.

### 7. Update `epics/flaky_tests.md`

Remove every entry that is now reliably fixed. If any test could not be fixed, update its entry with the new understanding of the root cause.

### 8. Ask for confirmation

Show the user:

- Which tests were fixed and what the fix was
- Which tests (if any) remain in `flaky_tests.md` and why

**STOP HERE.** Ask the user to confirm before committing.

### 9. Commit

Once the user confirms, commit all changed files (feature files, step definitions, source files, `epics/flaky_tests.md`) with a message like:

```
Fix flaky E2E tests: <short description of root causes fixed>
```
