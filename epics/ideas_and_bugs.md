## Logic
- Bugfix: a claimed Chow can be extended to a Kang (Chow of bamboo 3, 4, 5), bamboo 3 drawn. Afterwards it is a Kang of bamboo 3
- Bugfix: when drawing an extra tile for a Kang from the wall, the lower tile from the end is drawn before the upper tile, leading to an upper tile without a lower tile below

## UI
- Bugfix for presentations of discarded piles for players at the bottom and the right side of the wall (the most right / lowest row should remain full, when a second row of tiles is started)
- Bugfix: open Pung of right and left player is shown horizontally, not vertically
- Bugfix: after claiming a Kong by drawing the fourth tile, the wrong tile is highlighted after drawing a replacement tile from the wall
- Bugfix: the highlight of the last discarded tile by an NPC should disappear if the human player draws a new tile
- Bugifx: no tile can be selected for discarding, if no tile can be discared (e.g., when having a mahjongg or before drawing a tile)
- Improvement: move left and right player closer to the board (so they are as close to the board as the top and bottom player). Display the log of the actions done besides the match (on the right hand side should be enough space). Do not just show the last action but present a log which can be scrolled if the vertical space is exceeded

## Interaction
- Wait a small amount of time between individual NPCs moves, so the real player can follow