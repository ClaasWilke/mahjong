This directory contains the sources of a four player Mahjong implementation. One player is the user playing the game against three NPCs.

## Terminology

Use **Game** (one deal), **Round** (one wind cycle of 4 games), **Session** (all 4 rounds) consistently in code, UI, and feature files. See [`docs/terminology.md`](docs/terminology.md) for the full reference.

## Epics and User stories

Epics are stored in the `epics` directory. The file `implementation-order.md` lists the intended order for implementation.

## Architecture

ADRs are stored in the `architecture` directory.

## Tech Stack

- TypeScript + React, built with Vite
- BDD testing: all scenarios written in Gherkin (see ADR-002)
  - Layer 1 (game logic): `@cucumber/cucumber` running in Node.js — no browser, fast feedback
  - Layer 2 (UI/E2E): `@cucumber/cucumber` + Playwright — full browser, tablet device emulation

## Setup

```bash
npm install
npx playwright install chromium   # one-time: downloads the browser for E2E tests
```

## Development

| Command           | Description                                              |
| ----------------- | -------------------------------------------------------- |
| `npm run dev`     | Start the Vite dev server at http://localhost:5173       |
| `npm run build`   | Type-check and build for production into `dist/`         |
| `npm run preview` | Serve the production build locally for manual inspection |

## Code Quality

Prettier runs automatically after every file edit via a Claude Code PostToolUse hook — no manual step needed. ESLint and Prettier can also be run manually:

| Command          | Description                     |
| ---------------- | ------------------------------- |
| `npm run lint`   | Run ESLint across the project   |
| `npm run format` | Run Prettier across the project |

Prettier config: no semicolons, single quotes, trailing commas (ES5), 100-char print width.

## Testing

| Command            | Description                                                       |
| ------------------ | ----------------------------------------------------------------- |
| `npm test`         | Run Layer 1 game-logic tests (Cucumber/Node, no browser required) |
| `npm run test:e2e` | Run Layer 2 UI tests (Cucumber + Playwright, requires dev server) |
| `npm run test:all` | Run both test layers sequentially                                 |

> **Note:** `test:e2e` expects the Vite dev server to be running on port 5173. Start it with `npm run dev` in a separate terminal first.

Test reports are written to `reports/` (not committed to version control).

## Project Structure

```
src/
  game/               # Pure game logic: tile model, rules engine, scoring, NPC AI
  components/         # React UI components
public/
  bricks/             # Tile images (172 GIFs); naming documented in public/bricks/README.md
features/
  game/               # Layer 1: Gherkin feature files for game logic
  ui/                 # Layer 2: Gherkin feature files for UI interactions
  step_definitions/
    game/             # Layer 1 step definitions (TypeScript, no browser)
    ui/               # Layer 2 step definitions (TypeScript + Playwright)
  support/            # Cucumber world and lifecycle hooks for the E2E layer
epics/                # User stories and implementation order
architecture/         # Architecture Decision Records (ADRs)
reports/              # Generated test reports (git-ignored)
```
