import { ExternalLink } from 'lucide-react'
import type { AnchorHTMLAttributes } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import './Link.scss'

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  /** For the application's router. */
  to?: string
  /** For a regular link. */
  href?: string
  /** A quieter color. It only changes the look: do not use it to tell links apart. */
  muted?: boolean
  /** For a link inside running text: always underlined, so it does not depend on color alone. */
  inline?: boolean
  /** Opens in another tab, with the icon and the notice for screen readers. */
  external?: boolean
}

/** Takes you somewhere else: another page, another tab or a file. For an action, use a Button. */
export function Link({ to, href, muted = false, inline = false, external = false, className, children, ...rest }: LinkProps) {
  const classes = ['link', muted && 'link--muted', inline && 'link--inline', className].filter(Boolean).join(' ')
  const content = (
    <>
      {children}
      {external && (
        <>
          <ExternalLink className="link__external" aria-hidden="true" />
          <span className="link__hint">(opens in a new tab)</span>
        </>
      )}
    </>
  )
  if (to !== undefined && !external) {
    return (
      <RouterLink className={classes} to={to} {...rest}>
        {content}
      </RouterLink>
    )
  }
  return (
    <a className={classes} href={href ?? to} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
      {content}
    </a>
  )
}
