import { CircleCheck, CircleX, Info, TriangleAlert } from 'lucide-react'
import './StateLabel.scss'

const states = {
  info: { Icon: Info, label: 'Info' },
  success: { Icon: CircleCheck, label: 'Success' },
  warning: { Icon: TriangleAlert, label: 'Warning' },
  danger: { Icon: CircleX, label: 'Danger' },
} as const

type StateLabelProps = {
  state: keyof typeof states
}

/** O nome de um estado de mensagem, com o ícone e a cor dele. */
export function StateLabel({ state }: StateLabelProps) {
  const { Icon, label } = states[state]

  return (
    <span className={`state-label state-label--${state}`}>
      <Icon className="state-label__icon" aria-hidden="true" />
      {label}
    </span>
  )
}
