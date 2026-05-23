Feature: NPC Expert Difficulty
  The Expert difficulty combines all defensive and offensive NPC intelligence,
  dynamically shifting posture based on score standing.
  When behind on score, the Expert NPC plays offensively — retaining high-value tiles,
  claiming discards aggressively, and projecting maximum score potential.
  When ahead on score, the Expert NPC plays defensively — avoiding dangerous discards,
  declining risky Pung claims, and hesitating on Kong claims near tenpai with a concealed hand.
  When scores are equal the Expert NPC defaults to offensive posture.

  # Discard posture — same hand as npc-danger-modelling / npc-honour-accumulation:
  # bamboo-4,5,6 + circles-5,6,7 + characters-2,3,4 (three complete melds)
  #   + Red Dragon (isolated, safe)
  #   + bamboo-1 (isolated, dangerous — opponent has 2 declared bamboo melds)
  # Offensive posture: dragon retention → discard bamboo-1.
  # Defensive posture: opponent danger filter → discard Red Dragon (avoid feeding opponent).

  Scenario: Expert NPC plays offensively when behind — discards dangerous tile, keeps dragon
    Given the NPC difficulty is "expert"
    And an NPC hand of "bamboo-4, bamboo-5, bamboo-6, circles-5, circles-6, circles-7, characters-2, characters-3, characters-4, Red Dragon, bamboo-1"
    And an opponent has declared: "bamboo-1, bamboo-2, bamboo-3 | bamboo-7, bamboo-8, bamboo-9"
    And the NPC is behind on score
    When the NPC picks a tile to discard
    Then the discarded tile is "bamboo-1"

  Scenario: Expert NPC plays defensively when ahead — avoids dangerous tile, discards dragon
    Given the NPC difficulty is "expert"
    And an NPC hand of "bamboo-4, bamboo-5, bamboo-6, circles-5, circles-6, circles-7, characters-2, characters-3, characters-4, Red Dragon, bamboo-1"
    And an opponent has declared: "bamboo-1, bamboo-2, bamboo-3 | bamboo-7, bamboo-8, bamboo-9"
    And the NPC is ahead on score
    When the NPC picks a tile to discard
    Then the discarded tile is "Red Dragon"

  # Pung claim posture:
  # Hand (13 tiles): bamboo-1,2,3 + circles-4,5,6 + characters-7,8,9 (3 complete sequences)
  #   + bamboo-8 (isolated) + characters-1 (isolated) + circles-2, circles-2
  # Shanten = 1 (not tenpai — 3 sets + pair + 2 isolated tiles).
  # After removing circles-2 × 2, remaining 11 tiles include 9 connected → threshold 4 met.
  # Offensive posture: 9 ≥ 4 connected → claims.
  # Defensive posture: never claims regardless of hand quality.

  Scenario: Expert NPC claims a Pung when behind on score
    Given the NPC difficulty is "expert"
    And an NPC hand of "bamboo-1, bamboo-2, bamboo-3, circles-4, circles-5, circles-6, characters-7, characters-8, characters-9, bamboo-8, characters-1, circles-2, circles-2"
    And the NPC has 0 declared melds
    And the NPC is considering claiming "circles-2"
    And the NPC is behind on score
    When the NPC evaluates whether to claim the Pung
    Then the NPC should claim the Pung

  Scenario: Expert NPC skips a Pung when ahead on score
    Given the NPC difficulty is "expert"
    And an NPC hand of "bamboo-1, bamboo-2, bamboo-3, circles-4, circles-5, circles-6, characters-7, characters-8, characters-9, bamboo-8, characters-1, circles-2, circles-2"
    And the NPC has 0 declared melds
    And the NPC is considering claiming "circles-2"
    And the NPC is ahead on score
    When the NPC evaluates whether to claim the Pung
    Then the NPC should not claim the Pung

  # Kong claim posture (mirrors the S124 defensive scenario):
  # Hand (13 tiles): bamboo-1,2,3 + circles-4,5,6 + characters-7,8,9 (3 sequences)
  #   + bamboo-5, bamboo-5, bamboo-5 (Pung, Kong candidate) + bamboo-6 (pair)
  # Shanten = 0 (tenpai — 4 complete sets + 1 pair candidate), 0 declared melds.
  # Offensive posture: always claims Kong.
  # Defensive posture: shanten ≤ 1 and fully concealed → skip (All-Concealed bonus at risk).

  Scenario: Expert NPC claims a Kong when behind on score (near-tenpai, concealed hand)
    Given the NPC difficulty is "expert"
    And an NPC hand of "bamboo-1, bamboo-2, bamboo-3, circles-4, circles-5, circles-6, characters-7, characters-8, characters-9, bamboo-5, bamboo-5, bamboo-5, bamboo-6"
    And the NPC has 0 declared melds
    And the NPC is behind on score
    When the NPC evaluates whether to claim the Kong
    Then the NPC should claim the Kong

  Scenario: Expert NPC hesitates on a Kong when ahead on score (near-tenpai, concealed hand)
    Given the NPC difficulty is "expert"
    And an NPC hand of "bamboo-1, bamboo-2, bamboo-3, circles-4, circles-5, circles-6, characters-7, characters-8, characters-9, bamboo-5, bamboo-5, bamboo-5, bamboo-6"
    And the NPC has 0 declared melds
    And the NPC is ahead on score
    When the NPC evaluates whether to claim the Kong
    Then the NPC should not claim the Kong