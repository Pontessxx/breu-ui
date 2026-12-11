import type { ReactNode } from 'react'
import './AnatomyDiagram.scss'

export type AnatomyRow = {
  /** Nome da parte, à esquerda do elemento. */
  left?: string
  /** Nome da parte, à direita do elemento. */
  right?: string
  children: ReactNode
}

type AnatomyDiagramProps = {
  /** Descrição para leitores de tela. Os controles desenhados dentro não são interativos. */
  label: string
  rows: AnatomyRow[]
}

/** Um componente real com cada parte nomeada por uma linha e um ponto. */
export function AnatomyDiagram({ label, rows }: AnatomyDiagramProps) {
  return (
    <div className="anatomy" role="img" aria-label={label} inert>
      {rows.map((row, index) => (
        <div key={index} className="anatomy__row">
          <span className="anatomy__note anatomy__note--left">
            {row.left && (
              <>
                {row.left}
                <i className="anatomy__line" />
              </>
            )}
          </span>
          <div className="anatomy__part">{row.children}</div>
          <span className="anatomy__note anatomy__note--right">
            {row.right && (
              <>
                <i className="anatomy__line" />
                {row.right}
              </>
            )}
          </span>
        </div>
      ))}
    </div>
  )
}
