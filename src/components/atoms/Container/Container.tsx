import type { ElementType, HTMLAttributes } from 'react'
import './Container.scss'

type ContainerProps = HTMLAttributes<HTMLElement> & {
  /** The HTML element to render. */
  as?: ElementType
  /** `page`: up to 1080px, centered. `full`: the whole width, for apps with large tables. */
  width?: 'page' | 'full'
}

/** The width and side margin of a page's content. */
export function Container({ as: Element = 'div', width = 'page', className = '', ...props }: ContainerProps) {
  return <Element {...props} className={`container container--${width} ${className}`.trim()} />
}
