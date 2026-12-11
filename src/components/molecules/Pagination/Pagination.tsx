import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'
import { useSlidingThumb } from '../../../hooks/useSlidingThumb.ts'
import './Pagination.scss'

type PaginationProps = {
  /** Quantas páginas existem. */
  pages: number
  defaultPage?: number
}

/** Anterior, números e próxima. O destaque da página atual desliza até a página escolhida. */
export function Pagination({ pages, defaultPage = 1 }: PaginationProps) {
  const [page, setPage] = useState(defaultPage)
  const { ref, style, measured, ready } = useSlidingThumb<HTMLElement>('[aria-current="page"]', `${page}|${pages}`)

  return (
    <nav
      ref={ref}
      className={`pagination${measured ? ' pagination--thumb' : ''}${ready ? ' pagination--ready' : ''}`}
      style={style}
      aria-label="Pagination"
    >
      <button type="button" className="pagination__button" aria-label="Previous page" disabled={page === 1} onClick={() => setPage(page - 1)}>
        <ChevronLeft className="pagination__icon" aria-hidden="true" />
      </button>
      {Array.from({ length: pages }, (_, index) => index + 1).map((number) => (
        <button
          key={number}
          type="button"
          className="pagination__button"
          aria-current={number === page ? 'page' : undefined}
          aria-label={`Page ${number}`}
          onClick={() => setPage(number)}
        >
          {number}
        </button>
      ))}
      <button type="button" className="pagination__button" aria-label="Next page" disabled={page === pages} onClick={() => setPage(page + 1)}>
        <ChevronRight className="pagination__icon" aria-hidden="true" />
      </button>
    </nav>
  )
}
