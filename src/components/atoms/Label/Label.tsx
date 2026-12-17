import type { CSSProperties, ElementType, HTMLAttributes } from 'react'
import type { Visual } from '../Button/Button.tsx'
import './Label.scss'

export type LabelVariant = 'default' | 'primary' | 'secondary' | 'accent' | 'info' | 'success' | 'warning' | 'danger'

type LabelProps = HTMLAttributes<HTMLElement> & {
  variant?: LabelVariant
  /** `md` (1.5rem) é a etiqueta do DS; `sm` (1.25rem) para lugares densos. */
  size?: 'sm' | 'md'
  as?: ElementType
  /** Ícone antes do texto. É decorativo. */
  leadingVisual?: Visual
  /** Cor do texto e do ícone, no lugar da do `variant`. O fundo vira um tom suave dela. Prefira um token. */
  color?: string
  /** Cor do fundo, no lugar do tom suave. */
  bg?: string
  /** Cor só do ícone. */
  iconColor?: string
}

/** Uma etiqueta: a categoria ou a situação de algo. O texto diz o que a cor diz. */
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
