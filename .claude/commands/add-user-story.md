Add a user story (or epic) to the project backlog based on the user's description: $ARGUMENTS

## Steps

If no user input is given, have a look into the file `epics/ideas_and_bugs.md` and use its bullet points as input for this 
command. Treat each bullet point as one user input for a user story. Afterwards you can remove the bullet points from the file.

### 1. Read the current backlog

Read `epics/implementation-order.md` in full so you know all existing phases, epics, and story numbers.
Also read any epic files that are likely related to the new request.

### 2. Draft the story (or epic)

Based on the description, decide:

- **New story in an existing epic** — if the feature clearly belongs to an existing epic (e.g. a new claim type goes in Epic 5).
- **New epic** — if the feature is a coherent new theme with multiple sub-stories (e.g. "sound effects", "online multiplayer").

Write the story in the standard "As a player, I want … so that …" format.
If it is a new epic, write a short one-paragraph summary and list all sub-stories.

Assign the next available story number(s) continuing from the highest number already in `implementation-order.md`.

Pick a sensible insertion point in `implementation-order.md`:

- Insert after any stories it depends on (e.g. a new scoring story after the basic scoring stories).
- Insert before stories that depend on it.
- If it is a new epic, create a new `### Epic N — Name` section in the appropriate phase, or add a new phase if needed.

### 3. Show the proposal and ask for approval

**STOP HERE.** Present:

- The story text (or full epic with all sub-stories) as it will appear in the epic file.
- Where it will be inserted in `implementation-order.md` (show the surrounding lines for context).
- Whether an existing epic file will be updated or a new one created.

Ask the user to confirm before writing anything.

### 4. Write the files

After the user approves:

- If the story belongs to an **existing epic**: append the story to the `## User Stories` list in the corresponding `epics/epic-NN-*.md` file.
- If it is a **new epic**: create `epics/epic-NN-<kebab-name>.md` following the same structure as existing epic files (title, one-line summary, `## User Stories` list).
- Update `implementation-order.md`: insert the new checkbox line(s) at the agreed position, keeping consistent numbering.

### 5. Confirm

State which files were changed and show the final inserted lines.
