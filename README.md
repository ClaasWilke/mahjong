# Mahjong

A four-player Mahjong implementation for the browser. You play against three NPCs through a full session — four rounds, four games per round — with claiming, Kongs, scoring, and adjustable NPC difficulty.

**Play it live: [claaswilke.de/mahjong](http://claaswilke.de/mahjong)**

## Tech Stack

- TypeScript + React, built with Vite
- BDD testing with Gherkin/Cucumber (game logic in Node.js, UI/E2E with Playwright) — see [ADR-002](architecture/adr-002-testing-strategy.md)

## Getting Started

```bash
npm install
npx playwright install chromium   # one-time: downloads the browser for E2E tests
npm run dev                       # starts the dev server at http://localhost:5173
```

See [`CLAUDE.md`](CLAUDE.md) for the full development, testing, and project-structure reference, and [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) for build and deployment steps.

## License

[MIT](LICENSE)
