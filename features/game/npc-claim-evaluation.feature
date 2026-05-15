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