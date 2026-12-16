import { useContext, useId, type InputHTMLAttributes, type ReactNode, type Ref } from 'react'
import { RadioGroupContext } from '../../../hooks/FieldGroupContext.ts'
import type { Visual } from '../Button/Button.tsx'
import './Radio.scss'

type RadioProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'children'> & {
  /** Texto ao lado do círculo. Sem ele, passe `aria-label`. */
  children?: ReactNode
  /** Texto de apoio sob o rótulo. Fica ligado ao campo por aria-describedby. */
  caption?: ReactNode
  /** Um ícone entre o círculo e o texto. É decorativo: o rótulo precisa fazer sentido sem ele. */
  leadingVisual?: Visual
  ref?: Ref<HTMLInputElement>
}

/**
 * Uma escolha entre várias. Nunca use sozinho: ponha dentro de um `RadioGroup`, que dá o `name` e o `required` a todas.
 * Um rádio não se desmarca, então só use quando a escolha é obrigatória.
 */
export function Radio({ children, caption, leadingVisual: LeadingVisual, className = '', id, ref, ...props }: RadioProps) {
  const group = useContext(RadioGroupContext)
  const generated = useId()
  const inputId = id ?? generated
  const captionId = `${inputId}-caption`
  const describedBy = [props['aria-describedby'], caption ? captionId : undefined].filter(Boolean).join(' ') || undefined

  return (
    <div className={`radio ${className}`.trim()}>
      <input {...props} name={props.name ?? group?.name} required={props.required ?? (group?.required || undefined)} id={inputId} ref={ref} className="radio__input" type="radio" aria-describedby={describedBy} />
      <span className="radio__circle" aria-hidden="true" />
      {children && (
        <label className="radio__label" htmlFor={inputId}>
          {LeadingVisual && <LeadingVisual className="radio__visual" aria-hidden="true" />}
          {children}
        </label>
      )}
      {caption && (
        <p id={captionId} className="radio__caption">
          {caption}
        </p>
      )}
    </div>
  )
}
