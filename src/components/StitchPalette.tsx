import { ACTIONS } from '../data/actions'
import type { PaletteState } from '../types'
import { StitchButton } from './StitchButton'
import styles from './StitchPalette.module.css'

export function StitchPalette({ state }: { state: PaletteState }) {
  return (
    <div className={styles.palette}>
      {ACTIONS.map((action) => (
        <StitchButton key={action.id} action={action} {...state[action.id]} />
      ))}
    </div>
  )
}
