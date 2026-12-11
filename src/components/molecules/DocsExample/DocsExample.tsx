import type { ReactNode } from 'react'
import './DocsExample.scss'

type DocsExampleProps = {
  children: ReactNode
  /** Limita a largura, para exemplos que são estreitos por natureza (menu, sidebar). */
  narrow?: boolean
  /** `row`: itens lado a lado, centralizados, com mais espaço em volta. Serve para vitrines. */
  layout?: 'column' | 'row'
}

/** Moldura de um exemplo vivo dentro de uma página de documentação. */
export function DocsExample({ children, narrow = false, layout = 'column' }: DocsExampleProps) {
  return (
    <div className={`docs-example docs-example--${layout}${narrow ? ' docs-example--narrow' : ''}`}>{children}</div>
  )
}
