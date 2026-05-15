# Epic 5 — Claiming Discards

Players can react to other players' discards.

## User Stories

- As a player, I want to claim another player's discard to complete a **Pung** (triplet) by declaring it before the next draw.
- As a player, I want to claim the left-hand neighbor's discard to complete a **Chow** (sequence) by declaring it.
- As a player, I want to declare **Mahjong** on another player's discard if it completes my winning hand.
- As a player, I want the game to handle priority correctly: Mahjong > Pung/Kong > Chow when multiple players want the same discard.
- As a player, I want NPCs to claim discards when it benefits them.
- As a player, I want the game to recognize a winning hand when claiming a Pung or Chow completes my hand, so that I am declared the winner immediately instead of being forced to discard a tile from a complete hand.
- As a player, I want the app to only offer a Mahjong claim when the discarded tile actually completes my winning hand (repro: declared Pung of Bamboo 6, declared Pung of Bamboo 3, concealed Pung of Bamboo 4, concealed pair of Bamboo 5, concealed pair of Bamboo 8 — app wrongly allowed claiming Bamboo 2 for Mahjong), so I am not misled into an invalid win.
- As a player, I want the Draw button to appear only when it is actually my turn, so I cannot accidentally draw a tile while NPCs are still taking their turns after I declined a claim.
- As a player, I want to see NPC players' claimed tiles (declared Pungs) displayed face-up next to their hand area, so that I can track what sets other players have collected.
- As a player, I want the turn to **pass to the NPCs after I claim a Pung and discard**, so that the Draw button does not reappear and my discarded tile is not highlighted as if it were still my turn.
- As a player, I want to **choose which Chow sequence to form** when multiple valid sequences are possible with the same discarded tile, so that I can select the sequence that best fits my strategy rather than having the game always pick the first one.
- As a player, I want NPC turns after my claim-and-discard to restart from South (NPC1) rather than picking up from wherever the pre-claim NPC queue left off, so that turn order is always correct and no NPC is silently skipped (repro: claiming NPC2's discard caused only NPC3 to take a turn, skipping NPC1).
