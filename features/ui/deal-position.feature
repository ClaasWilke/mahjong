Feature: Deal position indicator in the header

  # Story 92: Show which dealing position (1st, 2nd, 3rd, 4th) is active
  # next to the round indicator so the player knows how far into the round we are.

  Background:
    Given I open the game
    And the initial dealer is the human player via the test hook

  Scenario: At the start of a session the deal position shows "1st"
    Then the deal position indicator shows "1st"

  Scenario: After one completed game the deal position shows "2nd"
    Given NPC South has won via the test hook
    When I start a new match
    Then the deal position indicator shows "2nd"

  Scenario: After three completed games the deal position shows "4th"
    Given NPC North has won via the test hook
    When I start a new match
    And NPC North has won via the test hook
    And I start a new match
    And NPC North has won via the test hook
    And I start a new match
    Then the deal position indicator shows "4th"

  Scenario: After a full round completes the deal position resets to "1st"
    Given the initial dealer is the North player via the test hook
    And NPC South has won via the test hook
    When I start a new match
    Then the deal position indicator shows "1st"