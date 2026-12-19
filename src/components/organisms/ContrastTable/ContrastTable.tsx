import { Check, TriangleAlert } from 'lucide-react'
import { contrastRatio } from '../../../theme/contrast.ts'
import { useThemeValues } from '../../../theme/useThemeValues.ts'
import { Code } from '../../atoms/Code/Code.tsx'
import './ContrastTable.scss'

type ContrastTableProps = {
  /** Color tokens to measure. */
  tokens: string[]
  /** Token of the background each one is measured against. */
  against: string
  /** Minimum ratio, e.g. 3 or 4.5. */
  required: number
}

const themes = [
  { id: 'light', label: 'Light' },
  { id: 'dark', label: 'Dark' },
] as const

/** Contrast ratio of each token against a background, in both themes. Calculated from the real values. */
export function ContrastTable({ tokens, against, required }: ContrastTableProps) {
  const values = useThemeValues([...tokens, against])

  return (
    <div className="contrast-table">
      <table className="contrast-table__table" role="table">
        <thead role="rowgroup">
          <tr role="row">
            <th scope="col" role="columnheader">CSS variable</th>
            {themes.map((theme) => (
              <th key={theme.id} scope="col" role="columnheader">
                {theme.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup">
          {tokens.map((token) => (
            <tr key={token} role="row">
              <td role="cell">
                <Code size="md">{token}</Code>
              </td>
              {themes.map((theme) => {
                const ratio = contrastRatio(values[theme.id][token], values[theme.id][against])
                const passes = ratio !== null && ratio >= required
                const Icon = passes ? Check : TriangleAlert
                return (
                  <td key={theme.id} data-theme={theme.id} data-label={theme.label} role="cell" className="contrast-table__cell">
                    <span className="contrast-table__swatch" style={{ background: `var(${token})` }} aria-hidden="true" />
                    <span className="contrast-table__ratio">{ratio === null ? '–' : `${ratio.toFixed(2)}:1`}</span>
                    <span className={`contrast-table__status contrast-table__status--${passes ? 'pass' : 'fail'}`}>
                      <Icon className="contrast-table__icon" aria-hidden="true" />
                      {passes ? `Meets ${required}:1` : `Below ${required}:1`}
                    </span>
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
