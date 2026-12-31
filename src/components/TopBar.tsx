import { Button } from './Button'
import { ProjectMenu } from './ProjectMenu'
import styles from './TopBar.module.css'

type TopBarProps = {
  projectName: string
  saveNote: string
  canUndo?: boolean
  canRedo?: boolean
  menuOpen?: boolean
}

export function TopBar({ projectName, saveNote, canUndo = false, canRedo = false, menuOpen = false }: TopBarProps) {
  return (
    <header className={styles.bar}>
      <div className={styles.project}>
        <input className={styles.name} aria-label="Project name" defaultValue={projectName} />
        <span className={styles.saveNote}>{saveNote}</span>
      </div>
      <div className={styles.history}>
        <Button disabled={!canUndo}>Undo</Button>
        <Button className={styles.desktopOnly} disabled={!canRedo}>
          Redo
        </Button>
      </div>
      <div className={`${styles.file} ${styles.desktopOnly}`}>
        <Button variant="quiet">New</Button>
        <Button variant="quiet">Open file</Button>
        <Button variant="quiet">Save file</Button>
      </div>
      <div className={styles.phoneOnly}>
        <Button variant={menuOpen ? 'solid' : 'outline'} aria-expanded={menuOpen}>
          Menu
        </Button>
        {menuOpen && <ProjectMenu saveNote={saveNote} canRedo={canRedo} />}
      </div>
    </header>
  )
}
