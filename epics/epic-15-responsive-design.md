# Epic 15 — Responsive Design & Mobile Support

The game should be fully playable on phones and tablets in both portrait and landscape
orientation. The current layout is a fixed 3-column CSS grid with no media queries,
which overflows and becomes unusable on small screens.

Breakpoint strategy:

- ≥ 768 px (tablet landscape + desktop): keep the current "around the table" layout
- < 768 px (phone + tablet portrait): a vertical "focus" layout with the player's hand
  as the hero, NPCs in compact strips, and large touch targets for all actions

## User Stories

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
