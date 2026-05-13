Feature: Kong claim UI

  # Story 23: Human player declares a Kong on a discard; draw replacement tile from the wall end

  Scenario: A Kong button appears when an NPC discards a fourth matching tile
    Given I open the game
    And the game is set up with a pending Kong claim via the test hook
    Then I see the Kong button

  Scenario: A Skip button appears alongside the Kong button
    Given I open the game
    And the game is set up with a pending Kong claim via the test hook
    Then I see the Skip button

  Scenario: After claiming a Kong the declared set of 4 tiles is shown in the player area
    Given I open the game
    And the game is set up with a pending Kong claim via the test hook
    When I click the Kong button
    Then I see 1 declared set in the human player's meld area

  Scenario: After claiming a Kong the Discard button is available
    Given I open the game
    And the game is set up with a pending Kong claim via the test hook
    When I click the Kong button
    Then I see the Discard button

  Scenario: After clicking Skip the Kong button disappears
    Given I open the game
    And the game is set up with a pending Kong claim via the test hook
    When I click the Skip button
    Then the Kong button is not visible

  Scenario: Only the Kong button appears when both Kong and Pung would be possible
    Given I open the game
    And the game is set up with a pending Kong claim via the test hook
    Then I see the Kong button
    And the Pung button is not visible