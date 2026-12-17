import type { HTMLAttributes } from 'react'
import './SkeletonText.scss'

type SkeletonTextProps = Omit<HTMLAttributes<HTMLSpanElement>, 'children'> & {
  /** O tamanho do texto que vai chegar, pelos nomes do Primer. Cada um usa um tamanho de fonte do Breu. */
  size?: 'display' | 'titleLarge' | 'titleMedium' | 'titleSmall' | 'bodyLarge' | 'bodyMedium' | 'bodySmall' | 'subtitle'
  /** Quantas linhas. Com mais de uma, a última é mais curta. */
  lines?: number
  /** Largura máxima, como `45ch` ou `12rem`. */
  maxWidth?: string
}

/** O lugar de um texto. */
export function SkeletonText({ size = 'bodyMedium', lines = 1, maxWidth, className = '', style, ...props }: SkeletonTextProps) {
  return (
    <span {...props} className={`skeleton-text skeleton-text--${size} ${className}`.trim()} style={{ ...style, maxWidth }} aria-hidden="true">
      {Array.from({ length: Math.max(1, lines) }, (_, line) => (
        <span key={line} className="skeleton-text__line">
          <span className="skeleton-text__bar" />
        </span>
      ))}
    </span>
  )
}
