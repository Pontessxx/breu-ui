import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { useResizeObserver } from '../../../hooks/useResizeObserver.ts'
import './DocsTable.scss'

type DocsTableProps = {
  /** The column titles. */
  columns: string[]
  /** The cells of each row, in the order of the columns. */
  rows: ReactNode[][]
}

/**
 * The code in a cell stays whole on one line. Only when the table does not fit its frame, and would scroll, is the code
 * allowed to wrap, one column at a time, from the one with the longest snippet to the shortest, and only if that really narrows
 * the table. If it still does not fit, a word of regular text (never code) may be broken (`data-wrap="break"`).
 * The attributes are set by hand, outside React, because they depend on a measurement that only exists after drawing.
 */
function fit(frame: HTMLElement) {
  delete frame.dataset.wrap
  const overflows = () => frame.scrollWidth > frame.clientWidth + 1
  const longest = (codes: HTMLElement[]) => Math.max(...codes.map((code) => code.textContent?.length ?? 0))
  const columns = Array.from({ length: frame.querySelectorAll('thead th').length }, (_, index) => [
    ...frame.querySelectorAll<HTMLElement>(`tbody td:nth-child(${index + 1}) code`),
  ])
    .filter((codes) => codes.length > 0)
    .sort((a, b) => longest(b) - longest(a))
  for (const codes of columns) for (const code of codes) delete code.dataset.wrap

  let width = frame.scrollWidth
  for (const codes of columns) {
    if (!overflows()) return
    for (const code of codes) code.dataset.wrap = ''
    if (frame.scrollWidth < width) width = frame.scrollWidth
    else for (const code of codes) delete code.dataset.wrap
  }
  if (overflows()) frame.dataset.wrap = 'break'
}

/**
 * A text table for the documentation pages. Same style as the token tables.
 * In little space, each row becomes a card, with no horizontal scrollbar. The roles are repeated in the HTML,
 * because the browser loses them when the table is no longer `display: table`.
 */
export function DocsTable({ columns, rows }: DocsTableProps) {
  const frame = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const element = frame.current
    if (!element) return
    fit(element)
    // As fontes carregam depois: a medida muda e é preciso medir de novo.
    void document.fonts?.ready.then(() => fit(element))
  }, [columns, rows])
  useResizeObserver(frame, () => frame.current && fit(frame.current))

  return (
    <div className="docs-table" ref={frame}>
      <table role="table">
        <thead role="rowgroup">
          <tr role="row">
            {columns.map((column) => (
              <th key={column} scope="col" role="columnheader">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup">
          {rows.map((row, index) => (
            <tr key={index} role="row">
              {row.map((cell, cellIndex) => (
                <td key={cellIndex} role="cell" data-label={cellIndex === 0 ? undefined : columns[cellIndex]}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
