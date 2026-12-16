import { createContext, useContext } from 'react'

/** O que um `CheckboxGroup` ou `RadioGroup` entrega às partes que estão dentro dele. */
export type FieldGroupValue = {
  captionId: string
  validationId: string
  required: boolean
}

export const FieldGroupContext = createContext<FieldGroupValue | null>(null)

/** Para os `Label`, `Caption` e `Validation` de um grupo. Fora de um grupo, é um erro de uso. */
export function useFieldGroup() {
  const group = useContext(FieldGroupContext)
  if (!group) throw new Error('Label, Caption and Validation go inside a CheckboxGroup or a RadioGroup.')
  return group
}

/** O que o `RadioGroup` entrega a cada `Radio`: o nome em comum e se a escolha é obrigatória. */
export type RadioGroupValue = { name: string; required: boolean }

export const RadioGroupContext = createContext<RadioGroupValue | null>(null)
