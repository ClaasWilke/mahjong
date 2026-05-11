Feature: Drawing from the wall

  # Story 8: Human player draws a tile from the wall on their turn

  Scenario: Drawing a tile grows the human player's hand by one
    Given a match is started
    And one tile has been removed from the human player's hand
    When the human player draws from the wall
    Then the human player has 14 tiles in hand

  Scenario: Drawing a tile reduces the remaining wall by one
    Given a match is started
    And one tile has been removed from the human player's hand
    When the human player draws from the wall
    Then 82 tiles remain in the wall

  Scenario: The drawn tile appears in the hand and is absent from the wall
    Given a match is started
    And one tile has been removed from the human player's hand
    When the human player draws from the wall
    Then the drawn tile is in the human player's hand
    And the drawn tile is not in the wall

  Scenario: Two consecutive draws take two different tiles from the wall
    Given a match is started
    And one tile has been removed from the human player's hand
    When the human player draws from the wall
    And one tile has been removed from the human player's hand
    And the human player draws from the wall
    Then the human player has 14 tiles in hand
    And 81 tiles remain in the wall