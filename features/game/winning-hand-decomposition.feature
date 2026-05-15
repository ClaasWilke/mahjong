Feature: Winning hand decomposition

  # Story 84: Decompose winning hand into sets for ordered display

  Scenario: Three sequences, a triplet, and a pair
    Given a winning hand of "bamboo-1, bamboo-2, bamboo-3, bamboo-4, bamboo-5, bamboo-6, bamboo-7, bamboo-8, bamboo-9, circles-4, circles-4, circles-5, circles-5, circles-5"
    When I decompose the winning hand
    Then the decomposition has 4 melds and 1 pair
    And the pair tile is "circles-4"

  Scenario: Four Pungs and a pair
    Given a winning hand of "bamboo-1, bamboo-1, bamboo-1, circles-3, circles-3, circles-3, characters-7, characters-7, characters-7, East Wind, East Wind, East Wind, Green Dragon, Green Dragon"
    When I decompose the winning hand
    Then the decomposition has 4 melds and 1 pair
    And the pair tile is "Green Dragon"