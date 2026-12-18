import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { useResizeObserver } from '../../../hooks/useResizeObserver.ts'
import './DocsTable.scss'

type DocsTableProps = {
  columns: string[]
  rows: ReactNode[][]
}

/**
 * O código de uma célula fica inteiro numa linha. Só quando a tabela não cabe na moldura, e ia rolar, deixa-se quebrar
 * o código de uma coluna de cada vez, da que tem o trecho mais comprido para a menor, e só se isso de fato estreita a
 * tabela. Se ainda não couber, uma palavra do texto comum (nunca o código) pode ser partida (`data-wrap="break"`).
 * Os atributos são postos na mão, fora do React, porque dependem de uma medida que só existe depois de desenhar.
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
 * Tabela de texto para as páginas de documentação. Mesmo estilo das tabelas de tokens.
 * Em pouco espaço, cada linha vira um card, sem barra de rolagem na horizontal. As funções ficam repetidas no HTML,
 * porque o navegador as perde quando a tabela deixa de ser `display: table`.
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
