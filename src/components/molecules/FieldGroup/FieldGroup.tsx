import { Children, isValidElement, useId } from 'react'
import type { ChangeEvent, ReactNode } from 'react'
import { FieldGroupContext, useFieldGroup } from '../../../hooks/FieldGroupContext.ts'
import { InlineMessage } from '../InlineMessage/InlineMessage.tsx'
import './FieldGroup.scss'

export type FieldGroupProps = {
  /** Escolha o id só quando algo precisa apontar para o grupo, como um teste. */
  id?: string
  /** Marca a escolha como obrigatória. O rótulo mostra o asterisco e leitores de tela ouvem "required". */
  required?: boolean
  /** Desliga todas as opções do grupo. */
  disabled?: boolean
  /** Para nomear o grupo com um texto que já está na página, em vez de um `Label`. Vira um `div` com role="group". */
  'aria-labelledby'?: string
  onChange?: (event: ChangeEvent<HTMLElement>) => void
  role?: 'group' | 'radiogroup'
  /** O `Label`, a `Caption` e a `Validation`, e as opções. */
  children: ReactNode
}

/**
 * A base do `CheckboxGroup` e do `RadioGroup`: um `fieldset` com o título (a `legend`), uma legenda, as opções
 * e uma validação só. Não é um componente para usar direto.
 */
export function FieldGroup({ id: idProp, required = false, disabled = false, role, onChange, children, ...props }: FieldGroupProps) {
  const generated = useId()
  const id = idProp ?? generated
  const captionId = `${id}-caption`
  const validationId = `${id}-validation`

  // Cada parte vai para o seu lugar, na ordem do grupo, qualquer que seja a ordem em que foram escritas.
  const parts = Children.toArray(children)
  const label = parts.filter((part) => isValidElement(part) && part.type === Label)
  const caption = parts.filter((part) => isValidElement(part) && part.type === Caption)
  const validation = parts.filter((part) => isValidElement(part) && part.type === Validation)
  const items = parts.filter((part) => !label.includes(part) && !caption.includes(part) && !validation.includes(part))
  const describedBy = [validation.length ? validationId : undefined, caption.length ? captionId : undefined].filter(Boolean).join(' ') || undefined

  const labelledBy = props['aria-labelledby']
  const body = (
    <>
      {label}
      {caption}
      <div className="field-group__items">{items}</div>
      {validation}
    </>
  )

  return (
    <FieldGroupContext.Provider value={{ captionId, validationId, required }}>
      {labelledBy ? (
        <div
          id={id}
          className="field-group"
          role={role ?? 'group'}
          aria-labelledby={labelledBy}
          aria-describedby={describedBy}
          aria-disabled={disabled || undefined}
          onChange={onChange}
        >
          {body}
        </div>
      ) : (
        <fieldset id={id} className="field-group" disabled={disabled} aria-describedby={describedBy} onChange={onChange} role={role}>
          {body}
        </fieldset>
      )}
    </FieldGroupContext.Provider>
  )
}

/** O título do grupo. Quem usa leitor de tela o ouve antes de cada opção. */
function Label({ children }: { children: ReactNode }) {
  const { required } = useFieldGroup()
  return (
    <legend className="field-group__legend">
      {children}
      {required && (
        <>
          <span className="field-group__required" aria-hidden="true">
            {' '}
            *
          </span>
          <span className="field-group__hidden">, required</span>
        </>
      )}
    </legend>
  )
}

/** Texto de apoio do grupo: contexto sobre a escolha. Não repita o título. */
function Caption({ children }: { children: ReactNode }) {
  const { captionId } = useFieldGroup()
  return (
    <p id={captionId} className="field-group__caption">
      {children}
    </p>
  )
}

/** Uma só mensagem para o grupo, não uma por opção. */
function Validation({ variant, children }: { variant: 'danger' | 'success'; children: string }) {
  const { validationId } = useFieldGroup()
  return (
    <div id={validationId}>
      <InlineMessage size="sm" variant={variant === 'danger' ? 'critical' : variant}>{children}</InlineMessage>
    </div>
  )
}

FieldGroup.Label = Label
FieldGroup.Caption = Caption
FieldGroup.Validation = Validation
