import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import './Card.scss'

type CardProps = {
  title: string
  description: string
  to: string
  linkLabel?: string
}

/** O card inteiro é clicável: o link se estica por cima dele. */
export function Card({ title, description, to, linkLabel = 'Learn more' }: CardProps) {
  return (
    <article className="card">
      <h2 className="card__title">{title}</h2>
      <p className="card__description">{description}</p>
      <Link className="card__link" to={to}>
        {linkLabel}
        <ChevronRight className="card__icon" aria-hidden="true" />
      </Link>
    </article>
  )
}
