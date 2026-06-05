Feature: Mobile Action Button Touch Targets
  As a player on a phone
  I want all action buttons to have touch targets large enough to tap accurately
  So that I can draw, discard, and claim without mis-tapping

  # Story 136: Action buttons must be ≥ 44 px tall on a phone-sized screen.
  # Claim buttons (Pung, Kong, Mahjong) require specific game states and are
  # verified structurally — they share the same .btn-action class so the same
  # CSS rule applies.

  Background:
    Given I am on a phone-sized screen
    And I open the game

  Scenario: The Discard button is tall enough to tap on a phone
    When I click on tile 1 in the human player's area
    Then the Discard button has a height of at least 44 pixels

  Scenario: The Draw button is tall enough to tap on a phone
    When I click on tile 1 in the human player's area
    And I click the Discard button
    And I skip any pending claims
    Then the Draw button has a height of at least 44 pixels

  Scenario: Action buttons do not cause horizontal overflow
    When I click on tile 1 in the human player's area
    Then the page has no horizontal scroll

  Scenario: Action buttons have adequate spacing between them
    When I click on tile 1 in the human player's area
    Then the action bar gap is at least 6 pixels