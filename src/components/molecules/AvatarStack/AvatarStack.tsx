import { cloneElement, isValidElement, type HTMLAttributes, type ReactElement, type ReactNode } from 'react'
import type { AvatarProps } from '../../atoms/Avatar/Avatar.tsx'
import { AVATAR_SIZES, type AvatarSize } from '../../atoms/Avatar/sizes.ts'
import { flattenChildren } from '../../../utils/children.ts'
import './AvatarStack.scss'

type AvatarStackProps = HTMLAttributes<HTMLSpanElement> & {
  /** The `Avatar` elements. */
  children: ReactNode
  /** `cascade`: from the third on, each one hides a little more. `stack`: all with the same overlap. */
  variant?: 'cascade' | 'stack'
  /** The shape of every avatar: `square` for teams and companies. */
  shape?: 'circle' | 'square'
  /** The size of all of them. Without it, the smallest one's size applies. */
  size?: AvatarSize
  /** Stacks from the right. */
  alignRight?: boolean
  /** Does not expand on hover or focus. */
  disableExpand?: boolean
}

/** Several people in little space. Collapsed, it shows up to four; on hover or focus, it expands and shows them all. */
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
