# Epic 16 — Save & Resume

The game currently loses all match progress when the page is reloaded or the
browser tab is closed — only the player's name and language survive in browser
storage. On mobile in particular, switching apps or letting the browser
reclaim memory wipes an in-progress match. This epic persists the full match
state to browser storage so a player can resume exactly where they left off.

## User Stories

- As a player, I want my in-progress match to be saved automatically to the
  browser's storage at each point where I have to act (after a draw, after a
  discard, after claiming/declaring, at the start of a new game or round) so
  that closing the browser or switching away does not lose my progress
- As a player, I want the game to restore my saved match — including the wall,
  every player's hand and declared sets, the discard piles, the action log,
  the current round and dealer, and the running score — when I reopen the
  website, so I can resume exactly where I left off
- As a player, if no saved match exists (or the saved state is from an
  incompatible app version), I want the game to start a fresh match normally
  rather than failing or showing a broken board
- As a player, I want my chosen NPC difficulty level to be remembered in the
  browser so I don't have to reselect it every time I open the game
