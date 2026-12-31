import type { PlannerView } from '../types'
import { ModelStage } from './ModelStage'
import { OpenFileDialog } from './OpenFileDialog'
import { PatternPanel } from './PatternPanel'
import { PiecePreview } from './PiecePreview'
import styles from './PlannerScreen.module.css'
import { StatusLine } from './StatusLine'
import { StitchPalette } from './StitchPalette'
import { TopBar } from './TopBar'
import { ViewTabs } from './ViewTabs'

export function PlannerScreen({ view }: { view: PlannerView }) {
  const mobileView = view.mobileView ?? 'model'

  return (
    <div className={styles.screen}>
      <TopBar
        projectName={view.projectName}
        saveNote={view.saveNote}
        canUndo={view.canUndo}
        canRedo={view.canRedo}
        menuOpen={view.menuOpen}
      />
      <ViewTabs current={mobileView} />
      <main className={styles.workspace} data-mobile-view={mobileView}>
        <div className={styles.stage}>
          <ModelStage followHook={view.followHook}>
            <PiecePreview piece={view.piece} label={`3D model of the piece so far. ${view.heading}`} />
          </ModelStage>
        </div>
        <section className={styles.controls} aria-label="Stitches">
          <StatusLine heading={view.heading} hint={view.hint} />
          <StitchPalette state={view.palette} />
        </section>
        <div className={styles.pattern}>
          <PatternPanel rows={view.rows} currentRow={view.currentRow} />
        </div>
      </main>
      {view.dialog && <OpenFileDialog variant={view.dialog} />}
    </div>
  )
}
