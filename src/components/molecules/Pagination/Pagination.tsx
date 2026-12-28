import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { MouseEvent, ReactNode } from 'react'
import { buildPageItems } from '../../../hooks/usePagination.ts'
import { useSlidingThumb } from '../../../hooks/useSlidingThumb.ts'
import './Pagination.scss'

type PaginationProps = {
  /** The current page, from 1 to `pageCount`. */
  currentPage: number
  /** The total number of pages. */
  pageCount: number
  /** Called with the event and the number of the chosen page. With `hrefBuilder`, the link is followed afterwards. */
  onPageChange?: (event: MouseEvent<HTMLElement>, page: number) => void
  /** How many pages are always visible at the start and at the end. */
  marginPageCount?: number
  /** How many pages sit on each side of the current one. */
  surroundingPageCount?: number
  /** Shows the page numbers. With `false`, only previous and next. */
  showPages?: boolean
  /** Returns the URL of a page. With it, each page is a link; without it, a button. */
  hrefBuilder?: (page: number) => string
  /** The name of the navigation for screen readers. */
  'aria-label'?: string
}

/** Previous, numbers and next. The highlight of the current page slides to the chosen one. */
export function Pagination({
  currentPage,
  pageCount,
  onPageChange,
  marginPageCount = 1,
  surroundingPageCount = 2,
  showPages = true,
  hrefBuilder,
  'aria-label': ariaLabel = 'Pagination',
}: PaginationProps) {
  const { ref, style, measured, ready } = useSlidingThumb<HTMLElement>('[aria-current="page"]', `${currentPage}|${pageCount}|${showPages}`)
  const current = Math.min(Math.max(currentPage, 1), pageCount)
  const items = showPages ? buildPageItems(current, pageCount, marginPageCount, surroundingPageCount) : []

  const page = (target: number, label: string, content: ReactNode, isCurrent = false, disabled = false) => {
    const props = {
      className: 'pagination__button',
      'aria-label': label,
      'aria-current': isCurrent ? ('page' as const) : undefined,
      onClick: (event: MouseEvent<HTMLElement>) => onPageChange?.(event, target),
    }
    return hrefBuilder && !disabled ? (
      <a {...props} href={hrefBuilder(target)}>{content}</a>
    ) : (
      <button {...props} type="button" disabled={disabled}>{content}</button>
    )
  }

  return (
    <nav
      ref={ref}
      className={`pagination${measured ? ' pagination--thumb' : ''}${ready ? ' pagination--ready' : ''}`}
      style={style}
      aria-label={ariaLabel}
    >
      <ul className="pagination__list">
        <li>{page(current - 1, 'Previous page', <ChevronLeft className="pagination__icon" aria-hidden="true" />, false, current <= 1)}</li>
        {items.map((item) =>
          typeof item === 'number' ? (
            <li key={item}>{page(item, `Page ${item}`, <span className="pagination__number">{item}</span>, item === current)}</li>
          ) : (
            <li key={item} className="pagination__gap" aria-hidden="true">…</li>
          ),
        )}
        <li>{page(current + 1, 'Next page', <ChevronRight className="pagination__icon" aria-hidden="true" />, false, current >= pageCount)}</li>
      </ul>
    </nav>
  )
}
