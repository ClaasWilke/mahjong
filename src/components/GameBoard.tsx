import { useState } from 'react'
import { startMatch } from '../game/match'
import type { Tile } from '../game/tile'
import { tileImageSrc, backImageSrc } from '../game/tileImage'
import type { Orientation } from '../game/tileImage'

interface TileImgProps {
  tile?: Tile
  faceUp: boolean
  orientation: Orientation
}

function TileImg({ tile, faceUp, orientation }: TileImgProps) {
  const src = faceUp && tile ? tileImageSrc(tile, orientation) : backImageSrc(orientation)
  return <img data-testid="tile" data-face-up={faceUp ? 'true' : 'false'} src={src} alt="" />
}

export function GameBoard() {
  const [match] = useState(startMatch)
  const [eastHand, southHand, westHand, northHand] = match.hands

  return (
    <div data-testid="game-board" className="game-board">
      {/* Top: West NPC (across from dealer) */}
      <div data-testid="player-npc" className="player-npc player-top">
        {westHand.map((tile, i) => (
          <TileImg key={i} tile={tile} faceUp={false} orientation="s" />
        ))}
      </div>

      <div className="middle-row">
        {/* Left: South NPC */}
        <div data-testid="player-npc" className="player-npc player-side">
          {southHand.map((tile, i) => (
            <TileImg key={i} tile={tile} faceUp={false} orientation="e" />
          ))}
        </div>

        {/* Centre: wall */}
        <div data-testid="wall" className="wall">
          {match.remainingWall.map((_, i) => (
            <img key={i} data-testid="tile" data-face-up="false" src={backImageSrc('n')} alt="" />
          ))}
        </div>

        {/* Right: North NPC */}
        <div data-testid="player-npc" className="player-npc player-side">
          {northHand.map((tile, i) => (
            <TileImg key={i} tile={tile} faceUp={false} orientation="w" />
          ))}
        </div>
      </div>

      {/* Bottom: human player (East, dealer) */}
      <div data-testid="player-human" className="player-human">
        {eastHand.map((tile, i) => (
          <TileImg key={i} tile={tile} faceUp={true} orientation="n" />
        ))}
      </div>
    </div>
  )
}
