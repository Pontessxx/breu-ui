import type { CSSProperties, ElementType, HTMLAttributes } from 'react'
import type { Visual } from '../Button/Button.tsx'
import './Label.scss'

export type LabelVariant = 'default' | 'primary' | 'secondary' | 'accent' | 'info' | 'success' | 'warning' | 'danger'

type LabelProps = HTMLAttributes<HTMLElement> & {
  /** The meaning of the color. The text still has to say it. */
  variant?: LabelVariant
  /** `md` (1.5rem) is the DS label; `sm` (1.25rem) is for dense places. */
  size?: 'sm' | 'md'
  /** The HTML element to render. */
  as?: ElementType
  /** Icon before the text. Decorative. */
  leadingVisual?: Visual
  /** Color of the text and the icon, instead of the one from `variant`. The background becomes a soft tone of it. Prefer a token. */
  color?: string
  /** Background color, instead of the soft tone. */
  bg?: string
  /** Color of the icon only. */
  iconColor?: string
}

/** A label: the category or the status of something. The text says what the color says. */
export function Label({ variant = 'default', size = 'md', as: Element = 'span', leadingVisual: Icon, color, bg, iconColor, children, className = '', style, ...props }: LabelProps) {
  const custom = {
    ...(color && { color, background: `color-mix(in srgb, ${color} 14%, var(--color-bg))`, borderColor: 'transparent' }),
    ...(bg && { background: bg }),
    ...(iconColor && { '--label-icon': iconColor }),
    ...style,
  } as CSSProperties

  return (
    <Element {...props} style={custom} className={`label label--${variant} label--${size} ${className}`.trim()}>
      {Icon && <Icon className="label__icon" aria-hidden="true" />}
      {children}
    </Element>
  )
}
