import type { InputHTMLAttributes } from 'react'
import { useFormControlProps } from '../../../hooks/FormControlContext.ts'
import './TextField.scss'

type TextFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> & {
  /** Altura e texto, da escala de controles. O padrão é md. */
  controlSize?: 'sm' | 'md' | 'lg' | 'xl'
}

/**
 * Campo de texto de uma linha. Para marcar erro, use `aria-invalid="true"`:
 * o próprio atributo muda a borda, então visual e leitor de tela nunca se desencontram.
 */
export function TextField({ controlSize = 'md', className = '', ...props }: TextFieldProps) {
  const control = useFormControlProps(props)
  return <input className={`text-field text-field--${controlSize} ${className}`.trim()} {...props} {...control} />
}
