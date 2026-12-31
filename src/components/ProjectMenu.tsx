import styles from './ProjectMenu.module.css'

/** Phone only: holds the actions that don't fit in the top bar. */
export function ProjectMenu({ saveNote, canRedo }: { saveNote: string; canRedo: boolean }) {
  return (
    <div className={styles.menu}>
      <button type="button" disabled={!canRedo}>
        Redo
      </button>
      <button type="button">New</button>
      <button type="button">Open file</button>
      <button type="button">Save file</button>
      <p className={styles.note}>{saveNote}</p>
    </div>
  )
}
