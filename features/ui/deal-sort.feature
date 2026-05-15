Feature: Tiles sort into position as they arrive during the deal animation

  # Story 77: Each tile slots immediately into its sorted position in the hand

  Scenario: Tiles visible mid-deal are already in sorted order
    Given the game page loads with a slow deal animation
    When the dealing advances to step 20
    Then the visible tiles in the human hand are in sorted order