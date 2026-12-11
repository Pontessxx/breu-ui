import type { ReactNode } from 'react'
import './DocsTable.scss'

type DocsTableProps = {
  columns: string[]
  rows: ReactNode[][]
}

/** Tabela de texto para as páginas de documentação. Mesmo estilo das tabelas de tokens. */
export function DocsTable({ columns, rows }: DocsTableProps) {
  return (
    <div className="docs-table">
      <table>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column} scope="col">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              {row.map((cell, cellIndex) => (
                <td key={cellIndex}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
