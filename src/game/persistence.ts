import type { Match } from './match'

export const SAVED_MATCH_KEY = 'savedMatch'
export const SAVED_MATCH_VERSION = 1

export interface SavedMatchState {
  version: number
  match: Match
  windRound: number
  gameInRound: number
  roundStartDealer: number
  dealerIndex: number
  sessionScores: [number, number, number, number]
  gameHistory: [number, number, number, number][]
  dealerHistory: number[]
  actionLog: string[]
  npcNames: [string, string, string]
}

export function saveMatchState(state: Omit<SavedMatchState, 'version'>): void {
  try {
    localStorage.setItem(
      SAVED_MATCH_KEY,
      JSON.stringify({ version: SAVED_MATCH_VERSION, ...state })
    )
  } catch {
    // Browser storage may be unavailable (private browsing, quota exceeded) — saving is best-effort
  }
}

export function loadMatchState(): SavedMatchState | null {
  try {
    const raw = localStorage.getItem(SAVED_MATCH_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as SavedMatchState
    if (parsed.version !== SAVED_MATCH_VERSION) return null
    return parsed
  } catch {
    return null
  }
}

export function clearMatchState(): void {
  try {
    localStorage.removeItem(SAVED_MATCH_KEY)
  } catch {
    // ignore
  }
}
