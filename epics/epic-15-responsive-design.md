# Epic 15 — Responsive Design & Mobile Support

The game should be fully playable on phones and tablets in both portrait and landscape
orientation. The current layout is a fixed 3-column CSS grid with no media queries,
which overflows and becomes unusable on small screens.

Breakpoint strategy:

- ≥ 768 px (tablet landscape + desktop): keep the current "around the table" layout
- < 768 px (phone + tablet portrait): a vertical "focus" layout with the player's hand
  as the hero, NPCs in compact strips, and large touch targets for all actions

## User Stories

- [ ] 133. As a player on a phone, I can see and tap my hand tiles comfortably so I can play without zooming or scrolling
- [ ] 134. As a player on a phone, I can see the discard pile and wall tile count in a compact central area
- [ ] 135. As a player on a phone, I can see each NPC's tile count and declared sets in a compact strip
- [ ] 136. As a player on a phone, all action buttons (discard, claim, kong, mahjong) have touch targets large enough to tap accurately
- [ ] 137. As a player on a tablet in portrait mode, the layout adapts so the board fits without horizontal scrolling
- [ ] 138. As a player on a tablet in landscape mode or desktop, the original "around the table" layout is preserved
- [ ] 139. As a player, dialogs and overlays (score dialog, rules page, session-over banner) are readable and scrollable on small screens
