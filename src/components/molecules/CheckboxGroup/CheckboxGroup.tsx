import type { ChangeEvent, ReactNode } from 'react'
import { FieldGroup } from '../FieldGroup/FieldGroup.tsx'

type CheckboxGroupProps = {
  id?: string
  /** A escolha é obrigatória. Marca o título, na tela e para leitores de tela. */
  required?: boolean
  /** Desliga todas as opções. */
  disabled?: boolean
  /** Para nomear o grupo com um texto que já está na página, em vez de um `CheckboxGroup.Label`. */
  'aria-labelledby'?: string
  /** Roda a cada mudança, com os `value` dos checkboxes marcados. Cada checkbox ainda pode ter o seu `onChange`. */
  onChange?: (selected: string[], event: ChangeEvent<HTMLInputElement>) => void
  /** `CheckboxGroup.Label`, `CheckboxGroup.Caption`, `CheckboxGroup.Validation` e os `Checkbox`. */
  children: ReactNode
}

/** Um conjunto de checkboxes, com título, legenda e uma validação só. Cada checkbox continua independente dos outros. */
export function CheckboxGroup({ onChange, ...props }: CheckboxGroupProps) {
  return (
    <FieldGroup
      {...props}
      onChange={(event) => {
        if (!onChange || !(event.target instanceof HTMLInputElement)) return
        const boxes = event.currentTarget.querySelectorAll<HTMLInputElement>('input[type="checkbox"]:checked')
        onChange(Array.from(boxes, (box) => box.value), event as ChangeEvent<HTMLInputElement>)
      }}
    />
  )
}

CheckboxGroup.Label = FieldGroup.Label
CheckboxGroup.Caption = FieldGroup.Caption
CheckboxGroup.Validation = FieldGroup.Validation
