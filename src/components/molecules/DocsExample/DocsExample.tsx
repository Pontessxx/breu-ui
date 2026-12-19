import type { ReactNode } from 'react'
import './DocsExample.scss'

type DocsExampleProps = {
  /** The live example. */
  children: ReactNode
  /** Limits the width, for examples that are narrow by nature (menu, sidebar). */
  narrow?: boolean
  /** `row`: items side by side, centered, with more space around them. Good for showcases. */
  layout?: 'column' | 'row'
}

/** The frame of a live example inside a documentation page. */
export function DocsExample({ children, narrow = false, layout = 'column' }: DocsExampleProps) {
  return (
    <div className={`docs-example docs-example--${layout}${narrow ? ' docs-example--narrow' : ''}`}>{children}</div>
  )
}
