Feature: Basic match scoring

  # Story 26: Calculate a basic score breakdown from declared sets

  Scenario: A bare win with no declared sets scores 8 base points
    When I calculate the score for a hand with no declared sets
    Then the breakdown has 1 line
    And the breakdown contains "Base: 8 pts"
    And the total is 8

  Scenario: A declared Pung of simples adds 2 points
    When I calculate the score for a hand with a declared Pung of "bamboo-5"
    Then the breakdown contains "Pung of Bamboo 5: 2 pts"
    And the total is 10

  Scenario: A declared Pung of a terminal adds 4 points
    When I calculate the score for a hand with a declared Pung of "circles-1"
    Then the breakdown contains "Pung of Circle 1: 4 pts"
    And the total is 12

  Scenario: A declared Pung of a wind adds 4 points
    When I calculate the score for a hand with a declared Pung of "East Wind"
    Then the breakdown contains "Pung of East Wind: 4 pts"
    And the total is 12

  Scenario: A declared Pung of a dragon adds 4 points
    When I calculate the score for a hand with a declared Pung of "Green Dragon"
    Then the breakdown contains "Pung of Green Dragon: 4 pts"
    And the total is 12

  Scenario: A melded Kong of simples adds 4 points
    When I calculate the score for a hand with a melded Kong of "bamboo-5"
    Then the breakdown contains "Kong of Bamboo 5: 4 pts"
    And the total is 12

  Scenario: A melded Kong of terminals adds 8 points
    When I calculate the score for a hand with a melded Kong of "circles-9"
    Then the breakdown contains "Kong of Circle 9: 8 pts"
    And the total is 16

  Scenario: A concealed Kong of simples adds 8 points
    When I calculate the score for a hand with a concealed Kong of "bamboo-5"
    Then the breakdown contains "Concealed Kong of Bamboo 5: 8 pts"
    And the total is 16

  Scenario: A concealed Kong of terminals adds 16 points
    When I calculate the score for a hand with a concealed Kong of "circles-9"
    Then the breakdown contains "Concealed Kong of Circle 9: 16 pts"
    And the total is 24

  Scenario: A declared Chow adds no bonus points
    When I calculate the score for a hand with a declared Chow of "bamboo-3-4-5"
    Then the breakdown has 1 line
    And the total is 8

  Scenario: Multiple declared sets accumulate their points
    When I calculate the score for a hand with a declared Pung of "bamboo-5" and a declared Pung of "East Wind"
    Then the breakdown has 3 lines
    And the breakdown contains "Pung of Bamboo 5: 2 pts"
    And the breakdown contains "Pung of East Wind: 4 pts"
    And the total is 14

  # Story 83: Concealed Pungs remaining in the winner's hand are included in the score

  Scenario: A concealed Pung of simples in the winner's hand adds 4 points (double vs melded)
    When I calculate the score for a hand with a concealed Pung of "bamboo-5" in hand
    Then the breakdown contains "Concealed Pung of Bamboo 5: 4 pts"
    And the total is 12

  Scenario: A concealed Pung of a terminal in the winner's hand adds 8 points (double vs melded)
    When I calculate the score for a hand with a concealed Pung of "circles-1" in hand
    Then the breakdown contains "Concealed Pung of Circle 1: 8 pts"
    And the total is 16

  Scenario: Declared sets and a concealed Pung in hand both contribute to the total
    When I calculate the score for a hand with a declared Pung of "bamboo-6" and a concealed Pung of "bamboo-5" in hand
    Then the breakdown contains "Pung of Bamboo 6: 2 pts"
    And the breakdown contains "Concealed Pung of Bamboo 5: 4 pts"
    And the total is 14