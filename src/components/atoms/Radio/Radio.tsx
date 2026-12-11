import type { InputHTMLAttributes, ReactNode } from 'react'
import './Radio.scss'

type RadioProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'children'> & {
  /** Texto ao lado do círculo. Sem ele, passe `aria-label`. */
  children?: ReactNode
}

/** Uma escolha entre várias. Use dentro de um FieldGroup, com o mesmo `name` em todas. */
export function Radio({ children, className = '', ...props }: RadioProps) {
  return (
    <label className={`radio ${className}`.trim()}>
      <input className="radio__input" type="radio" {...props} />
      <span className="radio__circle" aria-hidden="true" />
      {children && <span className="radio__label">{children}</span>}
    </label>
  )
}
