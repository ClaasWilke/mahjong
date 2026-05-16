# Epic 9 — NPC Intelligence

NPCs play with some strategy rather than randomly.

## User Stories

- As a player, I want NPCs to make reasonable discard decisions (e.g., discard isolated tiles before breaking partial sets).
- As a player, I want NPCs to decide whether to claim discards based on hand progress.
- As a player, I want offensive NPCs to prefer discarding simples (tiles 2–8) over terminals (1, 9) or honour tiles (winds, dragons) when both are equally isolated, so that NPC hands retain tiles with higher Pung/Kong scoring potential.
- As a player, I want offensive NPCs to be more willing to claim a Pung of a terminal or honour tile even if remaining hand connectivity drops slightly, because the Pung scores more points than a simple-tile Pung would.
- As a player, I want NPCs to track which tiles have already been discarded three times by all players (making the NPC's copy the last one remaining) and prefer those dead tiles when choosing what to discard, so they reduce the risk of feeding an opponent's winning claim.
- As a player, I want offensive NPCs to recognise when their hand is within striking distance of a special pattern (All Pungs or Full Flush) and steer toward it — avoiding Chow claims and discarding out-of-suit tiles — because these bonus hands score significantly more.
- As a player, I want NPCs to hold their seat wind and prevailing wind tiles longer before discarding them, because a Pung of such tiles earns bonus points on top of the base Pung value, making them worth pursuing over an equally isolated simple tile.

## Stretch

- As a player, I want to choose NPC difficulty (random, defensive, offensive).
