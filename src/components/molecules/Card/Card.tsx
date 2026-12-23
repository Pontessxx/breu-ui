import type { HTMLAttributes, ReactNode } from 'react'
import { Link, type To } from 'react-router-dom'
import './Card.scss'

type CardProps = HTMLAttributes<HTMLElement> & {
  /** `Card.Image`, `Card.Header`, `Card.Body` and `Card.Footer`. */
  children: ReactNode
  /** Muted color and no hover reaction: the subject is not available yet. */
  disabled?: boolean
}

/**
 * A box that groups one subject. With `to` or `href` on `Card.Heading`, the whole card becomes the link. For a number with
 * context, use `StatCard`.
 */
export function Card({ children, disabled = false, className = '', ...props }: CardProps) {
  return (
    <article {...props} className={`card${disabled ? ' card--disabled' : ''} ${className}`.trim()}>
      {children}
    </article>
  )
}

/** The picture at the top. Decorative: the title already says what it is. */
function Image({ src, darkSrc }: { src: string; darkSrc?: string }) {
  return (
    <div className="card__media">
      <img className={`card__image${darkSrc ? ' card__image--light' : ''}`} src={src} alt="" loading="lazy" />
      {darkSrc && <img className="card__image card__image--dark" src={darkSrc} alt="" loading="lazy" />}
    </div>
  )
}

/** The title and an action, separated from the content by a line. */
function Header({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div {...props} className={`card__header ${className}`.trim()} />
}

function Body({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div {...props} className={`card__body ${className}`.trim()} />
}

type HeadingProps = HTMLAttributes<HTMLHeadingElement> & {
  /** The right heading level for the page. */
  as?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  /** For the application's router. The click area is the whole card. */
  to?: To
  /** For a regular link, to a page outside the app. The click area is the whole card. Use `to` or `href`, not both. */
  href?: string
}

function Heading({ as: Element = 'h2', to, href, className = '', children, ...props }: HeadingProps) {
  return (
    <Element {...props} className={`card__title ${className}`.trim()}>
      {to !== undefined ? (
        <Link className="card__link" to={to}>
          {children}
        </Link>
      ) : href !== undefined ? (
        <a className="card__link" href={href}>
          {children}
        </a>
      ) : (
        children
      )}
    </Element>
  )
}

function Description({ className = '', ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return <p {...props} className={`card__description ${className}`.trim()} />
}

/** A note at the bottom of the card. */
function Footer({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div {...props} className={`card__footer ${className}`.trim()} />
}

Card.Image = Image
Card.Header = Header
Card.Body = Body
Card.Heading = Heading
Card.Description = Description
Card.Footer = Footer
