Feature: NPC Smart Chow Claiming
  An NPC (non-random) only claims a Chow when doing so lowers the hand's shanten number.
  Defensive NPCs never claim Chows. Random NPCs always claim when a sequence is possible.
  Tenpai protection from story 119 also applies: no Chow claim when already in tenpai.

  # Hand: bamboo-5,6 + circles-1,2,3 meld + EW pair — shanten 4
  # Claiming bamboo-4,5,6 (discard bamboo-4, use bamboo-5,6):
  #   remaining: circles-1,2,3 + EW,EW → shanten 3 — LOWER → claim
  Scenario: Offensive NPC claims a Chow that lowers shanten
    Given the NPC difficulty is "offensive"
    And an NPC hand of "bamboo-5, bamboo-6, circles-1, circles-2, circles-3, East Wind, East Wind"
    And the NPC has 0 declared melds
    And the NPC is considering claiming the Chow for "bamboo-4"
    When the NPC evaluates whether to claim the Chow
    Then the NPC should claim the Chow

  # Hand: bamboo-5,6,7 meld + circles-1,2,3 meld + EW pair — shanten 3
  # Claiming bamboo-5,6,7 (discard bamboo-5, use bamboo-6,7):
  #   remaining: bamboo-5 isolated + circles-1,2,3 + EW,EW → shanten 3 — SAME → no claim
  Scenario: Offensive NPC skips a Chow that does not lower shanten
    Given the NPC difficulty is "offensive"
    And an NPC hand of "bamboo-5, bamboo-6, bamboo-7, circles-1, circles-2, circles-3, East Wind, East Wind"
    And the NPC has 0 declared melds
    And the NPC is considering claiming the Chow for "bamboo-5"
    When the NPC evaluates whether to claim the Chow
    Then the NPC should not claim the Chow

  Scenario: Defensive NPC never claims a Chow regardless of shanten improvement
    Given the NPC difficulty is "defensive"
    And an NPC hand of "bamboo-5, bamboo-6, circles-1, circles-2, circles-3, East Wind, East Wind"
    And the NPC has 0 declared melds
    And the NPC is considering claiming the Chow for "bamboo-4"
    When the NPC evaluates whether to claim the Chow
    Then the NPC should not claim the Chow

  Scenario: Random NPC always claims a Chow when a sequence is possible
    Given the NPC difficulty is "random"
    And an NPC hand of "bamboo-5, bamboo-6, bamboo-7, circles-1, circles-2, circles-3, East Wind, East Wind"
    And the NPC has 0 declared melds
    And the NPC is considering claiming the Chow for "bamboo-5"
    When the NPC evaluates whether to claim the Chow
    Then the NPC should claim the Chow

  Scenario: Offensive NPC in tenpai refuses a Chow claim
    Given the NPC difficulty is "offensive"
    And an NPC hand of "bamboo-1, bamboo-2, bamboo-3, circles-4, circles-5, circles-6, characters-7, characters-8, characters-9, bamboo-5, bamboo-6, East Wind, East Wind"
    And the NPC has 0 declared melds
    And the NPC is considering claiming the Chow for "bamboo-4"
    When the NPC evaluates whether to claim the Chow
    Then the NPC should not claim the Chow