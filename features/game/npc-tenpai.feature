Feature: NPC Tenpai Awareness
  Non-random NPCs protect tenpai (shanten = 0): they refuse Pung claims when already
  in tenpai to avoid disrupting their winning wait, and always discard the tile that
  keeps the hand at the lowest shanten number.

  Scenario: Offensive NPC in tenpai refuses a Pung claim
    Given the NPC difficulty is "offensive"
    And an NPC hand of "bamboo-1, bamboo-2, bamboo-3, circles-4, circles-5, circles-6, characters-7, characters-8, characters-9, bamboo-5, bamboo-6, East Wind, East Wind"
    And the NPC has 0 declared melds
    And the NPC is considering claiming "East Wind"
    When the NPC evaluates whether to claim the Pung
    Then the NPC should not claim the Pung

  Scenario: Offensive NPC not in tenpai claims a well-connected Pung
    Given the NPC difficulty is "offensive"
    And an NPC hand of "bamboo-1, bamboo-2, bamboo-3, circles-4, circles-5, circles-6, characters-7, characters-8, characters-9, bamboo-5, East Wind, East Wind, South Wind"
    And the NPC has 0 declared melds
    And the NPC is considering claiming "East Wind"
    When the NPC evaluates whether to claim the Pung
    Then the NPC should claim the Pung

  Scenario: Random NPC in tenpai still claims a Pung
    Given the NPC difficulty is "random"
    And an NPC hand of "bamboo-1, bamboo-2, bamboo-3, circles-4, circles-5, circles-6, characters-7, characters-8, characters-9, bamboo-5, bamboo-6, East Wind, East Wind"
    And the NPC has 0 declared melds
    And the NPC is considering claiming "East Wind"
    When the NPC evaluates whether to claim the Pung
    Then the NPC should claim the Pung

  Scenario: NPC in tenpai discards the drawn tile to stay in tenpai
    Given the NPC difficulty is "offensive"
    And an NPC hand of "bamboo-1, bamboo-2, bamboo-3, circles-4, circles-5, circles-6, characters-7, characters-8, characters-9, bamboo-5, bamboo-6, East Wind, East Wind, South Wind"
    When the NPC picks a tile to discard
    Then the discarded tile is "South Wind"