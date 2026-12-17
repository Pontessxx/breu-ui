import { Children, cloneElement, isValidElement, type CSSProperties, type HTMLAttributes, type ReactElement, type ReactNode } from 'react'
import type { AvatarProps } from '../../atoms/Avatar/Avatar.tsx'
import './AvatarStack.scss'

type AvatarStackProps = HTMLAttributes<HTMLSpanElement> & {
  /** Os `Avatar`. */
  children: ReactNode
  /** `cascade`: do terceiro em diante, cada um se esconde mais. `stack`: todos com a mesma sobreposição. */
  variant?: 'cascade' | 'stack'
  shape?: 'circle' | 'square'
  /** O tamanho de todos. Sem ele, vale o do menor. */
  size?: number
  /** Empilha a partir da direita. */
  alignRight?: boolean
  /** Não abre no ponteiro nem no foco. */
  disableExpand?: boolean
}

/** Várias pessoas em pouco espaço. Fechada, mostra até quatro; no ponteiro ou no foco, abre e mostra todas. */
export function AvatarStack({
  children,
  variant = 'cascade',
  shape = 'circle',
  size,
  alignRight = false,
  disableExpand = false,
  className = '',
  style,
  ...props
}: AvatarStackProps) {
  const avatars = Children.toArray(children).filter(isValidElement) as ReactElement<AvatarProps>[]
  const smallest = size ?? Math.min(...avatars.map((avatar) => avatar.props.size ?? 28))
  const classes = [
    'avatar-stack',
    `avatar-stack--${variant}`,
    alignRight && 'avatar-stack--right',
    !disableExpand && 'avatar-stack--expand',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <span
      role="group"
      tabIndex={disableExpand || avatars.length < 2 ? undefined : 0}
      {...props}
      className={classes}
      style={{ '--avatar-size': `${smallest / 16}rem`, ...style } as CSSProperties}
    >
      {avatars.map((avatar, index) => (
        <span key={avatar.key} className="avatar-stack__item" style={{ zIndex: avatars.length - index }}>
          {cloneElement(avatar, { size: smallest, square: shape === 'square' })}
        </span>
      ))}
    </span>
  )
}
