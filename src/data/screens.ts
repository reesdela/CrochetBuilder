import type { PatternRow, PlannerView } from '../types'

// Sample content for each wireframe screen. Replace with real state later.

const finishedRows = (count: number): PatternRow[] => [
  { label: 'Foundation:', text: 'ch 11' },
  { label: 'Row 1:', text: 'sc in 2nd ch from hook and in each ch (10)' },
  ...Array.from({ length: count - 1 }, (_, i) => ({
    label: `Row ${i + 2}:`,
    text: 'ch 1, sc in each st (10)',
  })),
]

const midRow: PlannerView = {
  projectName: 'Ten-stitch scarf',
  saveNote: 'Saved in this browser',
  heading: 'Row 7: 4 of 10 stitches',
  hint: 'Working right to left.',
  piece: 'mid-row',
  palette: {
    ch: { note: 'Only at the start of a row', disabled: true },
    slst: { note: 'sl st' },
    sc: { note: 'sc' },
    turn: { note: '6 stitches left in this row', disabled: true },
  },
  rows: finishedRows(6),
  currentRow: { label: 'Row 7:', text: 'ch 1, sc 4', progress: 0.4, remaining: '6 stitches to go' },
  canUndo: true,
}

export const SCREENS = {
  midRow,
  newProject: {
    projectName: 'Untitled project',
    saveNote: 'Saved in this browser',
    heading: 'Chain to start',
    hint: 'The number of chains sets the width of your piece.',
    piece: 'empty',
    palette: {
      ch: { note: 'ch' },
      slst: { note: 'Chain first', disabled: true },
      sc: { note: 'Chain first', disabled: true },
      turn: { note: 'Chain at least 2 first', disabled: true },
    },
    rows: [],
  },
  rowDone: {
    ...midRow,
    heading: 'Row 4 is done: 10 stitches',
    hint: 'End the row and turn to start row 5.',
    piece: 'row-done',
    palette: {
      ch: { note: 'Row is full', disabled: true },
      slst: { note: 'Row is full', disabled: true },
      sc: { note: 'Row is full', disabled: true },
      turn: { note: 'Start row 5', primary: true },
    },
    rows: finishedRows(4),
    currentRow: undefined,
  },
  openFile: { ...midRow, dialog: 'open' },
  openFailed: { ...midRow, dialog: 'openFailed' },
  phonePattern: { ...midRow, mobileView: 'pattern' },
  phoneMenu: { ...midRow, menuOpen: true },
} satisfies Record<string, PlannerView>

export type ScreenId = keyof typeof SCREENS
