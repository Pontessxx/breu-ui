import { Children, isValidElement, useContext, useId, type ReactNode } from 'react'
import { FormControlContext } from '../../../hooks/FormControlContext.ts'
import { InlineMessage } from '../InlineMessage/InlineMessage.tsx'
import './FormControl.scss'

type FormControlProps = {
  /** Set the id only when something has to point to the field, such as an error link. */
  id?: string
  /** Maximum width, as a CSS length. Defaults to 20rem. */
  width?: string
  /** Marks the field as required, on screen and in the markup. */
  required?: boolean
  /** Disables the field. */
  disabled?: boolean
  /** `FormControl.Label`, the field, and optionally `FormControl.Caption` and `FormControl.Validation`. */
  children: ReactNode
}

/**
 * Connects a label, a field, a caption and a validation, with no ids to pass by hand.
 * The field (TextInput, Textarea, Select, Autocomplete.Input) reads everything from the context.
 */
export function FormControl({ id: idProp, width, required = false, disabled = false, children }: FormControlProps) {
  const generated = useId()
  const id = idProp ?? generated
  const captionId = `${id}-caption`
  const validationId = `${id}-validation`

  const parts = Children.toArray(children).filter(isValidElement)
  const caption = parts.some((part) => part.type === Caption)
  const validation = parts.find((part) => part.type === Validation)
  const describedBy = [validation ? validationId : undefined, caption ? captionId : undefined].filter(Boolean).join(' ') || undefined
  const invalid = isValidElement<ValidationProps>(validation) && validation.props.variant === 'danger'
  const success = isValidElement<ValidationProps>(validation) && validation.props.variant === 'success'

  return (
    <FormControlContext.Provider value={{ id, required: required || undefined, disabled: disabled || undefined, invalid, success, describedBy, captionId, validationId }}>
      <div className="form-control" style={width ? { maxWidth: width } : undefined}>
        {children}
      </div>
    </FormControlContext.Provider>
  )
}

function useControl() {
  const control = useContext(FormControlContext)
  if (!control) throw new Error('FormControl.Label, .Caption and .Validation go inside a FormControl.')
  return control
}

type LabelProps = {
  children: ReactNode
  /** Hides the label visually only. Screen readers still read it. Use it when another text already names the field. */
  visuallyHidden?: boolean
}

/** The field's label. Always above it. */
function Label({ children, visuallyHidden = false }: LabelProps) {
  const { id, required } = useControl()
  return (
    <label className={`form-control__label${visuallyHidden ? ' form-control__label--hidden' : ''}`} htmlFor={id}>
      {children}
      {required && (
        <span className="form-control__required" aria-hidden="true">
          {' '}
          *
        </span>
      )}
    </label>
  )
}

/** Supporting text: context, or how the data will be used. Do not repeat the label. */
function Caption({ children }: { children: ReactNode }) {
  const { captionId } = useControl()
  return (
    <p id={captionId} className="form-control__caption">
      {children}
    </p>
  )
}

type ValidationProps = {
  /** `danger` for an error, `success` for a confirmation. */
  variant: 'danger' | 'success'
  children: string
}

/** The result of the field's validation. Only an error marks the field with aria-invalid. */
function Validation({ variant, children }: ValidationProps) {
  const { validationId } = useControl()
  return (
    <div id={validationId}>
      <InlineMessage size="sm" variant={variant === 'danger' ? 'critical' : variant}>{children}</InlineMessage>
    </div>
  )
}

FormControl.Label = Label
FormControl.Caption = Caption
FormControl.Validation = Validation
