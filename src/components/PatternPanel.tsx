import type { CurrentRow, PatternRow } from '../types'
import { Button } from './Button'
import styles from './PatternPanel.module.css'
import { RowProgress } from './RowProgress'

type PatternPanelProps = {
  rows: PatternRow[]
  currentRow?: CurrentRow
}

export function PatternPanel({ rows, currentRow }: PatternPanelProps) {
  const isEmpty = rows.length === 0 && !currentRow

  return (
    <section className={styles.panel} aria-labelledby="pattern-title">
      <div className={styles.header}>
        <h2 id="pattern-title" className={styles.title}>
          Pattern
        </h2>
        <Button disabled={isEmpty}>Copy pattern</Button>
      </div>
      {isEmpty && <p className={styles.empty}>Each row is written out here as you stitch it, with its stitch count.</p>}
      {rows.length > 0 && (
        <div className={styles.scroll}>
          <ol className={styles.rows}>
            {rows.map((row) => (
              <li key={row.label}>
                <strong>{row.label}</strong> {row.text}
              </li>
            ))}
          </ol>
        </div>
      )}
      {currentRow && <RowProgress row={currentRow} />}
    </section>
  )
}
