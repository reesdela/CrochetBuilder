import styles from './CameraControls.module.css'

export function CameraControls({ followHook = false }: { followHook?: boolean }) {
  return (
    <div className={styles.controls} role="group" aria-label="Camera">
      <button type="button">Top</button>
      <button type="button">Side</button>
      <button type="button">Reset</button>
      <button type="button" aria-pressed={followHook}>
        Follow hook
      </button>
    </div>
  )
}
