Feature: Action log entry for the deal

  # Story 117: After tiles are dealt at the start of a game, the action log shows
  # an entry identifying the dealer, e.g. "Diego dealt tiles from the wall".

  Background:
    Given I open the game

  Scenario: The action log shows a deal entry after the deal animation completes
    Then the action log contains "dealt tiles from the wall"

  Scenario: The deal entry is the first entry in the action log
    Then the action log first entry contains "dealt tiles from the wall"