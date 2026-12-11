import type { ReactNode } from 'react'
import './DocsSection.scss'

type DocsSectionProps = {
  /** Vira o id do título e o destino do "On this page". */
  id: string
  title: string
  children: ReactNode
}

export function DocsSection({ id, title, children }: DocsSectionProps) {
  return (
    <section className="docs-section">
      <h2 id={id} className="docs-section__title">
        {title}
      </h2>
      {children}
    </section>
  )
}

export function DocsSubsection({ id, title, children }: DocsSectionProps) {
  return (
    <section className="docs-section docs-section--sub">
      <h3 id={id} className="docs-section__title docs-section__title--sub">
        {title}
      </h3>
      {children}
    </section>
  )
}
