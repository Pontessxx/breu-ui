import { Check, Minus } from 'lucide-react'
import { useId, type InputHTMLAttributes, type ReactNode, type Ref } from 'react'
import type { Visual } from '../Button/Button.tsx'
import './Checkbox.scss'

type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'children'> & {
  /** Texto ao lado da caixa. Sem ele, passe `aria-label`. */
  children?: ReactNode
  /** Texto de apoio sob o rótulo. Fica ligado ao campo por aria-describedby. */
  caption?: ReactNode
  /** Um ícone entre a caixa e o texto. É decorativo: o rótulo precisa fazer sentido sem ele. */
  leadingVisual?: Visual
  /** O estado "misto", para quando só parte das opções de um grupo está marcada. Quem usa decide o que ele faz ao clicar. */
  indeterminate?: boolean
  /** Só informa aria-invalid. Um checkbox solto não tem estilo de erro: mostre a validação no grupo. */
  validationStatus?: 'error' | 'success'
  ref?: Ref<HTMLInputElement>
}

/** Caixa de seleção. O input fica no lugar, escondido só à vista, então o teclado funciona. */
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
