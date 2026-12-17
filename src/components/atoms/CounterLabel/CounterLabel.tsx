import type { HTMLAttributes } from 'react'
import './CounterLabel.scss'

type CounterLabelProps = HTMLAttributes<HTMLSpanElement> & {
  /** `primary` se destaca, como no item selecionado. `secondary` é o padrão. */
  variant?: 'primary' | 'secondary'
}

/** Uma contagem ao lado do texto que diz o que se conta. */
export function CounterLabel({ variant = 'secondary', className = '', ...props }: CounterLabelProps) {
  return <span {...props} className={`counter-label counter-label--${variant} ${className}`.trim()} />
}
