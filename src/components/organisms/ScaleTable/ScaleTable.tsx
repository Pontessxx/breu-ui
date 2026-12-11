import { useSizeValues } from '../../../theme/useSizeValues.ts'
import { Code } from '../../atoms/Code/Code.tsx'
import './ScaleTable.scss'

const steps = ['sm', 'md', 'lg', 'xl'] as const

type ScaleTableProps = {
  /** Cada linha é um prefixo de token: `control` lê --control-sm, --control-md... */
  rows: { label: string; prefix: string }[]
}

export function ScaleTable({ rows }: ScaleTableProps) {
  const names = rows.flatMap((row) => steps.map((step) => `--${row.prefix}-${step}`))
  const values = useSizeValues(names)

  return (
    <div className="scale-table">
      <table>
        <thead>
          <tr>
            <th scope="col">Token</th>
            {steps.map((step) => (
              <th key={step} scope="col">
                {step}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.prefix}>
              <td>
                <Code size="md">{`--${row.prefix}-*`}</Code>
                <span className="scale-table__label">{row.label}</span>
              </td>
              {steps.map((step) => (
                <td key={step} className="scale-table__value">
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
