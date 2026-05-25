Feature: Wind Rounds

  A session consists of four rounds (East, South, West, North).
  In each round every player serves as dealer exactly once (4 games per round).
  The initial dealer is chosen at random when the session starts.
  After each game the deal passes to the next player;
  once all four players have dealt the round advances.

  Background:
    Given I open the game

  # ── Round indicator ──────────────────────────────────────────────────────────

  Scenario: The session begins in the East Round
    Then the round indicator shows "East Round"

  # ── Dealer indicator ─────────────────────────────────────────────────────────

  Scenario: Exactly one player shows a dealer indicator at the start
    Then exactly one player area shows a dealer indicator

  Scenario: The human player shows a dealer indicator when they are the initial dealer
    Given the initial dealer is the human player via the test hook
    Then the East player area shows a dealer indicator
    And the South player area does not show a dealer indicator
    And the West player area does not show a dealer indicator
    And the North player area does not show a dealer indicator

  # ── "Next Game" button ───────────────────────────────────────────────────────

  Scenario: A "Next Game" button appears on the win banner after an NPC wins
    Given NPC South has won via the test hook
    Then the win banner shows a "Next Game" button

  Scenario: A "Next Game" button appears on the win banner after the human wins
    Given the human player has been given a winning hand via the test hook
    When I click the Mahjong button
    Then the win banner shows a "Next Game" button

  # ── Dealer rotation ───────────────────────────────────────────────────────────

  Scenario: After a game ends the deal passes to the next player
    Given the initial dealer is the human player via the test hook
    And NPC South has won via the test hook
    When I click the "Next Game" button
    Then the South player area shows a dealer indicator
    And the East player area does not show a dealer indicator
    And the round indicator shows "East Round"

  # ── Round advancement ────────────────────────────────────────────────────────

  Scenario: After all four players have dealt in the East Round the round advances to South
    Given the East Round last deal is set up via the test hook
    And NPC South has won via the test hook
    When I click the "Next Game" button
    Then the round indicator shows "South Round"

  Scenario: The round does not advance after only 3 of 4 players have dealt
    Given the initial dealer is the North player via the test hook
    And NPC South has won via the test hook
    When I click the "Next Game" button
    Then the round indicator shows "East Round"