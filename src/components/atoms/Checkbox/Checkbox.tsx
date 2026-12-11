import { Check } from 'lucide-react'
import type { InputHTMLAttributes, ReactNode } from 'react'
import './Checkbox.scss'

type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'children'> & {
  /** Texto ao lado da caixa. Sem ele, passe `aria-label`. */
  children?: ReactNode
}

/** Caixa de seleção. O input fica no lugar, escondido só à vista, então o teclado funciona. */
export function Checkbox({ children, className = '', ...props }: CheckboxProps) {
  return (
    <label className={`checkbox ${className}`.trim()}>
      <input className="checkbox__input" type="checkbox" {...props} />
      <span className="checkbox__box" aria-hidden="true">
        <Check className="checkbox__check" />
      </span>
      {children && <span className="checkbox__label">{children}</span>}
    </label>
  )
}
