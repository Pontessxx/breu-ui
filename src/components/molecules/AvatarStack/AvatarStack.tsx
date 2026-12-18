import { cloneElement, isValidElement, type HTMLAttributes, type ReactElement, type ReactNode } from 'react'
import type { AvatarProps } from '../../atoms/Avatar/Avatar.tsx'
import { AVATAR_SIZES, type AvatarSize } from '../../atoms/Avatar/sizes.ts'
import { flattenChildren } from '../../../utils/children.ts'
import './AvatarStack.scss'

type AvatarStackProps = HTMLAttributes<HTMLSpanElement> & {
  /** Os `Avatar`. */
  children: ReactNode
  /** `cascade`: do terceiro em diante, cada um se esconde mais. `stack`: todos com a mesma sobreposição. */
  variant?: 'cascade' | 'stack'
  shape?: 'circle' | 'square'
  /** O tamanho de todos. Sem ele, vale o do menor. */
  size?: AvatarSize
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
  ...props
}: AvatarStackProps) {
  const avatars = flattenChildren(children).filter(isValidElement) as ReactElement<AvatarProps>[]
  const smallest =
    size ?? AVATAR_SIZES[Math.min(...avatars.map((avatar) => AVATAR_SIZES.indexOf(avatar.props.size ?? 'md')))]
  const classes = [
    'avatar-stack',
    `avatar-stack--${variant}`,
    `avatar-stack--size-${smallest}`,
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
    >
      {avatars.map((avatar, index) => (
        <span key={avatar.key} className="avatar-stack__item" style={{ zIndex: avatars.length - index }}>
          {cloneElement(avatar, { size: smallest, square: shape === 'square', border: avatar.props.border ?? true })}
        </span>
      ))}
    </span>
  )
}
