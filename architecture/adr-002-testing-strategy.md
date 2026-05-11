# ADR-002: Behavior-Driven Testing Strategy

**Status:** Accepted  
**Date:** 2026-05-11

## Context

We want a test strategy that:
- Documents game rules in a human-readable, business-language format that can serve as living specification.
- Gives fast feedback on game logic (tile model, rules engine, hand detection, scoring).
- Covers UI interactions and full match flows at a browser level.
- Supports tablet device emulation for testing the UI on different screen sizes.

## Decision

We adopt a **two-layer BDD approach**. All scenarios are written in **Gherkin** (Given/When/Then). The runner differs by layer:

### Layer 1 — Game Logic (unit/integration)
- **Runner:** `@cucumber/cucumber` executed directly in Node.js (no browser).
- **Scope:** Tile model, rules engine, win detection, scoring, NPC decision logic — anything that is pure TypeScript with no DOM dependency.
- **Goal:** Fast feedback (milliseconds per scenario); these tests run on every save during development.

### Layer 2 — UI & End-to-End
- **Runner:** Playwright with `@cucumber/cucumber` integration (via `@cucumber/playwright`or a compatible glue layer).
- **Scope:** User interactions on the board (selecting and discarding tiles), full match flows, visual state checks (discard pile updates, wall count, winning screen).
- **Goal:** Verify that game logic and UI are correctly wired together and that the experience works in a real browser, including tablet device emulation.

## Consequences

**Positive:**
- Gherkin scenarios serve as living documentation of the rules — readable by anyone, not just developers.
- Logic-heavy scenarios (the majority in Phase 1) run without a browser, keeping the feedback loop tight.
- Playwright's built-in device emulation lets us run E2E tests simulating an iPad screen without a physical device.
- Both layers share the same Gherkin syntax; contributors only need to learn one format.
- TypeScript is natively supported in both `@cucumber/cucumber` and Playwright.

**Negative:**
- Two test runners to configure and maintain instead of one.
- The glue between Playwright and Cucumber adds a small amount of setup complexity.

## Alternatives Considered

**Playwright or Cypress alone (no Gherkin)**  
Simpler setup, but game rules would live only in code comments or separate documents rather than as executable specifications. Rejected in favor of Gherkin as living documentation.

**Cypress + Cucumber**  
Viable, but Cypress has weaker cross-browser support and no native tablet device emulation. Playwright is the better fit given the tablet goal. Rejected.

**Single Cucumber/Node layer only (no E2E)**  
Faster to set up, but leaves UI wiring untested. Rejected — UI interactions are a core part of the game experience.