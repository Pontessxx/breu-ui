import type { CSSProperties } from 'react'
import { onColorFor, type ColorToken } from '../../../theme/colorTokens.ts'
import type { ButtonVariant } from './Button.tsx'

/**
 * As classes e as variáveis de CSS de `color` e `iconColor`. O danger ignora `color`: o nome já é a cor.
 * O `style` de quem usa vem por último e vence.
 */
export function buttonColors(variant: ButtonVariant, color?: ColorToken, iconColor?: ColorToken, style?: CSSProperties) {
  const colored = color && variant !== 'danger'
  const vars: Record<string, string> = {}
  if (colored) {
    vars['--button-color'] = `var(--color-${color})`
    vars['--button-on-color'] = `var(--color-${onColorFor(color)})`
  }
  if (iconColor) vars['--button-icon-color'] = `var(--color-${iconColor})`
  return {
    className: `${colored ? ' button--colored' : ''}${iconColor ? ' button--icon-colored' : ''}`,
    style: colored || iconColor ? ({ ...vars, ...style } as CSSProperties) : style,
  }
}
