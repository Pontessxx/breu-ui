import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import './Card.scss'

type CardProps = {
  title: string
  description: string
  /** Sem `to`, o card não é um link: mostra que a página ainda não existe. */
  to?: string
  linkLabel?: string
  /** Foto do componente, no topo do card. É decorativa: o título já diz o que é. */
  image?: { light: string; dark?: string }
}

/** O card inteiro é clicável: o link se estica por cima dele. */
export function Card({ title, description, to, linkLabel = 'Learn more', image }: CardProps) {
  return (
    <article className={`card${to ? '' : ' card--static'}`}>
      {image && (
        <div className="card__media">
          <img className={`card__image${image.dark ? ' card__image--light' : ''}`} src={image.light} alt="" loading="lazy" />
          {image.dark && <img className="card__image card__image--dark" src={image.dark} alt="" loading="lazy" />}
        </div>
      )}
      <div className="card__body">
        <h2 className="card__title">{title}</h2>
        <p className="card__description">{description}</p>
        {to ? (
          <Link className="card__link" to={to}>
            <span className="card__link-label">
              {linkLabel}
              <ChevronRight className="card__icon" aria-hidden="true" />
            </span>
          </Link>
        ) : (
          <span className="card__soon">Documentation coming soon</span>
        )}
      </div>
    </article>
  )
}
