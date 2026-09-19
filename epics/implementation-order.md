# Implementation Order

Stories are listed in the order they should be implemented. Each builds on the previous ones.
The first four epics form the MVP: a fully playable (but claim-less) single match.

---

## Phase 1 — MVP: Playable Single Match

### Epic 1 — Tile Set & Wall Setup

- [x] 1. Create the standard 136-tile set (bamboo 1–9, circles 1–9, characters 1–9, 4 winds, 3 dragons — each ×4)
- [x] 2. Shuffle tiles and arrange them as the rectangular wall
- [x] 3. Roll dice to determine the starting position for dealing

### Epic 2 — Dealing & Hand Management

- [x] 4. Deal 13 tiles to each player at match start (dealer receives 14)
- [x] 5. Display human player's tiles face-up at the bottom; all other players' tiles face-down on their sides
- [x] 6. Display the wall as a four-sided rectangle (2 tiles × 17 stacks per side) with empty slots where tiles have been dealt
- [x] 7. Auto-sort the human player's hand by suit and value

### Epic 3 — Core Turn Loop

- [x] 8. Human player draws a tile from the wall on their turn
- [x] 9. Human player selects and discards one tile from their hand
- [x] 56. Fix: tiles cannot be selected for discarding when discarding is not allowed (e.g. before drawing or on Mahjong)
- [x] 10. Display each player's discard pile
- [x] 11. NPCs take their turns automatically (draw and discard)
- [x] 59. Improvement: add a short delay between NPC moves so the human player can follow the action
- [x] 12. Display remaining tile count in the wall
- [x] 13. End the match in a draw when the wall is exhausted

### Epic 4 — Winning

- [x] 14. Detect a winning hand: 4 sets (sequences or triplets) + 1 pair
- [x] 15. Human player can declare Mahjong on a self-draw win
- [x] 16. Display the winning hand and end the match
- [x] 17. NPCs automatically declare Mahjong when they draw a winning tile

---

## Phase 2 — Complete Match Rules

### Epic 5 — Claiming Discards

