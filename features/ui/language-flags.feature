Feature: Flag icons in the language menu

  # Story 116: Each language option in the Settings menu shows a flag emoji
  # next to its label so the language is recognisable at a glance.

  Background:
    Given I open the game

  Scenario: English option shows a UK flag
    When I open the Settings menu
    Then I see the language option "🇬🇧 English"

  Scenario: Deutsch option shows a German flag
    When I open the Settings menu
    Then I see the language option "🇩🇪 Deutsch"