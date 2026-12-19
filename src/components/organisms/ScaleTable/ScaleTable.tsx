import { useSizeValues } from '../../../theme/useSizeValues.ts'
import { Code } from '../../atoms/Code/Code.tsx'
import './ScaleTable.scss'

const steps = ['sm', 'md', 'lg', 'xl'] as const

type ScaleTableProps = {
  /** Each row is a token prefix: `control` reads --control-sm, --control-md... */
  rows: { label: string; prefix: string }[]
}

export function ScaleTable({ rows }: ScaleTableProps) {
  const names = rows.flatMap((row) => steps.map((step) => `--${row.prefix}-${step}`))
  const values = useSizeValues(names)

  return (
    <div className="scale-table">
      <table role="table">
        <thead role="rowgroup">
          <tr role="row">
            <th scope="col" role="columnheader">Token</th>
            {steps.map((step) => (
              <th key={step} scope="col" role="columnheader">
                {step}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup">
          {rows.map((row) => (
            <tr key={row.prefix} role="row">
              <td role="cell">
                <Code size="md">{`--${row.prefix}-*`}</Code>
                <span className="scale-table__label">{row.label}</span>
              </td>
              {steps.map((step) => (
                <td key={step} className="scale-table__value" role="cell" data-label={step}>
                  {values[`--${row.prefix}-${step}`].output}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
