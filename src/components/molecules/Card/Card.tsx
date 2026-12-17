import type { HTMLAttributes, ReactNode } from 'react'
import { Link, type To } from 'react-router-dom'
import './Card.scss'

type CardProps = HTMLAttributes<HTMLElement> & {
  /** `Card.Image`, `Card.Header`, `Card.Body` e `Card.Footer`. */
  children: ReactNode
  /** Cor apagada e sem reação ao ponteiro: o assunto ainda não está disponível. */
  disabled?: boolean
}

/**
 * Uma caixa que agrupa um assunto. Com `to` no `Card.Heading`, o card inteiro vira o link. Para um número com
 * contexto, use `StatCard`.
 */
export function Card({ children, disabled = false, className = '', ...props }: CardProps) {
  return (
    <article {...props} className={`card${disabled ? ' card--disabled' : ''} ${className}`.trim()}>
      {children}
    </article>
  )
}

/** A figura no topo. É decorativa: o título já diz o que é. */
function Image({ src, darkSrc }: { src: string; darkSrc?: string }) {
  return (
    <div className="card__media">
      <img className={`card__image${darkSrc ? ' card__image--light' : ''}`} src={src} alt="" loading="lazy" />
      {darkSrc && <img className="card__image card__image--dark" src={darkSrc} alt="" loading="lazy" />}
    </div>
  )
}

/** O título e uma ação, separados do conteúdo por uma linha. */
function Header({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div {...props} className={`card__header ${className}`.trim()} />
}

function Body({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div {...props} className={`card__body ${className}`.trim()} />
}

type HeadingProps = HTMLAttributes<HTMLHeadingElement> & {
  /** O nível certo para a página. */
  as?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  /** Para o roteador da aplicação. A área de clique é o card todo. */
  to?: To
}

function Heading({ as: Element = 'h2', to, className = '', children, ...props }: HeadingProps) {
  return (
    <Element {...props} className={`card__title ${className}`.trim()}>
      {to === undefined ? (
        children
      ) : (
        <Link className="card__link" to={to}>
          {children}
        </Link>
      )}
    </Element>
  )
}

function Description({ className = '', ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return <p {...props} className={`card__description ${className}`.trim()} />
}

/** Uma nota no pé do card. */
function Footer({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div {...props} className={`card__footer ${className}`.trim()} />
}

Card.Image = Image
Card.Header = Header
Card.Body = Body
Card.Heading = Heading
Card.Description = Description
Card.Footer = Footer
