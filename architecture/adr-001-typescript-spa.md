# ADR-001: TypeScript Single-Page Application

**Status:** Accepted  
**Date:** 2026-05-11

## Context

We need to choose a technology stack for implementing a four-player Mahjong game (1 human + 3 NPCs) with a top-down table view. Key requirements that shape the decision:

- The game should be playable on a tablet in addition to desktop browsers.
- All NPC logic runs locally — no real-time server communication is needed for the current scope.
- A future extension to real human multiplayer should remain feasible without a rewrite.
- The UI requires a 2D board view with touch-friendly tile interaction.

## Decision

We will implement the game as a **TypeScript Single-Page Application** running entirely in the browser.

- **TypeScript** for all game logic (tile model, rules engine, NPC AI, scoring) and UI code.
- **React** as the UI component framework.
- **Canvas or SVG** (decision deferred) for rendering the top-down board view.
- **Vite** as the build tool and development server.
- Static file hosting (e.g. GitHub Pages, Netlify) — no backend required for the current scope.

## Consequences

**Positive:**
- Runs on any device with a browser — tablets (iPad, Android), desktop, phone — with no installation.
- Touch events are native to the browser; tile selection and interaction work on tablets without extra work.
- No server infrastructure needed for the single-player scope.
- If real multiplayer is added later, a Node.js/TypeScript backend can share game-logic code with the client, avoiding a rewrite.
- Free static hosting options are widely available.

**Negative:**
- More initial setup than a Python script (Vite, TypeScript config, package manager).
- All game state lives in memory; scores are lost on page reload unless explicitly persisted (e.g. localStorage or a future backend).

## Alternatives Considered

**Python + pygame (desktop app)**  
Faster to prototype pure game logic, but poor tablet support and no viable path to multiplayer without a full rewrite. Rejected.

**Electron (desktop wrapper around web tech)**  
Would add tablet packaging complexity with no benefit over a plain SPA for the current scope. Rejected.