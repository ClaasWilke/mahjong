Feature: App menu bar navigation

  # Story 113: Once any header menu is open, hovering over another menu button
  # automatically switches to that menu — matching native application menu bar behaviour.

  Background:
    Given I open the game

  Scenario: Hovering over a second menu button while one is open opens the second menu
    When I open the Help menu
    And I hover over the "Match" menu button
    Then the "Match" menu dropdown is visible

  Scenario: Hovering over a second menu button while one is open closes the first menu
    When I open the Help menu
    And I hover over the "Match" menu button
    Then the "Help" menu dropdown is not visible

  Scenario: Hovering over a menu button when no menu is open does not open it
    When I hover over the "Settings" menu button
    Then the "Settings" menu dropdown is not visible

  Scenario: The switched-to menu can itself be closed by clicking its button
    When I open the Help menu
    And I hover over the "Settings" menu button
    And I click the "Settings" menu button
    Then the "Settings" menu dropdown is not visible