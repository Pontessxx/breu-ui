import type { ReactElement, ReactNode } from 'react'
import type { Visual } from '../../atoms/Button/Button.tsx'

export type ItemProps = {
  /** The label. Short: one or two words. In the overflow menu of a set of links, only text fits. */
  children: string
  /** Makes the item a link for the router of the app. The item sets `aria-current="page"` by itself when the route is its own. */
  to?: string
  /** Makes the item a regular link. Here the current page is marked with `aria-current`. */
  href?: string
  /** The current page of a regular link. Use `"location"` for the current place within the page. */
  'aria-current'?: 'page' | 'location'
  /** Links with `to`: only active on the exact route. Pass `false` to stay active on child routes too. */
  end?: boolean
  /** A number next to the label, such as the open requests. */
  counter?: number | string
  /** An icon before the label. Decorative. Either every item has one, or none does. */
  leadingVisual?: Visual
}

export type PanelProps = {
  /** What shows while the tab is open. */
  children: ReactNode
}

export type ItemElement = ReactElement<ItemProps>
