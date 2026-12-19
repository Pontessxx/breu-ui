import { useThemeValues } from '../../../theme/useThemeValues.ts'
import { Code } from '../../atoms/Code/Code.tsx'
import { CopyButton } from '../../atoms/CopyButton/CopyButton.tsx'
import './TokenTable.scss'

export type TokenRow = {
  /** Nome completo, ex.: --color-bg */
  name: string
  /** `text` shows "Aa" in the color; `swatch` shows a filled square. */
  sample?: 'swatch' | 'text'
}

type TokenTableProps = {
  /** The tokens, one per row. */
  rows: TokenRow[]
  /** `true`: one column per theme (Light and Dark). `false`: a single value, for tokens that do not change. */
  themes?: boolean
}

const themeNames = [
  { id: 'light', label: 'Light' },
  { id: 'dark', label: 'Dark' },
] as const

function Sample({ name, kind }: { name: string; kind: TokenRow['sample'] }) {
  return kind === 'text' ? (
    <span className="token-table__text" style={{ color: `var(${name})` }} aria-hidden="true">
      Aa
    </span>
  ) : (
    <span className="token-table__swatch" style={{ background: `var(${name})` }} aria-hidden="true" />
  )
}

export function TokenTable({ rows, themes = true }: TokenTableProps) {
  const values = useThemeValues(rows.map((row) => row.name))

  return (
    <div className="token-table">
      <table className="token-table__table" role="table">
        <thead role="rowgroup">
          <tr role="row">
            <th scope="col" role="columnheader">CSS variable</th>
            {themes ? themeNames.map((theme) => <th key={theme.id} scope="col" role="columnheader">{theme.label}</th>) : <th scope="col" role="columnheader">Value</th>}
          </tr>
        </thead>
        <tbody role="rowgroup">
          {rows.map(({ name, sample = 'swatch' }) => (
            <tr key={name} role="row">
              <td role="cell">
                <span className="token-table__name">
                  <Code size="md">{name}</Code>
                  <CopyButton value={name} />
                </span>
              </td>
              {themes ? (
                // Cada célula usa o data-theme dela: fundo e amostra aparecem como no tema.
                themeNames.map((theme) => (
                  <td key={theme.id} data-theme={theme.id} data-label={theme.label} role="cell" className="token-table__cell token-table__cell--themed">
                    <Sample name={name} kind={sample} />
                    <span className="token-table__value">{values[theme.id][name]}</span>
                  </td>
                ))
              ) : (
                <td className="token-table__cell" data-label="Value" role="cell">
                  <Sample name={name} kind={sample} />
                  <span className="token-table__value">{values.light[name]}</span>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
