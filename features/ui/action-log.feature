Feature: Scrollable action log

  # Story 58: replace the single action line with a scrollable action log displayed to the right of the board.

  Background:
    Given I open the game

  Scenario: The action log panel is visible to the right of the board
    Then I see the action log panel

  Scenario: After the human discards, the action log shows the discard
    And the game is set up for safe discards via the test hook
    When I click on tile 1 in the human player's area
    And I click the Discard button
    Then the action log contains "You discarded"

  Scenario: After NPCs take their turns, the action log contains NPC entries
    And the game is set up for safe discards via the test hook
    When I click on tile 1 in the human player's area
    And I click the Discard button
    Then the action log contains "NPC"

  Scenario: After the human draws, the action log shows the draw
    And the game is set up for safe discards via the test hook
    When I click on tile 1 in the human player's area
    And I click the Discard button
    And I skip any pending claims
    And I click the Draw button
    Then the action log last entry reads "You drew a tile"

  Scenario: The action log accumulates multiple entries across turns
    And the game is set up for safe discards via the test hook
    When I click on tile 1 in the human player's area
    And I click the Discard button
    And I skip any pending claims
    And I click the Draw button
    And I click on tile 1 in the human player's area
    And I click the Discard button
    Then the action log has at least 5 entries

  # Story 63: human discard after a Pung/Chow claim must appear in the action log
  Scenario: After the human claims a Pung and discards, the discard appears in the action log
    Given the game is set up for a human Pung claim on the last NPC's discard via the test hook
    When I click the Pung button
    And I click on tile 1 in the human player's area
    And I click the Discard button
    Then the action log contains "You discarded"

  Scenario: After the human claims a Chow and discards, the discard appears in the action log
    Given the game is set up for a human Chow claim on the last NPC's discard via the test hook
    When I click the Chow button
    And I click on tile 1 in the human player's area
    And I click the Discard button
    Then the action log contains "You discarded"

  # Story 65: NPC draw actions appear in the action log
  Scenario: After an NPC takes a turn, the action log shows an NPC draw entry
    And the game is set up for safe discards via the test hook
    When I click on tile 1 in the human player's area
    And I click the Discard button
    Then the action log contains "NPC1 drew a tile"

  Scenario: The NPC draw entry appears before the NPC discard entry in the log
    And the game is set up for safe discards via the test hook
    When I click on tile 1 in the human player's area
    And I click the Discard button
    Then in the action log "NPC1 drew a tile" appears before "NPC1 discarded"