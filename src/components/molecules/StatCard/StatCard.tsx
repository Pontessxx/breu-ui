import { Minus, TrendingDown, TrendingUp } from 'lucide-react'
import type { HTMLAttributes, ReactNode } from 'react'
import type { Visual } from '../../atoms/Button/Button.tsx'
import { SkeletonText } from '../../atoms/SkeletonText/SkeletonText.tsx'
import './StatCard.scss'

type StatCardProps = HTMLAttributes<HTMLDivElement> & {
  /** `StatCard.Label`, `StatCard.Value` and `StatCard.Delta`. */
  children: ReactNode
  /** Shows a placeholder for the content while the data arrives. */
  loading?: boolean
}

/** A number with its context. */
export function StatCard({ children, loading = false, className = '', ...props }: StatCardProps) {
  return (
    <div {...props} aria-busy={loading || undefined} className={`stat-card ${className}`.trim()}>
      {loading ? (
        <>
          <SkeletonText size="bodySmall" maxWidth="8rem" />
          <SkeletonText size="titleLarge" maxWidth="10rem" />
          <SkeletonText size="bodySmall" maxWidth="9rem" />
        </>
      ) : (
        children
      )}
    </div>
  )
}

/** Several cards side by side. They drop to two or one column when there is not enough width. */
function Group({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div {...props} className={`stat-card-group ${className}`.trim()} />
}

/** What the number is. The icon is decorative. */
function Label({ icon: Icon, children }: { icon?: Visual; children: ReactNode }) {
  return (
    <p className="stat-card__label">
      {Icon && <Icon className="stat-card__icon" aria-hidden="true" />}
      {children}
    </p>
  )
}

function Value({ children }: { children: ReactNode }) {
  return <p className="stat-card__value">{children}</p>
}

const TRENDS = {
  up: { Icon: TrendingUp, name: 'Up', tone: 'success' },
  down: { Icon: TrendingDown, name: 'Down', tone: 'danger' },
  flat: { Icon: Minus, name: 'No change', tone: 'neutral' },
} as const

type DeltaProps = {
  /** The direction: draws the arrow. */
  trend?: keyof typeof TRENDS
  /** Whether that is good or bad: sets the color. Without `tone`, going up is good and going down is bad; for an expense, it is the opposite. */
  tone?: 'success' | 'danger' | 'neutral'
  /** Another icon, when it is not a change. */
  icon?: Visual
  /** The amount of the change, such as "+12.4%". */
  value?: string
  /** The context, such as "vs. November". */
  children?: ReactNode
}

function Delta({ trend, tone, icon, value, children }: DeltaProps) {
  const direction = trend ? TRENDS[trend] : undefined
  const Icon = icon ?? direction?.Icon
  const color = tone ?? direction?.tone ?? 'neutral'
  return (
    <p className="stat-card__delta">
      {Icon && (
        <Icon className={`stat-card__icon stat-card__trend--${color}`} {...(direction && !icon ? { role: 'img', 'aria-label': direction.name } : { 'aria-hidden': true })} />
      )}
      {value && <span className="stat-card__number">{value}</span>}
      {children && <span>{children}</span>}
    </p>
  )
}

StatCard.Group = Group
StatCard.Label = Label
StatCard.Value = Value
StatCard.Delta = Delta
