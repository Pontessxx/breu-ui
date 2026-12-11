import type { TextareaHTMLAttributes } from 'react'
import './Textarea.scss'

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement>

/** Texto de várias linhas. Segue as mesmas regras de erro do TextField: `aria-invalid="true"`. */
export function Textarea({ className = '', rows = 3, ...props }: TextareaProps) {
  return <textarea className={`textarea ${className}`.trim()} rows={rows} {...props} />
}
