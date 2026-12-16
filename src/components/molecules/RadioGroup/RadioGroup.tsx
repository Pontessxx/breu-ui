import type { ChangeEvent, ReactNode } from 'react'
import { RadioGroupContext } from '../../../hooks/FieldGroupContext.ts'
import { FieldGroup } from '../FieldGroup/FieldGroup.tsx'

type RadioGroupProps = {
  id?: string
  /** O nome em comum dos radios. Cada `Radio` o recebe do grupo, então não repita. */
  name: string
  /** A escolha é obrigatória. Marca o título e os radios, na tela e no código. */
  required?: boolean
  /** Desliga todas as opções. */
  disabled?: boolean
  /** Para nomear o grupo com um texto que já está na página, em vez de um `RadioGroup.Label`. */
  'aria-labelledby'?: string
  /** Roda quando a escolha muda, com o `value` do radio marcado. Cada radio ainda pode ter o seu `onChange`. */
  onChange?: (selected: string, event: ChangeEvent<HTMLInputElement>) => void
  /** `RadioGroup.Label`, `RadioGroup.Caption`, `RadioGroup.Validation` e os `Radio`. */
  children: ReactNode
}

/** Uma escolha entre poucas opções, com título, legenda e uma validação só. O nome e o `required` vão a todos os radios. */
export function RadioGroup({ name, required = false, onChange, ...props }: RadioGroupProps) {
  return (
    <RadioGroupContext.Provider value={{ name, required }}>
      <FieldGroup
        {...props}
        required={required}
        role="radiogroup"
        onChange={(event) => {
          if (onChange && event.target instanceof HTMLInputElement) onChange(event.target.value, event as ChangeEvent<HTMLInputElement>)
        }}
      />
    </RadioGroupContext.Provider>
  )
}

RadioGroup.Label = FieldGroup.Label
RadioGroup.Caption = FieldGroup.Caption
RadioGroup.Validation = FieldGroup.Validation
