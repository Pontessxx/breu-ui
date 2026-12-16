import { ExternalLink } from 'lucide-react'
import type { AnchorHTMLAttributes } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import './Link.scss'

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  /** Para o roteador da aplicação. */
  to?: string
  /** Para um link comum. */
  href?: string
  /** Uma cor menos chamativa. Muda só o visual: não use para diferenciar links. */
  muted?: boolean
  /** Para um link dentro de um texto: fica sempre sublinhado, para não depender só da cor. */
  inline?: boolean
  /** Abre em outra aba, com o ícone e o aviso para leitores de tela. */
  external?: boolean
}

/** Leva a outro lugar: outra página, outra aba ou um arquivo. Para uma ação, use um Button. */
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
