import { ArrowLeft } from 'lucide-react'
import type { HTMLAttributes, ReactNode } from 'react'
import { Link, type To } from 'react-router-dom'
import type { Visual } from '../../atoms/Button/Button.tsx'
import './PageHeader.scss'

type PageHeaderProps = HTMLAttributes<HTMLElement> & {
  /** `ParentLink`, `Context`, `Title`, `Description`, `Actions` and `Navigation`. Only `Title` is required. */
  children: ReactNode
  /** A line below. Do not use it with `Navigation`, which already has its own. */
  border?: boolean
}

/** The top of a page: where the person is and what they can do. */
export function PageHeader({ children, border = false, className = '', ...props }: PageHeaderProps) {
  return (
    <header {...props} className={`page-header${border ? ' page-header--border' : ''} ${className}`.trim()}>
      <div className="page-header__grid">{children}</div>
    </header>
  )
}

type ParentLinkProps = {
  /** The address of the page above. */
  to: To
  /** The name of the page above. */
  children: ReactNode
}

/** The way back, to the page above. */
function ParentLink({ to, children }: ParentLinkProps) {
  return (
    <Link className="page-header__parent" to={to}>
      <ArrowLeft aria-hidden="true" />
      {children}
    </Link>
  )
}

type TextProps = {
  /** Short text. */
  children: ReactNode
}

/** A caption above the title, such as the period of the data. */
function Context({ children }: TextProps) {
  return <p className="page-header__context">{children}</p>
}

type TitleProps = HTMLAttributes<HTMLHeadingElement> & {
  /** The right level for the page. A page has one `h1`. */
  as?: 'h1' | 'h2' | 'h3'
  /** `lg` is the DS page title. */
  size?: 'sm' | 'md' | 'lg'
  /** Icon before the title. Decorative. */
  leadingVisual?: Visual
  /** After the title, such as a `Label` with the status. It stays outside the heading. */
  trailingVisual?: ReactNode
}

/** The name of the page. */
function Title({ as: Heading = 'h1', size = 'lg', leadingVisual: Icon, trailingVisual, className = '', children, ...props }: TitleProps) {
  return (
    <div className={`page-header__title-area page-header__title-area--${size}`}>
      {Icon && <Icon className="page-header__visual" aria-hidden="true" />}
      <Heading {...props} className={`page-header__title ${className}`.trim()}>
        {children}
      </Heading>
      {trailingVisual}
    </div>
  )
}

/** One or two sentences about the page, below the title. */
function Description({ children }: TextProps) {
  return <p className="page-header__description">{children}</p>
}

/** The page's actions. One main action at most. */
function Actions({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div {...props} className={`page-header__actions ${className}`.trim()} />
}

type NavigationProps = {
  /** The `UnderlineTabs`, with its `aria-label`. */
  children: ReactNode
}

/** The page's views, usually an `UnderlineTabs`. */
function Navigation({ children }: NavigationProps) {
  return <div className="page-header__navigation">{children}</div>
}

PageHeader.ParentLink = ParentLink
PageHeader.Context = Context
PageHeader.Title = Title
PageHeader.Description = Description
PageHeader.Actions = Actions
PageHeader.Navigation = Navigation