- [x] 18. Human player claims a discard to complete a Pung (triplet)
- [x] 19. Human player claims the left-hand neighbor's discard to complete a Chow (sequence)
- [x] 20. Human player declares Mahjong on another player's discard
- [x] 21. Implement claim priority: Mahjong > Pung/Kong > Chow
- [x] 22. NPCs claim discards when it benefits their hand
- [x] 42. Fix: recognize a winning hand when claiming a Pung or Chow completes the hand
- [x] 85. Fix: the app incorrectly offers a Mahjong claim on a discard that does not complete a winning hand (repro: declared Pung of Bamboo 6, declared Pung of Bamboo 3, concealed Pung of Bamboo 4, concealed pair of Bamboo 5, concealed pair of Bamboo 8 — app wrongly allows claiming Bamboo 2 for Mahjong)
- [x] 43. Fix: display NPC declared sets (claimed Pungs) face-up next to their hand
- [x] 62. Fix: after the human player claims a Pung and discards, the turn incorrectly returns to the human player instead of passing to the NPCs
- [x] 86. Fix: the Draw button appears immediately after the human player declines a claim, before all NPCs have taken their turns
- [x] 90. Fix: after the human player claims a discard and discards, subsequent NPC turns should restart from South (NPC1) rather than continuing from where the pre-claim NPC queue left off (repro: claiming NPC2's discard caused only NPC3 to play, skipping NPC1)
- [x] 68. Fix: when claiming a Chow with multiple valid sequences, let the player choose which sequence to form

### Epic 6 — Kong (Quad)

- [x] 23. Human player declares a Kong on a discard; draw replacement tile from the wall end
- [x] 24. Human player declares a Concealed Kong from four in-hand tiles; draw replacement tile
- [x] 25. Human player upgrades a declared Pung to a Promoted Kong on drawing the fourth tile
- [x] 47. NPCs claim a Kong on a discard; draw replacement tile and discard
- [x] 48. NPCs declare a Concealed Kong from four in-hand tiles; draw replacement tile and discard
- [x] 49. NPCs upgrade a declared Pung to a Promoted Kong on drawing the fourth tile
- [x] 50. Fix: a declared Chow cannot be promoted to a Kong when the player draws a matching tile
- [x] 51. Fix: when drawing a Kong replacement tile, draw the upper tile from the wall end before the lower tile
- [x] 60. Fix: human player can claim a melded Kong on a discard when they already have a declared Pung of that tile
- [x] 64. Fix: NPCs can claim a melded Kong on a discard when they already have a declared Pung of that tile

### Epic 7 — Basic Scoring

- [x] 26. Calculate and display a basic score at match end
- [x] 76. Show the score breakdown in a modal dialog with a tile image next to each declared set
- [x] 27. Losers pay the winner based on the score
- [x] 28. Maintain a running total score across all matches in a session
- [x] 83. Fix: concealed Pungs and Kongs in the winning hand are missing from the score breakdown and total
- [x] 89. Fix: score breakdown incorrectly counts a concealed Pong when the same tile appears in both a Chow and the pair (repro: Chow Circles 7–9 + Pair Circles 9 are scored as a hidden Pong of Circles 9)
- [x] 105. Fix: the score shown in the winning banner does not match the total in the score breakdown (repro: declared Kong of Characters 3, declared Pung of Circles 2, declared Pung of East Wind, concealed Pung of Bamboo 5, pair of Bamboo 1; East is the prevailing wind — banner shows 28, breakdown shows 30)

---

## Phase 3 — Full Game Session

### Epic 8 — Full Game Session

- [x] 29. Implement Wind Rounds (East → South → West → North); each player deals once per wind
- [x] 91. Add a "Detailed Score" entry to the Match menu showing a closable dialog with a table of all games played — one row per game with each player's score, and a totals row at the bottom
- [x] 95. Fix: a drawn game (wall exhausted) is not shown as a row in the Detailed Score dialog and does not affect the session totals
- [x] 127. Detailed Score: mark the dealer's score in each row with a dot (·); show a tooltip on hover explaining "Dealer in this game" (i18n)
- [x] 92. Display the current dealer's position (1st, 2nd, 3rd, or 4th in the round) next to the round indicator in the header
- [x] 30. Dealer retains deal on a win (dealer's privilege)
- [x] 31. Display final total scores after all rounds to determine the game winner
- [x] 96. Improvement: display the Session Over screen as a centered modal overlay above the game table instead of replacing the main layout
- [x] 75. Add a "New Match" button that resets the board and starts a fresh match at any time
- [x] 98. Fix: clicking "New Session" resets the session without confirmation; prompt the player before discarding all session scores

---

## Phase 4 — Polish & Depth

### Epic 9 — NPC Intelligence

- [x] 32. NPCs prefer discarding isolated tiles over breaking partial sets
- [x] 33. NPCs evaluate whether claiming a discard is worth it based on hand progress
- [x] 34. _(stretch)_ NPC difficulty levels: random / defensive / offensive
- [x] 99. NPC discards: prefer simples over terminals/honours when equally isolated
- [x] 100. NPC claims: weight Pung claim threshold by tile scoring value
- [x] 101. NPC discards: prefer tiles of which three copies have already been discarded (the NPC's copy is the last one remaining, making it safe to discard)
- [x] 102. NPC strategy: pursue All Pungs or Full Flush when within reach
- [x] 103. NPC discards: retain seat-wind and prevailing-wind tiles longer
- [x] 118. NPC intelligence: use shanten number to measure hand progress (foundation for all smart AI improvements)
- [x] 119. NPC intelligence: tenpai awareness — protect tenpai state, never discard a winning tile
- [x] 120. NPC intelligence: smart Chow claiming — only claim when it lowers the shanten number
- [x] 121. NPC intelligence: opponent danger modelling — avoid discarding tiles that complete an opponent's hand (defensive + expert)
- [x] 122. NPC intelligence: late-wall mode — switch to safe-tile-only discards when wall is nearly exhausted
- [x] 123. NPC intelligence: score-projected discard — prefer discard paths leading to the highest-scoring hand (offensive + expert)
- [x] 124. NPC intelligence: Kong hesitation — skip Kong claim on discard when hand is near-tenpai and fully concealed (defensive + expert)
- [x] 125. NPC intelligence: honour tile accumulation — hold dragon tiles longer when a pair/triplet bonus is in reach (offensive + expert)
- [x] 126. NPC difficulty: add Expert level combining defensive + offensive posture, shifting dynamically based on score standing

### Epic 10 — Advanced Scoring & Special Hands

- [x] 35. Score special hands (all-concealed, all-pungs, dragon sets, wind sets, etc.)
- [x] 36. Show a detailed score breakdown after each match
- [x] 128. Seven Pairs: valid winning hand of seven identical pairs; update win detection, shanten, scoring (+4 pts bonus), NPC awareness, and the Help → Rules page
- [x] 129. All Terminals & Honours (+4 pts) and All Honours (+8 pts) scoring bonuses; document both in the Help → Rules page
- [x] 130. _(optional)_ Bonus tiles: Settings toggle + tile set + wall extension + replacement mechanic + action log
- [x] 131. _(optional)_ Bonus tiles: scoring (+1 pt / +2 pts for own tile) and score breakdown
- [x] 132. _(optional)_ Bonus tiles: display revealed tiles per player + Help → Rules page

### Epic 11 — Visual Feedback

- [x] 38. Highlight the most recently drawn tile in the human player's hand
- [x] 39. Highlight the most recently discarded tile in any player's discard pile
- [x] 40. Display each player's name and current wind direction next to their board area
- [x] 41. Highlight the player whose turn is next
- [x] 44. Layout: display the declared sets of the human player side-by-side with a gap separating them from the remaining hand tiles (only feature tests missing)
- [x] 45. Animate the deal: reveal tiles one at a time with a short pause between each
- [x] 46. Display a one-line summary of the most recent action (draw, discard, claim, win) so the player always knows what just happened
- [x] 52. Fix: discard pile for bottom and right-side players keeps the first row full when a second row starts
- [x] 53. Fix: declared Pungs of left and right NPC players are displayed vertically, not horizontally
- [x] 54. Fix: after promoting a Pung to a Kong, the replacement tile drawn from the wall is correctly highlighted
- [x] 55. Fix: the highlight on the last NPC-discarded tile clears when the human player draws a new tile
- [x] 57. Improvement: move left and right NPC player areas closer to the board to tighten the layout
- [x] 58. Improvement: replace the single action line with a scrollable action log displayed to the right of the board
- [x] 61. Fix: NPC claim actions (Pung, Chow, Kong, Mahjong) do not appear in the action log
- [x] 63. Fix: the human player's discard after claiming a Pung does not appear in the action log
- [x] 65. Fix: NPC draw actions do not appear in the action log
- [x] 67. Fix: after claiming a Kong on a discard, the replacement tile drawn from the dead wall is not highlighted and the draw is missing from the action log
- [x] 70. Fix: action log shows wrong entries when an NPC claims a Pung on the human's discard — human's discard entry is corrupted, and a spurious NPC draw entry appears before the NPC's post-claim discard
- [x] 69. Fix: after the wall is exhausted and the game ends in a draw, the screen clears to blank instead of staying on the draw banner — closed: cannot reproduce; reopen with browser console log if it reappears
- [x] 74. Show a browser confirmation dialog when the player tries to reload or leave the page while a match is in progress, so they are warned before losing their game state
- [x] 77. Each dealt tile slots immediately into its sorted position in the hand during deal animation
- [x] 78. Wall tile count decreases in real time during the deal animation
- [x] 79. Tooltip on the tile count showing "N tiles remaining on the wall"
- [x] 80. NPC players are assigned random names at session start
- [x] 81. Human player can enter their name, stored in the browser
- [x] 104. NPC players' names can be edited by clicking on them, similar to the human player's name
- [x] 82. Discard pile for the top player fills right-to-left; right-side player fills bottom-to-top
- [x] 84. Display an NPC's winning hand grouped by sets (declared sets, then concealed sets/sequences, then pair) so the structure is clear at a glance
- [x] 88. Fix: when a left- or right-side NPC player wins, their winning hand sets are displayed horizontally instead of vertically, inconsistent with the rotated side-player layout
- [x] 87. Move the NPC difficulty setting from the inline dropdown into an app header menu (NPC → Difficulty)
- [x] 93. Suppress the text-selection cursor when hovering over non-interactive UI text so the app feels like a game, not a document
- [x] 97. Fix: standardize the game name spelling ("Mahjong" vs "Mahjongg") consistently across all UI text, menus, and banners

### Epic 12 — Help & Rules

- [x] 71. Add a "Help" menu in the app header with a "Rules" entry
- [x] 72. Rules page: explain base Mahjong rules with illustrative tile examples
- [x] 73. Close the Rules page and return to the current match state unchanged
- [x] 112. Add an "About" entry to the Help menu showing app name, version, and author information
- [x] 113. Make header menus behave like a native app menu bar: once one menu is open, hovering over another menu button switches to it automatically
- [x] 114. Add a tooltip to the dealer position indicator in the header showing e.g. "1st of 4 dealers in this round"
- [x] 115. Reorganise header menus: Match (New Session, Detailed Score), Settings (Change Player's Name, NPC Difficulty, Language), Help (About, Rules)
- [x] 116. Show a flag icon next to each language option in the Settings menu (🇬🇧 English, 🇩🇪 Deutsch)
- [x] 117. Show an action log entry when tiles are dealt at the start of a game (e.g. "Diego dealt tiles from the wall")
- [x] 148. Add a GitHub repository link to the About dialog as an alternative to emailing the author for feedback or issues

### Epic 13 — Internationalization

- [x] 94. Add a Language menu to the header supporting English and Deutsch, applying the chosen language to all UI text, menus, and banners; designed to allow adding more languages later

---

## Phase 5 — Deployment

### Epic 14 — Deployment

- [x] 106. Configure the Vite base path for subdirectory deployment (e.g. `/mahjong/`)
- [x] 107. Create `docs/DEPLOYMENT.md` documenting the build, base-path configuration, and FTP upload steps
- [x] 108. Add a `LICENSE` file to the repository root
- [x] 109. Add a favicon and Open Graph meta tags so the app is presentable when bookmarked or shared
- [x] 110. Add a `robots.txt` to control search-engine indexing
- [x] 111. Review the production bundle for accidental secrets before publishing
- [x] 149. Add a `README.md` with a link to the deployed version (http://claaswilke.de/mahjong)

---

## Phase 6 — Mobile & Responsive Design

### Epic 15 — Responsive Design & Mobile Support

- [x] 133. As a player on a phone, I can see and tap my hand tiles comfortably so I can play without zooming or scrolling
- [x] 134. As a player on a phone, I can see the discard pile and wall tile count in a compact central area
- [x] 135. As a player on a phone, I can see each NPC's tile count and declared sets in a compact strip
- [x] 136. As a player on a phone, all action buttons (discard, claim, kong, mahjong) have touch targets large enough to tap accurately
- [x] 137. As a player on a tablet in portrait mode, the layout adapts so the board fits without horizontal scrolling
- [x] 138. As a player on a tablet in landscape mode or desktop, the original "around the table" layout is preserved
- [x] 139. As a player, dialogs and overlays (score dialog, rules page, session-over banner) are readable and scrollable on small screens
- [x] 140. As a player on a phone, I can see which NPC is currently dealing and each NPC's running session score in the mobile player summary strip
- [x] 141. As a player on a phone, each NPC's concealed tiles are shown as face-down tile images (replacing the hidden-tile count text) and bonus tiles are shown; when an NPC wins their hand is revealed face-up
- [x] 142. As a player on a phone with many declared sets, my declared sets wrap to a new row when they overflow so no row is awkwardly sparse
- [x] 143. As a player on a phone, NPC declared sets and face-down concealed tile images are vertically aligned in the NPC strip

---

### Epic 16 — Save & Resume

- [x] 144. As a player, I want my in-progress match to be saved automatically to the browser's storage at each point where I have to act (after a draw, after a discard, after claiming/declaring, at the start of a new game or round) so that closing the browser or switching away does not lose my progress
- [x] 145. As a player, I want the game to restore my saved match — including the wall, every player's hand and declared sets, the discard piles, the action log, the current round and dealer, and the running score — when I reopen the website, so I can resume exactly where I left off
- [x] 146. As a player, if no saved match exists (or the saved state is from an incompatible app version), I want the game to start a fresh match normally rather than failing or showing a broken board
- [x] 147. As a player, I want my chosen NPC difficulty level to be remembered in the browser so I don't have to reselect it every time I open the game
