import { CircleCheck, CircleX, Info, TriangleAlert } from 'lucide-react'
import './InlineMessage.scss'

const icons = { info: Info, success: CircleCheck, warning: TriangleAlert, danger: CircleX }

type InlineMessageProps = {
  variant?: keyof typeof icons
  children: string
}

/** Mensagem curta, de uma linha, junto da ação ou do campo a que se refere. */
export function InlineMessage({ variant = 'info', children }: InlineMessageProps) {
  const Icon = icons[variant]

  return (
    <p className={`inline-message inline-message--${variant}`} role={variant === 'danger' ? 'alert' : 'status'}>
      <Icon className="inline-message__icon" aria-hidden="true" />
      {children}
    </p>
  )
}
