import type { DialogId } from '../types'
import { Button } from './Button'
import styles from './OpenFileDialog.module.css'

const CONTENT: Record<DialogId, { title: string; text: string; action: string }> = {
  open: {
    title: 'Open a project file',
    text: 'This replaces the project you have open. Save it to a file first if you want to keep it.',
    action: 'Choose file',
  },
  openFailed: {
    title: 'That file couldn’t be opened',
    text: 'It isn’t a Crochet Planner project, or it was changed outside the app. Choose a .json file you saved from here. Your current project hasn’t changed.',
    action: 'Choose another file',
  },
}

export function OpenFileDialog({ variant }: { variant: DialogId }) {
  const { title, text, action } = CONTENT[variant]

  return (
    <div className={styles.backdrop}>
      <section className={styles.dialog} role="dialog" aria-modal="true" aria-labelledby="open-file-title">
        <h2 id="open-file-title" className={styles.title}>
          {title}
        </h2>
        <p className={styles.text}>{text}</p>
        <div className={styles.actions}>
          <Button variant="solid">{action}</Button>
          <Button>Keep current project</Button>
        </div>
      </section>
    </div>
  )
}
