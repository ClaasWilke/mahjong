Feature: Running session score shown in player labels

  # Story 28: Maintain a running total score across all matches of a game session

  Scenario: All session scores start at zero
    Given I open the game
    Then the session score shown for "East" is 0
    And the session score shown for "South" is 0
    And the session score shown for "West" is 0
    And the session score shown for "North" is 0

  Scenario: Session scores are updated when an NPC wins
    Given I open the game
    And NPC South has won via the test hook
    Then the session score shown for "East" is -8
    And the session score shown for "South" is 24

  Scenario: Session scores persist when a new match is started
    Given I open the game
    And NPC South has won via the test hook
    When I start a new match
    Then the session score shown for "East" is -8
    And the match is in the playing state

  Scenario: Session scores accumulate across two matches
    Given I open the game
    And NPC South has won via the test hook
    When I start a new match
    And NPC South has won via the test hook
    Then the session score shown for "East" is -16
    And the session score shown for "South" is 48