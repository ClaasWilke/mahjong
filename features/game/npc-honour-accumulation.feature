Feature: NPC Honour Tile Accumulation
  Offensive NPCs hold onto dragon tiles (Red, Green, White Dragon) when non-dragon
  alternatives can be discarded instead. A dragon tile — even a single isolated copy —
  has higher scoring potential than a terminal or honour tile of lower value, because
  a Dragon Pung scores 8 pts (concealed) or a Dragon Pair scores 2 pts, whereas a
  terminal Pung scores only 4 pts. Dragon retention applies after simples-first and
  before score projection, as an explicit priority step.
  Only offensive difficulty is affected; defensive and random NPCs are unaffected.

  # Hand: bamboo-4,5,6 (meld) + circles-5,6,7 (meld) + characters-2,3,4 (meld)
  #        + Red Dragon (isolated, 0 connections)
  #        + West Wind (isolated, 0 connections)
  # Both tiles are non-simple and non-pair. Shanten is equal after removing either.
  # Connection count: both 0 → without dragon retention the choice is random.
  # Dragon retention: West Wind is non-dragon → discard West Wind, keep Red Dragon.

  Scenario: Offensive NPC retains an isolated dragon over an isolated wind tile
    Given the NPC difficulty is "offensive"
    And an NPC hand of "bamboo-4, bamboo-5, bamboo-6, circles-5, circles-6, circles-7, characters-2, characters-3, characters-4, Red Dragon, West Wind"
    When the NPC picks a tile to discard
    Then the discarded tile is "West Wind"

  # Same structure but with a terminal tile (bamboo-1) instead of West Wind.
  # bamboo-1 is non-simple and has 0 connections (|1−4| = 3 > 2, the nearest bamboo tile).
  # Dragon retention: bamboo-1 is non-dragon → discard bamboo-1, keep Red Dragon.

  Scenario: Offensive NPC retains an isolated dragon over an isolated terminal tile
    Given the NPC difficulty is "offensive"
    And an NPC hand of "bamboo-4, bamboo-5, bamboo-6, circles-5, circles-6, circles-7, characters-2, characters-3, characters-4, Red Dragon, bamboo-1"
    When the NPC picks a tile to discard
    Then the discarded tile is "bamboo-1"

  # Defensive NPC does not apply dragon retention.
  # Hand: same melds + Red Dragon + bamboo-1.
  # With an opponent holding 2 declared bamboo melds, bamboo-1 becomes "dangerous"
  # (opponent danger filter — suit tile in dominant opponent suit).
  # Defensive NPC: danger filter removes bamboo-1 → only Red Dragon remains → discard Red Dragon.
  # Offensive NPC: dragon retention removes Red Dragon → only bamboo-1 remains → discard bamboo-1.
  # This confirms defensive NPC ignores dragon retention.

  Scenario: Defensive NPC discards dragon when bamboo-1 is dangerous and no dragon retention applies
    Given the NPC difficulty is "defensive"
    And an NPC hand of "bamboo-4, bamboo-5, bamboo-6, circles-5, circles-6, circles-7, characters-2, characters-3, characters-4, Red Dragon, bamboo-1"
    And an opponent has declared: "bamboo-1, bamboo-2, bamboo-3 | bamboo-7, bamboo-8, bamboo-9"
    When the NPC picks a tile to discard
    Then the discarded tile is "Red Dragon"