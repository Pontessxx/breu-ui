import type { HTMLAttributes } from 'react'
import './SkeletonAvatar.scss'

type SkeletonAvatarProps = Omit<HTMLAttributes<HTMLSpanElement>, 'children'> & {
  /** O lado, em qualquer medida CSS. */
  size?: string
  /** Quadrado, para o que não é uma pessoa. */
  square?: boolean
}

/** O lugar de um avatar. */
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
