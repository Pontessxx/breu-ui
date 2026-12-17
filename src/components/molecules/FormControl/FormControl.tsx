import { Children, isValidElement, useContext, useId, type ReactNode } from 'react'
import { FormControlContext } from '../../../hooks/FormControlContext.ts'
import { InlineMessage } from '../InlineMessage/InlineMessage.tsx'
import './FormControl.scss'

type FormControlProps = {
  /** Escolha o id só quando algo precisa apontar para o campo, como um link de erro. */
  id?: string
  /** Largura máxima, como medida CSS. O padrão é 20rem. */
  width?: string
  /** Marca o campo como obrigatório, na tela e no código. */
  required?: boolean
  /** Desliga o campo. */
  disabled?: boolean
  /** `FormControl.Label`, o campo, e se houver, `FormControl.Caption` e `FormControl.Validation`. */
  children: ReactNode
}

/**
 * Liga um rótulo, um campo, uma legenda e uma validação, sem que quem usa passe ids.
 * O campo (TextInput, Textarea, Select, Autocomplete.Input) lê tudo do contexto.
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
  /** Esconde o rótulo só à vista. Ele continua lido por leitores de tela. Use quando outro texto já nomeia o campo. */
  visuallyHidden?: boolean
}

/** O rótulo do campo. Fica sempre acima dele. */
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

/** Texto de apoio: contexto, ou como o dado será usado. Não repita o rótulo. */
function Caption({ children }: { children: ReactNode }) {
  const { captionId } = useControl()
  return (
    <p id={captionId} className="form-control__caption">
      {children}
    </p>
  )
}

type ValidationProps = {
  /** `danger` para um erro, `success` para uma confirmação. */
  variant: 'danger' | 'success'
  children: string
}

/** O resultado da validação do campo. Só um erro marca o campo com aria-invalid. */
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
