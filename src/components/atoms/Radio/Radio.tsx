import { useContext, useId, type InputHTMLAttributes, type ReactNode, type Ref } from 'react'
import { RadioGroupContext } from '../../../hooks/FieldGroupContext.ts'
import type { Visual } from '../Button/Button.tsx'
import './Radio.scss'

type RadioProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'children'> & {
  /** Text next to the circle. Without it, pass `aria-label`. */
  children?: ReactNode
  /** Supporting text under the label. Linked to the field through aria-describedby. */
  caption?: ReactNode
  /** An icon between the circle and the text. Decorative: the label has to make sense without it. */
  leadingVisual?: Visual
  ref?: Ref<HTMLInputElement>
}

/**
 * One choice among several. Never use it alone: put it inside a `RadioGroup`, which gives the `name` and `required` to all of them.
 * A radio cannot be unchecked, so only use it when the choice is required.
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
