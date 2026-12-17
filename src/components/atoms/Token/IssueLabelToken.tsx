import type { CSSProperties } from 'react'
import { Token, type TokenProps } from './Token.tsx'

type IssueLabelTokenProps = Omit<TokenProps, 'leadingVisual'> & {
  /** A cor da etiqueta, escolhida por quem usa o produto: qualquer cor CSS. */
  fillColor?: string
}

/** Um token na cor de uma etiqueta. O texto mistura a cor com a do texto, para continuar legível nos dois temas. */
export function IssueLabelToken({ fillColor = 'var(--color-text-muted)', className = '', style, ...props }: IssueLabelTokenProps) {
  return <Token {...props} className={`token--label ${className}`.trim()} style={{ ...style, '--token-fill': fillColor } as CSSProperties} />
}
