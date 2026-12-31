export type ActionId = 'ch' | 'slst' | 'sc' | 'turn'

/** One button in the palette. When it is disabled, the note says why. */
export type ActionState = {
  note: string
  disabled?: boolean
  primary?: boolean
}

export type PaletteState = Record<ActionId, ActionState>

/** A finished row, e.g. label "Row 2:" and text "ch 1, sc in each st (10)". */
export type PatternRow = {
  label: string
  text: string
}

export type CurrentRow = PatternRow & {
  /** 0 to 1 */
  progress: number
  remaining: string
}

export type PieceId = 'mid-row' | 'empty' | 'row-done'

export type DialogId = 'open' | 'openFailed'

/** Below 720px only one of these is on screen at a time. */
export type MobileView = 'model' | 'pattern'

export type PlannerView = {
  projectName: string
  saveNote: string
  heading: string
  hint: string
  piece: PieceId
  palette: PaletteState
  rows: PatternRow[]
  currentRow?: CurrentRow
  canUndo?: boolean
  canRedo?: boolean
  followHook?: boolean
  mobileView?: MobileView
  menuOpen?: boolean
  dialog?: DialogId
}
