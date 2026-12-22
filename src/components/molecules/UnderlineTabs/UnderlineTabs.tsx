import { isValidElement } from 'react'
import type { ReactElement, ReactNode } from 'react'
import { NavLink } from 'react-router-dom'
import { flattenChildren } from '../../../utils/children.ts'
import { LinkSet } from './LinkSet.tsx'
import { TabSet } from './TabSet.tsx'
import type { ItemElement, ItemProps, PanelProps } from './types.ts'
import './UnderlineTabs.scss'

/**
 * One title of the set. With `to` or `href` it is a link to another page. Without them it is a tab,
 * and the nth `Item` opens the nth `Panel`.
 */
function Item({ children, to, href, 'aria-current': current, end = true, counter, leadingVisual: Icon }: ItemProps) {
  const content = (
    <>
      {Icon && <Icon className="underline-tabs__icon" aria-hidden="true" />}
      {children}
      {counter !== undefined && <span className="underline-tabs__counter">{counter}</span>}
    </>
  )
  if (to !== undefined) {
    return (
      <NavLink className="underline-tabs__item" to={to} end={end}>
        {content}
      </NavLink>
    )
  }
  return (
    <a className="underline-tabs__item" href={href} aria-current={current}>
      {content}
    </a>
  )
}

/** The content of a tab. Only for a set of tabs: the nth `Panel` goes with the nth `Item`. */
function Panel({ children }: PanelProps) {
  return <>{children}</>
}

type UnderlineTabsProps = {
  /** The name of the set, for screen readers. For links, it has to be unique on the page. */
  'aria-label': string
  /**
   * The `UnderlineTabs.Item` elements. For tabs, all the items first and then one `UnderlineTabs.Panel` for each,
   * in the same order.
   */
  children: ReactNode
  /** Tabs only. Which tab is open, when the consumer keeps the state. */
  selectedIndex?: number
  /** Tabs only. Which tab opens first, when the component keeps the state. Defaults to the first one. */
  defaultSelectedIndex?: number
  /** Tabs only. Called when the tab changes, by click or by keyboard. */
  onSelect?: (index: number) => void
}

/**
 * Titles in a row, with a line under the current one. It has two forms, and the items decide which:
 *
 * - **Links:** items with `to` or `href`. Each one leads to a page with its own address, and the set is a navigation.
 *   Items that do not fit move to a "…" menu.
 * - **Tabs:** items without an address, followed by the panels. They swap the content of the same page, and the set
 *   scrolls sideways when it does not fit.
 */
export function UnderlineTabs({ children, ...props }: UnderlineTabsProps) {
  const nodes = flattenChildren(children)
  const items = nodes.filter((node) => isValidElement(node) && node.type === Item) as ItemElement[]
  const panels = nodes.filter((node) => isValidElement(node) && node.type === Panel) as ReactElement<PanelProps>[]
  const links = items.some((item) => item.props.to !== undefined || item.props.href !== undefined)

  if (links) return <LinkSet aria-label={props['aria-label']} items={items} />
  return <TabSet {...props} items={items} panels={panels} />
}

UnderlineTabs.Item = Item
UnderlineTabs.Panel = Panel
