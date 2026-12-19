import type { ChangeEvent, ReactNode } from 'react'
import { RadioGroupContext } from '../../../hooks/FieldGroupContext.ts'
import { FieldGroup } from '../FieldGroup/FieldGroup.tsx'

type RadioGroupProps = {
  /** The id of the group. Generated when not passed. */
  id?: string
  /** The shared name of the radios. Each `Radio` gets it from the group, so do not repeat it. */
  name: string
  /** The choice is required. Marks the title and the radios, on screen and in the markup. */
  required?: boolean
  /** Disables every option. */
  disabled?: boolean
  /** To name the group with a text that is already on the page, instead of a `RadioGroup.Label`. */
  'aria-labelledby'?: string
  /** Runs when the choice changes, with the `value` of the checked radio. Each radio can still have its own `onChange`. */
  onChange?: (selected: string, event: ChangeEvent<HTMLInputElement>) => void
  /** `RadioGroup.Label`, `RadioGroup.Caption`, `RadioGroup.Validation` and the `Radio` elements. */
  children: ReactNode
}

/** One choice among a few options, with a title, a caption and a single validation. The name and `required` go to every radio. */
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
