import { Shapes } from 'lucide-react'
import { useSizeValues } from '../../../theme/useSizeValues.ts'
import { Code } from '../../atoms/Code/Code.tsx'
import { CopyButton } from '../../atoms/CopyButton/CopyButton.tsx'
import { ControlSample, StackSample, type ControlPart, type ControlStep } from './Samples.tsx'
import './SizeTable.scss'

export type SizeRow = {
  /** Nome completo, ex.: --space-md */
  name: string
  /** O que desenhar na coluna Sample. Sem nenhum, a coluna some. */
  preview?: 'control' | 'tier' | 'stack' | 'space' | 'icon' | 'font' | 'line' | 'radius' | 'outline'
}

type SizeTableProps = {
  rows: SizeRow[]
  /** `false` esconde a coluna Source value (ex.: media queries, que não apontam para outro token). */
  source?: boolean
}

function Preview({ name, kind }: { name: string; kind: SizeRow['preview'] }) {
  const size = `var(${name})`
  switch (kind) {
    case 'control':
      return <span className="size-table__control" style={{ height: size }} aria-hidden="true" />
    case 'space':
      return <span className="size-table__space" style={{ width: size }} aria-hidden="true" />
    case 'icon':
      return <Shapes style={{ width: size, height: size }} aria-hidden="true" />
    case 'font':
      return <span className="size-table__font" style={{ fontSize: size }} aria-hidden="true">Aa</span>
    case 'line':
      return <span className="size-table__line" style={{ height: size }} aria-hidden="true" />
    case 'tier': {
      // --control-md, --control-md-gap, --control-md-padding-inline-normal...
      const [, step, rest] = name.match(/^--control-(sm|md|lg|xl)(?:-(.+))?$/) ?? []
      const part: ControlPart = !rest ? 'size' : rest.startsWith('padding-inline') ? 'padding-inline' : (rest as ControlPart)
      return <ControlSample step={step as ControlStep} part={part} token={name} />
    }
    case 'stack':
      return <StackSample part={name.includes('-gap-') ? 'gap' : 'padding'} token={name} />
    case 'outline':
      return (
        <span
          className="size-table__outline"
          style={name.endsWith('offset') ? { outlineOffset: size } : { outlineWidth: size }}
          aria-hidden="true"
        />
      )
    case 'radius':
      return <span className="size-table__radius" style={{ borderRadius: size }} aria-hidden="true" />
    default:
      return null
  }
}

export function SizeTable({ rows, source = true }: SizeTableProps) {
  const values = useSizeValues(rows.map((row) => row.name))
  const hasPreview = rows.some((row) => row.preview)

  return (
    <div className="size-table">
      <table>
        <thead>
          <tr>
            {hasPreview && <th scope="col">Sample</th>}
            <th scope="col">CSS variable</th>
            <th scope="col">Output value</th>
            {source && <th scope="col">Source value</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map(({ name, preview }) => {
            const { output, source: declared } = values[name]
            return (
              <tr key={name}>
                {hasPreview && (
                  <td className="size-table__sample">
                    <Preview name={name} kind={preview} />
                  </td>
                )}
                <td>
                  <span className="size-table__name">
                    <Code size="md">{name}</Code>
                    <CopyButton value={name} />
                  </span>
                </td>
                <td className="size-table__value">{output}</td>
                {source && <td className="size-table__value">{declared}</td>}
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
