# Epic 3 — Core Turn Loop

The basic draw-and-discard cycle that keeps the game moving.

## User Stories

- As a player, I want to draw a tile from the wall on my turn so I can extend my hand.
- As a player, I want to select and discard one tile from my hand (now 14 tiles) to bring it back to 13.
- As a player, I want the game to **prevent me from selecting a tile for discarding** when discarding is not allowed (e.g. before I have drawn a tile, or when I have a Mahjong), so that I cannot accidentally trigger an invalid action.
- As a player, I want to see the discard pile of each player so I can track what has been played.
- As a player, I want the NPCs to take their turns automatically (draw and discard) so the game progresses.
- As a player, I want a **brief pause between each NPC move** (draw and discard), so that I can follow what each NPC is doing without the turns blurring together.
- As a player, I want to see the remaining tile count in the wall so I know how far the match has progressed.
- As a player, I want the match to end in a draw (exhausted wall) if no one wins before the wall runs out.
