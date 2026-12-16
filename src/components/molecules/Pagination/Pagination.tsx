import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { MouseEvent, ReactNode } from 'react'
import { useSlidingThumb } from '../../../hooks/useSlidingThumb.ts'
import './Pagination.scss'

type PaginationProps = {
  /** A página atual, de 1 até `pageCount`. */
  currentPage: number
  /** O total de páginas. */
  pageCount: number
  /** Chamada com o evento e o número da página escolhida. Com `hrefBuilder`, o link segue depois dela. */
  onPageChange?: (event: MouseEvent<HTMLElement>, page: number) => void
  /** Quantas páginas ficam sempre visíveis no começo e no fim. */
  marginPageCount?: number
  /** Quantas páginas ficam de cada lado da atual. */
  surroundingPageCount?: number
  /** Mostra os números das páginas. Com `false`, só anterior e próxima. */
  showPages?: boolean
  /** Dá a URL de uma página. Com ela, cada página é um link; sem ela, um botão. */
  hrefBuilder?: (page: number) => string
  /** O nome da navegação para o leitor de tela. */
  'aria-label'?: string
}

type Item = number | 'gap-start' | 'gap-end'

/** Os números a mostrar: as margens, a página atual com as vizinhas, e "…" onde há um salto. */
function buildItems(current: number, count: number, margin: number, surrounding: number): Item[] {
  const keep = new Set<number>()
  for (let page = 1; page <= Math.min(margin, count); page++) keep.add(page)
  for (let page = Math.max(count - margin + 1, 1); page <= count; page++) keep.add(page)
  for (let page = Math.max(current - surrounding, 1); page <= Math.min(current + surrounding, count); page++) keep.add(page)

  const pages = [...keep].sort((a, b) => a - b)
  const items: Item[] = []
  pages.forEach((page, index) => {
    const previous = pages[index - 1]
    if (previous !== undefined) {
      if (page - previous === 2) items.push(previous + 1) // um salto de uma só página mostra a página, não "…"
      else if (page - previous > 2) items.push(page < current ? 'gap-start' : 'gap-end')
    }
    items.push(page)
  })
  return items
}

/** Anterior, números e próxima. O destaque da página atual desliza até a página escolhida. */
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
  const items = showPages ? buildItems(current, pageCount, marginPageCount, surroundingPageCount) : []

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
            <li key={item}>{page(item, `Page ${item}`, item, item === current)}</li>
          ) : (
            <li key={item} className="pagination__gap" aria-hidden="true">…</li>
          ),
        )}
        <li>{page(current + 1, 'Next page', <ChevronRight className="pagination__icon" aria-hidden="true" />, false, current >= pageCount)}</li>
      </ul>
    </nav>
  )
}
