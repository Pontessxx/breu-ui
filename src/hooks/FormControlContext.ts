import { createContext, useContext } from 'react'

/** O que o `FormControl` entrega ao campo que está dentro dele. */
export type FormControlValue = {
  id: string
  required?: boolean
  disabled?: boolean
  invalid?: boolean
  /** Uma validação de sucesso: a borda do campo fica verde. */
  success?: boolean
  /** Ids da validação e da legenda, quando existem. */
  describedBy?: string
  captionId: string
  validationId: string
}

export const FormControlContext = createContext<FormControlValue | null>(null)

/**
 * Para os campos (TextInput, Textarea, Select). Devolve os atributos que o FormControl dá,
 * já mesclados com os que o campo recebeu. Fora de um FormControl, não muda nada.
 */
export function useFormControlProps(own: {
  id?: string
  required?: boolean
  disabled?: boolean
  'aria-describedby'?: string
  'aria-invalid'?: boolean | 'true' | 'false' | 'grammar' | 'spelling'
  'data-validation'?: 'success'
}) {
  const control = useContext(FormControlContext)
  if (!control) return own
  return {
    id: own.id ?? control.id,
    required: own.required ?? control.required,
    disabled: own.disabled ?? control.disabled,
    'aria-describedby': [own['aria-describedby'], control.describedBy].filter(Boolean).join(' ') || undefined,
    'aria-invalid': own['aria-invalid'] ?? (control.invalid ? true : undefined),
    'data-validation': own['data-validation'] ?? (control.success ? ('success' as const) : undefined),
  }
}
