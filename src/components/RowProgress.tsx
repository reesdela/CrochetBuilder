import type { CurrentRow } from '../types'
import styles from './RowProgress.module.css'

/** The row being worked, with a strand of yarn as long as the row is done. */
export function RowProgress({ row }: { row: CurrentRow }) {
  return (
    <div className={styles.current}>
      <p className={styles.row}>
        <strong>{row.label}</strong> {row.text}
      </p>
      <div className={styles.track} aria-hidden="true">
        <div className={styles.strand} style={{ width: `${row.progress * 100}%` }} />
      </div>
      <p className={styles.remaining}>{row.remaining}</p>
    </div>
  )
}
