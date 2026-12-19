import { ChevronDown } from 'lucide-react'
import { Children, createContext, isValidElement, useContext, useId, useState } from 'react'
import type { ReactElement, ReactNode } from 'react'
import { NavLink, useLocation, type To } from 'react-router-dom'
import { NavListContext } from './NavListContext.ts'
import './NavList.scss'

type NavListProps = {
  /** Names the navigation. Without a `NavList.Heading`, it is required (or `aria-labelledby`). */
  'aria-label'?: string
  /** The id of the visible text that names the navigation. */
  'aria-labelledby'?: string
  /** `NavList.Heading`, `NavList.Group`, `NavList.Item` and `NavList.Divider`. */
  children: ReactNode
}

/**
 * A vertical list of navigation links, such as a site's side menu. It always has a name: the `NavList.Heading`
 * (the simplest way), an `aria-label` or an `aria-labelledby`.
 */
export function NavList({ 'aria-label': label, 'aria-labelledby': labelledBy, children }: NavListProps) {
  const headingId = useId()
  const parts = Children.toArray(children)
  const heading = parts.find((part) => isValidElement(part) && part.type === Heading) as ReactElement<HeadingProps> | undefined
  const rest = parts.filter((part) => part !== heading)
  // Os títulos dos grupos ficam um nível abaixo do título da lista, ou em h3 se ela não tem um.
  const groupLevel = heading?.props.as === 'h3' ? 'h4' : 'h3'

  return (
    <NavListContext.Provider value={{ headingId, groupLevel }}>
      <nav className="nav-list" aria-label={label} aria-labelledby={label ? undefined : (labelledBy ?? (heading ? headingId : undefined))}>
        {heading}
        <ul className="nav-list__list">{rest}</ul>
      </nav>
    </NavListContext.Provider>
  )
}

type HeadingProps = {
  children: ReactNode
  /** The heading level. Defaults to h2, and is never h1. */
  as?: 'h2' | 'h3'
  /** Hides the title visually only. It still names the navigation for screen readers. */
  visuallyHidden?: boolean
}

/** The title that names the navigation. Group titles sit one level below it. */
function Heading({ children, as: Tag = 'h2', visuallyHidden = false }: HeadingProps) {
  const ctx = useContext(NavListContext)
  return (
    <Tag id={ctx?.headingId} className={`nav-list__heading${visuallyHidden ? ' nav-list__hidden' : ''}`}>
      {children}
    </Tag>
  )
}

type GroupProps = {
  /** The group's title. For a title with more inside it, such as a link, use a `NavList.GroupHeading`. */
  title?: string
  className?: string
  children: ReactNode
}

/** A set of related items, with a title that names its list. */
function Group({ title, className = '', children }: GroupProps) {
  const id = useId()
  const parts = Children.toArray(children)
  const heading = parts.find((part) => isValidElement(part) && part.type === GroupHeading) as ReactElement<GroupHeadingProps> | undefined
  const items = parts.filter((part) => part !== heading)
  const titleNode = heading ?? (title ? <GroupHeading>{title}</GroupHeading> : null)

  return (
    <li className={`nav-list__group ${className}`.trim()}>
      <GroupIdContext.Provider value={id}>{titleNode}</GroupIdContext.Provider>
      <ul className="nav-list__list" aria-labelledby={titleNode ? id : undefined}>
        {items}
      </ul>
    </li>
  )
}

const GroupIdContext = createContext<string | undefined>(undefined)

type GroupHeadingProps = {
  children: ReactNode
  /** Changes the heading level, which defaults to one below `NavList.Heading`. */
  as?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  className?: string
}

/** The title of a `NavList.Group`. */
function GroupHeading({ children, as, className = '' }: GroupHeadingProps) {
  const ctx = useContext(NavListContext)
  const id = useContext(GroupIdContext)
  const Tag = as ?? ctx?.groupLevel ?? 'h3'
  return (
    <Tag id={id} className={`nav-list__group-heading ${className}`.trim()}>
      {children}
    </Tag>
  )
}

