Feature: Warn before leaving during an active match

  # Story 74: Show a browser confirmation dialog when the player tries to reload or leave

  Scenario: Browser warns when the player tries to leave during an active match
    Given I open the game
    When I trigger the beforeunload event
    Then the beforeunload event is cancelled

  Scenario: No warning shown when the match has ended in a win
    Given the human player has won with a declared Pung via the test hook
    When I trigger the beforeunload event
    Then the beforeunload event is not cancelled

  Scenario: No warning shown when the match has ended in a draw
    Given the wall has been exhausted via the test hook
    When I trigger the beforeunload event
    Then the beforeunload event is not cancelled