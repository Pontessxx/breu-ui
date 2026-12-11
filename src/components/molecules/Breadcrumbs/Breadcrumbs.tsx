import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import './Breadcrumbs.scss'

export type Crumb = {
  label: string
  /** Sem `to`, vira texto simples. O último item é sempre a página atual. */
  to?: string
}

type BreadcrumbsProps = {
  items: Crumb[]
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol className="breadcrumbs__list">
        {items.map((item, index) => (
          <li key={item.label} className="breadcrumbs__item">
            {index > 0 && <ChevronRight className="breadcrumbs__separator" aria-hidden="true" />}
            {index === items.length - 1 ? (
              <span className="breadcrumbs__current" aria-current="page">
                {item.label}
              </span>
            ) : item.to ? (
              <Link className="breadcrumbs__link" to={item.to}>
                {item.label}
              </Link>
            ) : (
              <span>{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
