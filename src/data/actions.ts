import type { ActionId } from '../types'

export type Action = {
  id: ActionId
  name: string
  /** Crochet chart symbol, drawn in a 36 by 36 box. */
  symbol: { path: string; filled?: boolean }
}

/** One row per palette button, in display order. */
export const ACTIONS: readonly Action[] = [
  { id: 'ch', name: 'Chain', symbol: { path: 'M4 18a14 7.5 0 1 0 28 0a14 7.5 0 1 0-28 0Z' } },
  { id: 'slst', name: 'Slip stitch', symbol: { path: 'M11.5 18a6.5 6.5 0 1 0 13 0a6.5 6.5 0 1 0-13 0Z', filled: true } },
  { id: 'sc', name: 'Single crochet', symbol: { path: 'M8 8 28 28M28 8 8 28' } },
  { id: 'turn', name: 'End row and turn', symbol: { path: 'M6 26h16a8 8 0 0 0 0-16H9M15 4 9 10l6 6' } },
]