/** A line between two sets of items. Use it to group visually, not to separate item by item. */
function Divider() {
  // Uma lista só pode ter itens: a linha é decorativa e fica fora da leitura.
  return <li className="nav-list__divider" aria-hidden="true" />
}

/** An icon before the text. Decorative: the item's text has to make sense without it. */
function LeadingVisual({ children }: { children: ReactNode }) {
  return (
    <span className="nav-list__visual" aria-hidden="true">
      {children}
    </span>
  )
}

/** Something after the text, such as the icon of an external link. Decorative. */
function TrailingVisual({ children }: { children: ReactNode }) {
  return (
    <span className="nav-list__visual nav-list__visual--trailing" aria-hidden="true">
      {children}
    </span>
  )
}

/** The items that open and close under a `NavList.Item`. The item above only toggles them: it is no longer a link. */
function SubNav({ children }: { children: ReactNode }) {
  return <>{children}</>
}

type ItemProps = {
  /** For the application's router. The item is marked as the current page when the route is its own. */
  to?: To
  /** For a regular link. Mark the current page with `aria-current`. */
  href?: string
  'aria-current'?: 'page' | 'step' | 'location' | 'date' | 'time' | boolean
  /** Only current on the exact route. This is the default: each item is a page, and one page does not contain another. */
  end?: boolean
  /** With a `NavList.SubNav`, whether it starts open. It opens by itself when the current route belongs to one of the items inside. */
  defaultOpen?: boolean
  /** Controls the open state from outside, as in a search that has to show everything. */
  open?: boolean
  onOpenChange?: (open: boolean) => void
  /** The text, plus `NavList.LeadingVisual`, `NavList.TrailingVisual` and, optionally, a `NavList.SubNav`. */
  children: ReactNode
}

const isType = (node: ReactNode, type: unknown) => isValidElement(node) && node.type === type

/** A link in the list. With a `NavList.SubNav` inside, it becomes a button that opens the links below. */
function Item({ to, href, 'aria-current': ariaCurrent, end = true, defaultOpen, open: openProp, onOpenChange, children }: ItemProps) {
  const { pathname } = useLocation()
  const listId = useId()
  const parts = Children.toArray(children)
  const sub = parts.find((part) => isType(part, SubNav)) as ReactElement<{ children: ReactNode }> | undefined
  const content = parts.filter((part) => part !== sub)

  const subItems = sub ? (Children.toArray(sub.props.children).filter(isValidElement) as ReactElement<ItemProps>[]) : []
  const insideIsCurrent = subItems.some((item) => typeof item.props.to === 'string' && item.props.to === pathname)
  const [state, setState] = useState(defaultOpen ?? insideIsCurrent)
  const expanded = openProp ?? state

  if (sub) {
    return (
      <li className="nav-list__item-wrapper">
        <button
          type="button"
          className="nav-list__item nav-list__toggle"
          aria-expanded={expanded}
          aria-controls={listId}
          onClick={() => {
            setState(!expanded)
            onOpenChange?.(!expanded)
          }}
        >
          {content}
          <ChevronDown className="nav-list__chevron" aria-hidden="true" />
        </button>
        <ul id={listId} className="nav-list__sub" hidden={!expanded}>
          {subItems}
        </ul>
      </li>
    )
  }

  return (
    <li className="nav-list__item-wrapper">
      {to !== undefined ? (
        <NavLink to={to} end={end} className={({ isActive }) => `nav-list__item${isActive ? ' nav-list__item--current' : ''}`}>
          {content}
        </NavLink>
      ) : (
        <a href={href} aria-current={ariaCurrent} className={`nav-list__item${ariaCurrent ? ' nav-list__item--current' : ''}`}>
          {content}
        </a>
      )}
    </li>
  )
}

NavList.Heading = Heading
NavList.Group = Group
NavList.GroupHeading = GroupHeading
NavList.Divider = Divider
NavList.Item = Item
NavList.SubNav = SubNav
NavList.LeadingVisual = LeadingVisual
NavList.TrailingVisual = TrailingVisual
