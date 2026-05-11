Feature: Discarding tiles

  # Story 9: Human player selects and discards one tile from their hand

  Scenario: Discarding a tile reduces the human player's hand by one
    Given a match is started
    When the human player discards the tile at position 0
    Then the human player has 13 tiles in hand

  Scenario: The discarded tile is no longer in the hand
    Given a match is started
    When the human player discards the tile at position 0
    Then that tile is not in the human player's hand

  Scenario: The discarded tile is added to the human player's discard pile
    Given a match is started
    When the human player discards the tile at position 0
    Then the human player's discard pile contains 1 tile

  Scenario: Discarding from the middle of the hand preserves all other tiles
    Given a match is started
    When the human player discards the tile at position 7
    Then the human player has 13 tiles in hand
    And that tile is not in the human player's hand