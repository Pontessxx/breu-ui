import { useState } from 'react'

export type PageItem = number | 'gap-start' | 'gap-end'

/** Os números a mostrar: as margens, a página atual com as vizinhas, e "…" onde há um salto. */
export function buildPageItems(current: number, count: number, margin: number, surrounding: number): PageItem[] {
  const keep = new Set<number>()
  for (let page = 1; page <= Math.min(margin, count); page++) keep.add(page)
  for (let page = Math.max(count - margin + 1, 1); page <= count; page++) keep.add(page)
  for (let page = Math.max(current - surrounding, 1); page <= Math.min(current + surrounding, count); page++) keep.add(page)

  const pages = [...keep].sort((a, b) => a - b)
  const items: PageItem[] = []
  pages.forEach((page, index) => {
    const previous = pages[index - 1]
    if (previous !== undefined) {
      if (page - previous === 2) items.push(previous + 1) // um salto de uma só página mostra a página, não "…"
      else if (page - previous > 2) items.push(page <= current ? 'gap-start' : 'gap-end')
    }
    items.push(page)
  })
  return items
}

export type PaginationOptions = {
  /** O total de páginas. Ou passe `totalItems` e `pageSize`. */
  pageCount?: number
  /** O total de itens da lista. */
  totalItems?: number
  /** Itens por página, quando se passa `totalItems`. O padrão é 10. */
  pageSize?: number
  /** A página do começo, quando o estado é do próprio hook. O padrão é 1. */
  defaultPage?: number
  /** Passe para controlar a página de fora. */
  page?: number
  onPageChange?: (page: number) => void
  /** Quantas páginas ficam sempre visíveis no começo e no fim. O padrão é 1. */
  marginPageCount?: number
  /** Quantas páginas ficam de cada lado da atual. O padrão é 2. */
  surroundingPageCount?: number
}

/**
 * O estado de uma paginação e as contas dela: a página atual (sempre entre 1 e o total), os números a mostrar com os
 * "…", e `start` e `end` para fatiar a lista com `items.slice(start, end)`. Funciona solto ou controlado.
 */
export function usePagination({
  pageCount,
  totalItems = 0,
  pageSize = 10,
  defaultPage = 1,
  page: controlled,
  onPageChange,
  marginPageCount = 1,
  surroundingPageCount = 2,
}: PaginationOptions) {
  const [internal, setInternal] = useState(defaultPage)
  const count = Math.max(pageCount ?? Math.ceil(totalItems / pageSize), 1)
  const page = Math.min(Math.max(controlled ?? internal, 1), count)

  const setPage = (next: number) => {
    const clamped = Math.min(Math.max(Math.round(next), 1), count)
    if (controlled === undefined) setInternal(clamped)
    if (clamped !== page) onPageChange?.(clamped)
  }

  const start = (page - 1) * pageSize
  return {
    page,
    pageCount: count,
    setPage,
    next: () => setPage(page + 1),
    previous: () => setPage(page - 1),
    first: () => setPage(1),
    last: () => setPage(count),
    hasNext: page < count,
    hasPrevious: page > 1,
    items: buildPageItems(page, count, marginPageCount, surroundingPageCount),
    /** Índice do primeiro item da página, para `slice`. */
    start,
    /** Índice depois do último item da página, para `slice`. Quando se passa `totalItems`, não passa dele. */
    end: totalItems > 0 ? Math.min(start + pageSize, totalItems) : start + pageSize,
  }
}
