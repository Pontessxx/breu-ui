import { Check, Minus } from 'lucide-react'
import { useId, type InputHTMLAttributes, type ReactNode, type Ref } from 'react'
import type { Visual } from '../Button/Button.tsx'
import './Checkbox.scss'

type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'children'> & {
  /** Text next to the box. Without it, pass `aria-label`. */
  children?: ReactNode
  /** Supporting text under the label. Linked to the field through aria-describedby. */
  caption?: ReactNode
  /** An icon between the box and the text. Decorative: the label has to make sense without it. */
  leadingVisual?: Visual
  /** The "mixed" state, for when only some of the options in a group are checked. The consumer decides what clicking it does. */
  indeterminate?: boolean
  /** Only sets aria-invalid. A standalone checkbox has no error style: show the validation on the group. */
  validationStatus?: 'error' | 'success'
  ref?: Ref<HTMLInputElement>
}

/** A checkbox. The input stays in place, only visually hidden, so the keyboard works. */
export function Checkbox({ children, caption, leadingVisual: LeadingVisual, indeterminate = false, validationStatus, className = '', id, ref, ...props }: CheckboxProps) {
  const generated = useId()
  const inputId = id ?? generated
  const captionId = `${inputId}-caption`
  const describedBy = [props['aria-describedby'], caption ? captionId : undefined].filter(Boolean).join(' ') || undefined

  return (
    <div className={`checkbox ${className}`.trim()}>
      <input
        {...props}
        id={inputId}
        ref={(node) => {
          if (node) node.indeterminate = indeterminate
          if (typeof ref === 'function') ref(node)
          else if (ref) ref.current = node
        }}
        className="checkbox__input"
        type="checkbox"
        aria-checked={indeterminate ? 'mixed' : undefined}
        aria-describedby={describedBy}
        aria-invalid={validationStatus === 'error' ? true : props['aria-invalid']}
      />
      <span className="checkbox__box" aria-hidden="true">
        <Check className="checkbox__check" />
        <Minus className="checkbox__minus" />
      </span>
      {children && (
        <label className="checkbox__label" htmlFor={inputId}>
          {LeadingVisual && <LeadingVisual className="checkbox__visual" aria-hidden="true" />}
          {children}
        </label>
      )}
      {caption && (
        <p id={captionId} className="checkbox__caption">
          {caption}
        </p>
      )}
    </div>
  )
}
