# Epic 7 — Basic Scoring

Matches produce a score.

## User Stories

- As a player, I want to see a basic score at the end of a match (e.g., base points per winning hand type).
- As a player, I want the score breakdown to appear in a modal dialog with a tile image next to each declared set so that I can clearly see which tiles contributed to the score.
- As a player, I want losers to pay the winner based on the score.
- As a player, I want a running total score across all matches of a game session so I know who is winning overall.
- As a player, I want the score breakdown to include all concealed Pungs and Kongs still in my hand at win time, so that the total score reflects every set I formed and not only the declared (melded) ones.
- As a player, I want the score breakdown to never report a concealed Pong from tiles that are already committed to a Chow and a pair (repro: Chow Circles 7–9 + Pair Circles 9 share three copies of Circles 9, which the scorer wrongly treats as a hidden Pong), so that the score is always correct.
- Fix: the score shown in the winning banner does not match the total in the score breakdown dialog (repro: declared Kong of Characters 3, declared Pung of Circles 2, declared Pung of East Wind, concealed Pung of Bamboo 5, pair of Bamboo 1; East is the prevailing wind — banner shows 28, breakdown shows 30).
