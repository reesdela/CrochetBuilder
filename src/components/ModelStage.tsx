import type { ReactNode } from 'react'
import { CameraControls } from './CameraControls'
import styles from './ModelStage.module.css'

type ModelStageProps = {
  followHook?: boolean
  /** The drawing itself: PiecePreview now, the React Three Fiber canvas later. */
  children: ReactNode
}

export function ModelStage({ followHook, children }: ModelStageProps) {
  return (
    <section className={styles.stage} aria-label="3D model">
      <div className={styles.view}>{children}</div>
      <p className={styles.hint}>Drag to orbit, scroll to zoom</p>
      <div className={styles.camera}>
        <CameraControls followHook={followHook} />
      </div>
    </section>
  )
}
