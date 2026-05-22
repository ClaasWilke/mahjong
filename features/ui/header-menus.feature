Feature: Header menu reorganisation

  # Story 115: Reorganise header menus into Match (New Session, Detailed Score),
  # Settings (Change Player's Name, NPC Difficulty, Language), and Help (About, Rules).

  Background:
    Given I open the game

  Scenario: Match menu contains New Session and Detailed Score
    When I open the Match menu
    Then the Match menu contains a "New Session" entry
    And the Match menu contains a "Detailed Score" entry

  Scenario: App header has a Settings menu
    Then I can see the app header menu button labelled "Settings"

  Scenario: Settings menu contains Change Player's Name
    When I open the Settings menu
    Then the Settings menu contains "Change Player's Name"

  Scenario: Settings menu contains NPC Difficulty options
    When I open the Settings menu
    Then the Settings menu contains "Random"
    And the Settings menu contains "Defensive"
    And the Settings menu contains "Offensive"

  Scenario: Settings menu contains language options
    When I open the Settings menu
    Then I see the language option "English"
    And I see the language option "Deutsch"

  Scenario: Help menu contains About and Rules
    When I open the Help menu
    Then the Help menu contains a "About" entry
    And the Help menu contains a "Rules" entry
