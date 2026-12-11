import { CircleCheck, CircleX, Info, TriangleAlert } from 'lucide-react'
import type { ReactNode } from 'react'
import './Callout.scss'

const icons = { info: Info, success: CircleCheck, warning: TriangleAlert, danger: CircleX }

type CalloutProps = {
  variant?: keyof typeof icons
  title?: string
  children: ReactNode
}

export function Callout({ variant = 'info', title, children }: CalloutProps) {
  const Icon = icons[variant]

  return (
    <div className={`callout callout--${variant}`} role={variant === 'danger' ? 'alert' : 'note'}>
      <Icon className="callout__icon" aria-hidden="true" />
      <div>
        {title && <strong className="callout__title">{title}</strong>}
        <span className="callout__text">{children}</span>
      </div>
    </div>
  )
}
