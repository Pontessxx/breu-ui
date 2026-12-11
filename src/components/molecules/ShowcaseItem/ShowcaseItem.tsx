import type { ReactNode } from 'react'
import './ShowcaseItem.scss'

type ShowcaseItemProps = {
  /** Nome do que está sendo mostrado, na etiqueta. */
  title: string
  /** Marca a etiqueta como exemplo certo (`do`) ou errado (`dont`). */
  tone?: 'do' | 'dont'
  /** Texto curto embaixo, explicando o exemplo. */
  caption?: string
  /** O exemplo. Sem ele, a etiqueta e a legenda bastam. */
  children?: ReactNode
}

/** Um exemplo com uma etiqueta em cima, para vitrines de componentes. */
export function ShowcaseItem({ title, tone, caption, children }: ShowcaseItemProps) {
  return (
    <figure className="showcase-item">
      <figcaption className={`showcase-item__tag${tone ? ` showcase-item__tag--${tone}` : ''}`}>{title}</figcaption>
      {children && <div className="showcase-item__body">{children}</div>}
      {caption && <p className="showcase-item__caption">{caption}</p>}
    </figure>
  )
}
