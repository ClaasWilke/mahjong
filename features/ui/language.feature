Feature: Language selection

  # Story 94: Language menu supporting English and Deutsch

  Background:
    Given I open the game

  Scenario: A Language menu button is visible in the app header
    Then I can see the app header menu button labelled "Language"

  Scenario: The Language menu offers English and Deutsch options
    When I open the Language menu
    Then I see the language option "English"
    And I see the language option "Deutsch"

  Scenario: Selecting Deutsch translates the Match menu button
    When I select the language "Deutsch"
    Then the app header has a menu button labelled "Partie"

  Scenario: Selecting Deutsch translates the NPC menu button
    When I select the language "Deutsch"
    Then the app header has a menu button labelled "Computergegner"

  Scenario: Selecting Deutsch translates the Help menu button
    When I select the language "Deutsch"
    Then the app header has a menu button labelled "Hilfe"

  Scenario: Selecting Deutsch translates the round indicator
    When I select the language "Deutsch"
    Then the round indicator reads "Ostrunde"

  Scenario: Selecting Deutsch translates the win banner
    Given the human player has been given a winning hand via the test hook
    When I click the Mahjong button
    And I select the language "Deutsch"
    Then the win banner contains "gewinnt"

  Scenario: Selecting Deutsch translates the draw button
    Given the human player has 13 tiles via the test hook
    When I select the language "Deutsch"
    Then the draw button is labelled "Ziehen"

  Scenario: Language choice persists after a page reload
    When I select the language "Deutsch"
    And I reload the page
    Then the app header has a menu button labelled "Partie"

  Scenario: Switching back to English restores original labels
    When I select the language "Deutsch"
    And I select the language "English"
    Then the app header has a menu button labelled "Match"