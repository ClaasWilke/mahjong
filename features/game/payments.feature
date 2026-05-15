Feature: Match payment calculation

  # Story 27: Losers pay the winner based on the score

  Scenario: Human player wins — each other player pays the winning score
    Given a match score of 10 points won by the human player
    When payments are calculated
    Then the human player's delta is 30
    And each NPC player's delta is -10

  Scenario: NPC South wins — each other player pays the winning score
    Given a match score of 12 points won by NPC South
    When payments are calculated
    Then NPC South's delta is 36
    And the human player's delta is -12
    And each other NPC's delta is -12

  Scenario: The sum of all deltas is zero
    Given a match score of 8 points won by the human player
    When payments are calculated
    Then the sum of all deltas is zero