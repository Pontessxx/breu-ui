import type { ReactNode } from 'react'
import './AnatomyDiagram.scss'

export type AnatomyRow = {
  /** Name of the part, to the left of the element. */
  left?: string
  /** Name of the part, to the right of the element. */
  right?: string
  children: ReactNode
}

type AnatomyDiagramProps = {
  /** Description for screen readers. The controls drawn inside are not interactive. */
  label: string
  /** The parts to name, from top to bottom. */
  rows: AnatomyRow[]
}

/** A real component with each part named by a line and a dot. */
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
