import type { ReactNode } from 'react'
import { InlineMessage } from '../InlineMessage/InlineMessage.tsx'
import './FieldGroup.scss'

type FieldGroupProps = {
  /** Nome do grupo. Quem usa leitor de tela o ouve antes de cada opção. */
  legend: string
  caption?: string
  /** Uma só mensagem para o grupo, não uma por opção. */
  validation?: { variant: 'danger' | 'success'; message: string }
  children: ReactNode
}

/** Um grupo de checkboxes ou de radios, com título, legenda e uma validação só. */
export function FieldGroup({ legend, caption, validation, children }: FieldGroupProps) {
  return (
    <fieldset className="field-group">
      <legend className="field-group__legend">{legend}</legend>
      {caption && !validation && <p className="field-group__caption">{caption}</p>}
      <div className="field-group__items">{children}</div>
      {validation && <InlineMessage variant={validation.variant}>{validation.message}</InlineMessage>}
    </fieldset>
  )
}
