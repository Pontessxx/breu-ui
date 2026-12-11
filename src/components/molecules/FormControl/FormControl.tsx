import { useId, type ReactNode } from 'react'
import { InlineMessage } from '../InlineMessage/InlineMessage.tsx'
import './FormControl.scss'

/** Atributos que o campo precisa receber, para o rótulo, a legenda e o erro ficarem ligados a ele. */
export type ControlProps = {
  id: string
  required?: boolean
  'aria-describedby'?: string
  'aria-invalid'?: true
}

type FormControlProps = {
  /** Escolha o id só quando algo precisa apontar para o campo, como um link de erro. */
  id?: string
  /** Largura máxima, como medida CSS. O padrão é 20rem. */
  width?: string
  label: string
  /** Marca o campo como obrigatório, na tela e no código. */
  required?: boolean
  /** Texto de apoio: contexto, como o dado será usado. */
  caption?: string
  /** Um erro (ou um sucesso) para o campo. Quando existe, a legenda sai: não repita o que ela já diz. */
  validation?: { variant: 'danger' | 'success'; message: string }
  children: (props: ControlProps) => ReactNode
}

/** Rótulo, campo, legenda e validação, ligados entre si. */
export function FormControl({ id: idProp, width, label, required = false, caption, validation, children }: FormControlProps) {
  const generated = useId()
  const id = idProp ?? generated
  const messageId = `${id}-message`
  const captionId = `${id}-caption`
  const showCaption = caption !== undefined && !validation

  const describedBy = validation ? messageId : showCaption ? captionId : undefined

  return (
    <div className="form-control" style={width ? { maxWidth: width } : undefined}>
      <label className="form-control__label" htmlFor={id}>
        {label}
        {required && (
          <span className="form-control__required" aria-hidden="true">
            {' '}
            *
          </span>
        )}
      </label>
      {children({
        id,
        required: required || undefined,
        'aria-describedby': describedBy,
        'aria-invalid': validation?.variant === 'danger' ? true : undefined,
      })}
      {validation && (
        <div id={messageId}>
          <InlineMessage variant={validation.variant}>{validation.message}</InlineMessage>
        </div>
      )}
      {showCaption && (
        <p id={captionId} className="form-control__caption">
          {caption}
        </p>
      )}
    </div>
  )
}
