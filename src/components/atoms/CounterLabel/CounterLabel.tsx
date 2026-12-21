import type { CSSProperties, HTMLAttributes } from 'react'
import { onColorFor, type ColorToken } from '../../../theme/colorTokens.ts'
import './CounterLabel.scss'

type CounterLabelProps = Omit<HTMLAttributes<HTMLSpanElement>, 'color'> & {
  /** `primary` stands out, as on a selected item. `secondary` is the default. */
  variant?: 'primary' | 'secondary'
  /** Any Breu color, such as `success` or `chart-1`, for the background. It wins over the background of `variant`. */
  color?: ColorToken
  /**
   * Any Breu color for the number. With `color`, it defaults to the base color on a `-subtle` background, like `info` on `info-subtle`, then to the matching `on-` color when there is one, like
   * `on-danger`, and to the page background otherwise. Without `color`, it changes only the number of the `variant`.
   */
  textColor?: ColorToken
}

/** A count next to the text that says what is being counted. */
export function CounterLabel({ variant = 'secondary', color, textColor, className = '', style, ...props }: CounterLabelProps) {
  // As cores vão em variáveis; o SCSS as usa no lugar das da variante. O `style` de quem usa vem por último e vence.
  const vars: Record<string, string> = {}
  if (color) vars['--counter-color'] = `var(--color-${color})`
  const ink = textColor ?? (color && onColorFor(color))
  if (ink) vars['--counter-text'] = `var(--color-${ink})`
  return (
    <span
      {...props}
      className={`counter-label counter-label--${variant} ${className}`.trim()}
      style={color || textColor ? ({ ...vars, ...style } as CSSProperties) : style}
    />
  )
}
