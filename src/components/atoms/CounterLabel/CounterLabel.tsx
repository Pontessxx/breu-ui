import type { HTMLAttributes } from 'react'
import './CounterLabel.scss'

type CounterLabelProps = HTMLAttributes<HTMLSpanElement> & {
  /** `primary` stands out, as on a selected item. `secondary` is the default. */
  variant?: 'primary' | 'secondary'
}

/** A count next to the text that says what is being counted. */
export function CounterLabel({ variant = 'secondary', className = '', ...props }: CounterLabelProps) {
  return <span {...props} className={`counter-label counter-label--${variant} ${className}`.trim()} />
}
