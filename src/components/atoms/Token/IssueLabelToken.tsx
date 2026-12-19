import type { CSSProperties } from 'react'
import { Token, type TokenProps } from './Token.tsx'

type IssueLabelTokenProps = Omit<TokenProps, 'leadingVisual'> & {
  /** The label's color, chosen by whoever uses the product: any CSS color. */
  fillColor?: string
}

/** A token in the color of a label. The text mixes that color with the text color, so it stays readable in both themes. */
export function IssueLabelToken({ fillColor = 'var(--color-text-muted)', className = '', style, ...props }: IssueLabelTokenProps) {
  return <Token {...props} className={`token--label ${className}`.trim()} style={{ ...style, '--token-fill': fillColor } as CSSProperties} />
}
