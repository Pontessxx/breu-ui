import { useState, type ReactNode } from 'react'
import { CounterLabel } from '../../atoms/CounterLabel/CounterLabel.tsx'
import type { NotificationBadgeSize } from './sizes.ts'
import './NotificationBadge.scss'

export type NotificationBadgeProps = {
  /** O que leva o aviso: um `IconButton`, um `Avatar`, um botão. O badge fica no canto dele. */
  children: ReactNode
  /** Quantos avisos há. Com 0, o badge some. */
  count?: number
  /** Um ponto no lugar do número. Aparece quando `count` é maior que 0, ou quando `count` não é passado. */
  dot?: boolean
  /** A partir daqui o número vira `99+`. */
  max?: number
  /** O que se conta, para leitores de tela: "unread notifications". Sem o número, é a frase inteira: "New activity". */
  label: string
  /** O tamanho do ponto, que acompanha o de quem o leva. O número tem um tamanho só, o do `CounterLabel`. */
  size?: NotificationBadgeSize
  /** O canto. `bottom-end` serve para o estado de um avatar. */
  placement?: 'top-end' | 'bottom-end'
  /** O badge entra com um pulo, e o número dá um pulo ao mudar. Respeita `prefers-reduced-motion`. */
  animate?: boolean
}

/** Um aviso no canto de algo: um número de itens novos, ou um ponto. O número usa o `CounterLabel`. */
export function NotificationBadge({
  children,
  count,
  dot = false,
  max = 99,
  label,
  size = 'md',
  placement = 'top-end',
  animate = false,
}: NotificationBadgeProps) {
  const visible = count === undefined ? dot : count > 0
  const text = count === undefined ? null : count > max ? `${max}+` : String(count)
  const shown = visible && !dot ? text : null

  // O pulo do número: sobe a cada mudança depois da primeira. Entrar e sair do ar não conta como mudança.
  const [seen, setSeen] = useState(shown)
  const [pops, setPops] = useState(0)
  if (shown !== seen) {
    setSeen(shown)
    if (shown !== null && seen !== null) setPops((n) => n + 1)
  }

  // A entrada só anima se o badge já esteve fora do ar: o que estava lá quando a tela abriu não se mexe.
  const [wasHidden, setWasHidden] = useState(!visible)
  if (!visible && !wasHidden) setWasHidden(true)

  const announcement = !visible ? '' : text === null ? label : `${text} ${label}`

  return (
    <span className="notification-badge">
      {children}
      {visible && (
        <span
          className={`notification-badge__badge notification-badge__badge--${placement} notification-badge__badge--${dot ? 'dot' : 'count'}${dot ? ` notification-badge__badge--size-${size}` : ''}${animate && wasHidden ? ' notification-badge__badge--animate' : ''}`}
          aria-hidden="true"
        >
          {dot ? (
            <span className="notification-badge__dot" />
          ) : (
            <CounterLabel variant="primary">
              <span key={pops} className={animate && pops > 0 ? 'notification-badge__value notification-badge__value--pop' : 'notification-badge__value'}>
                {shown}
              </span>
            </CounterLabel>
          )}
        </span>
      )}
      <span className="notification-badge__live" role="status">
        {announcement}
      </span>
    </span>
  )
}
