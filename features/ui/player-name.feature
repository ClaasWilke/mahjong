Feature: Human player name

  # Story 81: Human player can enter their name, stored in the browser

  Background:
    Given I open the game

  Scenario: Default name is "You" when no name has been saved
    Then the human player label shows the name "You"

  Scenario: Clicking the name in the player label reveals an editable input
    When I click on the human player name
    Then a name input field is visible in the human player label

  Scenario: Human player can save a custom name via the player label
    When I set the human player name to "Alice"
    Then the human player label shows the name "Alice"

  Scenario: Custom name persists after page reload
    Given I set the human player name to "Alice"
    When I reload the page
    Then the human player label shows the name "Alice"

  Scenario: Clearing the name reverts to "You"
    Given I set the human player name to "Alice"
    When I set the human player name to ""
    Then the human player label shows the name "You"

  Scenario: App header contains a "Match" dropdown button
    Then I can see the app header menu button labelled "Match"

  Scenario: "Match" dropdown contains a "Change Player's name" item
    When I open the app header "Match" dropdown
    Then I see the menu item "Change Player's name"

  Scenario: "Change Player's name" menu item activates the name input
    When I open the app header "Match" dropdown
    And I click the menu item "Change Player's name"
    Then a name input field is visible in the human player label

  Scenario: Human player can save a name via the menu
    When I open the app header "Match" dropdown
    And I click the menu item "Change Player's name"
    And I type "Bob" into the name input and confirm
    Then the human player label shows the name "Bob"