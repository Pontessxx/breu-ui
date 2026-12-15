import type { TextareaHTMLAttributes } from 'react'
import { useFormControlProps } from '../../../hooks/FormControlContext.ts'
import './Textarea.scss'

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement>

/** Texto de várias linhas. Segue as mesmas regras de erro do TextField: `aria-invalid="true"`. */
export function Textarea({ className = '', rows = 3, ...props }: TextareaProps) {
  const control = useFormControlProps(props)
  return <textarea className={`textarea ${className}`.trim()} rows={rows} {...props} {...control} />
}
