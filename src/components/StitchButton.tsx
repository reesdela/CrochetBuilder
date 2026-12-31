import type { Action } from '../data/actions'
import type { ActionState } from '../types'
import styles from './StitchButton.module.css'

type StitchButtonProps = ActionState & { action: Action }

export function StitchButton({ action, note, disabled = false, primary = false }: StitchButtonProps) {
  const { path, filled } = action.symbol

  return (
    <button type="button" className={primary ? `${styles.button} ${styles.primary}` : styles.button} disabled={disabled}>
      <svg className={styles.symbol} viewBox="0 0 36 36" aria-hidden="true">
        <path d={path} fill={filled ? 'currentColor' : 'none'} stroke={filled ? 'none' : 'currentColor'} />
      </svg>
      <span className={styles.text}>
        <span className={styles.name}>{action.name}</span>
        <span className={styles.note}>{note}</span>
      </span>
    </button>
  )
}
