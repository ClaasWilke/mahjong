Feature: Wall
  In order to play Mahjong
  The tiles must be shuffled and arranged as the rectangular wall

  # Story 2: Shuffle tiles and arrange them as the rectangular wall

  Scenario: Wall contains all 136 tiles
    Given a standard tile set is shuffled into a wall
    Then the wall contains exactly 136 tiles

  Scenario: Wall preserves the complete tile set
    Given a standard tile set is shuffled into a wall
    Then the wall contains the same tiles as the standard tile set

  Scenario: Wall is arranged in four sides
    Given a standard tile set is shuffled into a wall
    Then the wall has 4 sides
    And each side has 17 stacks
    And each stack contains 2 tiles

  # Story 3: Roll dice to determine the starting position for dealing

  Scenario: Dice roll produces a value in the valid range
    When two dice are rolled
    Then the total is at least 2 and at most 12

  Scenario Outline: Dice total determines the wall break position
    When the dice total is <total>
    Then dealing starts at the <side> side, stack <stack>

    Examples:
      | total | side  | stack |
      |     2 | South |    15 |
      |     7 | West  |    10 |
      |    12 | North |     5 |

  Scenario: Dealing position always points to an existing tile in the wall
    Given a standard tile set is shuffled into a wall
    When two dice are rolled
    Then the dealing position points to a tile in the wall