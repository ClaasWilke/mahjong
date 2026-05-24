Feature: Special hand bonus scoring

  # Story 35: Bonus scoring lines for special hand patterns —
  # all-concealed, all-pungs, full flush, half flush, three dragons, four winds,
  # seat wind pung, prevailing wind pung, and pair of value tile.

  # ── All Concealed ────────────────────────────────────────────────────────────

  Scenario: A hand with no declared sets scores an All Concealed bonus
    # Chow 1-3 bamboo, Chow 4-6 circles, Chow 7-9 chars, Chow 7-9 bamboo, Pair east
    When I calculate the score for a winning hand of "bamboo-1, bamboo-2, bamboo-3, circles-4, circles-5, circles-6, characters-7, characters-8, characters-9, bamboo-7, bamboo-8, bamboo-9, East Wind, East Wind"
    Then the breakdown contains "All Concealed: 10 pts"
    And the total is 18

  Scenario: A hand with a melded declared set does not score All Concealed
    When I calculate the score for declared sets "Pung:bamboo-5" and winning hand tiles "bamboo-1, bamboo-2, bamboo-3, circles-4, circles-5, circles-6, characters-7, characters-8, characters-9, East Wind, East Wind"
    Then the breakdown does not contain a line labelled "All Concealed"

  # ── All Pungs ────────────────────────────────────────────────────────────────

  Scenario: A hand where every meld is a Pung or Kong scores an All Pungs bonus
    # Declared Pung bamboo-5 (melded) + Pung bamboo-1 + Pung circles-9 + Pung east + Pair north
    When I calculate the score for declared sets "Pung:bamboo-5" and winning hand tiles "bamboo-1, bamboo-1, bamboo-1, circles-9, circles-9, circles-9, East Wind, East Wind, East Wind, North Wind, North Wind"
    Then the breakdown contains "All Pungs: 6 pts"

  Scenario: A hand containing a sequence does not score All Pungs
    When I calculate the score for a winning hand of "bamboo-1, bamboo-2, bamboo-3, circles-4, circles-5, circles-6, characters-7, characters-8, characters-9, bamboo-7, bamboo-8, bamboo-9, East Wind, East Wind"
    Then the breakdown does not contain a line labelled "All Pungs"

  # ── Full Flush ───────────────────────────────────────────────────────────────

  Scenario: A hand where every tile is the same suit scores a Full Flush bonus
    # Pair bamboo-1, Chow 2-4, Chow 2-4, Chow 5-7, Chow 5-7 (all bamboo)
    # This hand also qualifies as Seven Pairs (+4 pts), so total = 8+10+12+4 = 34
    When I calculate the score for a winning hand of "bamboo-1, bamboo-1, bamboo-2, bamboo-2, bamboo-3, bamboo-3, bamboo-4, bamboo-4, bamboo-5, bamboo-5, bamboo-6, bamboo-6, bamboo-7, bamboo-7"
    Then the breakdown contains "Full Flush: 12 pts"
    And the total is 34

  Scenario: A mixed-suit hand does not score Full Flush
    When I calculate the score for a winning hand of "bamboo-1, bamboo-2, bamboo-3, circles-4, circles-5, circles-6, characters-7, characters-8, characters-9, bamboo-7, bamboo-8, bamboo-9, East Wind, East Wind"
    Then the breakdown does not contain a line labelled "Full Flush"

  # ── Half Flush ───────────────────────────────────────────────────────────────

  Scenario: A hand with one suit plus honor tiles scores a Half Flush bonus
    # Chow 1-3, Chow 4-6, Chow 7-9 bamboo + Pung East + Pair West (all bamboo or wind)
    When I calculate the score for a winning hand of "bamboo-1, bamboo-2, bamboo-3, bamboo-4, bamboo-5, bamboo-6, bamboo-7, bamboo-8, bamboo-9, East Wind, East Wind, East Wind, West Wind, West Wind"
    Then the breakdown contains "Half Flush: 4 pts"

  Scenario: A full-flush hand does not score Half Flush
    When I calculate the score for a winning hand of "bamboo-1, bamboo-1, bamboo-2, bamboo-2, bamboo-3, bamboo-3, bamboo-4, bamboo-4, bamboo-5, bamboo-5, bamboo-6, bamboo-6, bamboo-7, bamboo-7"
    Then the breakdown does not contain a line labelled "Half Flush"

  Scenario: A hand spanning two suits does not score Half Flush
    When I calculate the score for a winning hand of "bamboo-1, bamboo-2, bamboo-3, circles-4, circles-5, circles-6, characters-7, characters-8, characters-9, bamboo-7, bamboo-8, bamboo-9, East Wind, East Wind"
    Then the breakdown does not contain a line labelled "Half Flush"

  # ── Three Dragons ────────────────────────────────────────────────────────────

  Scenario: Pungs of all three dragon types score a Three Dragons bonus
    # Declared: Pung(Red), Pung(Green), Pung(White), Pung(bamboo-5); Pair east in hand
    When I calculate the score for declared sets "Pung:Red Dragon, Pung:Green Dragon, Pung:White Dragon, Pung:bamboo-5" and winning hand tiles "East Wind, East Wind"
    Then the breakdown contains "Three Dragons: 16 pts"

  Scenario: Pungs of only two dragon types do not score Three Dragons
    When I calculate the score for declared sets "Pung:Red Dragon, Pung:Green Dragon, Pung:bamboo-5, Pung:bamboo-7" and winning hand tiles "East Wind, East Wind"
    Then the breakdown does not contain a line labelled "Three Dragons"

  # ── Four Winds ───────────────────────────────────────────────────────────────

  Scenario: Pungs of all four wind types score a Four Winds bonus
    # Declared: Pung(East), Pung(South), Pung(West), Pung(North); Pair bamboo-5 in hand
    When I calculate the score for declared sets "Pung:East Wind, Pung:South Wind, Pung:West Wind, Pung:North Wind" and winning hand tiles "bamboo-5, bamboo-5"
    Then the breakdown contains "Four Winds: 16 pts"

  Scenario: Pungs of only three winds do not score Four Winds
    When I calculate the score for declared sets "Pung:East Wind, Pung:South Wind, Pung:West Wind, Pung:bamboo-5" and winning hand tiles "bamboo-5, bamboo-5"
    Then the breakdown does not contain a line labelled "Four Winds"

  # ── Seat Wind Pung ───────────────────────────────────────────────────────────

  Scenario: A Pung of the player's own seat wind scores a Seat Wind bonus
    # Seat wind is east, round wind is south — only seat wind bonus should fire
    Given my seat wind is "east" and the prevailing wind is "south"
    When I calculate the score for declared sets "Pung:East Wind, Pung:bamboo-5, Pung:bamboo-7" and winning hand tiles "circles-1, circles-2, circles-3, North Wind, North Wind"
    Then the breakdown contains "Seat Wind: 2 pts"

  Scenario: A Pung of a different wind does not score the Seat Wind bonus
    Given my seat wind is "south" and the prevailing wind is "west"
    When I calculate the score for declared sets "Pung:East Wind, Pung:bamboo-5, Pung:bamboo-7" and winning hand tiles "circles-1, circles-2, circles-3, North Wind, North Wind"
    Then the breakdown does not contain a line labelled "Seat Wind"

  # ── Prevailing Wind Pung ─────────────────────────────────────────────────────

  Scenario: A Pung of the prevailing (round) wind scores a Prevailing Wind bonus
    # Seat wind is south, round wind is east — only prevailing wind bonus should fire
    Given my seat wind is "south" and the prevailing wind is "east"
    When I calculate the score for declared sets "Pung:East Wind, Pung:bamboo-5, Pung:bamboo-7" and winning hand tiles "circles-1, circles-2, circles-3, North Wind, North Wind"
    Then the breakdown contains "Prevailing Wind: 2 pts"

  Scenario: A Pung of a non-prevailing wind does not score the Prevailing Wind bonus
    Given my seat wind is "south" and the prevailing wind is "west"
    When I calculate the score for declared sets "Pung:East Wind, Pung:bamboo-5, Pung:bamboo-7" and winning hand tiles "circles-1, circles-2, circles-3, North Wind, North Wind"
    Then the breakdown does not contain a line labelled "Prevailing Wind"

  Scenario: When seat wind equals prevailing wind both bonuses stack on the same Pung
    Given my seat wind is "east" and the prevailing wind is "east"
    When I calculate the score for declared sets "Pung:East Wind, Pung:bamboo-5, Pung:bamboo-7" and winning hand tiles "circles-1, circles-2, circles-3, North Wind, North Wind"
    Then the breakdown contains "Seat Wind: 2 pts"
    And the breakdown contains "Prevailing Wind: 2 pts"

  # ── Pair of Value Tile ───────────────────────────────────────────────────────

  Scenario: A pair of any dragon scores a Dragon Pair bonus
    When I calculate the score for a winning hand of "bamboo-1, bamboo-2, bamboo-3, bamboo-4, bamboo-5, bamboo-6, bamboo-7, bamboo-8, bamboo-9, circles-1, circles-2, circles-3, Red Dragon, Red Dragon"
    Then the breakdown contains "Dragon Pair: 2 pts"

  Scenario: A pair of the player's seat wind scores a Seat Wind Pair bonus
    Given my seat wind is "east" and the prevailing wind is "south"
    When I calculate the score for a winning hand of "bamboo-1, bamboo-2, bamboo-3, bamboo-4, bamboo-5, bamboo-6, bamboo-7, bamboo-8, bamboo-9, circles-1, circles-2, circles-3, East Wind, East Wind"
    Then the breakdown contains "Seat Wind Pair: 2 pts"

  Scenario: A pair of the prevailing wind scores a Prevailing Wind Pair bonus
    Given my seat wind is "south" and the prevailing wind is "east"
    When I calculate the score for a winning hand of "bamboo-1, bamboo-2, bamboo-3, bamboo-4, bamboo-5, bamboo-6, bamboo-7, bamboo-8, bamboo-9, circles-1, circles-2, circles-3, East Wind, East Wind"
    Then the breakdown contains "Prevailing Wind Pair: 2 pts"

  Scenario: A pair of a plain wind (not seat, not prevailing) scores no pair bonus
    Given my seat wind is "south" and the prevailing wind is "west"
    When I calculate the score for a winning hand of "bamboo-1, bamboo-2, bamboo-3, bamboo-4, bamboo-5, bamboo-6, bamboo-7, bamboo-8, bamboo-9, circles-1, circles-2, circles-3, East Wind, East Wind"
    Then the breakdown does not contain a line labelled "Dragon Pair"
    And the breakdown does not contain a line labelled "Seat Wind Pair"
    And the breakdown does not contain a line labelled "Prevailing Wind Pair"