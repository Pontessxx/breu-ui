import type { AnchorHTMLAttributes, HTMLAttributes, ReactNode } from 'react'
import { Button, type ButtonProps, type Visual as Icon } from '../../atoms/Button/Button.tsx'
import { Link } from '../../atoms/Link/Link.tsx'
import './Blankslate.scss'

type BlankslateProps = HTMLAttributes<HTMLDivElement> & {
  /** `Blankslate.Visual`, `.Heading`, `.Description`, `.PrimaryAction` and `.SecondaryAction`, in this order. */
  children: ReactNode
  /** Size of the icon, the text and the space around them. */
  size?: 'sm' | 'md' | 'lg'
  /** A border, for when there are other things on the screen. */
  border?: boolean
  /** Limits the width and centers it. */
  narrow?: boolean
  /** More breathing room around it. */
  spacious?: boolean
}

/** The empty state: says why nothing is there and what to do. */
export function Blankslate({ children, size = 'md', border = false, narrow = false, spacious = false, className = '', ...props }: BlankslateProps) {
  const classes = [
    'blankslate',
    `blankslate--${size}`,
    border && 'blankslate--border',
    narrow && 'blankslate--narrow',
    spacious && 'blankslate--spacious',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div {...props} className={classes}>
      <div className="blankslate__content">{children}</div>
    </div>
  )
}

/** The icon, in a box. Decorative; if it says something the text does not, pass `aria-label`. */
function Visual({ children, className = '', 'aria-label': label, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      {...props}
      className={`blankslate__visual ${className}`.trim()}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    >
      {children}
    </span>
  )
}

type HeadingProps = HTMLAttributes<HTMLHeadingElement> & {
  /** The right heading level for the page. */
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
}

function Heading({ as: Element = 'h2', className = '', ...props }: HeadingProps) {
  return <Element {...props} className={`blankslate__heading ${className}`.trim()} />
}

function Description({ className = '', ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return <p {...props} className={`blankslate__description ${className}`.trim()} />
}

type PrimaryActionProps = Omit<ButtonProps, 'variant' | 'size'> & {
  /** With `href`, it is a link that looks like a button. */
  href?: string
}

/** The main action, such as creating the first item. Only one. */
function PrimaryAction({ href, className = '', children, leadingVisual: Leading, ...props }: PrimaryActionProps) {
  const classes = `blankslate__primary ${className}`.trim()
  if (href === undefined) {
    return (
      <Button {...props} variant="primary" leadingVisual={Leading as Icon | undefined} className={classes}>
        {children}
      </Button>
    )
  }
  return (
    <a
      {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}
      href={href}
      className={`button button--primary button--md ${classes}`}
    >
      {Leading && <Leading className="button__icon" aria-hidden="true" />}
      <span className="button__label">{children}</span>
    </a>
  )
}

/** A supporting link, such as documentation on the subject. */
function SecondaryAction({ className = '', ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  return <Link {...props} className={`blankslate__secondary ${className}`.trim()} />
}

Blankslate.Visual = Visual
Blankslate.Heading = Heading
Blankslate.Description = Description
Blankslate.PrimaryAction = PrimaryAction
Blankslate.SecondaryAction = SecondaryAction
