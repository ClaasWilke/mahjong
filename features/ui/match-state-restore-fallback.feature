Feature: A fresh match starts when no valid saved match can be restored

  # Story 146: when there is nothing usable to restore — no saved match,
  # a save from an incompatible app version, or corrupted save data — the
  # game falls back to starting a normal fresh match instead of failing
  # or showing a broken board.

  Background:
    Given I open the game

  Scenario: No saved match exists in browser storage
    Given there is no saved match in browser storage
    When I reload the page
    Then a fresh match starts

  Scenario: The saved match is from an incompatible app version
    Given a saved match from an incompatible app version is stored in browser storage
    When I reload the page
    Then a fresh match starts

  Scenario: The saved match data is corrupted
    Given corrupted match data is stored in browser storage
    When I reload the page
    Then a fresh match starts