Feature: Dealing
  In order to start a Mahjong match
  Each player must receive the correct number of tiles from the wall

  # Story 4: Deal 13 tiles to each player at match start (dealer receives 14)

  Scenario: Non-dealer players each receive 13 tiles
    Given a match is started
    Then players South, West, and North each have 13 tiles in hand

  Scenario: Dealer receives 14 tiles
    Given a match is started
    Then the dealer East has 14 tiles in hand

  Scenario: All dealt tiles are distinct
    Given a match is started
    Then the 4 hands together contain 53 tiles
    And no tile appears in more than one hand

  Scenario: Wall has 83 tiles remaining after dealing
    Given a match is started
    Then 83 tiles remain in the wall