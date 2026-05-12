Feature: Pung claim UI

  # Story 18: Human player claims a discard to complete a Pung (triplet)

  Scenario: A Pung button appears when an NPC discards a claimable tile
    Given I open the game
    And the game is set up with a pending Pung claim via the test hook
    Then I see the Pung button

  Scenario: A Skip button appears alongside the Pung button
    Given I open the game
    And the game is set up with a pending Pung claim via the test hook
    Then I see the Skip button

  Scenario: After claiming a Pung the declared set is shown in the player area
    Given I open the game
    And the game is set up with a pending Pung claim via the test hook
    When I click the Pung button
    Then I see 1 declared set in the human player's meld area

  Scenario: After claiming a Pung the Discard button is available
    Given I open the game
    And the game is set up with a pending Pung claim via the test hook
    When I click the Pung button
    Then I see the Discard button

  Scenario: After clicking Skip the Pung and Skip buttons disappear
    Given I open the game
    And the game is set up with a pending Pung claim via the test hook
    When I click the Skip button
    Then the Pung button is not visible
    And the Skip button is not visible

  Scenario: The tiles in a declared Pung are shown face-up
    Given I open the game
    And the game is set up with a pending Pung claim via the test hook
    When I click the Pung button
    Then all tiles in the human player's meld area are face-up

  Scenario: Declared Pung tiles cannot be selected for discard
    Given I open the game
    And the game is set up with a pending Pung claim via the test hook
    When I click the Pung button
    Then the human player has 11 selectable tiles in hand