Feature: NPC Score-Projected Discard
  Offensive NPCs prefer the discard path that leads to the highest-scoring complete hand,
  not just the shanten-optimal path.
  When multiple discards yield the same minimum shanten number, the NPC picks the tile
  whose removal leaves the hand with the greatest scoring potential — evaluated as the sum
  of Pung value weights for paired/tripled tiles plus flush bonuses.
  Applies to offensive difficulty only; defensive and random NPCs are unaffected.

  # Hand: bamboo-4,5,6 (meld) + circles-5,6,7 (meld) + characters-2,3,4 (meld)
  #        + bamboo-1 (isolated terminal, 0 connections — too far from the bamboo-4,5,6 group)
  #        + Red Dragon (isolated honour, 0 connections)
  #
  # Shanten candidates: only bamboo-1 and Red Dragon (removing any meld tile breaks a complete
  # group and raises the shanten; |bamboo-1 − bamboo-4| = 3 > 2, so bamboo-4 removal is worse).
  # Both bamboo-1 and Red Dragon have 0 connections → connection-count tiebreaker is a coin-flip.
  # Score projection: Red Dragon concealed Pung = 8 pts vs bamboo-1 concealed Pung = 4 pts
  #                   → keep Red Dragon, discard bamboo-1.

  Scenario: Offensive NPC discards a terminal rather than a dragon when shanten is equal
    Given the NPC difficulty is "offensive"
    And an NPC hand of "bamboo-4, bamboo-5, bamboo-6, circles-5, circles-6, circles-7, characters-2, characters-3, characters-4, bamboo-1, Red Dragon"
    When the NPC picks a tile to discard
    Then the discarded tile is "bamboo-1"

  # Defensive NPC does not apply score projection.
  # With a bamboo-dominant opponent, bamboo-1 is "dangerous" so the defensive danger filter
  # removes it — leaving Red Dragon as the only candidate.
  # This confirms score projection is NOT the reason the defensive NPC avoids bamboo-1.

  Scenario: Defensive NPC does not apply score-projected discard
    Given the NPC difficulty is "defensive"
    And an NPC hand of "bamboo-4, bamboo-5, bamboo-6, circles-5, circles-6, circles-7, characters-2, characters-3, characters-4, bamboo-1, Red Dragon"
    And an opponent has declared: "bamboo-1, bamboo-2, bamboo-3 | bamboo-7, bamboo-8, bamboo-9"
    When the NPC picks a tile to discard
    Then the discarded tile is "Red Dragon"

  # Score projection is a tiebreaker only — shanten minimisation still wins.
  # Hand: bamboo-1,2,3 + circles-4,5,6 + characters-7,8,9 (3 complete melds)
  #        + bamboo-5,6 (partial sequence) + Red Dragon, Red Dragon (pair) + bamboo-9
  # Discarding bamboo-9 → shanten 0 (tenpai: bamboo-5,6 taatsu + Red Dragon pair as jantai).
  # Discarding Red Dragon  → shanten 1 (taatsu + 2 isolated).
  # Offensive NPC must discard bamboo-9 (minimum shanten wins), not Red Dragon.

  Scenario: Score projection does not override shanten optimisation
    Given the NPC difficulty is "offensive"
    And an NPC hand of "bamboo-1, bamboo-2, bamboo-3, circles-4, circles-5, circles-6, characters-7, characters-8, characters-9, bamboo-5, bamboo-6, Red Dragon, Red Dragon, bamboo-9"
    When the NPC picks a tile to discard
    Then the discarded tile is "bamboo-9"