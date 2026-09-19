import { useState, useEffect, useRef } from 'react'
import { makeT, localiseScoreLabel } from '../i18n'
import type { Lang } from '../i18n'
import {
  startMatch,
  drawTile,
  discardTile,
  npcTurn,
  remainingWallTiles,
  canDeclareWin,
  declareMahjong,
  canClaimKong,
  claimKong,
  canDeclareConcealedKong,
  declareConcealedKong,
  canDeclarePromotedKong,
  declarePromotedKong,
  canClaimPung,
  claimPung,
  canClaimChow,
  claimChow,
  findChowSequences,
  canClaimMahjong,
  claimMahjong,
  skipClaim,
  npcCanClaimMahjong,
  npcClaimMahjong,
  npcCanClaimPung,
  npcClaimPung,
  npcCanClaimKong,
  npcClaimKong,
  npcCanClaimChow,
  npcClaimChow,
  setDifficulty,
  setSessionScores as updateMatchSessionScores,
} from '../game/match'
import type { NpcDifficulty } from '../game/npc'
import type { WallState, WallStateStack, Match, LastAction, DeclaredSet } from '../game/match'
import type { Tile, BonusTile } from '../game/tile'
import { tileImageSrc, backImageSrc, brickSrc } from '../game/tileImage'
import type { Orientation } from '../game/tileImage'
import { calculateScore, calculatePayments } from '../game/scoring'
import type { ScoreContext } from '../game/scoring'
import { sortHand } from '../game/hand'
import { decomposeWinningHand } from '../game/winning-hand'
import { saveMatchState, loadMatchState, type SavedMatchState } from '../game/persistence'

// ── Tile image ────────────────────────────────────────────────────────────────

interface TileImgProps {
  tile: Tile | BonusTile
  faceUp: boolean
  orientation: Orientation
}

function TileImg({ tile, faceUp, orientation }: TileImgProps) {
  const src = faceUp ? tileImageSrc(tile, orientation) : backImageSrc(orientation)
  return <img data-testid="tile" data-face-up={faceUp ? 'true' : 'false'} src={src} alt="" />
}

// ── Deal animation helpers ────────────────────────────────────────────────────

const DEAL_TOTAL = 53
const PLACEHOLDER_TILE: Tile = { type: 'suit', suit: 'bamboo', value: 1 }

function tilesDealtByStep(playerIdx: number, n: number, dealer: number): number {
  let count = 0
  for (let round = 0; round < 3; round++) {
    count += Math.min(4, Math.max(0, n - (round * 16 + playerIdx * 4)))
  }
  count += Math.min(1, Math.max(0, n - (48 + playerIdx)))
  if (playerIdx === dealer) count += Math.min(1, Math.max(0, n - 52))
  return count
}

function buildDisplayWall(wall: WallState, n: number, startIndex: number): WallState {
  if (n >= DEAL_TOTAL) return wall
  const total = wall[0].length * 8
  const tps = wall[0].length * 2
  const undealt = new Set<number>()
  for (let k = n; k < DEAL_TOTAL; k++) undealt.add((startIndex + k) % total)
  return wall.map((side, si) =>
    side.map((stack, ki) => {
      const topPos = si * tps + ki * 2
      return {
        top: stack.top === null && undealt.has(topPos) ? PLACEHOLDER_TILE : stack.top,
        bottom: stack.bottom === null && undealt.has(topPos + 1) ? PLACEHOLDER_TILE : stack.bottom,
      }
    })
  ) as WallState
}

// ── Wall strip (one side of the rectangular wall) ─────────────────────────────

interface WallStripProps {
  side: WallStateStack[]
  orientation: Orientation
  direction: 'row' | 'column'
  position: 'top' | 'bottom' | 'left' | 'right'
}

function WallStrip({ side, orientation, direction, position }: WallStripProps) {
  return (
    <div
      data-testid="wall-side"
      className={`wall-side wall-side--${direction} wall-side--${position}`}
    >
      {side.map((stack, i) => (
        <div key={i} data-testid="wall-stack" className="wall-stack">
          {/* top slot */}
          {stack.top !== null ? (
            <img data-testid="tile" data-face-up="false" src={backImageSrc(orientation)} alt="" />
          ) : (
            <img
              src={backImageSrc(orientation)}
              alt=""
              aria-hidden="true"
              className="wall-slot-empty"
            />
          )}
          {/* bottom slot */}
          {stack.bottom !== null ? (
            <img data-testid="tile" data-face-up="false" src={backImageSrc(orientation)} alt="" />
          ) : (
            <img
              src={backImageSrc(orientation)}
              alt=""
              aria-hidden="true"
              className="wall-slot-empty"
            />
          )}
        </div>
      ))}
    </div>
  )
}

// ── Discard piles (inside wall centre) ───────────────────────────────────────

interface DiscardCenterProps {
  discardPiles: [Tile[], Tile[], Tile[], Tile[]]
  tileCount: number
  lastDiscardPlayerIndex: number | null
  lang: Lang
  stacksPerSide: number
}

function discardedTileProps(
  playerIndex: number,
  tileIndex: number,
  pileLength: number,
  lastDiscardPlayerIndex: number | null
) {
  const isLast = lastDiscardPlayerIndex === playerIndex && tileIndex === pileLength - 1
  return {
    'data-last-discarded': isLast ? 'true' : 'false',
    className: isLast ? 'discarded-tile--last' : undefined,
  }
}

// ── Mobile NPC strip (name, tile count, declared sets) ───────────────────────

interface MobileNpcStripProps {
  name: string
  windLabel: string
  concealedTiles: Tile[]
  declaredSets: DeclaredSet[]
  revealedBonusTiles: BonusTile[]
  bonusTilesEnabled: boolean
  isActive: boolean
  isDealer: boolean
  isWinner: boolean
  score: number
  player: string
}

