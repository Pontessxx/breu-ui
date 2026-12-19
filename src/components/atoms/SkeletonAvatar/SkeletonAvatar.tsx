import type { HTMLAttributes } from 'react'
import './SkeletonAvatar.scss'

type SkeletonAvatarProps = Omit<HTMLAttributes<HTMLSpanElement>, 'children'> & {
  /** The side, in any CSS length. */
  size?: string
  /** Square, for anything that is not a person. */
  square?: boolean
}

/** The placeholder of an avatar. */
export function SkeletonAvatar({ size = '1.25rem', square = false, className = '', style, ...props }: SkeletonAvatarProps) {
  return (
    <span
      {...props}
      className={`skeleton-avatar${square ? ' skeleton-avatar--square' : ''} ${className}`.trim()}
      style={{ ...style, width: size, height: size }}
      aria-hidden="true"
    />
  )
}
