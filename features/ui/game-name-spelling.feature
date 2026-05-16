Feature: Game name is spelled consistently as "Mahjong"

  # Story 97: "Mahjongg" appears in the browser tab title; standardise to
  # "Mahjong" (single g) everywhere user-visible text refers to the game name.

  Background:
    Given I open the game

  Scenario: The browser tab title is spelled "Mahjong"
    Then the page title is "Mahjong"

  Scenario: The win banner spells "Mahjong" correctly
    Given the human player has been given a winning hand via the test hook
    When I click the Mahjong button
    Then the win banner contains "Mahjong"