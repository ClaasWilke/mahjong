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

## Advanced Intelligence (stories 118–126)

The table below shows which improvements apply to each difficulty level.
Items 118–120 are a shared foundation used by all non-random levels;
items 121–125 are personality-specific; story 126 adds the Expert level.

| #   | Improvement                        | Defensive | Offensive | Expert |
| --- | ---------------------------------- | :-------: | :-------: | :----: |
| 118 | Shanten number (foundation)        |     ✓     |     ✓     |   ✓    |
| 119 | Tenpai awareness                   |     ✓     |     ✓     |   ✓    |
| 120 | Smart Chow claiming                |     ✓     |     ✓     |   ✓    |
| 121 | Opponent danger modelling          |     ✓     |     —     |   ✓    |
| 122 | Late-wall mode (earlier threshold) |   early   |   late    | early  |
| 123 | Score-projected discard            |     —     |     ✓     |   ✓    |
| 124 | Kong hesitation (concealed bonus)  |     ✓     |     —     |   ✓    |
| 125 | Honour tile accumulation           |     —     |     ✓     |   ✓    |
| 126 | Expert level (dynamic posture)     |     —     |     —     |   ✓    |

- As a player, I want all non-random NPCs to measure hand progress using the shanten number (how many tiles away from tenpai) rather than a per-tile connection count, so that every discard and claim decision is grounded in the most accurate possible measure of hand progress.
- As a player, I want NPCs to recognise when their hand is in tenpai (one tile away from winning) and protect that state — never discarding a winning tile and refusing claims that would break tenpai — so that they capitalise on winning opportunities instead of accidentally throwing them away.
- As a player, I want NPCs to only claim a Chow when doing so actually lowers the shanten number of the resulting hand, so they don't claim sequences that leave the hand worse off than before.
- As a player, I want defensive (and expert) NPCs to track each opponent's discard history and avoid discarding tiles that are likely to complete an opponent's hand, so they don't inadvertently feed a winning claim.
- As a player, I want NPCs to switch to pure safe-tile discarding when the wall is nearly exhausted — defensive NPCs switch earlier (≈20 tiles remaining) and offensive NPCs later (≈10 tiles remaining) — so that survival becomes the priority when draws are scarce.
- As a player, I want offensive (and expert) NPCs to evaluate the expected score of the hand being built and prefer the discard path that leads to the highest-scoring complete hand, not just the fastest one, so they pursue high-value patterns like Full Flush or All Pungs when in reach.
- As a player, I want defensive (and expert) NPCs to skip claiming a Kong on a discard when their hand is nearly complete and fully concealed, because revealing a Kong forfeits the All-Concealed bonus (worth +10 points) that could outweigh the Kong's scoring gain.
- As a player, I want offensive (and expert) NPCs to hold onto dragon tiles longer when they already hold one copy of the same dragon, because a Dragon Pung or Dragon Pair earns a scoring bonus worth pursuing over discarding the tile as isolated.
- As a player, I want to select an Expert NPC difficulty level that combines both defensive and offensive strategies — applying all intelligence improvements and dynamically shifting posture (offensive when behind on score, defensive when ahead) — so that experienced players face a genuinely challenging opponent.
