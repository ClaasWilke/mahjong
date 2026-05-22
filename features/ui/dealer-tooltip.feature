Feature: Dealer position tooltip

  # Story 114: Hovering over the dealer position indicator in the header shows
  # a tooltip explaining its meaning (e.g. "1st of 4 dealers in this round").

  Background:
    Given I open the game

  Scenario: The deal-position indicator has a tooltip
    Then the deal-position indicator has a tooltip

  Scenario: The tooltip mentions the current dealer position
    Then the deal-position tooltip contains "1st"

  Scenario: The tooltip explains there are 4 dealers in the round
    Then the deal-position tooltip contains "4"