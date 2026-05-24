Feature: All Terminals & Honours / All Honours bonus scoring

  # Story 129: Two additional scoring bonuses based on tile composition:
  #   All Terminals & Honours (+4 pts) — every tile is a 1, a 9, a wind, or a dragon
  #   All Honours (+8 pts)             — every tile is a wind or dragon (no suit tiles)
  # All Honours is the stricter condition; a hand that qualifies for All Honours does
  # NOT also score All Terminals & Honours — only the higher bonus applies.

  # ── All Terminals & Honours ───────────────────────────────────────────────────

  Scenario: A hand where every tile is a terminal or honour scores +4 pts
    # Concealed: Pung bamboo-1, Pung circles-9, Pung characters-1, Pung East Wind, Pair bamboo-9
    When I calculate the score for a winning hand of "bamboo-1, bamboo-1, bamboo-1, circles-9, circles-9, circles-9, characters-1, characters-1, characters-1, East Wind, East Wind, East Wind, bamboo-9, bamboo-9"
    Then the breakdown contains "All Terminals & Honours: 4 pts"

  Scenario: A hand with declared sets where all tiles are terminals or honours scores +4 pts
    # Declared Pung bamboo-9 (melded) + Pung circles-1 + Pung characters-9 + Pung North Wind + Pair Red Dragon in hand
    When I calculate the score for declared sets "Pung:bamboo-9" and winning hand tiles "circles-1, circles-1, circles-1, characters-9, characters-9, characters-9, North Wind, North Wind, North Wind, Red Dragon, Red Dragon"
    Then the breakdown contains "All Terminals & Honours: 4 pts"

  Scenario: A hand with any simple tile does not score All Terminals & Honours
    # bamboo-5 is a simple — disqualifies the bonus
    When I calculate the score for a winning hand of "bamboo-1, bamboo-2, bamboo-3, circles-4, circles-5, circles-6, characters-7, characters-8, characters-9, bamboo-7, bamboo-8, bamboo-9, East Wind, East Wind"
    Then the breakdown does not contain a line labelled "All Terminals & Honours"

  # ── All Honours ───────────────────────────────────────────────────────────────

  Scenario: A hand where every tile is a wind or dragon scores +8 pts
    # Pungs of three winds + Pung Red Dragon + Pair Green Dragon (all honours)
    When I calculate the score for a winning hand of "East Wind, East Wind, East Wind, South Wind, South Wind, South Wind, West Wind, West Wind, West Wind, Red Dragon, Red Dragon, Red Dragon, Green Dragon, Green Dragon"
    Then the breakdown contains "All Honours: 8 pts"

  Scenario: An All Honours hand does not also score All Terminals & Honours
    When I calculate the score for a winning hand of "East Wind, East Wind, East Wind, South Wind, South Wind, South Wind, West Wind, West Wind, West Wind, Red Dragon, Red Dragon, Red Dragon, Green Dragon, Green Dragon"
    Then the breakdown does not contain a line labelled "All Terminals & Honours"

  Scenario: A hand with any terminal suit tile does not score All Honours
    # bamboo-9 is a terminal suit tile — disqualifies All Honours (but not All Terminals & Honours)
    When I calculate the score for a winning hand of "bamboo-9, bamboo-9, bamboo-9, circles-1, circles-1, circles-1, characters-9, characters-9, characters-9, East Wind, East Wind, East Wind, Red Dragon, Red Dragon"
    Then the breakdown does not contain a line labelled "All Honours"
    And the breakdown contains "All Terminals & Honours: 4 pts"