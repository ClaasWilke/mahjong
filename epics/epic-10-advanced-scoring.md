# Epic 10 — Advanced Scoring & Special Hands

Richer scoring for experienced players.

## User Stories

- As a player, I want special hands (e.g., all-concealed, all-pungs, dragon/wind sets) to score bonus points.
- As a player, I want a detailed score breakdown after each match so I understand what I earned.
- As a player, I want a hand of seven identical pairs to be a valid winning hand worth a +4 pts bonus, and I want the Help → Rules page to explain this hand, so that this classic alternative hand shape is fully playable and understandable. The win detector, shanten calculator, and score breakdown all need to support it; offensive and expert NPCs should recognise the seven-pairs shape and pursue it when holding many pairs.
- As a player, I want two additional scoring bonuses — All Terminals & Honours (+4 pts, all tiles are 1s, 9s, winds, or dragons) and All Honours (+8 pts, all tiles are winds and dragons only) — documented in the Help → Rules page, so that these rare hands are properly rewarded.

## Optional

- **(S130)** As a player, I want to enable or disable bonus tiles via a toggle in the Settings menu, so I can opt into this optional rule variant. When enabled: 8 bonus tiles are added to the 136-tile set (4 flowers — Plum, Orchid, Chrysanthemum, Bamboo; 4 seasons — Spring, Summer, Autumn, Winter; one of each); the wall grows from 17 to 18 stacks per side (144 total tiles); whenever any player draws a bonus tile it is immediately set aside face-up and a replacement tile is drawn from the dead wall end (same mechanism as a Kong replacement); both the bonus-tile draw and the replacement draw appear in the action log; NPCs handle bonus draws automatically.

- **(S131)** As a player, when bonus tiles are enabled, I want each of my bonus tiles to score points and appear individually in the score breakdown: a flower or season whose number matches my seat position (1–4) scores +2 pts; all other bonus tiles score +1 pt each; the score breakdown modal lists each bonus tile the winner revealed by name and points.

- **(S132)** As a player, I want each player's revealed bonus tiles shown face-up in their area throughout the match, and I want the Help → Rules page to explain what bonus tiles are, how the replacement draw works, and how the scoring is calculated.
