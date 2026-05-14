Find and implement the next unchecked user story from `epics/implementation-order.md`.

## Steps

### 1. Identify the next story
Read `epics/implementation-order.md` and find the first story whose checkbox is unchecked (`- [ ]`).
State clearly which story you are about to implement (number and description).

### 2. Write Cucumber feature files
Depending on the story:
- If it involves pure game logic (no browser/UI): write or extend a `.feature` file under `features/game/` and add pending step definitions under `features/step_definitions/game/`.
- If it involves the UI: write or extend a `.feature` file under `features/ui/` and add pending step definitions under `features/step_definitions/ui/`.

Use concrete, realistic examples in scenarios. Cover the happy path and the most important edge cases.

**STOP HERE.** Show the user the feature file(s) you wrote and explicitly ask them to review before continuing. Do not proceed to implementation until the user approves.

### 3. Implement the feature
After the user approves the feature files:
- Write the production code in `src/game/` (for logic) or `src/components/` (for UI).
- Fill in the step definitions so all new scenarios pass.
- Run `npm test` (and `npm run test:e2e` if UI steps were added) and confirm all scenarios are green before finishing.
- Fix any failures before moving on.
- If you notice a flake test, check the `epics/flaky_tests.md` if the test is already mentioned there. Else add a bullet
  point for the test, thus it can be found when working on flaky tests especially in a session later on.

### 4. Mark the story as done
In `epics/implementation-order.md`, change the story's checkbox from `- [ ]` to `- [x]`.

### 5. Summary
Provide a short summary:
- What was implemented and which files were created or changed.
- How to start the application and manually verify the current progress:
  - Command to start the dev server
  - What the user should see or be able to do in the browser at this point in the game

### 6. Commit
- Once the user has manually tested and approved the changes, commit them using an explanatory commit message. The first 
  column should follow the Sceme `<EepicNo-SstoryNo> Short summary` whereas `epicNo` is the number of the epic the user 
  story belongs to and `storyNo` is the story number.

### 7. Refactoring
- If you finished the last user story of an epic, ask the user if he wants to investigate flaky tests. 
- If the user confirms, run the `/fix-flaky-tests` command.