function MobileNpcStrip({
  name,
  windLabel,
  concealedTiles,
  declaredSets,
  revealedBonusTiles,
  bonusTilesEnabled,
  isActive,
  isDealer,
  isWinner,
  score,
  player,
}: MobileNpcStripProps) {
  return (
    <div
      data-testid="mobile-npc-strip"
      data-player={player}
      className={`mobile-npc-strip${isActive ? ' mobile-npc-strip--active' : ''}`}
    >
      <div className="mobile-npc-strip__info">
        <div className="mobile-npc-strip__name-row">
          <span data-testid="mobile-npc-name" className="mobile-npc-strip__name">
            {name}
          </span>
          {isDealer && (
            <span data-testid="mobile-npc-dealer" className="mobile-npc-strip__dealer">
              ·
            </span>
          )}
        </div>
        <span className="mobile-npc-strip__meta">
          {windLabel}
          {' · '}
          <span data-testid="mobile-npc-score" className="mobile-npc-strip__score">
            {score}
          </span>
        </span>
      </div>
      <div className="mobile-npc-strip__tiles">
        <div data-testid="mobile-npc-hand" className="mobile-npc-strip__hand">
          {concealedTiles.map((tile, i) => (
            <TileImg key={i} tile={tile} faceUp={isWinner} orientation="n" />
          ))}
        </div>
        {bonusTilesEnabled && revealedBonusTiles.length > 0 && (
          <div className="mobile-npc-strip__bonus">
            {revealedBonusTiles.map((bt, i) => (
              <span key={i} data-testid="mobile-npc-bonus-tile">
                <TileImg tile={bt} faceUp={true} orientation="n" />
              </span>
            ))}
          </div>
        )}
        <div data-testid="mobile-npc-sets" className="mobile-npc-strip__sets">
          {declaredSets.map((set, i) => (
            <div key={i} className="npc-declared-set">
              {set.tiles.map((tile, j) => (
                <TileImg
                  key={j}
                  tile={tile}
                  faceUp={!set.concealed || j === 0 || j === set.tiles.length - 1}
                  orientation="n"
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ── Mobile discard summary (last tile + count per player) ────────────────────

interface MobileDiscardSummaryProps {
  discardPiles: [Tile[], Tile[], Tile[], Tile[]]
  playerNames: { east: string; south: string; west: string; north: string }
  tileCount: number
  lang: Lang
  onOpen: () => void
}

function MobileDiscardSummary({
  discardPiles,
  playerNames,
  tileCount,
  lang,
  onOpen,
}: MobileDiscardSummaryProps) {
  const t = makeT(lang)
  const [eastPile, southPile, westPile, northPile] = discardPiles

  const DiscardSlot = ({ pile, name }: { pile: Tile[]; name: string }) => (
    <div className="mobile-discard-slot">
      <span className="mobile-discard-slot__name">{name}</span>
      {pile.length > 0 ? (
        <>
          <TileImg tile={pile[pile.length - 1]} faceUp={true} orientation="n" />
          {pile.length > 1 && <span className="mobile-discard-count">+{pile.length - 1}</span>}
        </>
      ) : (
        <div className="mobile-discard-empty" />
      )}
    </div>
  )

  return (
    <div data-testid="mobile-discard-summary" className="mobile-discard-summary" onClick={onOpen}>
      <div className="mobile-discard-row">
        <DiscardSlot pile={westPile} name={playerNames.west} />
      </div>
      <div className="mobile-discard-row mobile-discard-row--middle">
        <DiscardSlot pile={southPile} name={playerNames.south} />
        <span
          data-testid="tile-count"
          className="tile-count"
          title={t('wallTilesRemaining', { count: tileCount })}
        >
          {tileCount}
        </span>
        <DiscardSlot pile={northPile} name={playerNames.north} />
      </div>
      <div className="mobile-discard-row">
        <DiscardSlot pile={eastPile} name={playerNames.east} />
      </div>
    </div>
  )
}

// ── Discard history overlay (all tiles, all players, upright orientation) ─────

interface DiscardHistoryOverlayProps {
  discardPiles: [Tile[], Tile[], Tile[], Tile[]]
  playerLabels: { east: string; south: string; west: string; north: string }
  lang: Lang
  onClose: () => void
}

function DiscardHistoryOverlay({
  discardPiles,
  playerLabels,
  lang,
  onClose,
}: DiscardHistoryOverlayProps) {
  const t = makeT(lang)
  const [eastPile, southPile, westPile, northPile] = discardPiles

  const Section = ({ label, pile, player }: { label: string; pile: Tile[]; player: string }) => (
    <div
      data-testid="discard-history-section"
      data-player={player}
      className="discard-history-section"
    >
      <div className="discard-history-section__header">{label}</div>
      <div className="discard-history-section__tiles">
        {pile.map((tile, i) => (
          <TileImg key={i} tile={tile} faceUp={true} orientation="n" />
        ))}
        {pile.length === 0 && <span className="discard-history-section__empty">—</span>}
      </div>
    </div>
  )

  return (
    <div data-testid="discard-history-overlay" className="discard-history-overlay">
      <div className="rules-page__header">
        <span className="rules-page__title">{t('discardHistoryTitle')}</span>
        <button
          data-testid="discard-history-close"
          className="score-dialog__close"
          onClick={onClose}
        >
          ×
        </button>
      </div>
      <div className="discard-history-overlay__body">
        <Section label={playerLabels.south} pile={southPile} player="south" />
        <Section label={playerLabels.west} pile={westPile} player="west" />
        <Section label={playerLabels.north} pile={northPile} player="north" />
        <Section label={playerLabels.east} pile={eastPile} player="east" />
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────

function DiscardCenter({
  discardPiles,
  tileCount,
  lastDiscardPlayerIndex,
  lang,
  stacksPerSide,
}: DiscardCenterProps) {
  const t = makeT(lang)
  const [eastPile, southPile, westPile, northPile] = discardPiles
  const centerSize = stacksPerSide * 25
  return (
    <div className="discard-center" style={{ width: centerSize, height: centerSize }}>
      <div data-testid="discard-pile" data-player="west" className="discard-pile discard-pile--row">
        {westPile.map((tile, i) => (
          <span key={i} {...discardedTileProps(2, i, westPile.length, lastDiscardPlayerIndex)}>
            <TileImg tile={tile} faceUp={true} orientation="s" />
          </span>
        ))}
      </div>
      <div className="discard-middle-row">
        <div
          data-testid="discard-pile"
          data-player="south"
          className="discard-pile discard-pile--col"
        >
          {southPile.map((tile, i) => (
            <span key={i} {...discardedTileProps(1, i, southPile.length, lastDiscardPlayerIndex)}>
              <TileImg tile={tile} faceUp={true} orientation="e" />
            </span>
          ))}
        </div>
        <div className="discard-gap">
          <span
            data-testid="tile-count"
            className="tile-count"
            title={t('wallTilesRemaining', { count: tileCount })}
          >
            {tileCount}
          </span>
        </div>
        <div
          data-testid="discard-pile"
          data-player="north"
          className="discard-pile discard-pile--col"
        >
          {northPile.map((tile, i) => (
            <span key={i} {...discardedTileProps(3, i, northPile.length, lastDiscardPlayerIndex)}>
              <TileImg tile={tile} faceUp={true} orientation="w" />
            </span>
          ))}
        </div>
      </div>
      <div data-testid="discard-pile" data-player="east" className="discard-pile discard-pile--row">
        {eastPile.map((tile, i) => (
          <span key={i} {...discardedTileProps(0, i, eastPile.length, lastDiscardPlayerIndex)}>
            <TileImg tile={tile} faceUp={true} orientation="n" />
          </span>
        ))}
      </div>
    </div>
  )
}

// ── Wall rectangle ────────────────────────────────────────────────────────────

interface WallDisplayProps {
  wall: WallState
  discardPiles: [Tile[], Tile[], Tile[], Tile[]]
  tileCount: number
  lastDiscardPlayerIndex: number | null
  lang: Lang
}

function WallDisplay({
  wall,
  discardPiles,
  tileCount,
  lastDiscardPlayerIndex,
  lang,
}: WallDisplayProps) {
  const [eastSide, southSide, westSide, northSide] = wall
  const stacksPerSide = wall[0].length
  return (
    <div data-testid="wall" className="wall-rectangle">
      {/* top strip — West wall faces South (upside-down orientation) */}
      <WallStrip side={westSide} orientation="s" direction="row" position="top" />

      <div className="wall-inner">
        {/* left strip — South wall faces East */}
        <WallStrip
          side={[...southSide].reverse()}
          orientation="e"
          direction="column"
          position="left"
        />

        <DiscardCenter
          discardPiles={discardPiles}
          tileCount={tileCount}
          lastDiscardPlayerIndex={lastDiscardPlayerIndex}
          lang={lang}
          stacksPerSide={stacksPerSide}
        />

        {/* right strip — North wall faces West */}
        <WallStrip side={northSide} orientation="w" direction="column" position="right" />
      </div>

      {/* bottom strip — East wall faces North (upright) */}
      <WallStrip side={[...eastSide].reverse()} orientation="n" direction="row" position="bottom" />
    </div>
  )
}

// ── Action summary helpers ────────────────────────────────────────────────────

function bonusTileName(bt: BonusTile, t: ReturnType<typeof makeT>): string {
  if (bt.type === 'flower') {
    const key = `bonusTile${bt.flower.charAt(0).toUpperCase()}${bt.flower.slice(1)}` as Parameters<
      ReturnType<typeof makeT>
    >[0]
    return t(key)
  }
  const key = `bonusTile${bt.season.charAt(0).toUpperCase()}${bt.season.slice(1)}` as Parameters<
    ReturnType<typeof makeT>
  >[0]
  return t(key)
}

function tileName(tile: Tile): string {
  if (tile.type === 'suit') {
    const suit = { bamboo: 'Bamboo', circles: 'Circle', characters: 'Character' }[tile.suit]
    return `${suit} ${tile.value}`
  }
  if (tile.type === 'wind') return `${tile.wind.charAt(0).toUpperCase()}${tile.wind.slice(1)} Wind`
  return `${tile.dragon.charAt(0).toUpperCase()}${tile.dragon.slice(1)} Dragon`
}

const WIND_NAMES = ['East', 'South', 'West', 'North']

const WIND_KEYS = ['windEast', 'windSouth', 'windWest', 'windNorth'] as const
const ROUND_KEYS = ['roundEast', 'roundSouth', 'roundWest', 'roundNorth'] as const
const DEAL_KEYS = ['deal1st', 'deal2nd', 'deal3rd', 'deal4th'] as const

function seatWind(playerIndex: number, dealerIndex: number, t: ReturnType<typeof makeT>): string {
  return t(WIND_KEYS[(playerIndex - dealerIndex + 4) % 4])
}

const NPC_NAME_POOL = [
  'Aria',
  'Ben',
  'Cleo',
  'Diego',
  'Elara',
  'Felix',
  'Gina',
  'Hugo',
  'Isla',
  'Jiro',
  'Kira',
  'Leo',
  'Mia',
  'Nate',
  'Ora',
  'Petra',
  'Quinn',
  'Rafi',
  'Sara',
  'Theo',
  'Uma',
  'Vic',
  'Wren',
  'Xena',
  'Yuki',
  'Zara',
]

function pickNpcNames(): [string, string, string] {
  const shuffled = [...NPC_NAME_POOL].sort(() => Math.random() - 0.5)
  return [shuffled[0], shuffled[1], shuffled[2]]
}

function loadStoredNpcNames(): [string, string, string] | null {
  const raw = localStorage.getItem('npcNames')
  if (!raw) return null
  try {
    const parsed = JSON.parse(raw)
    if (
      Array.isArray(parsed) &&
      parsed.length === 3 &&
      parsed.every((n) => typeof n === 'string')
    ) {
      return parsed as [string, string, string]
    }
  } catch {
    return null
  }
  return null
}

function chowSequenceLabel(sequence: Tile[]): string {
  return sequence.map((t) => (t.type === 'suit' ? String(t.value) : tileName(t))).join('·')
}

function formatAction(
  action: LastAction,
  playerNames: string[],
  t: ReturnType<typeof makeT>
): string {
  const name = playerNames[action.playerIndex]
  switch (action.kind) {
    case 'draw':
      return t('actionDrew', { name })
    case 'discard':
      return t('actionDiscarded', { name, tile: tileName(action.tile) })
    case 'pung':
      return t('actionPung', { name })
    case 'chow':
      return t('actionChow', { name })
    case 'kong':
      return t('actionKong', { name })
    case 'mahjong':
      return t('actionMahjong', { name })
    case 'bonus-draw':
      return t('actionBonusTileDraw', { name, tile: bonusTileName(action.bonusTiles[0], t) })
  }
}

// ── Game board ────────────────────────────────────────────────────────────────

const NPC_TURN_DELAY_MS = 300

function findInsertedIndex(oldHand: Tile[], newHand: Tile[]): number {
  for (let i = 0; i < newHand.length; i++) {
    if (i >= oldHand.length || JSON.stringify(newHand[i]) !== JSON.stringify(oldHand[i])) return i
  }
  return newHand.length - 1
}

// ── Score dialog ──────────────────────────────────────────────────────────────

const PHYSICAL_WINDS = ['East', 'South', 'West', 'North']

function SessionOverBanner({
  sessionScores,
  playerNames,
  lang,
  onNewSession,
}: {
  sessionScores: [number, number, number, number]
  playerNames: string[]
  lang: Lang
  onNewSession: () => void
}) {
  const t = makeT(lang)
  const maxScore = Math.max(...sessionScores)
  const winners = playerNames.filter((_, i) => sessionScores[i] === maxScore)
  return (
    <div data-testid="session-over-banner" className="session-over-banner">
      <h2 className="session-over-banner__title">{t('sessionOver')}</h2>
      <p data-testid="session-winner" className="session-over-banner__winner">
        {t('sessionWins', { name: winners.join(' & ') })}
      </p>
      <table className="session-over-scores">
        <tbody>
          {playerNames.map((name, i) => (
            <tr key={i}>
              <td>{name}</td>
              <td data-wind={PHYSICAL_WINDS[i]} data-testid="session-final-score">
                {sessionScores[i]} {t('pts')}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <button data-testid="btn-new-session" className="btn-new-session" onClick={onNewSession}>
        {t('btnNewSession')}
      </button>
    </div>
  )
}

function DetailedScoreDialog({
  gameHistory,
  dealerHistory,
  sessionScores,
  playerNames,
  lang,
  onClose,
}: {
  gameHistory: [number, number, number, number][]
  dealerHistory: number[]
  sessionScores: [number, number, number, number]
  playerNames: string[]
  lang: Lang
  onClose: () => void
}) {
  const t = makeT(lang)
  const fmt = (n: number) => (n > 0 ? `+${n}` : String(n))
  return (
    <div className="score-dialog-overlay">
      <div
        data-testid="detailed-score-dialog"
        className="score-dialog detailed-score-dialog"
        role="dialog"
        aria-modal="true"
      >
        <div className="score-dialog__header">
          <span className="score-dialog__title">{t('detailedScoreTitle')}</span>
          <button
            data-testid="btn-close-detailed-score"
            className="score-dialog__close"
            onClick={onClose}
            aria-label="Close"
          >
            ×
          </button>
        </div>
        <table className="detailed-score-table" data-testid="detailed-score-table">
          <thead>
            <tr>
              <th>{t('detailedScoreGame')}</th>
              {playerNames.map((name, i) => (
                <th key={i} data-wind={PHYSICAL_WINDS[i]}>
                  {name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {gameHistory.map((deltas, idx) => (
              <tr key={idx} data-testid="game-row" data-game-index={idx}>
                <td>{idx + 1}</td>
                {deltas.map((delta, i) => {
                  const isDealer = dealerHistory[idx] === i
                  return (
                    <td key={i} data-wind={PHYSICAL_WINDS[i]} data-dealer={isDealer || undefined}>
                      {isDealer && (
                        <span
                          data-testid="dealer-dot"
                          className="dealer-dot"
                          title={t('detailedScoreDealerTooltip')}
                        >
                          ●{' '}
                        </span>
                      )}
                      {fmt(delta)} {t('pts')}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr data-testid="totals-row">
              <td>{t('detailedScoreTotal')}</td>
              {sessionScores.map((total, i) => (
                <td key={i} data-wind={PHYSICAL_WINDS[i]}>
                  {fmt(total)} {t('pts')}
                </td>
              ))}
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  )
}

// ── About dialog ─────────────────────────────────────────────────────────────

function AboutDialog({ lang, onClose }: { lang: Lang; onClose: () => void }) {
  const t = makeT(lang)
  return (
    <div className="rules-overlay">
      <div data-testid="about-dialog" className="about-dialog" role="dialog" aria-modal="true">
        <div className="rules-page__header">
          <span className="rules-page__title">{t('aboutTitle')}</span>
          <button
            data-testid="btn-close-about"
            className="score-dialog__close"
            onClick={onClose}
            aria-label="Close"
          >
            ×
          </button>
        </div>
        <div className="about-dialog__body">
          <p>
            <strong>{t('aboutVersion')}:</strong> {__APP_VERSION__}
          </p>
          <p>
            <strong>{t('aboutAuthor')}:</strong> Claas Wilke
          </p>
          <p>
            {t('aboutFeedback')}{' '}
            <a
              data-testid="about-github-link"
              className="about-dialog__link"
              href="https://github.com/ClaasWilke/mahjong/issues"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t('aboutGithub')}
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}

// ── Rules page ───────────────────────────────────────────────────────────────

function RulesPage({ lang, onClose }: { lang: Lang; onClose: () => void }) {
  const t = makeT(lang)
  return (
    <div className="rules-overlay">
      <div data-testid="rules-page" className="rules-page" role="dialog" aria-modal="true">
        <div className="rules-page__header">
          <span className="rules-page__title">{t('rulesTitle')}</span>
          <button
            data-testid="btn-close-rules"
            className="score-dialog__close"
            onClick={onClose}
            aria-label="Close"
          >
            ×
          </button>
        </div>
        <div className="rules-page__body">
          <section className="rules-section">
            <h2 className="rules-section__heading">{t('rulesTileTypesHeading')}</h2>
            <p>{t('rulesTileTypesBody')}</p>
            <div className="rules-tiles">
              <div className="rules-tiles__group">
                <span className="rules-tiles__label">{t('rulesFamilyBamboo')}</span>
                {[1, 2, 3].map((v) => (
                  <img
                    key={v}
                    data-testid="tile"
                    src={brickSrc(`bamboo${v}n.gif`)}
                    alt={`Bamboo ${v}`}
                    className="rules-tile"
                  />
                ))}
              </div>
              <div className="rules-tiles__group">
                <span className="rules-tiles__label">{t('rulesFamilyCircles')}</span>
                {[1, 2, 3].map((v) => (
                  <img
                    key={v}
                    data-testid="tile"
                    src={brickSrc(`lotus${v}n.gif`)}
                    alt={`Circles ${v}`}
                    className="rules-tile"
                  />
                ))}
              </div>
              <div className="rules-tiles__group">
                <span className="rules-tiles__label">{t('rulesFamilyCharacters')}</span>
                {[1, 2, 3].map((v) => (
                  <img
                    key={v}
                    data-testid="tile"
                    src={brickSrc(`letter${v}n.gif`)}
                    alt={`Characters ${v}`}
                    className="rules-tile"
                  />
                ))}
              </div>
            </div>
            <div className="rules-tiles">
              <div className="rules-tiles__group">
                <span className="rules-tiles__label">{t('rulesFamilyWinds')}</span>
                {['e', 's', 'w', 'n'].map((w) => (
                  <img
                    key={w}
                    data-testid="tile"
                    src={brickSrc(`wind${w}n.gif`)}
                    alt={`${w} wind`}
                    className="rules-tile"
                  />
                ))}
              </div>
              <div className="rules-tiles__group">
                <span className="rules-tiles__label">{t('rulesFamilyDragons')}</span>
                {['r', 'g', 'w'].map((d) => (
                  <img
                    key={d}
                    data-testid="tile"
                    src={brickSrc(`dragon${d}n.gif`)}
                    alt={`${d} dragon`}
                    className="rules-tile"
                  />
                ))}
              </div>
            </div>
          </section>

          <section className="rules-section">
            <h2 className="rules-section__heading">{t('rulesTurnFlowHeading')}</h2>
            <p>{t('rulesTurnFlowBody')}</p>
          </section>

          <section className="rules-section">
            <h2 className="rules-section__heading">{t('rulesTargetHeading')}</h2>
            <p>{t('rulesTargetBody')}</p>
            <div className="rules-tiles">
              <div className="rules-tiles__group">
                <span className="rules-tiles__label">{t('rulesChow')}</span>
                {[2, 3, 4].map((v) => (
                  <img
                    key={v}
                    data-testid="tile"
                    src={brickSrc(`lotus${v}n.gif`)}
                    alt={`Circles ${v}`}
                    className="rules-tile"
                  />
                ))}
              </div>
              <div className="rules-tiles__group">
                <span className="rules-tiles__label">{t('rulesPung')}</span>
                {[1, 2, 3].map((_, i) => (
                  <img
                    key={i}
                    data-testid="tile"
                    src={brickSrc('bamboo1n.gif')}
                    alt="Bamboo 1"
                    className="rules-tile"
                  />
                ))}
              </div>
              <div className="rules-tiles__group">
                <span className="rules-tiles__label">{t('rulesKong')}</span>
                {[1, 2, 3, 4].map((_, i) => (
                  <img
                    key={i}
                    data-testid="tile"
                    src={brickSrc('letter5n.gif')}
                    alt="Character 5"
                    className="rules-tile"
                  />
                ))}
              </div>
              <div className="rules-tiles__group">
                <span className="rules-tiles__label">{t('rulesPair')}</span>
                {[1, 2].map((_, i) => (
                  <img
                    key={i}
                    data-testid="tile"
                    src={brickSrc('dragonrn.gif')}
                    alt="Red Dragon"
                    className="rules-tile"
                  />
                ))}
              </div>
            </div>
          </section>

          <section className="rules-section">
            <h2 className="rules-section__heading">{t('rulesClaimingHeading')}</h2>
            <ul className="rules-list">
              <li>
                <strong>Pung</strong> — {t('rulesClaimPung')}
              </li>
              <li>
                <strong>Chow</strong> — {t('rulesClaimChow')}
              </li>
              <li>
                <strong>Kong</strong> — {t('rulesClaimKong')}
              </li>
              <li>
                <strong>{t('rulesClaimPriorityLabel')}</strong>: {t('rulesClaimPriority')}
              </li>
              <li>{t('rulesClaimOpenLocked')}</li>
            </ul>
          </section>

          <section className="rules-section">
            <h2 className="rules-section__heading">{t('rulesWinningHeading')}</h2>
            <p>{t('rulesWinningBody')}</p>
          </section>

          <section className="rules-section">
            <h2 className="rules-section__heading">{t('rulesScoringHeading')}</h2>
            <p>{t('rulesScoringIntro')}</p>

            <h3 className="rules-section__subheading">{t('rulesKeyTermsHeading')}</h3>
            <ul className="rules-list">
              <li>
                <strong>{t('rulesTermSimples')}</strong> — {t('rulesTermSimplesDesc')}
                <span className="rules-inline-tiles">
                  {[3, 5, 7].map((v) => (
                    <img
                      key={v}
                      data-testid="tile"
                      src={brickSrc(`bamboo${v}n.gif`)}
                      alt={`Bamboo ${v}`}
                      className="rules-tile"
                    />
                  ))}
                </span>
              </li>
              <li>
                <strong>{t('rulesTermTerminals')}</strong> — {t('rulesTermTerminalsDesc')}
                <span className="rules-inline-tiles">
                  {[1, 9].map((v) => (
                    <img
                      key={v}
                      data-testid="tile"
                      src={brickSrc(`lotus${v}n.gif`)}
                      alt={`Circles ${v}`}
                      className="rules-tile"
                    />
                  ))}
                </span>
              </li>
              <li>
                <strong>{t('rulesTermHonours')}</strong> — {t('rulesTermHonoursDesc')}
                <span className="rules-inline-tiles">
                  {['e', 's', 'w', 'n'].map((w) => (
                    <img
                      key={w}
                      data-testid="tile"
                      src={brickSrc(`wind${w}n.gif`)}
                      alt={`${w} wind`}
                      className="rules-tile"
                    />
                  ))}
                  {['r', 'g', 'w'].map((d) => (
                    <img
                      key={d}
                      data-testid="tile"
                      src={brickSrc(`dragon${d}n.gif`)}
                      alt={`${d} dragon`}
                      className="rules-tile"
                    />
                  ))}
                </span>
              </li>
              <li>
                <strong>{t('rulesTermConcealed')}</strong> — {t('rulesTermConcealedDesc')}
              </li>
              <li>
                <strong>{t('rulesTermMelded')}</strong> — {t('rulesTermMeldedDesc')}
              </li>
            </ul>

            <h3 className="rules-section__subheading">{t('rulesBaseScoreHeading')}</h3>
            <ul className="rules-list">
              <li>{t('rulesBaseScoreBody')}</li>
            </ul>

            <h3 className="rules-section__subheading">{t('rulesSetScoresHeading')}</h3>
            <ul className="rules-list">
              <li>
                <strong>{t('rulesPungSimples')}</strong> {t('rulesPungSimplesDesc')}
                <div className="rules-tiles" style={{ marginTop: 4 }}>
                  <div className="rules-tiles__group">
                    <span className="rules-tiles__label">{t('rulesPungSimplesLabel')}</span>
                    {[5, 5, 5].map((_, i) => (
                      <img
                        key={i}
                        data-testid="tile"
                        src={brickSrc('lotus5n.gif')}
                        alt="Circles 5"
                        className="rules-tile"
                      />
                    ))}
                  </div>
                </div>
              </li>
              <li>
                <strong>{t('rulesPungHonours')}</strong> {t('rulesPungHonoursDesc')}
                <div className="rules-tiles" style={{ marginTop: 4 }}>
                  <div className="rules-tiles__group">
                    <span className="rules-tiles__label">{t('rulesLabelTerminal')}</span>
                    {[9, 9, 9].map((_, i) => (
                      <img
                        key={i}
                        data-testid="tile"
                        src={brickSrc('bamboo9n.gif')}
                        alt="Bamboo 9"
                        className="rules-tile"
                      />
                    ))}
                  </div>
                  <div className="rules-tiles__group">
                    <span className="rules-tiles__label">{t('rulesLabelWind')}</span>
                    {[1, 2, 3].map((_, i) => (
                      <img
                        key={i}
                        data-testid="tile"
                        src={brickSrc('winden.gif')}
                        alt="East Wind"
                        className="rules-tile"
                      />
                    ))}
                  </div>
                  <div className="rules-tiles__group">
                    <span className="rules-tiles__label">{t('rulesLabelDragon')}</span>
                    {[1, 2, 3].map((_, i) => (
                      <img
                        key={i}
                        data-testid="tile"
                        src={brickSrc('dragonrn.gif')}
                        alt="Red Dragon"
                        className="rules-tile"
                      />
                    ))}
                  </div>
                </div>
              </li>
              <li>
                <strong>{t('rulesKong')}</strong> — {t('rulesKongDesc')}
                <div className="rules-tiles" style={{ marginTop: 4 }}>
                  <div className="rules-tiles__group">
                    <span className="rules-tiles__label">{t('rulesLabelKong')}</span>
                    {[3, 3, 3, 3].map((_, i) => (
                      <img
                        key={i}
                        data-testid="tile"
                        src={brickSrc('lotus3n.gif')}
                        alt="Circles 3"
                        className="rules-tile"
                      />
                    ))}
                  </div>
                </div>
              </li>
            </ul>

            <h3 className="rules-section__subheading">{t('rulesHandBonusesHeading')}</h3>
            <ul className="rules-list">
              <li>
                <strong>{t('rulesSevenPairs')}</strong> — {t('rulesSevenPairsDesc')}
                <span className="rules-inline-tiles">
                  {[
                    'lotus1n',
                    'lotus1n',
                    'lotus2n',
                    'lotus2n',
                    'lotus3n',
                    'lotus3n',
                    'dragongn',
                    'dragongn',
                  ].map((name, i) => (
                    <img
                      key={i}
                      data-testid="tile"
                      src={brickSrc(`${name}.gif`)}
                      alt={name}
                      className="rules-tile"
                    />
                  ))}
                </span>
              </li>
              <li>
                <strong>{t('rulesAllConcealed')}</strong> — {t('rulesAllConcealedDesc')}
              </li>
              <li>
                <strong>{t('rulesAllPungs')}</strong> — {t('rulesAllPungsDesc')}
              </li>
              <li>
                <strong>{t('rulesFullFlush')}</strong> — {t('rulesFullFlushDesc')}
                <span className="rules-inline-tiles">
                  {[1, 2, 3, 4, 5].map((v) => (
                    <img
                      key={v}
                      data-testid="tile"
                      src={brickSrc(`letter${v}n.gif`)}
                      alt={`Characters ${v}`}
                      className="rules-tile"
                    />
                  ))}
                </span>
              </li>
              <li>
                <strong>{t('rulesHalfFlush')}</strong> — {t('rulesHalfFlushDesc')}
                <span className="rules-inline-tiles">
                  {[2, 4, 6].map((v) => (
                    <img
                      key={v}
                      data-testid="tile"
                      src={brickSrc(`lotus${v}n.gif`)}
                      alt={`Circles ${v}`}
                      className="rules-tile"
                    />
                  ))}
                  <img
                    data-testid="tile"
                    src={brickSrc('dragongn.gif')}
                    alt="Green Dragon"
                    className="rules-tile"
                  />
                </span>
              </li>
              <li>
                <strong>{t('rulesAllTerminalsHonours')}</strong> —{' '}
                {t('rulesAllTerminalsHonoursDesc')}
                <span className="rules-inline-tiles">
                  {(
                    ['bamboo1n', 'bamboo9n', 'lotus1n', 'lotus9n', 'windwn', 'dragonrn'] as const
                  ).map((name, i) => (
                    <img
                      key={i}
                      data-testid="tile"
                      src={brickSrc(`${name}.gif`)}
                      alt={name}
                      className="rules-tile"
                    />
                  ))}
                </span>
              </li>
              <li>
                <strong>{t('rulesAllHonours')}</strong> — {t('rulesAllHonoursDesc')}
                <span className="rules-inline-tiles">
                  {(['winden', 'windwn', 'dragonrn', 'dragongn'] as const).map((name, i) => (
                    <img
                      key={i}
                      data-testid="tile"
                      src={brickSrc(`${name}.gif`)}
                      alt={name}
                      className="rules-tile"
                    />
                  ))}
                </span>
              </li>
              <li>
                <strong>{t('rulesThreeDragons')}</strong> — {t('rulesThreeDragonsDesc')}
                <span className="rules-inline-tiles">
                  {['r', 'g', 'w'].map((d) => (
                    <img
                      key={d}
                      data-testid="tile"
                      src={brickSrc(`dragon${d}n.gif`)}
                      alt={`${d} dragon`}
                      className="rules-tile"
                    />
                  ))}
                </span>
              </li>
              <li>
                <strong>{t('rulesFourWinds')}</strong> — {t('rulesFourWindsDesc')}
                <span className="rules-inline-tiles">
                  {['e', 's', 'w', 'n'].map((w) => (
                    <img
                      key={w}
                      data-testid="tile"
                      src={brickSrc(`wind${w}n.gif`)}
                      alt={`${w} wind`}
                      className="rules-tile"
                    />
                  ))}
                </span>
              </li>
            </ul>

            <h3 className="rules-section__subheading">{t('rulesWindBonusesHeading')}</h3>
            <ul className="rules-list">
              <li>
                <strong>{t('rulesSeatWindPung')}</strong> — {t('rulesSeatWindPungDesc')}
              </li>
              <li>
                <strong>{t('rulesPrevailingWindPung')}</strong> — {t('rulesPrevailingWindPungDesc')}
              </li>
              <li>
                <strong>{t('rulesSpecialPair')}</strong> — {t('rulesSpecialPairDesc')}
              </li>
            </ul>
          </section>

          <section className="rules-section">
            <h2 className="rules-section__heading">{t('rulesBonusTilesHeading')}</h2>
            <p>{t('rulesBonusTilesIntro')}</p>
            <div className="rules-tiles">
              <div className="rules-tiles__group">
                <span className="rules-tiles__label">{t('rulesBonusTilesFlowersLabel')}</span>
                {(['plumb', 'orchid', 'chrys', 'bamboo'] as const).map((name) => (
                  <img
                    key={name}
                    data-testid="tile"
                    src={brickSrc(`flower_${name}n.gif`)}
                    alt={`Flower ${name}`}
                    className="rules-tile"
                  />
                ))}
              </div>
              <div className="rules-tiles__group">
                <span className="rules-tiles__label">{t('rulesBonusTilesSeasonsLabel')}</span>
                {(['spring', 'summer', 'autumn', 'winter'] as const).map((name) => (
                  <img
                    key={name}
                    data-testid="tile"
                    src={brickSrc(`season_${name}n.gif`)}
                    alt={`Season ${name}`}
                    className="rules-tile"
                  />
                ))}
              </div>
            </div>
            <ul className="rules-list">
              <li>{t('rulesBonusTilesMechanic')}</li>
              <li>{t('rulesBonusTilesScoring')}</li>
            </ul>
          </section>

          <section className="rules-section">
            <h2 className="rules-section__heading">{t('rulesSessionHeading')}</h2>
            <p>{t('rulesSessionBody')}</p>
            <div className="rules-tiles">
              {(['e', 's', 'w', 'n'] as const).map((w) => (
                <div key={w} className="rules-tiles__group">
                  <img
                    data-testid="tile"
                    src={brickSrc(`wind${w}n.gif`)}
                    alt={`${w} wind`}
                    className="rules-tile"
                  />
                </div>
              ))}
            </div>
            <ul className="rules-list">
              <li>{t('rulesSessionRounds')}</li>
              <li>
                <strong>{t('rulesDealerPrivilege')}</strong>: {t('rulesSessionDealer')}
              </li>
              <li>{t('rulesSessionScores')}</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  )
}

function NewSessionConfirmDialog({
  lang,
  onConfirm,
  onCancel,
}: {
  lang: Lang
  onConfirm: () => void
  onCancel: () => void
}) {
  const t = makeT(lang)
  return (
    <div className="score-dialog-overlay">
      <div
        data-testid="new-session-confirm-dialog"
        className="score-dialog new-session-confirm-dialog"
        role="dialog"
        aria-modal="true"
      >
        <p className="new-session-confirm-dialog__message">{t('confirmNewSessionMsg')}</p>
        <div className="new-session-confirm-dialog__actions">
          <button data-testid="btn-cancel-new-session" className="btn-action" onClick={onCancel}>
            {t('btnCancel')}
          </button>
          <button
            data-testid="btn-confirm-new-session"
            className="btn-action btn-mahjong"
            onClick={onConfirm}
          >
            {t('btnNewSession')}
          </button>
        </div>
      </div>
    </div>
  )
}

function ScoreDialog({
  sets,
  hand,
  winnerIndex,
  humanName,
  playerNames,
  scoreContext,
  lang,
  onClose,
}: {
  sets: DeclaredSet[]
  hand: Tile[]
  winnerIndex: number
  humanName: string
  playerNames: string[]
  scoreContext: ScoreContext
  lang: Lang
  onClose: () => void
}) {
  const t = makeT(lang)
  const { lines, total } = calculateScore(sets, hand, scoreContext)
  const displayName = humanName || t('you')
  const paymentText =
    winnerIndex === 0
      ? t('paymentHumanWins', { name: displayName, pts: total })
      : t('paymentHumanLoses', { winner: playerNames[winnerIndex], pts: total })
  return (
    <div className="score-dialog-overlay">
      <div data-testid="score-dialog" className="score-dialog" role="dialog" aria-modal="true">
        <div className="score-dialog__header">
          <span className="score-dialog__title">{t('scoreBreakdownTitle')}</span>
          <button
            data-testid="score-dialog-close"
            className="score-dialog__close"
            onClick={onClose}
            aria-label="Close"
          >
            ×
          </button>
        </div>
        <table className="score-breakdown">
          <tbody>
            {lines.map((line, i) => (
              <tr key={i}>
                <td className="score-breakdown__tiles">
                  {line.tiles &&
                    line.tiles.map((tile, j) => (
                      <TileImg key={j} tile={tile} faceUp={true} orientation="n" />
                    ))}
                </td>
                <td>{localiseScoreLabel(line.label, t)}</td>
                <td>
                  {line.points} {t('pts')}
                </td>
              </tr>
            ))}
            <tr className="score-breakdown__total">
              <td />
              <td>{t('scoreTotal')}</td>
              <td data-testid="score-total">
                {total} {t('pts')}
              </td>
            </tr>
          </tbody>
        </table>
        <p data-testid="payment-summary" className="score-dialog__payment">
          {paymentText}
        </p>
      </div>
    </div>
  )
}

export function GameBoard() {
  const dealDelay =
    ((window as unknown as Record<string, unknown>).__devDealDelay as number | undefined) ?? 50
  // Restore a previously saved in-progress match on first mount. Only a match that was
  // saved mid-game ('playing') is usable — a saved 'win'/'draw' state would otherwise
  // re-trigger the payment effect below and double-count the session scores.
  const [savedState] = useState<SavedMatchState | null>(() => {
    const saved = loadMatchState()
    return saved && saved.match.status === 'playing' ? saved : null
  })
  const [dealerIndex, setDealerIndex] = useState(() => {
    if (savedState) return savedState.dealerIndex
    const w = window as unknown as Record<string, unknown>
    return typeof w.__devInitialDealer === 'number'
      ? w.__devInitialDealer
      : Math.floor(Math.random() * 4)
  })
  const [windRound, setWindRound] = useState(() => savedState?.windRound ?? 0)
  const [gameInRound, setGameInRound] = useState(() => savedState?.gameInRound ?? 1)
  // The dealer who started the current wind round — the round ends once this player's
  // position has rotated all the way back (i.e. when the next natural dealer would be
  // roundStartDealer again).
  const [roundStartDealer, setRoundStartDealer] = useState(
    () => savedState?.roundStartDealer ?? dealerIndex
  )
  const [bonusTilesEnabled, setBonusTilesEnabled] = useState(
    () =>
      savedState?.match.bonusTilesEnabled ?? localStorage.getItem('bonusTilesEnabled') === 'true'
  )
  const [match, setMatch] = useState<Match>(() => {
    if (savedState) return savedState.match
    const fresh = startMatch(
      dealerIndex,
      WIND_NAMES[0].toLowerCase() as 'east' | 'south' | 'west' | 'north',
      localStorage.getItem('bonusTilesEnabled') === 'true'
    )
    const storedDifficulty = localStorage.getItem('npcDifficulty')
    const validDifficulties: NpcDifficulty[] = ['random', 'defensive', 'offensive', 'expert']
    return validDifficulties.includes(storedDifficulty as NpcDifficulty)
      ? setDifficulty(fresh, storedDifficulty as NpcDifficulty)
      : fresh
  })
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  // Skip the deal animation when restoring — the match is already mid-game.
  const [dealingIndex, setDealingIndex] = useState(() => (savedState ? DEAL_TOTAL : 0))
  const dealOrderRef = useRef<Tile[]>([])
  // carry-over queue: NPCs that still need regular turns after the human's next discard
  const [npcQueue, setNpcQueue] = useState<number[] | null>(null)
  // active async queue: NPCs taking turns right now, one at a time with a delay
  const [pendingNpcTurns, setPendingNpcTurns] = useState<number[] | null>(null)
  const [drawnTileIndex, setDrawnTileIndex] = useState<number | null>(null)
  const [showScoreDialog, setShowScoreDialog] = useState(false)
  const [showDetailedScore, setShowDetailedScore] = useState(false)
  const [showNewSessionConfirm, setShowNewSessionConfirm] = useState(false)
  const [showRules, setShowRules] = useState(false)
  const [showAbout, setShowAbout] = useState(false)
  const [showDiscardHistory, setShowDiscardHistory] = useState(false)
  const [sessionOver, setSessionOver] = useState(false)
  const [sessionScores, setSessionScores] = useState<[number, number, number, number]>(
    () => savedState?.sessionScores ?? [0, 0, 0, 0]
  )
  const [gameHistory, setGameHistory] = useState<[number, number, number, number][]>(
    () => savedState?.gameHistory ?? []
  )
  const [dealerHistory, setDealerHistory] = useState<number[]>(
    () => savedState?.dealerHistory ?? []
  )
  const [lang, setLang] = useState<Lang>(
    () => (localStorage.getItem('lang') as Lang | null) ?? 'en'
  )
  const t = makeT(lang)
  const [humanName, setHumanName] = useState(() => localStorage.getItem('playerName') ?? '')
  const [npcNames, setNpcNames] = useState<[string, string, string]>(() => {
    if (savedState) return savedState.npcNames
    const stored = loadStoredNpcNames()
    if (stored) return stored
    const fresh = pickNpcNames()
    localStorage.setItem('npcNames', JSON.stringify(fresh))
    return fresh
  })
  const [editingName, setEditingName] = useState(false)
  const [editingNpcIndex, setEditingNpcIndex] = useState<0 | 1 | 2 | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const [settingsMenuOpen, setSettingsMenuOpen] = useState(false)
  const settingsMenuRef = useRef<HTMLDivElement>(null)
  const [helpMenuOpen, setHelpMenuOpen] = useState(false)
  const helpMenuRef = useRef<HTMLDivElement>(null)
  const hasAppliedPayment = useRef(false)
  const [actionLog, setActionLog] = useState<string[]>(() => savedState?.actionLog ?? [])
  const actionLogBottomRef = useRef<HTMLLIElement>(null)
  // Set to true in handleDiscard when an NPC claims (Pung/Kong) and immediately discards,
  // so the useEffect knows no draw preceded that discard and should omit the draw log entry.
  const skipNpcDrawBeforeDiscard = useRef(false)
  // Prevents the post-deal NPC initial turn from firing more than once per game.
  // When restoring a saved match, dealingIndex starts at DEAL_TOTAL so the deal
  // animation (and the "NPC dealer goes first" effect) must not run again — the
  // restored match always represents a state where it's the human's turn, so this
  // starts pre-armed. (Initializing from savedState rather than clearing the flag
  // in a separate mount effect keeps this correct under React StrictMode's
  // intentional double-invocation of effects in development.)
  const initialNpcTurnQueued = useRef(savedState !== null)
  // Mirrors initialNpcTurnQueued for the "log the deal entry" effect: a restored
  // match's actionLog already contains that entry, so it must not be logged again.
  const initialDealLogQueued = useRef(savedState !== null)
  // Tracks the lastAction already reflected in actionLog, by object identity — so the
  // effect below neither re-logs a restored match's lastAction (already in the saved
  // actionLog) nor double-logs under React StrictMode's repeated effect invocation
  // (both invocations see the very same lastAction object reference).
  const lastLoggedAction = useRef<LastAction | null>(savedState?.match.lastAction ?? null)
  const matchRef = useRef(match)
  matchRef.current = match
  const [eastHand, southHand, westHand, northHand] = match.hands
  const isOver = match.status !== 'playing'
  const isHumanWinner = match.status === 'win' && match.winner === 0
  const npcWinner =
    match.status === 'win' && match.winner !== null && match.winner !== 0 ? match.winner : null
  const activeTurnIndex = isOver ? null : (match.pendingClaim?.npcPlayerIndex ?? 0)
  const nDeclaredSets = match.declaredSets[0].length
  const hasPendingMahjong = !isOver && canClaimMahjong(match)
  const hasPendingKong = !hasPendingMahjong && canClaimKong(match)
  const hasPendingPung = !hasPendingMahjong && canClaimPung(match)
  const hasConcealedKong = !isOver && canDeclareConcealedKong(match)
  const hasPromotedKong = !isOver && canDeclarePromotedKong(match)
  const chowSequences = !hasPendingMahjong && !canClaimPung(match) ? findChowSequences(match) : []
  const hasPendingChow = chowSequences.length > 0
  const isDeal = dealingIndex < DEAL_TOTAL
  const wallTotal = match.wall[0].length * 8
  const tileCount = isDeal ? wallTotal - dealingIndex : remainingWallTiles(match.wall).length
  const playerNames = [humanName || t('you'), npcNames[0], npcNames[1], npcNames[2]]
  const roundName = t(ROUND_KEYS[windRound])
  const dealStartIndex = (match.nextDrawIndex - DEAL_TOTAL + wallTotal * 2) % wallTotal
  const displayWall = buildDisplayWall(match.wall, dealingIndex, dealStartIndex)
  const canMahjong = !isDeal && !isOver && (canDeclareWin(match) || hasPendingMahjong)
  const canDraw =
    !isDeal &&
    !isOver &&
    !match.humanMustDiscard &&
    !match.pendingClaim &&
    !pendingNpcTurns &&
    eastHand.length === 13 - 3 * nDeclaredSets
  const showDiscard =
    !isDeal &&
    !isOver &&
    !match.pendingClaim &&
    (match.humanMustDiscard ||
      (selectedIndex !== null && eastHand.length === 14 - 3 * nDeclaredSets))
  const canDiscard = showDiscard && selectedIndex !== null
  const canSelectTile =
    !isDeal &&
    !isOver &&
    !match.pendingClaim &&
    (match.humanMustDiscard || eastHand.length === 14 - 3 * nDeclaredSets)

  useEffect(() => {
    if (import.meta.env.DEV) {
      const w = window as unknown as Record<string, unknown>
      w.__devExhaustWall = () => {
        setMatch((current) => ({
          ...current,
          status: 'draw',
          wall: current.wall.map((side) =>
            side.map(() => ({ top: null, bottom: null }))
          ) as typeof current.wall,
        }))
      }
      const knownWinningHand = [
        { type: 'suit', suit: 'bamboo', value: 1 },
        { type: 'suit', suit: 'bamboo', value: 2 },
        { type: 'suit', suit: 'bamboo', value: 3 },
        { type: 'suit', suit: 'bamboo', value: 4 },
        { type: 'suit', suit: 'bamboo', value: 5 },
        { type: 'suit', suit: 'bamboo', value: 6 },
        { type: 'suit', suit: 'bamboo', value: 7 },
        { type: 'suit', suit: 'bamboo', value: 8 },
        { type: 'suit', suit: 'bamboo', value: 9 },
        { type: 'suit', suit: 'circles', value: 1 },
        { type: 'suit', suit: 'circles', value: 2 },
        { type: 'suit', suit: 'circles', value: 3 },
        { type: 'suit', suit: 'circles', value: 4 },
        { type: 'suit', suit: 'circles', value: 4 },
      ] as Match['hands'][0]
      w.__devSetWinningHand = () => {
        setMatch((current) => ({
          ...current,
          hands: [knownWinningHand, current.hands[1], current.hands[2], current.hands[3]],
        }))
      }
      w.__devGiveHuman13Tiles = () => {
        setMatch((current) => ({
          ...current,
          hands: [
            current.hands[0].slice(0, 13) as Match['hands'][0],
            current.hands[1],
            current.hands[2],
            current.hands[3],
          ],
          humanMustDiscard: false,
        }))
      }
      w.__devSetNpcWin = () => {
        setMatch((current) => ({
          ...current,
          status: 'win',
          winner: 1,
          hands: [current.hands[0], knownWinningHand, current.hands[2], current.hands[3]],
        }))
      }
      w.__devSetNpcWestWin = () => {
        setMatch((current) => ({
          ...current,
          status: 'win',
          winner: 2,
          hands: [current.hands[0], current.hands[1], knownWinningHand, current.hands[3]],
        }))
      }
      w.__devSetNpcNorthWin = () => {
        setMatch((current) => ({
          ...current,
          status: 'win',
          winner: 3,
          hands: [current.hands[0], current.hands[1], current.hands[2], knownWinningHand],
        }))
      }
      w.__devSetNpcSouthBonusTile = () => {
        setMatch((current) => ({
          ...current,
          bonusTilesEnabled: true,
          revealedBonusTiles: [
            current.revealedBonusTiles[0],
            [{ type: 'flower' as const, flower: 'plum' as const, number: 1 as const }],
            current.revealedBonusTiles[2],
            current.revealedBonusTiles[3],
          ] as Match['revealedBonusTiles'],
        }))
      }
      const pungForScoreDialog = {
        type: 'suit',
        suit: 'bamboo',
        value: 5,
      } as Match['hands'][0][0]
      w.__devSetWinWithDeclaredPung = () => {
        setMatch((current) => ({
          ...current,
          status: 'win',
          winner: 0,
          hands: [
            [
              { type: 'suit', suit: 'bamboo', value: 1 },
              { type: 'suit', suit: 'bamboo', value: 2 },
              { type: 'suit', suit: 'bamboo', value: 3 },
              { type: 'suit', suit: 'circles', value: 1 },
              { type: 'suit', suit: 'circles', value: 2 },
              { type: 'suit', suit: 'circles', value: 3 },
              { type: 'suit', suit: 'circles', value: 7 },
              { type: 'suit', suit: 'circles', value: 8 },
              { type: 'suit', suit: 'circles', value: 9 },
              { type: 'suit', suit: 'circles', value: 4 },
              { type: 'suit', suit: 'circles', value: 4 },
            ] as Match['hands'][0],
            current.hands[1],
            current.hands[2],
            current.hands[3],
          ],
          declaredSets: [
            [{ tiles: [pungForScoreDialog, pungForScoreDialog, pungForScoreDialog] }],
            current.declaredSets[1],
            current.declaredSets[2],
            current.declaredSets[3],
          ] as Match['declaredSets'],
        }))
      }
      const eastWindTile = { type: 'wind', wind: 'east' } as Match['hands'][0][0]
      w.__devSetWinWithEastWindPung = () => {
        setMatch((current) => ({
          ...current,
          status: 'win',
          winner: 0,
          hands: [
            [
              { type: 'suit', suit: 'bamboo', value: 1 },
              { type: 'suit', suit: 'bamboo', value: 2 },
              { type: 'suit', suit: 'bamboo', value: 3 },
              { type: 'suit', suit: 'bamboo', value: 4 },
              { type: 'suit', suit: 'bamboo', value: 5 },
              { type: 'suit', suit: 'bamboo', value: 6 },
              { type: 'suit', suit: 'bamboo', value: 7 },
              { type: 'suit', suit: 'bamboo', value: 8 },
              { type: 'suit', suit: 'bamboo', value: 9 },
              { type: 'suit', suit: 'circles', value: 1 },
              { type: 'suit', suit: 'circles', value: 1 },
            ] as Match['hands'][0],
            current.hands[1],
            current.hands[2],
            current.hands[3],
          ],
          declaredSets: [
            [{ tiles: [eastWindTile, eastWindTile, eastWindTile] }],
            current.declaredSets[1],
            current.declaredSets[2],
            current.declaredSets[3],
          ] as Match['declaredSets'],
        }))
      }
      const pungTile = { type: 'suit', suit: 'circles', value: 4 } as Match['hands'][0][0]
      const pungHand = [
        { type: 'suit', suit: 'bamboo', value: 1 },
        { type: 'suit', suit: 'bamboo', value: 2 },
        { type: 'suit', suit: 'bamboo', value: 3 },
        { type: 'suit', suit: 'bamboo', value: 4 },
        { type: 'suit', suit: 'bamboo', value: 5 },
        { type: 'suit', suit: 'bamboo', value: 6 },
        { type: 'suit', suit: 'bamboo', value: 7 },
        { type: 'suit', suit: 'bamboo', value: 8 },
        { type: 'suit', suit: 'circles', value: 4 },
        { type: 'suit', suit: 'circles', value: 4 },
        { type: 'dragon', dragon: 'green' },
        { type: 'dragon', dragon: 'green' },
        { type: 'dragon', dragon: 'red' },
      ] as Match['hands'][0]
      w.__devSetPendingPung = () => {
        setMatch((current) => ({
          ...current,
          hands: [pungHand, current.hands[1], current.hands[2], current.hands[3]],
          discardPiles: [
            current.discardPiles[0],
            [...current.discardPiles[1], pungTile],
            current.discardPiles[2],
            current.discardPiles[3],
          ],
          pendingClaim: {
            npcPlayerIndex: 1,
            tile: pungTile,
            remainingNpcTurns: [],
          },
          humanMustDiscard: false,
        }))
      }
      // Same as __devSetPendingPung but NPC 3 still has a regular turn pending after the claim.
      w.__devSetPendingClaimRemainingNpcs = () => {
        setMatch((current) => ({
          ...current,
          hands: [pungHand, ...safeNpcHands] as Match['hands'],
          discardPiles: [
            current.discardPiles[0],
            [...current.discardPiles[1], pungTile],
            current.discardPiles[2],
            current.discardPiles[3],
          ],
          pendingClaim: {
            npcPlayerIndex: 1,
            tile: pungTile,
            remainingNpcTurns: [3],
          },
          humanMustDiscard: false,
          status: 'playing',
          winner: null,
        }))
      }
      const chowTile = { type: 'suit', suit: 'circles', value: 4 } as Match['hands'][0][0]
      const chowHand = [
        { type: 'suit', suit: 'bamboo', value: 1 },
        { type: 'suit', suit: 'bamboo', value: 2 },
        { type: 'suit', suit: 'bamboo', value: 3 },
        { type: 'suit', suit: 'bamboo', value: 4 },
        { type: 'suit', suit: 'bamboo', value: 5 },
        { type: 'suit', suit: 'bamboo', value: 6 },
        { type: 'suit', suit: 'bamboo', value: 7 },
        { type: 'suit', suit: 'circles', value: 2 },
        { type: 'suit', suit: 'circles', value: 3 },
        { type: 'dragon', dragon: 'green' },
        { type: 'dragon', dragon: 'green' },
        { type: 'dragon', dragon: 'red' },
        { type: 'dragon', dragon: 'red' },
      ] as Match['hands'][0]
      w.__devSetPendingChow = () => {
        setMatch((current) => ({
          ...current,
          hands: [chowHand, current.hands[1], current.hands[2], current.hands[3]],
          discardPiles: [
            current.discardPiles[0],
            current.discardPiles[1],
            current.discardPiles[2],
            [...current.discardPiles[3], chowTile],
          ],
          pendingClaim: {
            npcPlayerIndex: 3,
            tile: chowTile,
            remainingNpcTurns: [],
          },
          humanMustDiscard: false,
        }))
      }
      // Multi-sequence Chow: North discards characters-4; hand has m3, m5, m6
      // → two valid sequences: m3-m4-m5 and m4-m5-m6
      const multiChowTile = {
        type: 'suit',
        suit: 'characters',
        value: 4,
      } as Match['hands'][0][0]
      const multiChowHand = [
        { type: 'suit', suit: 'characters', value: 3 },
        { type: 'suit', suit: 'characters', value: 5 },
        { type: 'suit', suit: 'characters', value: 6 },
        { type: 'suit', suit: 'bamboo', value: 1 },
        { type: 'suit', suit: 'bamboo', value: 2 },
        { type: 'suit', suit: 'bamboo', value: 4 },
        { type: 'suit', suit: 'bamboo', value: 6 },
        { type: 'suit', suit: 'bamboo', value: 8 },
        { type: 'suit', suit: 'circles', value: 1 },
        { type: 'suit', suit: 'circles', value: 3 },
        { type: 'dragon', dragon: 'green' },
        { type: 'dragon', dragon: 'red' },
        { type: 'wind', wind: 'east' },
      ] as Match['hands'][0]
      w.__devSetPendingMultiChow = () => {
        setMatch((current) => ({
          ...current,
          hands: [multiChowHand, current.hands[1], current.hands[2], current.hands[3]],
          discardPiles: [
            current.discardPiles[0],
            current.discardPiles[1],
            current.discardPiles[2],
            [...current.discardPiles[3], multiChowTile],
          ],
          pendingClaim: {
            npcPlayerIndex: 3,
            tile: multiChowTile,
            remainingNpcTurns: [],
          },
          humanMustDiscard: false,
        }))
      }
      const mahjongDiscardTile = {
        type: 'suit',
        suit: 'circles',
        value: 4,
      } as Match['hands'][0][0]
      const mahjongDiscardHand = [
        { type: 'suit', suit: 'bamboo', value: 1 },
        { type: 'suit', suit: 'bamboo', value: 2 },
        { type: 'suit', suit: 'bamboo', value: 3 },
        { type: 'suit', suit: 'bamboo', value: 4 },
        { type: 'suit', suit: 'bamboo', value: 5 },
        { type: 'suit', suit: 'bamboo', value: 6 },
        { type: 'suit', suit: 'bamboo', value: 7 },
        { type: 'suit', suit: 'bamboo', value: 8 },
        { type: 'suit', suit: 'bamboo', value: 9 },
        { type: 'suit', suit: 'circles', value: 1 },
        { type: 'suit', suit: 'circles', value: 2 },
        { type: 'suit', suit: 'circles', value: 3 },
        { type: 'suit', suit: 'circles', value: 4 },
      ] as Match['hands'][0]
      w.__devSetPendingMahjongDiscard = () => {
        setMatch((current) => ({
          ...current,
          hands: [mahjongDiscardHand, current.hands[1], current.hands[2], current.hands[3]],
          discardPiles: [
            current.discardPiles[0],
            [...current.discardPiles[1], mahjongDiscardTile],
            current.discardPiles[2],
            current.discardPiles[3],
          ],
          pendingClaim: {
            npcPlayerIndex: 1,
            tile: mahjongDiscardTile,
            remainingNpcTurns: [],
          },
          humanMustDiscard: false,
        }))
      }
      // Pung + Mahjong simultaneously: South discards circles-5, hand has 3 bamboo
      // sequences + circles-4 pair + 2×circles-5 → triplet claim = winning hand
      const pungMahjongTile = { type: 'suit', suit: 'circles', value: 5 } as Match['hands'][0][0]
      const pungMahjongHand = [
        { type: 'suit', suit: 'bamboo', value: 1 },
        { type: 'suit', suit: 'bamboo', value: 2 },
        { type: 'suit', suit: 'bamboo', value: 3 },
        { type: 'suit', suit: 'bamboo', value: 4 },
        { type: 'suit', suit: 'bamboo', value: 5 },
        { type: 'suit', suit: 'bamboo', value: 6 },
        { type: 'suit', suit: 'bamboo', value: 7 },
        { type: 'suit', suit: 'bamboo', value: 8 },
        { type: 'suit', suit: 'bamboo', value: 9 },
        { type: 'suit', suit: 'circles', value: 4 },
        { type: 'suit', suit: 'circles', value: 4 },
        { type: 'suit', suit: 'circles', value: 5 },
        { type: 'suit', suit: 'circles', value: 5 },
      ] as Match['hands'][0]
      w.__devSetPendingPungAndMahjong = () => {
        setMatch((current) => ({
          ...current,
          hands: [pungMahjongHand, current.hands[1], current.hands[2], current.hands[3]],
          discardPiles: [
            current.discardPiles[0],
            [...current.discardPiles[1], pungMahjongTile],
            current.discardPiles[2],
            current.discardPiles[3],
          ],
          pendingClaim: {
            npcPlayerIndex: 1,
            tile: pungMahjongTile,
            remainingNpcTurns: [2, 3],
          },
          humanMustDiscard: false,
        }))
      }
      // Pung + Chow simultaneously: North discards bamboo-1; hand has 2×bamboo-1
      // (Pung) + bamboo-2,3 (Chow → sequence 1,2,3) + 2 bamboo sets + 3 mismatched
      // honour tiles that cannot form a set — so the full 14 tiles are NOT a winning hand.
      const pungChowTile = { type: 'suit', suit: 'bamboo', value: 1 } as Match['hands'][0][0]
      const pungChowHand = [
        { type: 'suit', suit: 'bamboo', value: 1 },
        { type: 'suit', suit: 'bamboo', value: 1 },
        { type: 'suit', suit: 'bamboo', value: 2 },
        { type: 'suit', suit: 'bamboo', value: 3 },
        { type: 'suit', suit: 'bamboo', value: 4 },
        { type: 'suit', suit: 'bamboo', value: 5 },
        { type: 'suit', suit: 'bamboo', value: 6 },
        { type: 'suit', suit: 'bamboo', value: 7 },
        { type: 'suit', suit: 'bamboo', value: 8 },
        { type: 'suit', suit: 'bamboo', value: 9 },
        { type: 'dragon', dragon: 'green' },
        { type: 'dragon', dragon: 'red' },
        { type: 'wind', wind: 'east' },
      ] as Match['hands'][0]
      w.__devSetPendingPungAndChow = () => {
        setMatch((current) => ({
          ...current,
          hands: [pungChowHand, current.hands[1], current.hands[2], current.hands[3]],
          discardPiles: [
            current.discardPiles[0],
            current.discardPiles[1],
            current.discardPiles[2],
            [...current.discardPiles[3], pungChowTile],
          ],
          pendingClaim: {
            npcPlayerIndex: 3,
            tile: pungChowTile,
            remainingNpcTurns: [],
          },
          humanMustDiscard: false,
        }))
      }
      // NPC Mahjong on human discard: NPC 1 near-winning (bamboo sequences + circles-4
      // pair + 2×circles-5); human has circles-5 at index 0 with humanMustDiscard=true.
      const npcMahjongTile = { type: 'suit', suit: 'circles', value: 5 } as Match['hands'][0][0]
      const npcMahjongNpc1Hand = [
        { type: 'suit', suit: 'bamboo', value: 1 },
        { type: 'suit', suit: 'bamboo', value: 2 },
        { type: 'suit', suit: 'bamboo', value: 3 },
        { type: 'suit', suit: 'bamboo', value: 4 },
        { type: 'suit', suit: 'bamboo', value: 5 },
        { type: 'suit', suit: 'bamboo', value: 6 },
        { type: 'suit', suit: 'bamboo', value: 7 },
        { type: 'suit', suit: 'bamboo', value: 8 },
        { type: 'suit', suit: 'bamboo', value: 9 },
        { type: 'suit', suit: 'circles', value: 4 },
        { type: 'suit', suit: 'circles', value: 4 },
        { type: 'suit', suit: 'circles', value: 5 },
        { type: 'suit', suit: 'circles', value: 5 },
      ] as Match['hands'][0]
      const npcMahjongHumanHand = [
        npcMahjongTile,
        { type: 'suit', suit: 'bamboo', value: 2 },
        { type: 'suit', suit: 'bamboo', value: 4 },
        { type: 'suit', suit: 'bamboo', value: 6 },
        { type: 'suit', suit: 'bamboo', value: 8 },
        { type: 'suit', suit: 'circles', value: 1 },
        { type: 'suit', suit: 'circles', value: 3 },
        { type: 'suit', suit: 'circles', value: 6 },
        { type: 'suit', suit: 'circles', value: 8 },
        { type: 'dragon', dragon: 'green' },
        { type: 'dragon', dragon: 'red' },
        { type: 'wind', wind: 'east' },
        { type: 'wind', wind: 'south' },
        { type: 'wind', wind: 'west' },
      ] as Match['hands'][0]
      w.__devSetNpcMahjongOnDiscard = () => {
        setMatch((current) => ({
          ...current,
          hands: [npcMahjongHumanHand, npcMahjongNpc1Hand, current.hands[2], current.hands[3]],
          lastDiscardPlayerIndex: null,
          pendingClaim: null,
          humanMustDiscard: true,
        }))
      }
      // NPC Pung on human discard: NPC 1 has 2×circles-7; human has circles-7 at index 0.
      const npcPungTile = { type: 'suit', suit: 'circles', value: 7 } as Match['hands'][0][0]
      const npcPungNpc1Hand = [
        { type: 'suit', suit: 'circles', value: 7 },
        { type: 'suit', suit: 'circles', value: 7 },
        { type: 'suit', suit: 'bamboo', value: 1 },
        { type: 'suit', suit: 'bamboo', value: 2 },
        { type: 'suit', suit: 'bamboo', value: 3 },
        { type: 'suit', suit: 'bamboo', value: 4 },
        { type: 'suit', suit: 'bamboo', value: 5 },
        { type: 'suit', suit: 'bamboo', value: 6 },
        { type: 'suit', suit: 'bamboo', value: 7 },
        { type: 'suit', suit: 'bamboo', value: 8 },
        { type: 'suit', suit: 'bamboo', value: 9 },
        { type: 'dragon', dragon: 'green' },
        { type: 'dragon', dragon: 'red' },
      ] as Match['hands'][0]
      const npcPungHumanHand = [
        { type: 'suit', suit: 'bamboo', value: 1 },
        npcPungTile, // circles-7 at index 1 — "tile 1" in E2E steps triggers NPC Pung/Kong
        { type: 'suit', suit: 'bamboo', value: 3 },
        { type: 'suit', suit: 'bamboo', value: 5 },
        { type: 'suit', suit: 'bamboo', value: 7 },
        { type: 'suit', suit: 'bamboo', value: 9 },
        { type: 'suit', suit: 'circles', value: 1 },
        { type: 'suit', suit: 'circles', value: 3 },
        { type: 'suit', suit: 'circles', value: 5 },
        { type: 'dragon', dragon: 'green' },
        { type: 'dragon', dragon: 'red' },
        { type: 'wind', wind: 'east' },
        { type: 'wind', wind: 'south' },
        { type: 'wind', wind: 'west' },
      ] as Match['hands'][0]
      w.__devSetNpcPungOnDiscard = () => {
        setMatch((current) => ({
          ...current,
          hands: [npcPungHumanHand, npcPungNpc1Hand, current.hands[2], current.hands[3]],
          lastDiscardPlayerIndex: null,
          pendingClaim: null,
          humanMustDiscard: true,
        }))
      }
      // NPC Kong on human discard: NPC 1 has 3×circles-7; human has circles-7 at index 0.
      const npcKongNpc1Hand = [
        { type: 'suit', suit: 'circles', value: 7 },
        { type: 'suit', suit: 'circles', value: 7 },
        { type: 'suit', suit: 'circles', value: 7 },
        { type: 'suit', suit: 'bamboo', value: 1 },
        { type: 'suit', suit: 'bamboo', value: 2 },
        { type: 'suit', suit: 'bamboo', value: 3 },
        { type: 'suit', suit: 'bamboo', value: 4 },
        { type: 'suit', suit: 'bamboo', value: 5 },
        { type: 'suit', suit: 'bamboo', value: 6 },
        { type: 'suit', suit: 'bamboo', value: 7 },
        { type: 'suit', suit: 'bamboo', value: 8 },
        { type: 'suit', suit: 'bamboo', value: 9 },
        { type: 'dragon', dragon: 'green' },
      ] as Match['hands'][0]
      w.__devSetNpcKongOnDiscard = () => {
        setMatch((current) => ({
          ...current,
          hands: [npcPungHumanHand, npcKongNpc1Hand, current.hands[2], current.hands[3]],
          lastDiscardPlayerIndex: null,
          pendingClaim: null,
          humanMustDiscard: true,
        }))
      }
      w.__devSetNpcDeclaredPung = (wind: string, tile: Match['hands'][0][0]) => {
        const windToIndex: Record<string, number> = { South: 1, West: 2, North: 3 }
        const npcIndex = windToIndex[wind]
        if (npcIndex === undefined) return
        setMatch((current) => {
          const newDeclaredSets = [...current.declaredSets] as Match['declaredSets']
          newDeclaredSets[npcIndex] = [
            ...current.declaredSets[npcIndex],
            { tiles: [tile, tile, tile] },
          ]
          return { ...current, declaredSets: newDeclaredSets }
        })
      }
      const kongTile = { type: 'suit', suit: 'circles', value: 3 } as Match['hands'][0][0]
      const kongHand = [
        { type: 'suit', suit: 'bamboo', value: 1 },
        { type: 'suit', suit: 'bamboo', value: 2 },
        { type: 'suit', suit: 'bamboo', value: 3 },
        { type: 'suit', suit: 'bamboo', value: 4 },
        { type: 'suit', suit: 'bamboo', value: 5 },
        { type: 'suit', suit: 'bamboo', value: 6 },
        { type: 'suit', suit: 'bamboo', value: 7 },
        { type: 'suit', suit: 'bamboo', value: 8 },
        { type: 'suit', suit: 'bamboo', value: 9 },
        { type: 'suit', suit: 'circles', value: 3 },
        { type: 'suit', suit: 'circles', value: 3 },
        { type: 'suit', suit: 'circles', value: 3 },
        { type: 'dragon', dragon: 'green' },
      ] as Match['hands'][0]
      w.__devSetPendingKong = () => {
        setMatch((current) => ({
          ...current,
          hands: [kongHand, current.hands[1], current.hands[2], current.hands[3]],
          discardPiles: [
            current.discardPiles[0],
            [...current.discardPiles[1], kongTile],
            current.discardPiles[2],
            current.discardPiles[3],
          ],
          pendingClaim: {
            npcPlayerIndex: 1,
            tile: kongTile,
            remainingNpcTurns: [],
          },
          humanMustDiscard: false,
        }))
      }
      const concealedKongHand = [
        { type: 'suit', suit: 'bamboo', value: 5 },
        { type: 'suit', suit: 'bamboo', value: 5 },
        { type: 'suit', suit: 'bamboo', value: 5 },
        { type: 'suit', suit: 'bamboo', value: 5 },
        { type: 'suit', suit: 'bamboo', value: 1 },
        { type: 'suit', suit: 'bamboo', value: 2 },
        { type: 'suit', suit: 'bamboo', value: 3 },
        { type: 'suit', suit: 'bamboo', value: 4 },
        { type: 'suit', suit: 'bamboo', value: 6 },
        { type: 'suit', suit: 'bamboo', value: 7 },
        { type: 'suit', suit: 'bamboo', value: 8 },
        { type: 'suit', suit: 'bamboo', value: 9 },
        { type: 'suit', suit: 'circles', value: 1 },
        { type: 'suit', suit: 'circles', value: 2 },
      ] as Match['hands'][0]
      w.__devSetConcealedKong = () => {
        setMatch((current) => ({
          ...current,
          hands: [concealedKongHand, current.hands[1], current.hands[2], current.hands[3]],
          pendingClaim: null,
          humanMustDiscard: false,
        }))
      }
      // Promoted Kong: player has a declared Pung of circles-3 and draws the 4th circles-3.
      // Hand is 11 tiles (14 − 3×1 sets) including the 4th circles-3.
      const promotedKongPungTile = {
        type: 'suit',
        suit: 'circles',
        value: 3,
      } as Match['hands'][0][0]
      const promotedKongHand = [
        { type: 'suit', suit: 'bamboo', value: 1 },
        { type: 'suit', suit: 'bamboo', value: 2 },
        { type: 'suit', suit: 'bamboo', value: 3 },
        { type: 'suit', suit: 'bamboo', value: 4 },
        { type: 'suit', suit: 'bamboo', value: 5 },
        { type: 'suit', suit: 'bamboo', value: 6 },
        { type: 'suit', suit: 'bamboo', value: 7 },
        { type: 'suit', suit: 'bamboo', value: 8 },
        { type: 'suit', suit: 'bamboo', value: 9 },
        promotedKongPungTile,
        { type: 'dragon', dragon: 'green' },
      ] as Match['hands'][0]
      w.__devSetPromotedKong = () => {
        setMatch((current) => {
          const newDeclaredSets = [...current.declaredSets] as Match['declaredSets']
          newDeclaredSets[0] = [
            { tiles: [promotedKongPungTile, promotedKongPungTile, promotedKongPungTile] },
          ]
          return {
            ...current,
            hands: [promotedKongHand, current.hands[1], current.hands[2], current.hands[3]],
            declaredSets: newDeclaredSets,
            pendingClaim: null,
            humanMustDiscard: false,
          }
        })
      }
      // Safe-discard game: human has bamboo+circles only; NPCs have characters+honours only.
      // No NPC can claim or win on any bamboo/circles discard — used for discard-pile and
      // NPC-turn tests that must not be interrupted by random NPC claims/wins.
      const safeHumanHand: Tile[] = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((v) => ({
        type: 'suit' as const,
        suit: 'bamboo' as const,
        value: v,
      }))
      safeHumanHand.push(
        ...([1, 2, 3, 4, 5] as const).map((v) => ({
          type: 'suit' as const,
          suit: 'circles' as const,
          value: v,
        }))
      )
      const safeNpcHands: [Match['hands'][1], Match['hands'][2], Match['hands'][3]] = [
        [
          ...[1, 2, 3, 4, 5, 6, 7, 8, 9].map((v) => ({
            type: 'suit' as const,
            suit: 'characters' as const,
            value: v,
          })),
          { type: 'wind' as const, wind: 'east' as const },
          { type: 'wind' as const, wind: 'south' as const },
          { type: 'wind' as const, wind: 'west' as const },
          { type: 'wind' as const, wind: 'north' as const },
        ],
        [
          ...[1, 2, 3, 4, 5, 6, 7, 8, 9].map((v) => ({
            type: 'suit' as const,
            suit: 'characters' as const,
            value: v,
          })),
          { type: 'wind' as const, wind: 'east' as const },
          { type: 'wind' as const, wind: 'south' as const },
          { type: 'dragon' as const, dragon: 'green' as const },
          { type: 'dragon' as const, dragon: 'red' as const },
        ],
        [
          ...[1, 2, 3, 4, 5, 6, 7, 8, 9].map((v) => ({
            type: 'suit' as const,
            suit: 'characters' as const,
            value: v,
          })),
          { type: 'wind' as const, wind: 'south' as const },
          { type: 'wind' as const, wind: 'west' as const },
          { type: 'dragon' as const, dragon: 'white' as const },
          { type: 'dragon' as const, dragon: 'red' as const },
        ],
      ]
      // Human Pung from last NPC: NPC3 discarded circles-7; human holds 2×circles-7.
      // bamboo-3 is at hand index 1 after the Pung is claimed (safe to discard).
      const humanPungLastNpcTile = {
        type: 'suit',
        suit: 'circles',
        value: 7,
      } as Match['hands'][0][0]
      const humanPungLastNpcHumanHand = [
        { type: 'suit', suit: 'bamboo', value: 1 },
        { type: 'suit', suit: 'bamboo', value: 3 },
        { type: 'suit', suit: 'bamboo', value: 5 },
        { type: 'suit', suit: 'bamboo', value: 7 },
        { type: 'suit', suit: 'bamboo', value: 9 },
        { type: 'suit', suit: 'circles', value: 1 },
        { type: 'suit', suit: 'circles', value: 3 },
        { type: 'suit', suit: 'circles', value: 5 },
        humanPungLastNpcTile,
        humanPungLastNpcTile,
        { type: 'wind', wind: 'east' },
        { type: 'wind', wind: 'south' },
        { type: 'dragon', dragon: 'green' },
      ] as Match['hands'][0]
      w.__devSetHumanPungLastNpc = () => {
        setMatch((current) => ({
          ...current,
          hands: [humanPungLastNpcHumanHand, ...safeNpcHands] as Match['hands'],
          discardPiles: [[], [], [], [humanPungLastNpcTile]],
          declaredSets: [[], [], [], []],
          lastDiscardPlayerIndex: 3,
          pendingClaim: { npcPlayerIndex: 3, tile: humanPungLastNpcTile, remainingNpcTurns: [] },
          humanMustDiscard: false,
          status: 'playing',
          winner: null,
        }))
      }
      // Human Chow from last NPC: NPC3 discarded bamboo-5; human holds bamboo-4 + bamboo-6.
      // bamboo-3 is at hand index 1 after the Chow is claimed (safe to discard).
      const humanChowLastNpcTile = {
        type: 'suit',
        suit: 'bamboo',
        value: 5,
      } as Match['hands'][0][0]
      const humanChowLastNpcHumanHand = [
        { type: 'suit', suit: 'bamboo', value: 1 },
        { type: 'suit', suit: 'bamboo', value: 3 },
        { type: 'suit', suit: 'bamboo', value: 4 },
        { type: 'suit', suit: 'bamboo', value: 6 },
        { type: 'suit', suit: 'bamboo', value: 7 },
        { type: 'suit', suit: 'bamboo', value: 8 },
        { type: 'suit', suit: 'bamboo', value: 9 },
        { type: 'suit', suit: 'circles', value: 1 },
        { type: 'suit', suit: 'circles', value: 3 },
        { type: 'suit', suit: 'circles', value: 5 },
        { type: 'wind', wind: 'east' },
        { type: 'wind', wind: 'south' },
        { type: 'dragon', dragon: 'green' },
      ] as Match['hands'][0]
      w.__devSetHumanChowLastNpc = () => {
        setMatch((current) => ({
          ...current,
          hands: [humanChowLastNpcHumanHand, ...safeNpcHands] as Match['hands'],
          discardPiles: [[], [], [], [humanChowLastNpcTile]],
          declaredSets: [[], [], [], []],
          lastDiscardPlayerIndex: 3,
          pendingClaim: { npcPlayerIndex: 3, tile: humanChowLastNpcTile, remainingNpcTurns: [] },
          humanMustDiscard: false,
          status: 'playing',
          winner: null,
        }))
      }
      // Human Pung from mid-queue NPC: NPC2 (West) discarded circles-7; human holds 2×circles-7.
      // remainingNpcTurns: [3] means NPC3 (North) still needs its regular turn from before the claim.
      // After the human discards, all 3 NPCs should restart from NPC1 — not just NPC3.
      w.__devSetHumanPungMidNpc = () => {
        setMatch((current) => ({
          ...current,
          hands: [humanPungLastNpcHumanHand, ...safeNpcHands] as Match['hands'],
          discardPiles: [[], [], [humanPungLastNpcTile], []],
          declaredSets: [[], [], [], []],
          lastDiscardPlayerIndex: 2,
          pendingClaim: { npcPlayerIndex: 2, tile: humanPungLastNpcTile, remainingNpcTurns: [3] },
          humanMustDiscard: false,
          status: 'playing',
          winner: null,
        }))
      }
      // Human player with 4 declared Pungs — for testing mobile declared-sets wrapping.
      w.__devSetHumanFourPungs = () => {
        const p = (suit: 'bamboo' | 'circles' | 'characters', v: number) =>
          ({ type: 'suit', suit, value: v }) as Match['hands'][0][0]
        const pung = (suit: 'bamboo' | 'circles' | 'characters', v: number) => ({
          tiles: [p(suit, v), p(suit, v), p(suit, v)],
        })
        setMatch((current) => ({
          ...current,
          hands: [
            [p('bamboo', 1), p('bamboo', 2), p('bamboo', 3), p('bamboo', 4), p('bamboo', 5)],
            current.hands[1],
            current.hands[2],
            current.hands[3],
          ] as Match['hands'],
          declaredSets: [
            [pung('circles', 1), pung('circles', 2), pung('circles', 3), pung('circles', 4)],
            current.declaredSets[1],
            current.declaredSets[2],
            current.declaredSets[3],
          ] as Match['declaredSets'],
          humanMustDiscard: true,
          pendingClaim: null,
          status: 'playing',
          winner: null,
        }))
      }
      w.__devSetSafeDiscardGame = () => {
        setMatch((current) => ({
          ...current,
          hands: [safeHumanHand as Match['hands'][0], ...safeNpcHands] as Match['hands'],
          discardPiles: [[], [], [], []],
          declaredSets: [[], [], [], []],
          pendingClaim: null,
          humanMustDiscard: false,
          status: 'playing',
          winner: null,
        }))
      }
      const bonusTileForTest: BonusTile = { type: 'flower', flower: 'plum', number: 1 }
      const injectBonusTileAtNextDraw = (current: Match): Match => {
        const { nextDrawIndex, wall } = current
        const tps = wall[0].length * 2
        const sideIdx = Math.floor(nextDrawIndex / tps)
        const stackIdx = Math.floor((nextDrawIndex % tps) / 2)
        const isTop = nextDrawIndex % 2 === 0
        const newWall = wall.map((side, s) =>
          s !== sideIdx
            ? side
            : side.map((st, i) => {
                if (i !== stackIdx) return st
                return isTop
                  ? { top: bonusTileForTest, bottom: st.bottom }
                  : { top: st.top, bottom: bonusTileForTest }
              })
        ) as typeof wall
        return { ...current, wall: newWall }
      }
      // 13-tile hand so canDraw is satisfied (requires exactly 13 tiles)
      const humanReadyToDrawHand: Tile[] = [
        ...[1, 2, 3, 4, 5, 6, 7, 8, 9].map((v) => ({
          type: 'suit' as const,
          suit: 'bamboo' as const,
          value: v,
        })),
        ...([1, 2, 3, 4] as const).map((v) => ({
          type: 'suit' as const,
          suit: 'circles' as const,
          value: v,
        })),
      ]
      w.__devSetBonusTileForHumanDraw = () => {
        setMatch((current) =>
          injectBonusTileAtNextDraw({
            ...current,
            hands: [humanReadyToDrawHand as Match['hands'][0], ...safeNpcHands] as Match['hands'],
            discardPiles: [[], [], [], []],
            declaredSets: [[], [], [], []],
            pendingClaim: null,
            humanMustDiscard: false,
            bonusTilesEnabled: true,
            revealedBonusTiles: [[], [], [], []],
            status: 'playing',
            winner: null,
          })
        )
      }
      w.__devSetBonusTileForNpcDraw = () => {
        setMatch((current) =>
          injectBonusTileAtNextDraw({
            ...current,
            // 14 tiles: human must discard; NPC South draws next (nextDrawIndex)
            hands: [
              [
                ...safeHumanHand,
                { type: 'suit' as const, suit: 'bamboo' as const, value: 1 },
              ] as Match['hands'][0],
              ...safeNpcHands,
            ] as Match['hands'],
            discardPiles: [[], [], [], []],
            declaredSets: [[], [], [], []],
            pendingClaim: null,
            humanMustDiscard: true,
            bonusTilesEnabled: true,
            revealedBonusTiles: [[], [], [], []],
            status: 'playing',
            winner: null,
          })
        )
      }
      w.__devSetHumanReadyToDraw = () => {
        const drawHand: Tile[] = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((v) => ({
          type: 'suit' as const,
          suit: 'bamboo' as const,
          value: v,
        }))
        drawHand.push(
          ...([1, 2, 3, 4] as const).map((v) => ({
            type: 'suit' as const,
            suit: 'circles' as const,
            value: v,
          }))
        )
        setMatch((current) => ({
          ...current,
          hands: [drawHand as Match['hands'][0], ...safeNpcHands] as Match['hands'],
          discardPiles: [[], [], [], []],
          declaredSets: [[], [], [], []],
          pendingClaim: null,
          humanMustDiscard: false,
          status: 'playing',
          winner: null,
        }))
      }
      w.__devNullNextDrawPosition = () => {
        setMatch((current) => {
          const { nextDrawIndex, wall } = current
          const devTps = wall[0].length * 2
          const sideIdx = Math.floor(nextDrawIndex / devTps)
          const stackIdx = Math.floor((nextDrawIndex % devTps) / 2)
          const isTop = nextDrawIndex % 2 === 0
          const newWall = wall.map((side, s) =>
            s !== sideIdx
              ? side
              : side.map((st, i) => {
                  if (i !== stackIdx) return st
                  return isTop ? { top: null, bottom: st.bottom } : { top: st.top, bottom: null }
                })
          ) as typeof wall
          return { ...current, wall: newWall }
        })
      }
      const overflowTile = (v: number): Tile => ({
        type: 'suit',
        suit: 'bamboo',
        value: (v % 9) + 1,
      })
      w.__devSetDealingIndex = (n: number) => {
        setDealingIndex(n)
      }
      w.__devPrefillDiscardPileOverflow = () => {
        setMatch((current) => ({
          ...current,
          hands: [safeHumanHand as Match['hands'][0], ...safeNpcHands] as Match['hands'],
          discardPiles: [
            Array.from({ length: 13 }, (_, i) => overflowTile(i)), // East: 13 tiles → 2 rows
            [],
            [],
            Array.from({ length: 11 }, (_, i) => overflowTile(i)), // North: 11 tiles → 2 cols
          ],
          declaredSets: [[], [], [], []],
          pendingClaim: null,
          humanMustDiscard: false,
          status: 'playing',
          winner: null,
        }))
      }
      // 2 tiles each in West and North — enough to verify fill direction
      w.__devPrefillNpcDiscardPiles = () => {
        setMatch((current) => ({
          ...current,
          hands: [safeHumanHand as Match['hands'][0], ...safeNpcHands] as Match['hands'],
          discardPiles: [
            [],
            [],
            [overflowTile(0), overflowTile(1)], // West (top): 2 tiles
            [overflowTile(0), overflowTile(1)], // North (right): 2 tiles
          ],
          declaredSets: [[], [], [], []],
          pendingClaim: null,
          humanMustDiscard: false,
          status: 'playing',
          winner: null,
        }))
      }
      w.__devSetInitialDealer = (idx: number) => {
        startNewGame(idx, 0)
      }
      w.__devSetEastRoundLastDeal = () => {
        // East Round, 4th game: roundStartDealer = 1 (NPC South), last dealer = 0 (human/East).
        // (0+1)%4 === 1 → true → round advances to South.
        startNewGame(0, 0, 4, 1)
      }
      w.__devSetNorthRoundLastDeal = () => {
        // North Round, 4th game, dealer = North (index 3).
        // roundStartDealer = 0 (East) so the round-end condition fires correctly:
        // (3+1)%4 === 0 → true → session ends.
        startNewGame(3, 3, 4, 0)
      }
      w.__devSetSessionScores = (scores: [number, number, number, number]) => {
        setSessionScores(scores)
      }
      return () => {
        delete w.__devSetInitialDealer
        delete w.__devSetEastRoundLastDeal
        delete w.__devSetNorthRoundLastDeal
        delete w.__devSetSessionScores
        delete w.__devExhaustWall
        delete w.__devSetWinningHand
        delete w.__devSetSafeDiscardGame
        delete w.__devSetNpcWin
        delete w.__devSetNpcWestWin
        delete w.__devSetNpcNorthWin
        delete w.__devSetNpcSouthBonusTile
        delete w.__devSetWinWithDeclaredPung
        delete w.__devSetPendingPung
        delete w.__devSetPendingClaimRemainingNpcs
        delete w.__devSetPendingChow
        delete w.__devSetPendingMultiChow
        delete w.__devSetPendingMahjongDiscard
        delete w.__devSetPendingPungAndMahjong
        delete w.__devSetPendingPungAndChow
        delete w.__devSetNpcMahjongOnDiscard
        delete w.__devSetNpcPungOnDiscard
        delete w.__devSetNpcKongOnDiscard
        delete w.__devSetHumanPungLastNpc
        delete w.__devSetHumanChowLastNpc
        delete w.__devSetHumanFourPungs
        delete w.__devSetNpcDeclaredPung
        delete w.__devSetPendingKong
        delete w.__devSetConcealedKong
        delete w.__devSetPromotedKong
        delete w.__devNullNextDrawPosition
        delete w.__devSetHumanReadyToDraw
        delete w.__devSetDealingIndex
        delete w.__devPrefillDiscardPileOverflow
        delete w.__devPrefillNpcDiscardPiles
      }
    }
  }, [])

  useEffect(() => {
    const tiles = [...match.hands[0]]
    for (let i = tiles.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[tiles[i], tiles[j]] = [tiles[j], tiles[i]]
    }
    dealOrderRef.current = tiles
  }, []) // run once at mount to fix the random arrival order

  useEffect(() => {
    if (dealingIndex >= DEAL_TOTAL) return
    const timer = setTimeout(() => setDealingIndex((i) => i + 1), dealDelay)
    return () => clearTimeout(timer)
  }, [dealingIndex, dealDelay])

  // After the deal animation finishes, log the deal entry and any bonus tiles drawn during the deal
  useEffect(() => {
    if (dealingIndex !== DEAL_TOTAL) return
    if (initialDealLogQueued.current) return
    initialDealLogQueued.current = true
    const dealerName = playerNames[dealerIndex]
    const bonusEntries = match.bonusTilesEnabled
      ? ([0, 1, 2, 3] as const).flatMap((i) =>
          match.revealedBonusTiles[i].map((bt) =>
            t('actionBonusTileDraw', { name: playerNames[i], tile: bonusTileName(bt, t) })
          )
        )
      : []
    setActionLog((prev) => [...prev, t('actionDealtTiles', { name: dealerName }), ...bonusEntries])
  }, [dealingIndex])

  // After the deal animation finishes, if an NPC is the dealer they go first
  useEffect(() => {
    if (dealingIndex !== DEAL_TOTAL) return
    if (dealerIndex === 0) return
    if (initialNpcTurnQueued.current) return
    initialNpcTurnQueued.current = true
    skipNpcDrawBeforeDiscard.current = true
    setPendingNpcTurns([dealerIndex, ...[1, 2, 3].filter((n) => n > dealerIndex)])
  }, [dealingIndex, dealerIndex])

  useEffect(() => {
    if (match.status === 'playing') {
      hasAppliedPayment.current = false
      return
    }
    if (match.status === 'win' && match.winner !== null && !hasAppliedPayment.current) {
      hasAppliedPayment.current = true
      const winds = ['east', 'south', 'west', 'north'] as const
      const score = calculateScore(match.declaredSets[match.winner], match.hands[match.winner], {
        seatWind: winds[(match.winner - dealerIndex + 4) % 4],
        prevailingWind: winds[windRound],
        revealedBonusTiles: match.bonusTilesEnabled ? match.revealedBonusTiles[match.winner] : [],
      }).total
      const deltas = calculatePayments(score, match.winner)
      setSessionScores((prev) => [
        prev[0] + deltas[0],
        prev[1] + deltas[1],
        prev[2] + deltas[2],
        prev[3] + deltas[3],
      ])
      setGameHistory((prev) => [...prev, deltas as [number, number, number, number]])
      setDealerHistory((prev) => [...prev, dealerIndex])
    } else if (match.status === 'draw' && !hasAppliedPayment.current) {
      hasAppliedPayment.current = true
      setGameHistory((prev) => [...prev, [0, 0, 0, 0]])
      setDealerHistory((prev) => [...prev, dealerIndex])
    }
  }, [match.status, match.winner, match.declaredSets])

  useEffect(() => {
    if (!pendingNpcTurns || pendingNpcTurns.length === 0) return
    const [next, ...remaining] = pendingNpcTurns
    const npcDelay =
      ((window as unknown as Record<string, unknown>).__devNpcTurnDelay as number | undefined) ??
      NPC_TURN_DELAY_MS
    const timer = setTimeout(() => {
      const current = matchRef.current
      if (current.status !== 'playing') {
        setPendingNpcTurns(null)
        return
      }
      let updated = npcTurn(current, next)
      if (updated.status !== 'playing') {
        setMatch(updated)
        setPendingNpcTurns(null)
        return
      }
      if (
        updated.pendingClaim &&
        (canClaimKong(updated) ||
          canClaimPung(updated) ||
          canClaimChow(updated) ||
          canClaimMahjong(updated))
      ) {
        // Human can claim — store remaining queue so it resumes after the human's decision
        updated = {
          ...updated,
          pendingClaim: { ...updated.pendingClaim, remainingNpcTurns: remaining },
        }
        setMatch(updated)
        setPendingNpcTurns(null)
        return
      }
      if (updated.pendingClaim) updated = skipClaim(updated)
      setMatch(updated)
      setPendingNpcTurns(remaining.length > 0 ? remaining : null)
    }, npcDelay)
    return () => clearTimeout(timer)
  }, [pendingNpcTurns])

  useEffect(() => {
    // Human discards are logged explicitly in handleDiscard() to survive NPC claim overrides.
    // NPC discards from npcTurn() are always preceded by a draw, so we log the draw first.
    if (!match.lastAction) return
    if (match.lastAction === lastLoggedAction.current) return
    lastLoggedAction.current = match.lastAction
    if (match.lastAction.kind === 'discard' && match.lastAction.playerIndex === 0) return
    if (match.lastAction.kind === 'discard' && match.lastAction.playerIndex !== 0) {
      const action = match.lastAction
      const bonusEntries =
        action.drawnBonusTiles?.map((bt) =>
          t('actionBonusTileDraw', {
            name: playerNames[action.playerIndex],
            tile: bonusTileName(bt, t),
          })
        ) ?? []
      if (skipNpcDrawBeforeDiscard.current) {
        // Post-claim discard (Pung/Kong): the NPC claimed, not drew — no draw entry
        skipNpcDrawBeforeDiscard.current = false
        setActionLog((prev) => [
          ...prev,
          ...bonusEntries,
          formatAction(match.lastAction!, playerNames, t),
        ])
      } else {
        // Regular NPC turn: draw preceded the discard
        const drawEntry = formatAction(
          { kind: 'draw', playerIndex: match.lastAction.playerIndex },
          playerNames,
          t
        )
        setActionLog((prev) => [
          ...prev,
          drawEntry,
          ...bonusEntries,
          formatAction(match.lastAction!, playerNames, t),
        ])
      }
    } else if (match.lastAction.kind === 'bonus-draw') {
      const name = playerNames[match.lastAction.playerIndex]
      const entries = match.lastAction.bonusTiles.map((bt) =>
        t('actionBonusTileDraw', { name, tile: bonusTileName(bt, t) })
      )
      setActionLog((prev) => [...prev, ...entries])
    } else if (match.lastAction.kind === 'kong' && match.lastAction.playerIndex === 0) {
      // Human Kong (claimed, concealed, or promoted) is always followed by a replacement draw
      const drawEntry = formatAction({ kind: 'draw', playerIndex: 0 }, playerNames, t)
      setActionLog((prev) => [...prev, formatAction(match.lastAction!, playerNames, t), drawEntry])
    } else {
      setActionLog((prev) => [...prev, formatAction(match.lastAction!, playerNames, t)])
    }
  }, [match.lastAction])

  useEffect(() => {
    actionLogBottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [actionLog])

  useEffect(() => {
    if (match.status !== 'playing') return
    const handler = (e: BeforeUnloadEvent) => {
      e.preventDefault()
      e.returnValue = ''
    }
    window.addEventListener('beforeunload', handler)
    return () => window.removeEventListener('beforeunload', handler)
  }, [match.status])

  // Persist the match whenever it settles into a state where the human player
  // has to act (after a draw, discard, claim, or at the start of a new game/round) —
  // i.e. once the deal animation has finished and no NPC turns are in flight.
  // Only an in-progress match is saved — a finished match would be re-applied to the
  // session scores on restore (see the payment effect above), double-counting them.
  useEffect(() => {
    if (isDeal || pendingNpcTurns !== null || match.status !== 'playing') return
    saveMatchState({
      match,
      windRound,
      gameInRound,
      roundStartDealer,
      dealerIndex,
      sessionScores,
      gameHistory,
      dealerHistory,
      actionLog,
      npcNames,
    })
  }, [
    isDeal,
    pendingNpcTurns,
    match,
    windRound,
    gameInRound,
    roundStartDealer,
    dealerIndex,
    sessionScores,
    gameHistory,
    dealerHistory,
    actionLog,
    npcNames,
  ])

  useEffect(() => {
    if (!menuOpen) return
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [menuOpen])

  useEffect(() => {
    if (!settingsMenuOpen) return
    const handler = (e: MouseEvent) => {
      if (settingsMenuRef.current && !settingsMenuRef.current.contains(e.target as Node)) {
        setSettingsMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [settingsMenuOpen])

  useEffect(() => {
    if (!helpMenuOpen) return
    const handler = (e: MouseEvent) => {
      if (helpMenuRef.current && !helpMenuRef.current.contains(e.target as Node)) {
        setHelpMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [helpMenuOpen])

  function handleSetLang(newLang: Lang) {
    setLang(newLang)
    localStorage.setItem('lang', newLang)
  }

  function handleSetDifficulty(level: NpcDifficulty) {
    setMatch(setDifficulty(match, level))
    localStorage.setItem('npcDifficulty', level)
  }

  function handleNameSave(
    e: React.FocusEvent<HTMLInputElement> | React.KeyboardEvent<HTMLInputElement>
  ) {
    const value = (e.target as HTMLInputElement).value.trim()
    setHumanName(value)
    if (value) {
      localStorage.setItem('playerName', value)
    } else {
      localStorage.removeItem('playerName')
    }
    setEditingName(false)
  }

  function handleNpcNameSave(
    index: 0 | 1 | 2,
    e: React.FocusEvent<HTMLInputElement> | React.KeyboardEvent<HTMLInputElement>
  ) {
    const value = (e.target as HTMLInputElement).value.trim()
    if (value) {
      setNpcNames((prev) => {
        const next = [...prev] as [string, string, string]
        next[index] = value
        localStorage.setItem('npcNames', JSON.stringify(next))
        return next
      })
    }
    setEditingNpcIndex(null)
  }

  function handleTileClick(i: number) {
    if (isOver || match.pendingClaim) return
    if (!match.humanMustDiscard && eastHand.length !== 14 - 3 * nDeclaredSets) return
    setSelectedIndex(selectedIndex === i ? null : i)
  }

  function startNewGame(
    nextDealerIndex: number,
    nextWindRound: number,
    nextGameInRound = 1,
    nextRoundStartDealer = nextDealerIndex
  ) {
    const baseMatch = startMatch(
      nextDealerIndex,
      WIND_NAMES[nextWindRound].toLowerCase() as 'east' | 'south' | 'west' | 'north',
      bonusTilesEnabled
    )
    const newMatch = updateMatchSessionScores(
      setDifficulty(baseMatch, match.difficulty),
      sessionScores
    )
    const tiles = [...newMatch.hands[0]]
    for (let i = tiles.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[tiles[i], tiles[j]] = [tiles[j], tiles[i]]
    }
    dealOrderRef.current = tiles
    setMatch(newMatch)
    setDealerIndex(nextDealerIndex)
    setWindRound(nextWindRound)
    setGameInRound(nextGameInRound)
    setRoundStartDealer(nextRoundStartDealer)
    setDealingIndex(0)
    setSelectedIndex(null)
    setPendingNpcTurns(null)
    setNpcQueue(null)
    setDrawnTileIndex(null)
    setShowScoreDialog(false)
    setActionLog([])
    initialNpcTurnQueued.current = false
    initialDealLogQueued.current = false
  }

  function handleNextGame() {
    const dealerWon = match.winner !== null && match.winner === dealerIndex
    const nextDealer = dealerWon ? dealerIndex : (dealerIndex + 1) % 4
    // Round ends when the next natural dealer would wrap back to the player who started
    // the round — i.e. all 4 players have had at least one initial deal this round.
    const roundAdvances = !dealerWon && (dealerIndex + 1) % 4 === roundStartDealer
    const nextWindRound = roundAdvances ? (windRound + 1) % 4 : windRound
    const nextGameInRound = roundAdvances ? 1 : dealerWon ? gameInRound : gameInRound + 1
    // roundStartDealer resets to the first dealer of the new round; otherwise it stays.
    const nextRoundStartDealer = roundAdvances ? nextDealer : roundStartDealer
    if (roundAdvances && windRound === 3) {
      setSessionOver(true)
      return
    }
    startNewGame(nextDealer, nextWindRound, nextGameInRound, nextRoundStartDealer)
  }

  function executeNewSession() {
    const newDealer = Math.floor(Math.random() * 4)
    const freshNpcNames = pickNpcNames()
    setSessionOver(false)
    setSessionScores([0, 0, 0, 0])
    setGameHistory([])
    setDealerHistory([])
    setWindRound(0)
    setShowNewSessionConfirm(false)
    setNpcNames(freshNpcNames)
    localStorage.setItem('npcNames', JSON.stringify(freshNpcNames))
    startNewGame(newDealer, 0, 1)
  }

  function handleNewSession() {
    setShowNewSessionConfirm(true)
    setMenuOpen(false)
  }

  function handleDraw() {
    setMatch((current) => {
      const oldHand = current.hands[0]
      const { match: next } = drawTile(current)
      setDrawnTileIndex(findInsertedIndex(oldHand, next.hands[0]))
      return next
    })
  }

  function handleMahjong() {
    if (hasPendingMahjong) {
      setMatch((current) => claimMahjong(current))
    } else {
      setMatch((current) => declareMahjong(current))
    }
  }

  function handleDiscard() {
    if (selectedIndex === null) return
    setNpcQueue(null)

    // Compute post-discard state synchronously (NPC claims on the human discard are instant)
    let post = discardTile(match, selectedIndex)
    // Capture the text value immediately — the `post` variable is reassigned below for NPC claims,
    // so a closure over `post.lastAction` would log the wrong (NPC's) entry.
    const humanDiscardEntry = formatAction(post.lastAction!, playerNames, t)
    setActionLog((prev) => [...prev, humanDiscardEntry])
    let nextQueue: number[] | null = [1, 2, 3]

    for (const npcIdx of [1, 2, 3] as const) {
      if (npcCanClaimMahjong(post, npcIdx)) {
        post = npcClaimMahjong(post, npcIdx)
        nextQueue = null
        break
      }
    }
    if (nextQueue !== null) {
      for (const npcIdx of [1, 2, 3] as const) {
        if (npcCanClaimKong(post, npcIdx)) {
          setActionLog((prev) => [
            ...prev,
            formatAction({ kind: 'kong', playerIndex: npcIdx }, playerNames, t),
          ])
          post = npcClaimKong(post, npcIdx)
          skipNpcDrawBeforeDiscard.current = true
          const remaining = ([1, 2, 3] as const).filter((n) => n > npcIdx)
          if (post.status !== 'playing') {
            nextQueue = null
          } else if (
            post.pendingClaim &&
            (canClaimKong(post) ||
              canClaimPung(post) ||
              canClaimChow(post) ||
              canClaimMahjong(post))
          ) {
            post = { ...post, pendingClaim: { ...post.pendingClaim, remainingNpcTurns: remaining } }
            nextQueue = null
          } else {
            if (post.pendingClaim) post = skipClaim(post)
            nextQueue = remaining
          }
          break
        }
      }
    }
    if (nextQueue !== null) {
      for (const npcIdx of [1, 2, 3] as const) {
        if (npcCanClaimPung(post, npcIdx)) {
          setActionLog((prev) => [
            ...prev,
            formatAction({ kind: 'pung', playerIndex: npcIdx }, playerNames, t),
          ])
          post = npcClaimPung(post, npcIdx)
          skipNpcDrawBeforeDiscard.current = true
          const remaining = ([1, 2, 3] as const).filter((n) => n > npcIdx)
          if (post.status !== 'playing') {
            nextQueue = null
          } else if (
            post.pendingClaim &&
            (canClaimKong(post) ||
              canClaimPung(post) ||
              canClaimChow(post) ||
              canClaimMahjong(post))
          ) {
            post = { ...post, pendingClaim: { ...post.pendingClaim, remainingNpcTurns: remaining } }
            nextQueue = null
          } else {
            if (post.pendingClaim) post = skipClaim(post)
            nextQueue = remaining
          }
          break
        }
      }
    }

    // Chow has lowest priority and can only be claimed by NPC1 (the human's left-hand neighbor).
    if (nextQueue !== null) {
      if (npcCanClaimChow(post, 1)) {
        setActionLog((prev) => [
          ...prev,
          formatAction({ kind: 'chow', playerIndex: 1 }, playerNames, t),
        ])
        post = npcClaimChow(post, 1)
        skipNpcDrawBeforeDiscard.current = true
        const remaining = ([2, 3] as const).filter(() => true)
        if (post.status !== 'playing') {
          nextQueue = null
        } else if (
          post.pendingClaim &&
          (canClaimKong(post) || canClaimPung(post) || canClaimChow(post) || canClaimMahjong(post))
        ) {
          post = { ...post, pendingClaim: { ...post.pendingClaim, remainingNpcTurns: remaining } }
          nextQueue = null
        } else {
          if (post.pendingClaim) post = skipClaim(post)
          nextQueue = remaining
        }
      }
    }

    setMatch(post)
    setPendingNpcTurns(nextQueue && nextQueue.length > 0 ? nextQueue : null)
    setSelectedIndex(null)
    setDrawnTileIndex(null)
  }

  function handleClaimKong() {
    const remaining = match.pendingClaim?.remainingNpcTurns ?? []
    setNpcQueue(remaining.length > 0 ? remaining : null)
    const oldHand = match.hands[0]
    setMatch((current) => {
      const next = claimKong(current)
      const newHand = next.hands[0]
      const oldCopy = [...oldHand]
      let replacementIdx = newHand.length - 1
      for (let i = 0; i < newHand.length; i++) {
        const tileJson = JSON.stringify(newHand[i])
        const oldIdx = oldCopy.findIndex((t) => JSON.stringify(t) === tileJson)
        if (oldIdx === -1) {
          replacementIdx = i
          break
        }
        oldCopy.splice(oldIdx, 1)
      }
      setDrawnTileIndex(replacementIdx)
      return next
    })
    setSelectedIndex(null)
  }

  function handleDeclareConcealedKong() {
    setMatch((current) => declareConcealedKong(current))
    setSelectedIndex(null)
  }

  function handleDeclarePromotedKong() {
    const oldHand = match.hands[0]
    setMatch((current) => {
      const next = declarePromotedKong(current)
      const newHand = next.hands[0]
      const oldCopy = [...oldHand]
      let replacementIdx = newHand.length - 1
      for (let i = 0; i < newHand.length; i++) {
        const tileJson = JSON.stringify(newHand[i])
        const oldIdx = oldCopy.findIndex((t) => JSON.stringify(t) === tileJson)
        if (oldIdx === -1) {
          replacementIdx = i
          break
        }
        oldCopy.splice(oldIdx, 1)
      }
      setDrawnTileIndex(replacementIdx)
      return next
    })
    setSelectedIndex(null)
  }

  function handleClaimPung() {
    const remaining = match.pendingClaim?.remainingNpcTurns ?? []
    setNpcQueue(remaining.length > 0 ? remaining : null)
    setMatch((current) => claimPung(current))
    setSelectedIndex(null)
  }

  function handleClaimChow(sequenceIndex: number) {
    const remaining = match.pendingClaim?.remainingNpcTurns ?? []
    setNpcQueue(remaining.length > 0 ? remaining : null)
    setMatch((current) => claimChow(current, sequenceIndex))
    setSelectedIndex(null)
  }

  function handleSkipClaim() {
    const remaining = match.pendingClaim?.remainingNpcTurns ?? []
    setMatch(skipClaim(match))
    setPendingNpcTurns(remaining.length > 0 ? remaining : null)
  }

  function onMenuButtonEnter(menuId: string, open: () => void) {
    const currentlyOpen = menuOpen
      ? 'match'
      : settingsMenuOpen
        ? 'settings'
        : helpMenuOpen
          ? 'help'
          : null
    if (currentlyOpen && currentlyOpen !== menuId) {
      setMenuOpen(false)
      setSettingsMenuOpen(false)
      setHelpMenuOpen(false)
      open()
    }
  }

  return (
    <div className="app-root">
      <header className="app-header">
        <div
          className="app-header-menu"
          ref={menuRef}
          onMouseEnter={() => onMenuButtonEnter('match', () => setMenuOpen(true))}
        >
          <button
            data-testid="menu-button"
            className="menu-button"
            onClick={() => setMenuOpen((o) => !o)}
          >
            {t('menuMatch')}
          </button>
          {menuOpen && (
            <ul data-testid="menu-dropdown" className="menu-dropdown">
              <li>
                <button
                  data-testid="menu-item-new-session"
                  className="menu-item"
                  onClick={handleNewSession}
                >
                  {t('menuNewSession')}
                </button>
              </li>
              <li>
                <button
                  data-testid="menu-item-detailed-score"
                  className="menu-item"
                  onClick={() => {
                    setShowDetailedScore(true)
                    setMenuOpen(false)
                  }}
                >
                  {t('menuDetailedScore')}
                </button>
              </li>
            </ul>
          )}
        </div>
        <div
          className="app-header-menu"
          ref={settingsMenuRef}
          onMouseEnter={() => onMenuButtonEnter('settings', () => setSettingsMenuOpen(true))}
        >
          <button
            data-testid="settings-menu-button"
            className="menu-button"
            onClick={() => setSettingsMenuOpen((o) => !o)}
          >
            {t('menuSettings')}
          </button>
          {settingsMenuOpen && (
            <ul
              data-testid="settings-menu-dropdown"
              className="menu-dropdown settings-menu-dropdown"
            >
              <li>
                <button
                  data-testid="menu-item-change-name"
                  className="menu-item"
                  onClick={() => {
                    setEditingName(true)
                    setSettingsMenuOpen(false)
                  }}
                >
                  {t('menuChangeName')}
                </button>
              </li>
              <li role="separator" className="settings-separator" />
              <li className="settings-caption">{t('settingsNpcDifficulty')}</li>
              <li>
                <button
                  data-testid="difficulty-option-random"
                  data-selected={match.difficulty === 'random' ? 'true' : 'false'}
                  className="menu-item"
                  onClick={() => {
                    handleSetDifficulty('random')
                    setSettingsMenuOpen(false)
                  }}
                >
                  {t('diffRandom')}
                  {match.difficulty === 'random' ? ' ✓' : ''}
                </button>
              </li>
              <li>
                <button
                  data-testid="difficulty-option-defensive"
                  data-selected={match.difficulty === 'defensive' ? 'true' : 'false'}
                  className="menu-item"
                  onClick={() => {
                    handleSetDifficulty('defensive')
                    setSettingsMenuOpen(false)
                  }}
                >
                  {t('diffDefensive')}
                  {match.difficulty === 'defensive' ? ' ✓' : ''}
                </button>
              </li>
              <li>
                <button
                  data-testid="difficulty-option-offensive"
                  data-selected={match.difficulty === 'offensive' ? 'true' : 'false'}
                  className="menu-item"
                  onClick={() => {
                    handleSetDifficulty('offensive')
                    setSettingsMenuOpen(false)
                  }}
                >
                  {t('diffOffensive')}
                  {match.difficulty === 'offensive' ? ' ✓' : ''}
                </button>
              </li>
              <li>
                <button
                  data-testid="difficulty-option-expert"
                  data-selected={match.difficulty === 'expert' ? 'true' : 'false'}
                  className="menu-item"
                  onClick={() => {
                    handleSetDifficulty('expert')
                    setSettingsMenuOpen(false)
                  }}
                >
                  {t('diffExpert')}
                  {match.difficulty === 'expert' ? ' ✓' : ''}
                </button>
              </li>
              <li role="separator" className="settings-separator" />
              <li className="settings-caption">{t('settingsLanguage')}</li>
              <li>
                <button
                  data-testid="language-option-de"
                  data-selected={lang === 'de' ? 'true' : 'false'}
                  className="menu-item"
                  onClick={() => {
                    handleSetLang('de')
                    setSettingsMenuOpen(false)
                  }}
                >
                  🇩🇪 Deutsch{lang === 'de' ? ' ✓' : ''}
                </button>
              </li>
              <li>
                <button
                  data-testid="language-option-en"
                  data-selected={lang === 'en' ? 'true' : 'false'}
                  className="menu-item"
                  onClick={() => {
                    handleSetLang('en')
                    setSettingsMenuOpen(false)
                  }}
                >
                  🇬🇧 English{lang === 'en' ? ' ✓' : ''}
                </button>
              </li>
              <li role="separator" className="settings-separator" />
              <li>
                <button
                  data-testid="bonus-tiles-toggle"
                  data-enabled={bonusTilesEnabled ? 'true' : 'false'}
                  className="menu-item"
                  onClick={() => {
                    const next = !bonusTilesEnabled
                    setBonusTilesEnabled(next)
                    localStorage.setItem('bonusTilesEnabled', String(next))
                    setSettingsMenuOpen(false)
                  }}
                >
                  {t('settingsBonusTiles')}
                  {bonusTilesEnabled ? ' ✓' : ''}
                </button>
              </li>
            </ul>
          )}
        </div>
        <div
          className="app-header-menu"
          ref={helpMenuRef}
          onMouseEnter={() => onMenuButtonEnter('help', () => setHelpMenuOpen(true))}
        >
          <button
            data-testid="help-menu-button"
            className="menu-button"
            onClick={() => setHelpMenuOpen((o) => !o)}
          >
            {t('menuHelp')}
          </button>
          {helpMenuOpen && (
            <ul data-testid="help-menu-dropdown" className="menu-dropdown">
              <li>
                <button
                  data-testid="help-menu-item-about"
                  className="menu-item"
                  onClick={() => {
                    setShowAbout(true)
                    setHelpMenuOpen(false)
                  }}
                >
                  {t('menuAbout')}
                </button>
              </li>
              <li>
                <button
                  data-testid="help-menu-item-rules"
                  className="menu-item"
                  onClick={() => {
                    setShowRules(true)
                    setHelpMenuOpen(false)
                  }}
                >
                  {t('menuRules')}
                </button>
              </li>
            </ul>
          )}
        </div>
        <span data-testid="round-indicator" className="round-indicator">
          {roundName}
        </span>
        <span
          data-testid="deal-position"
          className="deal-position"
          title={t('dealPositionTooltip', { pos: t(DEAL_KEYS[gameInRound - 1]) })}
        >
          {t(DEAL_KEYS[gameInRound - 1])}
        </span>
      </header>
      <div className="game-layout">
        {sessionOver && (
          <div data-testid="session-over-overlay" className="session-over-overlay">
            <SessionOverBanner
              sessionScores={sessionScores}
              playerNames={playerNames}
              onNewSession={executeNewSession}
              lang={lang}
            />
          </div>
        )}
        <div
          data-testid="game-board"
          data-dealing={isDeal ? 'true' : 'false'}
          data-pending-npc-turns={pendingNpcTurns ? 'true' : 'false'}
          className="game-board"
        >
          {/* Top: West NPC */}
          <div
            className={`player-area player-area--top${npcWinner === 2 ? ' player-area--won' : ''}`}
            data-active={activeTurnIndex === 2 ? 'true' : 'false'}
            {...(npcWinner === 2 ? { 'data-testid': 'winning-npc-hand' } : {})}
          >
            <div data-testid="player-label" data-wind="West" className="player-label">
              {editingNpcIndex === 1 ? (
                <input
                  data-testid="npc-name-input"
                  className="player-name-input"
                  defaultValue={npcNames[1]}
                  autoFocus
                  onBlur={(e) => handleNpcNameSave(1, e)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') e.currentTarget.blur()
                  }}
                />
              ) : (
                <span
                  data-testid="npc-name"
                  className="player-name"
                  onClick={() => setEditingNpcIndex(1)}
                >
                  {npcNames[1]}
                </span>
              )}{' '}
              · {seatWind(2, dealerIndex, t)} ·{' '}
              <span data-testid="player-score" data-wind="West">
                {sessionScores[2]} {t('pts')}
              </span>
              {dealerIndex === 2 && (
                <span data-testid="dealer-indicator" className="dealer-indicator">
                  {t('dealer')}
                </span>
              )}
            </div>
            <div className="player-npc-area">
              <div
                data-testid="npc-declared-sets"
                data-wind="West"
                className="npc-declared-sets npc-declared-sets--row"
              >
                {match.declaredSets[2].map((set, i) => (
                  <div key={i} className="npc-declared-set">
                    {set.tiles.map((tile, j) => (
                      <TileImg key={j} tile={tile} faceUp={true} orientation="s" />
                    ))}
                  </div>
                ))}
              </div>
              <div data-testid="player-npc" className="player-npc player-top">
                {npcWinner === 2
                  ? (decomposeWinningHand(westHand) ?? { melds: [], pair: [] }).melds
                      .concat([(decomposeWinningHand(westHand) ?? { melds: [], pair: [] }).pair])
                      .map((group, g) => (
                        <div key={g} data-testid="hand-group" className="hand-group">
                          {group.map((tile, i) => (
                            <TileImg key={i} tile={tile} faceUp={true} orientation="s" />
                          ))}
                        </div>
                      ))
                  : westHand
                      .slice(
                        0,
                        isDeal ? tilesDealtByStep(2, dealingIndex, dealerIndex) : westHand.length
                      )
                      .map((tile, i) => (
                        <TileImg key={i} tile={tile} faceUp={false} orientation="s" />
                      ))}
              </div>
              {match.bonusTilesEnabled && (
                <div
                  data-testid="revealed-bonus-tiles"
                  data-player-index={2}
                  className="revealed-bonus-tiles"
                >
                  {match.revealedBonusTiles[2].map((bt, i) => (
                    <img
                      key={i}
                      src={tileImageSrc(bt, 's')}
                      alt=""
                      className="revealed-bonus-tile"
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="board-middle">
            {/* Left: South NPC */}
            <div
              className={`player-area player-area--side${npcWinner === 1 ? ' player-area--won' : ''}`}
              data-active={activeTurnIndex === 1 ? 'true' : 'false'}
              {...(npcWinner === 1 ? { 'data-testid': 'winning-npc-hand' } : {})}
            >
              <div
                data-testid="player-label"
                data-wind="South"
                className="player-label player-label--side"
              >
                {editingNpcIndex === 0 ? (
                  <input
                    data-testid="npc-name-input"
                    className="player-name-input"
                    defaultValue={npcNames[0]}
                    autoFocus
                    onBlur={(e) => handleNpcNameSave(0, e)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') e.currentTarget.blur()
                    }}
                  />
                ) : (
                  <span
                    data-testid="npc-name"
                    className="player-name"
                    onClick={() => setEditingNpcIndex(0)}
                  >
                    {npcNames[0]}
                  </span>
                )}
                <span>{seatWind(1, dealerIndex, t)}</span>
                <span data-testid="player-score" data-wind="South">
                  {sessionScores[1]} {t('pts')}
                </span>
                {dealerIndex === 1 && (
                  <span data-testid="dealer-indicator" className="dealer-indicator">
                    Dealer
                  </span>
                )}
              </div>
              <div className="player-npc-area player-npc-area--col">
                {match.bonusTilesEnabled && (
                  <div
                    data-testid="revealed-bonus-tiles"
                    data-player-index={1}
                    className="revealed-bonus-tiles"
                  >
                    {match.revealedBonusTiles[1].map((bt, i) => (
                      <img
                        key={i}
                        src={tileImageSrc(bt, 'e')}
                        alt=""
                        className="revealed-bonus-tile"
                      />
                    ))}
                  </div>
                )}
                <div
                  data-testid="npc-declared-sets"
                  data-wind="South"
                  className="npc-declared-sets npc-declared-sets--col"
                >
                  {match.declaredSets[1].map((set, i) => (
                    <div key={i} className="npc-declared-set">
                      {set.tiles.map((tile, j) => (
                        <TileImg key={j} tile={tile} faceUp={true} orientation="e" />
                      ))}
                    </div>
                  ))}
                </div>
                <div data-testid="player-npc" className="player-npc player-side">
                  {npcWinner === 1
                    ? (decomposeWinningHand(southHand) ?? { melds: [], pair: [] }).melds
                        .concat([(decomposeWinningHand(southHand) ?? { melds: [], pair: [] }).pair])
                        .map((group, g) => (
                          <div key={g} data-testid="hand-group" className="hand-group">
                            {group.map((tile, i) => (
                              <TileImg key={i} tile={tile} faceUp={true} orientation="e" />
                            ))}
                          </div>
                        ))
                    : southHand
                        .slice(
                          0,
                          isDeal ? tilesDealtByStep(1, dealingIndex, dealerIndex) : southHand.length
                        )
                        .map((tile, i) => (
                          <TileImg key={i} tile={tile} faceUp={false} orientation="e" />
                        ))}
                </div>
              </div>
            </div>

            {/* Centre: rectangular wall */}
            <WallDisplay
              wall={displayWall}
              discardPiles={match.discardPiles}
              tileCount={tileCount}
              lastDiscardPlayerIndex={match.lastDiscardPlayerIndex}
              lang={lang}
            />

            {/* Right: North NPC */}
            <div
              className={`player-area player-area--side${npcWinner === 3 ? ' player-area--won' : ''}`}
              data-active={activeTurnIndex === 3 ? 'true' : 'false'}
              {...(npcWinner === 3 ? { 'data-testid': 'winning-npc-hand' } : {})}
            >
              <div
                data-testid="player-label"
                data-wind="North"
                className="player-label player-label--side"
              >
                {editingNpcIndex === 2 ? (
                  <input
                    data-testid="npc-name-input"
                    className="player-name-input"
                    defaultValue={npcNames[2]}
                    autoFocus
                    onBlur={(e) => handleNpcNameSave(2, e)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') e.currentTarget.blur()
                    }}
                  />
                ) : (
                  <span
                    data-testid="npc-name"
                    className="player-name"
                    onClick={() => setEditingNpcIndex(2)}
                  >
                    {npcNames[2]}
                  </span>
                )}
                <span>{seatWind(3, dealerIndex, t)}</span>
                <span data-testid="player-score" data-wind="North">
                  {sessionScores[3]} {t('pts')}
                </span>
                {dealerIndex === 3 && (
                  <span data-testid="dealer-indicator" className="dealer-indicator">
                    Dealer
                  </span>
                )}
              </div>
              <div className="player-npc-area player-npc-area--col">
                <div
                  data-testid="npc-declared-sets"
                  data-wind="North"
                  className="npc-declared-sets npc-declared-sets--col"
                >
                  {match.declaredSets[3].map((set, i) => (
                    <div key={i} className="npc-declared-set">
                      {set.tiles.map((tile, j) => (
                        <TileImg key={j} tile={tile} faceUp={true} orientation="w" />
                      ))}
                    </div>
                  ))}
                </div>
                <div data-testid="player-npc" className="player-npc player-side">
                  {npcWinner === 3
                    ? (decomposeWinningHand(northHand) ?? { melds: [], pair: [] }).melds
                        .concat([(decomposeWinningHand(northHand) ?? { melds: [], pair: [] }).pair])
                        .map((group, g) => (
                          <div key={g} data-testid="hand-group" className="hand-group">
                            {group.map((tile, i) => (
                              <TileImg key={i} tile={tile} faceUp={true} orientation="w" />
                            ))}
                          </div>
                        ))
                    : northHand
                        .slice(
                          0,
                          isDeal ? tilesDealtByStep(3, dealingIndex, dealerIndex) : northHand.length
                        )
                        .map((tile, i) => (
                          <TileImg key={i} tile={tile} faceUp={false} orientation="w" />
                        ))}
                </div>
                {match.bonusTilesEnabled && (
                  <div
                    data-testid="revealed-bonus-tiles"
                    data-player-index={3}
                    className="revealed-bonus-tiles"
                  >
                    {match.revealedBonusTiles[3].map((bt, i) => (
                      <img
                        key={i}
                        src={tileImageSrc(bt, 'w')}
                        alt=""
                        className="revealed-bonus-tile"
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Mobile NPC strips — hidden on desktop via CSS; order: left → top → right (clockwise) */}
          <div className="mobile-npc-strips">
            <MobileNpcStrip
              name={npcNames[0]}
              windLabel={seatWind(1, dealerIndex, t)}
              concealedTiles={
                isDeal
                  ? Array(tilesDealtByStep(1, dealingIndex, dealerIndex)).fill({
                      type: 'suit',
                      suit: 'bamboo',
                      value: 1,
                    })
                  : southHand
              }
              declaredSets={match.declaredSets[1]}
              revealedBonusTiles={match.revealedBonusTiles[1]}
              bonusTilesEnabled={match.bonusTilesEnabled}
              isActive={activeTurnIndex === 1}
              isDealer={dealerIndex === 1}
              isWinner={npcWinner === 1}
              score={sessionScores[1]}
              player="south"
            />
            <MobileNpcStrip
              name={npcNames[1]}
              windLabel={seatWind(2, dealerIndex, t)}
              concealedTiles={
                isDeal
                  ? Array(tilesDealtByStep(2, dealingIndex, dealerIndex)).fill({
                      type: 'suit',
                      suit: 'bamboo',
                      value: 1,
                    })
                  : westHand
              }
              declaredSets={match.declaredSets[2]}
              revealedBonusTiles={match.revealedBonusTiles[2]}
              bonusTilesEnabled={match.bonusTilesEnabled}
              isActive={activeTurnIndex === 2}
              isDealer={dealerIndex === 2}
              isWinner={npcWinner === 2}
              score={sessionScores[2]}
              player="west"
            />
            <MobileNpcStrip
              name={npcNames[2]}
              windLabel={seatWind(3, dealerIndex, t)}
              concealedTiles={
                isDeal
                  ? Array(tilesDealtByStep(3, dealingIndex, dealerIndex)).fill({
                      type: 'suit',
                      suit: 'bamboo',
                      value: 1,
                    })
                  : northHand
              }
              declaredSets={match.declaredSets[3]}
              revealedBonusTiles={match.revealedBonusTiles[3]}
              bonusTilesEnabled={match.bonusTilesEnabled}
              isActive={activeTurnIndex === 3}
              isDealer={dealerIndex === 3}
              isWinner={npcWinner === 3}
              score={sessionScores[3]}
              player="north"
            />
          </div>

          {/* Mobile discard area — summary or in-flow history panel, hidden on desktop */}
          {showDiscardHistory ? (
            <DiscardHistoryOverlay
              discardPiles={match.discardPiles}
              playerLabels={{
                west: `${npcNames[1]} · ${seatWind(2, dealerIndex, t)}`,
                south: `${npcNames[0]} · ${seatWind(1, dealerIndex, t)}`,
                north: `${npcNames[2]} · ${seatWind(3, dealerIndex, t)}`,
                east: `${humanName || t('you')} · ${seatWind(0, dealerIndex, t)}`,
              }}
              lang={lang}
              onClose={() => setShowDiscardHistory(false)}
            />
          ) : (
            <MobileDiscardSummary
              discardPiles={match.discardPiles}
              playerNames={{
                west: npcNames[1],
                south: npcNames[0],
                north: npcNames[2],
                east: humanName || t('you'),
              }}
              tileCount={tileCount}
              lang={lang}
              onOpen={() => setShowDiscardHistory(true)}
            />
          )}

          {/* Bottom: human player (East, dealer) */}
          <div
            className={`player-area player-area--bottom${isHumanWinner ? ' player-area--won' : ''}`}
            data-active={activeTurnIndex === 0 ? 'true' : 'false'}
            {...(isHumanWinner ? { 'data-testid': 'winning-hand' } : {})}
          >
            <div data-testid="player-label" data-wind="East" className="player-label">
              {editingName ? (
                <input
                  data-testid="player-name-input"
                  className="player-name-input"
                  defaultValue={humanName}
                  autoFocus
                  onBlur={handleNameSave}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') e.currentTarget.blur()
                  }}
                />
              ) : (
                <span
                  data-testid="player-name"
                  className="player-name"
                  onClick={() => setEditingName(true)}
                >
                  {humanName || t('you')}
                </span>
              )}{' '}
              · {seatWind(0, dealerIndex, t)} ·{' '}
              <span data-testid="player-score" data-wind="East">
                {sessionScores[0]} {t('pts')}
              </span>
              {dealerIndex === 0 && (
                <span data-testid="dealer-indicator" className="dealer-indicator">
                  {t('dealer')}
                </span>
              )}
            </div>
            <div data-testid="player-human" className="player-human">
              {match.bonusTilesEnabled && (
                <div
                  data-testid="revealed-bonus-tiles"
                  data-player-index={0}
                  className="revealed-bonus-tiles"
                >
                  {match.revealedBonusTiles[0].map((bt, i) => (
                    <img
                      key={i}
                      src={tileImageSrc(bt, 'n')}
                      alt=""
                      className="revealed-bonus-tile"
                    />
                  ))}
                </div>
              )}
              <div data-testid="declared-sets" className="declared-sets">
                {match.declaredSets[0].map((set, i) => (
                  <div key={i} data-testid="declared-set" className="declared-set">
                    {set.tiles.map((tile, j) => (
                      <TileImg
                        key={j}
                        tile={tile}
                        faceUp={!set.concealed || j === 0 || j === set.tiles.length - 1}
                        orientation="n"
                      />
                    ))}
                  </div>
                ))}
              </div>
              {(isDeal
                ? sortHand(
                    dealOrderRef.current.slice(0, tilesDealtByStep(0, dealingIndex, dealerIndex))
                  )
                : eastHand
              ).map((tile, i) => (
                <span
                  key={i}
                  data-testid="tile-in-hand"
                  data-selected={selectedIndex === i ? 'true' : 'false'}
                  data-drawn={drawnTileIndex === i ? 'true' : 'false'}
                  className={[
                    'tile-in-hand',
                    canSelectTile ? 'tile-in-hand--clickable' : '',
                    selectedIndex === i ? 'tile-in-hand--selected' : '',
                    drawnTileIndex === i ? 'tile-in-hand--drawn' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  onClick={() => handleTileClick(i)}
                >
                  <TileImg tile={tile} faceUp={true} orientation="n" />
                </span>
              ))}
            </div>
          </div>

          {isHumanWinner && (
            <div data-testid="win-banner" className="game-over-banner game-over-banner--win">
              <div className="win-banner__title">
                {t('humanWinBanner', { name: humanName || t('you') })}
              </div>
              <div className="win-banner__score-row">
                <span data-testid="banner-score" className="win-banner__total">
                  {
                    calculateScore(match.declaredSets[0], match.hands[0], {
                      seatWind: WIND_NAMES[
                        (0 - dealerIndex + 4) % 4
                      ].toLowerCase() as ScoreContext['seatWind'],
                      prevailingWind: WIND_NAMES[
                        windRound
                      ].toLowerCase() as ScoreContext['prevailingWind'],
                      revealedBonusTiles: match.bonusTilesEnabled
                        ? match.revealedBonusTiles[0]
                        : [],
                    }).total
                  }{' '}
                  {t('pts')}
                </span>
                <button className="btn-view-score" onClick={() => setShowScoreDialog(true)}>
                  {t('btnScoreBreakdown')}
                </button>
                <button
                  data-testid="btn-next-game"
                  className="btn-view-score"
                  onClick={handleNextGame}
                >
                  {t('btnNextGame')}
                </button>
              </div>
            </div>
          )}
          {npcWinner !== null && (
            <div data-testid="win-banner" className="game-over-banner game-over-banner--win">
              <div className="win-banner__title">
                {t('npcWinBanner', { name: playerNames[npcWinner] })}
              </div>
              <div className="win-banner__score-row">
                <span data-testid="banner-score" className="win-banner__total">
                  {
                    calculateScore(match.declaredSets[npcWinner], match.hands[npcWinner], {
                      seatWind: WIND_NAMES[
                        (npcWinner - dealerIndex + 4) % 4
                      ].toLowerCase() as ScoreContext['seatWind'],
                      prevailingWind: WIND_NAMES[
                        windRound
                      ].toLowerCase() as ScoreContext['prevailingWind'],
                      revealedBonusTiles: match.bonusTilesEnabled
                        ? match.revealedBonusTiles[npcWinner]
                        : [],
                    }).total
                  }{' '}
                  {t('pts')}
                </span>
                <button className="btn-view-score" onClick={() => setShowScoreDialog(true)}>
                  {t('btnScoreBreakdown')}
                </button>
                <button
                  data-testid="btn-next-game"
                  className="btn-view-score"
                  onClick={handleNextGame}
                >
                  {t('btnNextGame')}
                </button>
              </div>
            </div>
          )}
          {showScoreDialog && (
            <ScoreDialog
              sets={isHumanWinner ? match.declaredSets[0] : match.declaredSets[npcWinner ?? 0]}
              hand={isHumanWinner ? match.hands[0] : match.hands[npcWinner ?? 0]}
              winnerIndex={npcWinner ?? 0}
              humanName={humanName}
              playerNames={playerNames}
              scoreContext={{
                seatWind: WIND_NAMES[
                  ((npcWinner ?? 0) - dealerIndex + 4) % 4
                ].toLowerCase() as ScoreContext['seatWind'],
                prevailingWind: WIND_NAMES[
                  windRound
                ].toLowerCase() as ScoreContext['prevailingWind'],
                revealedBonusTiles: match.bonusTilesEnabled
                  ? match.revealedBonusTiles[isHumanWinner ? 0 : (npcWinner ?? 0)]
                  : [],
              }}
              onClose={() => setShowScoreDialog(false)}
              lang={lang}
            />
          )}
          {showDetailedScore && (
            <DetailedScoreDialog
              gameHistory={gameHistory}
              dealerHistory={dealerHistory}
              sessionScores={sessionScores}
              playerNames={playerNames}
              onClose={() => setShowDetailedScore(false)}
              lang={lang}
            />
          )}
          {showNewSessionConfirm && (
            <NewSessionConfirmDialog
              onConfirm={executeNewSession}
              onCancel={() => setShowNewSessionConfirm(false)}
              lang={lang}
            />
          )}
          {showRules && <RulesPage onClose={() => setShowRules(false)} lang={lang} />}
          {showAbout && <AboutDialog onClose={() => setShowAbout(false)} lang={lang} />}
          {match.status === 'draw' && (
            <div data-testid="draw-banner" className="game-over-banner">
              {t('drawBanner')}
              <button
                data-testid="btn-next-game"
                className="btn-new-match-draw"
                onClick={handleNextGame}
              >
                {t('btnNextGame')}
              </button>
            </div>
          )}
          {!isOver && (
            <div className="action-bar">
              {canMahjong && (
                <button
                  data-testid="btn-mahjong"
                  className="btn-action btn-mahjong"
                  onClick={handleMahjong}
                >
                  {t('btnMahjong')}
                </button>
              )}
              {hasConcealedKong && (
                <button
                  data-testid="btn-concealed-kong"
                  className="btn-action btn-kong"
                  onClick={handleDeclareConcealedKong}
                >
                  {t('btnConcealedKong')}
                </button>
              )}
              {hasPromotedKong && (
                <button
                  data-testid="btn-promoted-kong"
                  className="btn-action btn-kong"
                  onClick={handleDeclarePromotedKong}
                >
                  {t('btnPromoteKong')}
                </button>
              )}
              {hasPendingKong && (
                <button
                  data-testid="btn-kong"
                  className="btn-action btn-kong"
                  onClick={handleClaimKong}
                >
                  {t('btnKong')}
                </button>
              )}
              {hasPendingPung && (
                <button
                  data-testid="btn-pung"
                  className="btn-action btn-pung"
                  onClick={handleClaimPung}
                >
                  {t('btnPung')}
                </button>
              )}
              {chowSequences.map((seq, idx) => (
                <button
                  key={idx}
                  data-testid="btn-chow"
                  data-sequence-index={idx}
                  className="btn-action btn-chow"
                  onClick={() => handleClaimChow(idx)}
                >
                  {chowSequences.length > 1
                    ? `${t('btnChow')} ${chowSequenceLabel(seq)}`
                    : t('btnChow')}
                </button>
              ))}
              {(hasPendingKong || hasPendingPung || hasPendingChow || hasPendingMahjong) && (
                <button data-testid="btn-skip" className="btn-action" onClick={handleSkipClaim}>
                  {t('btnSkip')}
                </button>
              )}
              {showDiscard && (
                <button data-testid="btn-discard" className="btn-action" onClick={handleDiscard}>
                  {t('btnDiscard')}
                </button>
              )}
              {canDraw && (
                <button data-testid="btn-draw" className="btn-action btn-draw" onClick={handleDraw}>
                  {t('btnDraw')}
                </button>
              )}
            </div>
          )}
        </div>
        <div className="action-log-panel">
          <div data-testid="action-log" className="action-log">
            <div className="action-log-header">{t('actionLogHeader')}</div>
            <ul className="action-log-list">
              {actionLog.map((entry, i) => (
                <li
                  key={i}
                  ref={i === actionLog.length - 1 ? actionLogBottomRef : null}
                  data-testid="action-log-entry"
                  className="action-log-entry"
                >
                  {entry}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
