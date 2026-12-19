import type { HTMLAttributes } from 'react'
import './SkeletonText.scss'

type SkeletonTextProps = Omit<HTMLAttributes<HTMLSpanElement>, 'children'> & {
  /** The size of the text that is on its way. Each one uses a Breu font size. */
  size?: 'display' | 'titleLarge' | 'titleMedium' | 'titleSmall' | 'bodyLarge' | 'bodyMedium' | 'bodySmall' | 'subtitle'
  /** How many lines. With more than one, the last is shorter. */
  lines?: number
  /** Maximum width, such as `45ch` or `12rem`. */
  maxWidth?: string
}

/** The placeholder of a text. */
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
