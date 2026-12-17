import { Minus, TrendingDown, TrendingUp } from 'lucide-react'
import type { HTMLAttributes, ReactNode } from 'react'
import type { Visual } from '../../atoms/Button/Button.tsx'
import { SkeletonText } from '../../atoms/SkeletonText/SkeletonText.tsx'
import './StatCard.scss'

type StatCardProps = HTMLAttributes<HTMLDivElement> & {
  /** `StatCard.Label`, `StatCard.Value` e `StatCard.Delta`. */
  children: ReactNode
  /** Mostra o lugar do conteúdo enquanto os dados chegam. */
  loading?: boolean
}

/** Um número com o seu contexto. */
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

/** Vários cards lado a lado. Passam para duas ou uma coluna quando falta largura. */
function Group({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div {...props} className={`stat-card-group ${className}`.trim()} />
}

/** O que o número é. O ícone é decorativo. */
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
  /** A direção: desenha a seta. */
  trend?: keyof typeof TRENDS
  /** Se isso é bom ou ruim: dá a cor. Sem `tone`, subir é bom e cair é ruim; numa despesa, é o contrário. */
  tone?: 'success' | 'danger' | 'neutral'
  /** Outro ícone, quando não é uma variação. */
  icon?: Visual
  /** O número da variação, como "+12.4%". */
  value?: string
  /** O contexto, como "vs. November". */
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
