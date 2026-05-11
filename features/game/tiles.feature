Feature: Tile Set
  In order to play Mahjong
  The game must have a standard set of 136 tiles

  # Story 1: Create the standard 136-tile set

  Scenario: Standard tile set contains 136 tiles
    Given a new tile set is created
    Then it contains exactly 136 tiles

  Scenario Outline: Tile set contains all suit tiles
    Given a new tile set is created
    Then it contains 4 copies of each <suit> tile from 1 to 9

    Examples:
      | suit       |
      | bamboo     |
      | circles    |
      | characters |

  Scenario: Tile set contains all wind tiles
    Given a new tile set is created
    Then it contains 4 copies of each wind tile

  Scenario: Tile set contains all dragon tiles
    Given a new tile set is created
    Then it contains 4 copies of each dragon tile