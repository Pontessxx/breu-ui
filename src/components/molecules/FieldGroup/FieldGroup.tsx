import { Children, isValidElement, useId } from 'react'
import type { ChangeEvent, ReactNode } from 'react'
import { FieldGroupContext, useFieldGroup } from '../../../hooks/FieldGroupContext.ts'
import { InlineMessage } from '../InlineMessage/InlineMessage.tsx'
import './FieldGroup.scss'

export type FieldGroupProps = {
  /** Set the id only when something has to point to the group, such as a test. */
  id?: string
  /** Marks the choice as required. The label shows the asterisk and screen readers hear "required". */
  required?: boolean
  /** Disables every option in the group. */
  disabled?: boolean
  /** To name the group with a text that is already on the page, instead of a `Label`. It becomes a `div` with role="group". */
  'aria-labelledby'?: string
  onChange?: (event: ChangeEvent<HTMLElement>) => void
  role?: 'group' | 'radiogroup'
  /** The `Label`, the `Caption` and the `Validation`, and the options. */
  children: ReactNode
}

/**
 * The base of `CheckboxGroup` and `RadioGroup`: a `fieldset` with the title (the `legend`), a caption, the options
 * and a single validation. Not a component to use directly.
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

/** The title of the group. Screen reader users hear it before each option. */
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

/** Supporting text for the group: context about the choice. Do not repeat the title. */
function Caption({ children }: { children: ReactNode }) {
  const { captionId } = useFieldGroup()
  return (
    <p id={captionId} className="field-group__caption">
      {children}
    </p>
  )
}

/** A single message for the group, not one per option. */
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
