import type { MobileView } from '../types'
import styles from './ViewTabs.module.css'

const VIEWS: readonly { id: MobileView; label: string }[] = [
  { id: 'model', label: 'Model' },
  { id: 'pattern', label: 'Pattern' },
]

/** Phone only: switches between the 3D model and the written pattern. */
export function ViewTabs({ current }: { current: MobileView }) {
  return (
    <div className={styles.tabs} role="group" aria-label="Show">
      {VIEWS.map(({ id, label }) => (
        <button key={id} type="button" aria-pressed={id === current}>
          {label}
        </button>
      ))}
    </div>
  )
}
