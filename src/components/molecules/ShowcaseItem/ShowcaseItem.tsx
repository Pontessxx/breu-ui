import type { ReactNode } from 'react'
import './ShowcaseItem.scss'

type ShowcaseItemProps = {
  /** Name of what is being shown, on the tag. */
  title: string
  /** Marks the tag as a right (`do`) or wrong (`dont`) example. */
  tone?: 'do' | 'dont'
  /** Short text below, explaining the example. */
  caption?: string
  /** The example. Without it, the tag and the caption are enough. */
  children?: ReactNode
  /** For wide examples, such as a control with three icon segments: asks for more width before sharing the row. */
  wide?: boolean
}

/** An example with a tag above it, for component showcases. */
export function ShowcaseItem({ title, tone, caption, children, wide = false }: ShowcaseItemProps) {
  return (
    <figure className={`showcase-item${wide ? ' showcase-item--wide' : ''}`}>
      <figcaption className={`showcase-item__tag${tone ? ` showcase-item__tag--${tone}` : ''}`}>{title}</figcaption>
      {children && <div className="showcase-item__body">{children}</div>}
      {caption && <p className="showcase-item__caption">{caption}</p>}
    </figure>
  )
}
