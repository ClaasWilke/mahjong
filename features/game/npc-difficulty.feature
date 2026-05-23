Feature: NPC Difficulty Levels
  The difficulty setting controls how aggressively NPCs play.
  "Offensive" uses smart discards and evaluates claim quality.
  "Defensive" uses smart discards but never claims discards.
  "Random" discards randomly and always claims Pungs without evaluation.

  Scenario: Offensive NPC claims a Pung when the hand is well-connected
    Given the NPC difficulty is "offensive"
    And an NPC hand of "bamboo-1, bamboo-2, bamboo-3, bamboo-4, bamboo-5, bamboo-6, bamboo-7, bamboo-8, bamboo-9, circles-1, circles-1, circles-2, South Wind"
    And the NPC has 0 declared melds
    And the NPC is considering claiming "circles-1"
    When the NPC evaluates whether to claim the Pung
    Then the NPC should claim the Pung

  Scenario: Offensive NPC skips a Pung claim when the hand is poorly connected
    Given the NPC difficulty is "offensive"
    And an NPC hand of "bamboo-1, circles-3, characters-7, East Wind, South Wind, West Wind, North Wind, bamboo-9, circles-2"
    And the NPC is considering claiming "bamboo-1"
    When the NPC evaluates whether to claim the Pung
    Then the NPC should not claim the Pung

  Scenario: Defensive NPC never claims a Pung regardless of hand quality
    Given the NPC difficulty is "defensive"
    And an NPC hand of "bamboo-1, bamboo-2, bamboo-3, bamboo-4, bamboo-5, bamboo-6, bamboo-7, bamboo-8, bamboo-9, circles-1, circles-2, circles-3"
    And the NPC is considering claiming "circles-1"
    When the NPC evaluates whether to claim the Pung
    Then the NPC should not claim the Pung

  Scenario: Random NPC always claims a Pung regardless of hand quality
    Given the NPC difficulty is "random"
    And an NPC hand of "bamboo-1, circles-3, characters-7, East Wind, South Wind, West Wind, North Wind, bamboo-9, circles-2"
    And the NPC is considering claiming "bamboo-1"
    When the NPC evaluates whether to claim the Pung
    Then the NPC should claim the Pung

  Scenario: Offensive NPC discards the tile that minimises shanten
    Given the NPC difficulty is "offensive"
    And an NPC hand of "bamboo-1, bamboo-2, bamboo-3, characters-9, circles-1, circles-2"
    When the NPC picks a tile to discard
    Then the discarded tile is "characters-9"

  Scenario: Defensive NPC also discards the tile that minimises shanten
    Given the NPC difficulty is "defensive"
    And an NPC hand of "bamboo-1, bamboo-2, bamboo-3, characters-9, circles-1, circles-2"
    When the NPC picks a tile to discard
    Then the discarded tile is "characters-9"