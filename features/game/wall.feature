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