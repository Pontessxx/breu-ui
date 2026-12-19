import { Logo } from '../../atoms/Logo/Logo.tsx'
import './Wireframe.scss'

export type WireframeRegion = {
  /**
   * `nav` and `content` are blocks. `bar` is a thin strip: tabs, a back link, a filter button.
   * `alert`, `message` and `field` draw messages and fields. `dialog`, with `children`, draws a dialog.
   */
  kind: 'nav' | 'content' | 'bar' | 'alert' | 'message' | 'field' | 'dialog'
  /** Short text inside the block. */
  label?: string
  /** Blocks inside it, stacked vertically. */
  children?: WireframeRegion[]
}

type WireframeProps = {
  /** Name on the tag above the window. */
  title: string
  /** The shape of the window: phone, tablet or desktop. */
  size: 'narrow' | 'regular' | 'wide'
  /** Marks the tag as a right (`do`) or wrong (`dont`) example. */
  tone?: 'do' | 'dont'
  /** A taller window, for drawings with more layers. */
  tall?: boolean
  /** Blocks side by side, from left to right. */
  regions: WireframeRegion[]
}

function Region({ kind, label, children }: WireframeRegion) {
  if (children) {
    return (
      <div className={`wireframe__stack wireframe__stack--${kind}`}>
        {children.map((child, index) => (
          <Region key={index} {...child} />
        ))}
      </div>
    )
  }
  return <span className={`wireframe__region wireframe__region--${kind}`}>{label}</span>
}

/** A schematic drawing of a window, to show how a navigation is organized. */
export function Wireframe({ title, size, tone, tall = false, regions }: WireframeProps) {
  return (
    <figure className={`wireframe wireframe--${size}`}>
      <figcaption className={`wireframe__tag${tone ? ` wireframe__tag--${tone}` : ''}`}>{title}</figcaption>
      <div className="wireframe__frame" aria-hidden="true">
        <div className="wireframe__bar">
          <Logo size="1rem" />
          <span className="wireframe__avatar" />
        </div>
        <div className={`wireframe__body${tall ? ' wireframe__body--tall' : ''}`}>
          {regions.map((region, index) => (
            <Region key={index} {...region} />
          ))}
        </div>
      </div>
    </figure>
  )
}

/** Several windows side by side, in a single frame. */
export function WireframeRow({ children }: { children: React.ReactNode }) {
  return <div className="wireframe-row">{children}</div>
}
