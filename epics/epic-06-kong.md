# Epic 6 — Kong (Quad)

The special four-of-a-kind set with its draw mechanics.

## User Stories

- As a player, I want to declare a **Kong** (four of a kind) on another player's discard, draw a replacement tile from the end of the wall, and discard.
- As a player, I want to declare a **Concealed Kong** from four tiles in my hand, draw a replacement tile, and discard.
- As a player, I want to upgrade a declared Pung to a **Promoted Kong** when I draw the fourth matching tile.
- As a player, I want NPCs to **claim a Kong on a discard** when they hold three matching tiles, draw a replacement tile, and discard — so the game plays correctly without human intervention.
- As a player, I want NPCs to **declare a Concealed Kong** when they hold four identical tiles, draw a replacement tile, and discard.
- As a player, I want NPCs to **upgrade a declared Pung to a Promoted Kong** when they draw the fourth matching tile.
- As a player, I want the game to **prevent me from promoting a declared Chow to a Kong** when I draw a matching tile (e.g. drawing bamboo 3 with a declared Chow of bamboo 3–4–5), so that only Pungs — not Chows — can be promoted to a Kong.
- As a player, I want the game to draw the **upper tile first** from the end of the wall when replacing a Kong, so that the wall never shows a floating upper tile without a lower tile beneath it.
