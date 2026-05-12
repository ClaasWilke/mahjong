Feature: NPC claims discards

  # Story 22: NPCs claim discards when it benefits their hand

  Scenario: NPC wins by claiming Mahjong on the human player's discard
    Given I open the game
    And the game is set up so an NPC can win on the human's discard via the test hook
    When I click on tile 0 in the human player's area
    And I click the Discard button
    Then I see a win banner

  Scenario: NPC claims Pung on the human player's discard and the game continues
    Given I open the game
    And the game is set up so an NPC can claim Pung on the human's discard via the test hook
    When I click on tile 0 in the human player's area
    And I click the Discard button
    And I skip any pending claims
    Then I see the Draw button