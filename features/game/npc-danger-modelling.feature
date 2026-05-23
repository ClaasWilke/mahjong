Feature: NPC Opponent Danger Modelling
  Defensive NPCs avoid discarding tiles that are likely to complete an opponent's hand.
  A suit tile is considered dangerous when an opponent has ≥2 declared melds in the
  same suit, indicating they are concentrating on that suit.
  The danger filter is a tiebreaker: it only overrides simples/connection preferences
  when the hand's shanten would be equal after discarding either tile.
  Offensive and random NPCs ignore opponent danger.

  # Hand: bamboo-1,2,3 + circles-4,5,6 + characters-7,8,9 melds (complete),
  #        bamboo-8 isolated (simple), circles-9 isolated (terminal).
  # Both bamboo-8 and circles-9 have identical shanten (2) after discard.
  # Opponent has 2 declared bamboo sequences → bamboo-8 is dangerous.
  # Defensive NPC: danger filter removes bamboo-8 → only circles-9 remains → discard circles-9.
  Scenario: Defensive NPC avoids a tile that feeds an opponent's dominant suit
    Given the NPC difficulty is "defensive"
    And an NPC hand of "bamboo-1, bamboo-2, bamboo-3, circles-4, circles-5, circles-6, characters-7, characters-8, characters-9, bamboo-8, circles-9"
    And an opponent has declared: "bamboo-4, bamboo-5, bamboo-6 | bamboo-7, bamboo-8, bamboo-9"
    When the NPC picks a tile to discard
    Then the discarded tile is "circles-9"

  # Offensive NPC does not apply the danger filter.
  # After shanten tie: simples-first tiebreaker → bamboo-8 (simple, value 8) wins over circles-9 (terminal).
  Scenario: Offensive NPC ignores opponent danger and discards the simple tile first
    Given the NPC difficulty is "offensive"
    And an NPC hand of "bamboo-1, bamboo-2, bamboo-3, circles-4, circles-5, circles-6, characters-7, characters-8, characters-9, bamboo-8, circles-9"
    And an opponent has declared: "bamboo-4, bamboo-5, bamboo-6 | bamboo-7, bamboo-8, bamboo-9"
    When the NPC picks a tile to discard
    Then the discarded tile is "bamboo-8"

  # Only one declared bamboo meld — threshold not reached, no danger filter applied.
  # Simples-first tiebreaker → discard bamboo-8.
  Scenario: Defensive NPC does not apply danger filter when opponent has fewer than two declared melds in a suit
    Given the NPC difficulty is "defensive"
    And an NPC hand of "bamboo-1, bamboo-2, bamboo-3, circles-4, circles-5, circles-6, characters-7, characters-8, characters-9, bamboo-8, circles-9"
    And an opponent has declared: "bamboo-4, bamboo-5, bamboo-6"
    When the NPC picks a tile to discard
    Then the discarded tile is "bamboo-8"
