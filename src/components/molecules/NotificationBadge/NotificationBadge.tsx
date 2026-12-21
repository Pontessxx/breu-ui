import { useState, type ReactNode } from 'react'
import { CounterLabel } from '../../atoms/CounterLabel/CounterLabel.tsx'
import type { ColorToken } from '../../../theme/colorTokens.ts'
import type { NotificationBadgeSize } from './sizes.ts'
import './NotificationBadge.scss'

export type NotificationBadgeProps = {
  /** What carries the notice: an `IconButton`, an `Avatar`, a button. The badge sits on its corner. */
  children: ReactNode
  /** How many notices there are. With 0, the badge disappears. */
  count?: number
  /** A dot instead of the number. Shown when `count` is greater than 0, or when `count` is not passed. */
  dot?: boolean
  /** Past this number, it becomes `99+`. */
  max?: number
  /** What is being counted, for screen readers: "unread notifications". Without the number, it is the whole sentence: "New activity". */
  label: string
  /** The size of the dot, which follows the size of what carries it. The number has a single size, the one from `CounterLabel`. */
  size?: NotificationBadgeSize
  /** The corner. `bottom-end` suits an avatar's status. */
  placement?: 'top-end' | 'bottom-end'
  /** The badge pops in, and the number pops when it changes. Respects `prefers-reduced-motion`. */
  animate?: boolean
  /** Any Breu color, such as `danger` or `chart-1`, for the background of the number and for the dot. Defaults to `primary`. */
  color?: ColorToken
  /**
   * Any Breu color for the number. Defaults to the base color on a `-subtle` background, like `info` on `info-subtle`, then to the matching `on-` color when there is one, like `on-danger`, and to the
   * page background otherwise. Not used by the dot.
   */
  textColor?: ColorToken
}

/** A notice on the corner of something: a number of new items, or a dot. The number uses `CounterLabel`. */
export function NotificationBadge({
  children,
  count,
  dot = false,
  max = 99,
  label,
  size = 'md',
  placement = 'top-end',
  animate = false,
  color,
  textColor,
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
            <span className="notification-badge__dot" style={color ? { background: `var(--color-${color})` } : undefined} />
          ) : (
            <CounterLabel variant="primary" color={color} textColor={textColor}>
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
