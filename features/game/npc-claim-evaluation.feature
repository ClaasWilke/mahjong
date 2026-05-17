Feature: NPC claim evaluation

  # Story 33: NPCs evaluate whether claiming a discard is worth it

  Scenario: NPC claims a Pung when the remaining hand has enough partial sets
    Given an NPC hand of "bamboo-5, bamboo-5, circles-2, circles-3, characters-7, characters-7, bamboo-8, bamboo-9, East Wind, bamboo-1, circles-7, characters-9, Green Dragon"
    And the NPC is considering claiming "bamboo-5"
    When the NPC evaluates whether to claim the Pung
    Then the NPC should claim the Pung

  Scenario: NPC skips a Pung claim when the remaining hand has no structure
    Given an NPC hand of "bamboo-5, bamboo-5, circles-1, circles-9, characters-1, characters-9, East Wind, South Wind, West Wind, North Wind, Green Dragon, Red Dragon, White Dragon"
    And the NPC is considering claiming "bamboo-5"
    When the NPC evaluates whether to claim the Pung
    Then the NPC should not claim the Pung

  # Story 100: NPC claims: weight Pung claim threshold by tile scoring value

  Scenario: NPC claims a high-value honour Pung when the remaining hand has moderate connectivity
    Given an NPC hand of "Red Dragon, Red Dragon, bamboo-3, bamboo-4, bamboo-5, circles-9, East Wind"
    And the NPC is considering claiming "Red Dragon"
    When the NPC evaluates whether to claim the Pung
    Then the NPC should claim the Pung

  Scenario: NPC does not claim a low-value simple Pung when the remaining hand has the same moderate connectivity
    Given an NPC hand of "bamboo-5, bamboo-5, circles-3, circles-4, circles-5, characters-9, East Wind"
    And the NPC is considering claiming "bamboo-5"
    When the NPC evaluates whether to claim the Pung
    Then the NPC should not claim the Pung