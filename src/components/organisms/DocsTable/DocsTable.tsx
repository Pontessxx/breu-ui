import type { ReactNode } from 'react'
import './DocsTable.scss'

type DocsTableProps = {
  columns: string[]
  rows: ReactNode[][]
}

/**
 * Tabela de texto para as páginas de documentação. Mesmo estilo das tabelas de tokens.
 * Em pouco espaço, cada linha vira um card, sem barra de rolagem na horizontal. As funções ficam repetidas no HTML,
 * porque o navegador as perde quando a tabela deixa de ser `display: table`.
 */
export function DocsTable({ columns, rows }: DocsTableProps) {
  return (
    <div className="docs-table">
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
