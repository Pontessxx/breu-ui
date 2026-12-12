import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import './Card.scss'

type CardProps = {
  title: string
  description: string
  /** Sem `to`, o card não é um link: mostra que a página ainda não existe. */
  to?: string
  linkLabel?: string
}

/** O card inteiro é clicável: o link se estica por cima dele. */
export function Card({ title, description, to, linkLabel = 'Learn more' }: CardProps) {
  return (
    <article className={`card${to ? '' : ' card--static'}`}>
      <h2 className="card__title">{title}</h2>
      <p className="card__description">{description}</p>
      {to ? (
        <Link className="card__link" to={to}>
          {linkLabel}
          <ChevronRight className="card__icon" aria-hidden="true" />
        </Link>
      ) : (
        <span className="card__soon">Documentation coming soon</span>
      )}
    </article>
  )
}
