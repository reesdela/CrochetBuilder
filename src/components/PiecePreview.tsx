import type { PieceId } from '../types'
import styles from './PiecePreview.module.css'

/**
 * Placeholder drawing of the piece, from public/pieces. Swap it for the React
 * Three Fiber canvas. The yarn takes its color from --yarn and --yarn-shade.
 */
export function PiecePreview({ piece, label }: { piece: PieceId; label: string }) {
  return (
    <svg className={styles.piece} viewBox="130 0 740 560" role="img" aria-label={label}>
      <use href={`${import.meta.env.BASE_URL}pieces/${piece}.svg#piece`} />
    </svg>
  )
}
