Feature: NPC Late-Wall Mode
  When the wall is nearly exhausted NPCs switch to safe-tile-only discarding.
  "Safe" means three or more copies of that tile have already been discarded,
  making a Pung or pair on that tile impossible for any opponent.
  Defensive NPCs enter late-wall mode at ≤20 tiles remaining;
  offensive NPCs enter at ≤10 tiles remaining.
  Random NPCs never enter late-wall mode.
  If no safe tile is available the NPC falls back to normal discard logic.

  # Hand: bamboo-3,4,5 + circles-5,6,7 + characters-2,3,4 (3 complete melds)
  #        + bamboo-1,2 (partial sequence — bamboo-1 is safe: 3 copies already discarded)
  #        + South Wind (isolated honour — not safe)
  # Shanten after removing South Wind = 1 (3 melds + bamboo-1,2 taatsu remaining).
  # Shanten after removing bamboo-1 = 2 (breaks the bamboo-1,2 partial).
  # In normal mode: South Wind is uniquely shanten-optimal → South Wind is discarded.
  # In late-wall mode: bamboo-1 is safe → override shanten logic → bamboo-1 is discarded.

  Scenario: Defensive NPC discards safe tile in late-wall mode
    Given the NPC difficulty is "defensive"
    And an NPC hand of "bamboo-3, bamboo-4, bamboo-5, circles-5, circles-6, circles-7, characters-2, characters-3, characters-4, bamboo-1, bamboo-2, South Wind"
    And these tiles have already been discarded: "bamboo-1, bamboo-1, bamboo-1"
    And there are 18 tiles remaining on the wall
    When the NPC picks a tile to discard
    Then the discarded tile is "bamboo-1"

  Scenario: Defensive NPC does not enter late-wall mode above 20 tiles
    Given the NPC difficulty is "defensive"
    And an NPC hand of "bamboo-3, bamboo-4, bamboo-5, circles-5, circles-6, circles-7, characters-2, characters-3, characters-4, bamboo-1, bamboo-2, South Wind"
    And these tiles have already been discarded: "bamboo-1, bamboo-1, bamboo-1"
    And there are 22 tiles remaining on the wall
    When the NPC picks a tile to discard
    Then the discarded tile is "South Wind"

  Scenario: Offensive NPC discards safe tile in late-wall mode
    Given the NPC difficulty is "offensive"
    And an NPC hand of "bamboo-3, bamboo-4, bamboo-5, circles-5, circles-6, circles-7, characters-2, characters-3, characters-4, bamboo-1, bamboo-2, South Wind"
    And these tiles have already been discarded: "bamboo-1, bamboo-1, bamboo-1"
    And there are 8 tiles remaining on the wall
    When the NPC picks a tile to discard
    Then the discarded tile is "bamboo-1"

  Scenario: Offensive NPC does not enter late-wall mode above 10 tiles
    Given the NPC difficulty is "offensive"
    And an NPC hand of "bamboo-3, bamboo-4, bamboo-5, circles-5, circles-6, circles-7, characters-2, characters-3, characters-4, bamboo-1, bamboo-2, South Wind"
    And these tiles have already been discarded: "bamboo-1, bamboo-1, bamboo-1"
    And there are 12 tiles remaining on the wall
    When the NPC picks a tile to discard
    Then the discarded tile is "South Wind"

  Scenario: NPC falls back to normal logic when no safe tile is available in late-wall mode
    Given the NPC difficulty is "offensive"
    And an NPC hand of "bamboo-3, bamboo-4, bamboo-5, circles-5, circles-6, circles-7, characters-2, characters-3, characters-4, bamboo-1, bamboo-2, South Wind"
    And there are 8 tiles remaining on the wall
    When the NPC picks a tile to discard
    Then the discarded tile is "South Wind"