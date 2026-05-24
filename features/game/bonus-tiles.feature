Feature: Bonus Tiles — tile set, wall, and replacement mechanic

  # (S130) When bonus tiles are enabled: 8 bonus tiles are added (4 flowers — Plum,
  # Orchid, Chrysanthemum, Bamboo; 4 seasons — Spring, Summer, Autumn, Winter; one of
  # each); the wall grows from 17 to 18 stacks per side (136 → 144 tiles); whenever
  # any player draws a bonus tile it is immediately set aside face-up and a replacement
  # tile is drawn from the dead wall end (same as Kong replacement); both the bonus
  # draw and the replacement draw are captured in the match state so the UI can log
  # them; NPCs handle bonus draws automatically.

  # ── Tile set ──────────────────────────────────────────────────────────────────

  Scenario: Default tile set has 136 tiles and no bonus tiles
    When I create the default tile set
    Then the tile set contains 136 tiles
    And the tile set contains no bonus tiles

  Scenario: Tile set with bonus tiles enabled has 144 tiles
    When I create a tile set with bonus tiles enabled
    Then the tile set contains 144 tiles

  Scenario: Bonus tile set contains all 4 flowers
    When I create a tile set with bonus tiles enabled
    Then the tile set contains the bonus tile "Plum"
    And the tile set contains the bonus tile "Orchid"
    And the tile set contains the bonus tile "Chrysanthemum"
    And the tile set contains the bonus tile "Bamboo"

  Scenario: Bonus tile set contains all 4 seasons
    When I create a tile set with bonus tiles enabled
    Then the tile set contains the bonus tile "Spring"
    And the tile set contains the bonus tile "Summer"
    And the tile set contains the bonus tile "Autumn"
    And the tile set contains the bonus tile "Winter"

  Scenario: Each bonus tile appears exactly once in the tile set
    When I create a tile set with bonus tiles enabled
    Then every bonus tile appears exactly once

  # ── Wall size ─────────────────────────────────────────────────────────────────

  Scenario: Wall without bonus tiles has 17 stacks per side
    Given a match started without bonus tiles
    Then each side of the wall has 17 stacks

  Scenario: Wall with bonus tiles has 18 stacks per side
    Given a match started with bonus tiles enabled
    Then each side of the wall has 18 stacks

  # ── Dealing ───────────────────────────────────────────────────────────────────

  Scenario: A match with bonus tiles deals 13/14 tiles correctly
    Given a match started with bonus tiles enabled
    Then players South, West, and North each have 13 tiles in hand
    And the dealer East has 14 tiles in hand

  # ── Human player draws a bonus tile ───────────────────────────────────────────

  Scenario: Human player drawing a bonus tile receives a regular replacement
    Given a match started with bonus tiles enabled
    And the next drawable tile is the bonus tile "Plum"
    And one tile has been removed from the human player's hand
    When the human player draws from the wall
    Then the human player has 14 tiles in hand
    And the "Plum" bonus tile is set aside for the human player
    And the human player's hand does not contain the "Plum" bonus tile
    And the last action is a bonus draw by player 0

  Scenario: Human player's revealed bonus tiles are tracked separately per player
    Given a match started with bonus tiles enabled
    And the next drawable tile is the bonus tile "Spring"
    And one tile has been removed from the human player's hand
    When the human player draws from the wall
    Then the "Spring" bonus tile is set aside for the human player
    And NPC 1's hand does not contain the "Spring" bonus tile

  # ── NPC draws a bonus tile ────────────────────────────────────────────────────

  Scenario: NPC drawing a bonus tile automatically receives a replacement
    Given a match started with bonus tiles enabled
    And the next drawable tile is the bonus tile "Orchid"
    When NPC 1 takes a turn
    Then the "Orchid" bonus tile is set aside for NPC 1
    And NPC 1's hand does not contain the "Orchid" bonus tile

  # ── Chained bonus draws ────────────────────────────────────────────────────────

  Scenario: When the replacement tile is also a bonus tile, keep drawing
    Given a match started with bonus tiles enabled
    And the next two drawable tiles are bonus tiles "Summer" then "Winter"
    And one tile has been removed from the human player's hand
    When the human player draws from the wall
    Then both "Summer" and "Winter" are set aside for the human player
    And the human player has 14 tiles in hand
    And the last action is a bonus draw by player 0