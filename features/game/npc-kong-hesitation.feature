Feature: NPC Kong Hesitation
  Defensive NPCs skip claiming a Kong on a discard when their hand is near-tenpai
  (shanten ≤ 1) and fully concealed (no non-concealed declared sets), because
  revealing a melded Kong forfeits the All-Concealed bonus (+10 pts) which outweighs
  any Kong gain (+4 for simples, +8 for terminals/honours).
  Only defensive difficulty is affected; offensive and random NPCs always claim.
  Once the hand already has a declared (non-concealed) set, All-Concealed is already
  lost and the hesitation no longer applies.

  # Hand (tenpai, shanten = 0):
  #   bamboo-2,3,4 (meld) + circles-5,6,7 (meld) + bamboo-5,5,5 (meld)
  #   + characters-8,9 (taatsu) + East Wind, East Wind (jantai)
  # All-Concealed is reachable (+10 pts). Claiming the Kong on bamboo-5 would
  # reveal a non-concealed Kong (+4 pts) but forfeit All-Concealed. Net = −6 pts.

  Scenario: Defensive NPC in tenpai with fully concealed hand skips Kong claim
    Given the NPC difficulty is "defensive"
    And an NPC hand of "bamboo-2, bamboo-3, bamboo-4, circles-5, circles-6, circles-7, bamboo-5, bamboo-5, bamboo-5, characters-8, characters-9, East Wind, East Wind"
    And the NPC has 0 declared melds
    And the NPC is considering claiming a Kong of "bamboo-5"
    When the NPC evaluates whether to claim the Kong
    Then the NPC should not claim the Kong

  # Hand (shanten = 1): bamboo-2,3,4 + circles-5,6,7 + bamboo-5,5,5 (3 melds)
  #   + characters-8,9 (taatsu) + East Wind (isolated) + West Wind (isolated) → shanten 1
  # All-Concealed is still very reachable; Kong hesitation applies.

  Scenario: Defensive NPC one away from tenpai with fully concealed hand skips Kong claim
    Given the NPC difficulty is "defensive"
    And an NPC hand of "bamboo-2, bamboo-3, bamboo-4, circles-5, circles-6, circles-7, bamboo-5, bamboo-5, bamboo-5, characters-8, characters-9, East Wind, West Wind"
    And the NPC has 0 declared melds
    And the NPC is considering claiming a Kong of "bamboo-5"
    When the NPC evaluates whether to claim the Kong
    Then the NPC should not claim the Kong

  # Hand far from tenpai (shanten = 6): bamboo-5,5,5 (meld) + 10 scattered isolated tiles.
  # All-Concealed is not a realistic target; defensive NPC claims the Kong for the points.

  Scenario: Defensive NPC far from tenpai claims Kong despite concealed hand
    Given the NPC difficulty is "defensive"
    And an NPC hand of "bamboo-5, bamboo-5, bamboo-5, circles-1, characters-9, East Wind, West Wind, South Wind, North Wind, Red Dragon, Green Dragon, White Dragon, bamboo-1"
    And the NPC has 0 declared melds
    And the NPC is considering claiming a Kong of "bamboo-5"
    When the NPC evaluates whether to claim the Kong
    Then the NPC should claim the Kong

  # Once the NPC has a declared non-concealed set, All-Concealed is already forfeited.
  # The hesitation does not apply even when the remaining hand tiles are near tenpai.

  Scenario: Defensive NPC with an existing declared set claims Kong even when near tenpai
    Given the NPC difficulty is "defensive"
    And an NPC hand of "bamboo-2, bamboo-3, bamboo-4, circles-5, circles-6, circles-7, bamboo-5, bamboo-5, bamboo-5, characters-8, characters-9, East Wind, East Wind"
    And the NPC has 1 declared meld
    And the NPC is considering claiming a Kong of "bamboo-5"
    When the NPC evaluates whether to claim the Kong
    Then the NPC should claim the Kong

  # Offensive NPC always claims Kong regardless of hand completeness or concealment.

  Scenario: Offensive NPC always claims Kong even with near-tenpai concealed hand
    Given the NPC difficulty is "offensive"
    And an NPC hand of "bamboo-2, bamboo-3, bamboo-4, circles-5, circles-6, circles-7, bamboo-5, bamboo-5, bamboo-5, characters-8, characters-9, East Wind, East Wind"
    And the NPC has 0 declared melds
    And the NPC is considering claiming a Kong of "bamboo-5"
    When the NPC evaluates whether to claim the Kong
    Then the NPC should claim the Kong
