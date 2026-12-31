import styles from './StatusLine.module.css'

/** Where the hook is now, and what to do next. */
export function StatusLine({ heading, hint }: { heading: string; hint: string }) {
  return (
    <div className={styles.status} aria-live="polite">
      <h1 className={styles.heading}>{heading}</h1>
      <p className={styles.hint}>{hint}</p>
    </div>
  )
}
