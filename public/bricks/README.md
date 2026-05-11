# Brick Image Assets

All tile images are `.gif` files served from this directory at `/bricks/<filename>`.
At runtime, image filenames are constructed from three parts: **tile name** + **orientation letter**.

---

## Filename Pattern

```
<tile-name><orientation>.gif
```

Example: `bamboo3n.gif` → Bamboo 3 tile, north orientation.

---

## Orientation Suffix

| Suffix | Orientation | Usage |
|--------|-------------|-------|
| `n`    | North       | Player sitting at the south side (human player); tiles face north — upright, not rotated |
| `e`    | East        | Player sitting at the west side; tiles rotated 90° clockwise |
| `s`    | South       | Player sitting at the north side; tiles face south — upside down |
| `w`    | West        | Player sitting at the east side; tiles rotated 90° counter-clockwise |

---

## Tile Names

### Suit Tiles (numbered 1–9, three suits)

| Prefix    | Mahjong Suit   | Count (×4 orientations) |
|-----------|----------------|-------------------------|
| `bamboo`  | Bamboo (Bam)   | 9 × 4 = 36              |
| `lotus`   | Circles (Dots) | 9 × 4 = 36              |
| `letter`  | Characters (Man/Wan) | 9 × 4 = 36        |

### Honour Tiles — Winds

Wind tiles follow the pattern `wind<wind-letter><orientation>.gif`.

| Tile name | Wind  |
|-----------|-------|
| `winde`   | East  |
| `windn`   | North |
| `winds`   | South |
| `windw`   | West  |

Example: `windnn.gif` → North Wind tile, north orientation.

### Honour Tiles — Dragons

| Tile name | Dragon       |
|-----------|--------------|
| `dragong` | Green Dragon |
| `dragonr` | Red Dragon   |
| `dragonw` | White Dragon |

Example: `dragonrn.gif` → Red Dragon tile, north orientation.

### Bonus Tiles — Flowers (optional, Epic 10)

| Tile name        | Flower           |
|------------------|------------------|
| `flower_bamboo`  | Bamboo           |
| `flower_chrys`   | Chrysanthemum    |
| `flower_orchid`  | Orchid           |
| `flower_plumb`   | Plum Blossom     |

### Bonus Tiles — Seasons (optional, Epic 10)

| Tile name       | Season |
|-----------------|--------|
| `season_spring` | Spring |
| `season_summer` | Summer |
| `season_autumn` | Autumn |
| `season_winter` | Winter |

### Back of Tile

| Tile name   | Usage |
|-------------|-------|
| `brickback` | Reverse side of a tile — used for hidden tiles (NPC hands, wall) |

---

## Summary: Total File Count

| Group              | Files |
|--------------------|-------|
| Bamboo suit        | 36    |
| Lotus (Circles)    | 36    |
| Letter (Characters)| 36    |
| Winds              | 16    |
| Dragons            | 12    |
| Flowers (bonus)    | 16    |
| Seasons (bonus)    | 16    |
| Brick back         | 4     |
| **Total**          | **172** |