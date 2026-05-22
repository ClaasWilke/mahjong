# Epic 11 — Visual Feedback

Visual cues that help the player stay oriented: who is who, whose turn it is, and what just happened on the board.

## User Stories

- As a player, I want the tile I most recently drew to be visually highlighted in my hand so I can immediately identify the new tile without scanning my full hand.
- As a player, I want the most recently discarded tile (by any player) to be visually highlighted in the discard pile so I can easily track what was just discarded.
- As a player, I want to see each player's name and their current wind direction (East / South / West / North) displayed next to their area so I can tell who is who at a glance.
- As a player, I want the player whose turn is next to be visually highlighted so I always know whose move it is without having to guess.
- As a player, I want my declared sets displayed side-by-side (horizontally) in my hand area with a small visual gap separating them from my remaining tiles, so that the board layout is easy to read at a glance.
- As a player, I want tiles to be dealt one at a time with a brief pause between each at the start of a match, so that the deal feels dynamic rather than instantaneous.
- As a player, I want a short summary of the most recent game action (draw, discard, claim, or win) displayed on screen, so that I can always understand what just happened without having to track every move myself.
- As a player, I want the discard pile for the bottom and right-side players to always keep the first row full when overflow starts a second row, so the pile layout is visually consistent and not broken by a partial leading row.
- As a player, I want the declared Pungs of the left and right NPC players to be displayed **vertically** (stacked top-to-bottom) rather than horizontally, so the orientation matches the side-player layout.
- As a player, I want the **replacement tile** drawn from the wall after promoting a Pung to a Kong to be highlighted as the most recently drawn tile, so that the correct tile is indicated and I can immediately identify what I drew.
- As a player, I want the highlight on the last NPC-discarded tile to **clear automatically when I draw a new tile**, so that stale highlights don't linger and mislead me about what was just discarded.
- As a player, I want the left and right NPC player areas to be **moved closer to the board** (the same distance as the top and bottom players), so the layout is compact and space is freed up on the sides.
- As a player, I want a **scrollable action log** displayed to the right of the board (replacing the single action line), so I can review the full history of moves rather than only the last action.
- As a player, I want **NPC claim actions** (Pung, Chow, Kong, Mahjong) to appear in the action log, so I can follow what the NPCs are doing without missing their claim moves.
- As a player, I want every human discard to appear in the action log — **including discards that follow a Pung claim** — so the log is a complete record of all moves.
- As a player, I want **NPC draw actions to appear in the action log** so I can follow the full sequence of NPC turns, not just their discards.
- As a player, I want the **replacement tile drawn from the dead wall after claiming a Kong on a discard** to be highlighted and logged in the action log, so that I can identify the newly drawn tile and see the complete sequence of events.
- As a player, I want the **draw-game screen to remain visible** after the wall is exhausted, so that the game does not silently clear to a blank green screen when a draw occurs.
- As a player, I want the action log to show the **correct entries when an NPC claims a Pung on my discard** — my own discard should appear (not a stale NPC discard), and no spurious "NPC drew a tile" entry should precede the NPC's post-claim discard — so the log faithfully reflects what actually happened.
- As a player, I want a confirmation dialog to appear when I try to reload or navigate away mid-game so that I don't accidentally lose my current match progress.
- As a player, I want each tile to be immediately inserted into its correct sorted position in my hand as it arrives during the deal animation, so that my hand grows in sorted order rather than snapping to sorted positions all at once at the end.
- As a player, I want the remaining tile count on the wall to decrease in real time as tiles are dealt, so that the count reflects the actual wall state throughout the animation rather than jumping to the final number instantly.
- As a player, I want a tooltip to appear when I hover over the remaining tile count, showing a label such as "83 tiles remaining on the wall", so that I can understand what the number means at a glance.
- As a player, I want the NPC players to be given random names (instead of "NPC1", "NPC2", "NPC3") at the start of each session, so that the game feels more lively and personal.
- As a player, I want to enter my own name (prompted by a dialog the first time I play, then stored in the browser, with an option to change it any time) so that the game refers to me by name rather than just "You".
- As a player, I want to click on an NPC player's name to edit it in-place (no menu required), so that I can give all players custom names just as I can for my own.
- As a player, I want the discard pile for the top player to fill each row from right to left, and for the right-side player to fill each column from bottom to top, so that discards appear to grow toward the board center from each player's perspective.
- As a player, I want an NPC's winning tiles to be displayed grouped by sets — declared sets first, then concealed sequences and triplets from the hand, then the pair — so I can identify the winning hand structure at a glance without having to mentally sort through unsorted tiles.
- As a player, I want the winning-hand sets of a left- or right-side NPC player to be displayed vertically (tiles stacked top-to-bottom) rather than horizontally, so the orientation is consistent with the side-player layout used for their regular hand and declared sets.
- As a player, I want the NPC difficulty setting accessible via an app header menu (NPC → Difficulty) rather than an inline dropdown, so the board stays uncluttered and the setting is easy to find.
- As a player, I want the cursor to remain a default arrow (not a text-selection beam) when hovering over non-interactive labels and text, so the UI feels like a game rather than a document.
- As a player, I want the header menu buttons to behave like a native application menu bar — clicking one opens its dropdown, and then moving the mouse over any other menu button automatically switches to that menu without an additional click — so that navigating between menus feels fluid and natural.
- As a player, I want a tooltip on the dealer position indicator in the header (e.g. "1st") that reads "1st of 4 dealers in this round" when I hover over it, so I immediately understand what the indicator means without consulting the rules.
- As a player, I want the app header reorganised into three menus — Match (New Session, Detailed Score), Settings (Change Player's Name, NPC Difficulty with Random / Defensive / Offensive, Language with Deutsch / English), and Help (About, Rules) — so that related options are grouped logically and the header is less cluttered.
- As a player, I want each language option in the Settings menu to show a small flag icon next to its label (🇬🇧 English, 🇩🇪 Deutsch) so that I can identify the language at a glance without having to read the label.
- As a player, I want the action log to show an entry when tiles are dealt at the start of a game (e.g. "Diego dealt tiles from the wall") so I can see in the log when a new game began and who was the dealer.
