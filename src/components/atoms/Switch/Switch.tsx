import type { InputHTMLAttributes, ReactNode } from 'react'
import './Switch.scss'

type SwitchProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'role' | 'children'> & {
  /** Texto ao lado. O trilho desligado tem pouco contraste, então o rótulo é obrigatório. */
  children: ReactNode
}

/** Liga e desliga, com efeito na hora. O input é um checkbox com `role="switch"`, então o teclado funciona. */
export function Switch({ children, className = '', ...props }: SwitchProps) {
  return (
    <label className={`switch ${className}`.trim()}>
      <input className="switch__input" type="checkbox" role="switch" {...props} />
      <span className="switch__track" aria-hidden="true" />
      <span className="switch__label">{children}</span>
    </label>
  )
}
