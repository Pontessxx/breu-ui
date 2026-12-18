import { Shapes } from 'lucide-react'
import { useSizeValues } from '../../../theme/useSizeValues.ts'
import { Code } from '../../atoms/Code/Code.tsx'
import { CopyButton } from '../../atoms/CopyButton/CopyButton.tsx'
import { ControlSample, StackSample, type ControlPart, type ControlStep } from './Samples.tsx'
import './SizeTable.scss'

export type SizeRow = {
  /** Nome completo, ex.: --space-md */
  name: string
  /** Texto da amostra nas tabelas de fonte. Padrão: Breu 0123. */
  sample?: string
  /** Nome da propriedade (Size, Weight...). Se alguma linha tiver, aparece a coluna Property. */
  property?: string
  /** O que desenhar na coluna Sample. Sem nenhum, a coluna some. */
  preview?: 'control' | 'tier' | 'stack' | 'space' | 'icon' | 'font' | 'line' | 'radius' | 'outline' | 'family' | 'weight' | 'stretch'
}

type SizeTableProps = {
  rows: SizeRow[]
  /** `false` esconde a coluna Source value (ex.: media queries, que não apontam para outro token). */
  source?: boolean
}

function Preview({ name, kind, text = 'Breu 0123' }: { name: string; kind: SizeRow['preview']; text?: string }) {
  const size = `var(${name})`
  switch (kind) {
    case 'control':
      return <span className="size-table__control" style={{ height: size }} aria-hidden="true" />
    case 'space':
      return <span className="size-table__space" style={{ width: size }} aria-hidden="true" />
    case 'icon':
      return <Shapes style={{ width: size, height: size }} aria-hidden="true" />
    case 'family':
      return <span className="size-table__sample-text" style={{ fontFamily: size }} aria-hidden="true">{text}</span>
    case 'weight':
      return <span className="size-table__sample-text" style={{ fontWeight: size }} aria-hidden="true">{text}</span>
    case 'stretch':
      return <span className="size-table__sample-text" style={{ fontStretch: size }} aria-hidden="true">{text}</span>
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
  const hasProperty = rows.some((row) => row.property)

  return (
    <div className="size-table">
      <table role="table">
        <thead role="rowgroup">
          <tr role="row">
            {hasProperty && <th scope="col" role="columnheader">Property</th>}
            {hasPreview && <th scope="col" role="columnheader">Sample</th>}
            <th scope="col" role="columnheader">CSS variable</th>
            <th scope="col" role="columnheader">Output value</th>
            {source && <th scope="col" role="columnheader">Source value</th>}
          </tr>
        </thead>
        <tbody role="rowgroup">
          {rows.map(({ name, preview, property, sample }) => {
            const { output, source: declared } = values[name]
            return (
              <tr key={name} role="row">
                {hasProperty && <td role="cell" data-label="Property">{property}</td>}
                {hasPreview && (
                  <td className="size-table__sample" role="cell" data-label="Sample">
                    <Preview name={name} kind={preview} text={sample} />
                  </td>
                )}
                <td role="cell" data-label="CSS variable">
                  <span className="size-table__name">
                    <Code size="md">{name}</Code>
                    <CopyButton value={name} />
                  </span>
                </td>
                <td className="size-table__value" role="cell" data-label="Output value">{output}</td>
                {source && <td className="size-table__value" role="cell" data-label="Source value">{declared}</td>}
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
