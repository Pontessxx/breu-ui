import type { ChangeEvent, ReactNode } from 'react'
import { FieldGroup } from '../FieldGroup/FieldGroup.tsx'

type CheckboxGroupProps = {
  /** The id of the group. Generated when not passed. */
  id?: string
  /** The choice is required. Marks the title, on screen and for screen readers. */
  required?: boolean
  /** Disables every option. */
  disabled?: boolean
  /** To name the group with a text that is already on the page, instead of a `CheckboxGroup.Label`. */
  'aria-labelledby'?: string
  /** Runs on every change, with the `value` of the checked checkboxes. Each checkbox can still have its own `onChange`. */
  onChange?: (selected: string[], event: ChangeEvent<HTMLInputElement>) => void
  /** `CheckboxGroup.Label`, `CheckboxGroup.Caption`, `CheckboxGroup.Validation` and the `Checkbox` elements. */
  children: ReactNode
}

/** A set of checkboxes, with a title, a caption and a single validation. Each checkbox stays independent of the others. */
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
