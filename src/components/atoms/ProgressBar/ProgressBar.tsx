import type { HTMLAttributes, ReactNode } from 'react'
import './ProgressBar.scss'

/** Cores da barra: só tokens semânticos do Breu. */
export type ProgressBarColor = 'accent' | 'success' | 'warning' | 'danger' | 'info'

const clamp = (value: number) => Math.min(100, Math.max(0, value || 0))

type ItemProps = Omit<HTMLAttributes<HTMLSpanElement>, 'children'> & {
  /** O tamanho do trecho, de 0 a 100. */
  progress?: number
  bg?: ProgressBarColor
}

type ProgressBarProps = ItemProps & {
  /** Altura. `md` é 0.5rem. */
  barSize?: 'sm' | 'md' | 'lg'
  /** A parte preenchida pulsa, para mostrar que ainda anda. */
  animated?: boolean
  /** Curta, ao lado de um texto, numa linha. */
  inline?: boolean
  /** `ProgressBar.Item`, para várias partes de um todo. Passe também `aria-valuenow`. */
  children?: ReactNode
}

/**
 * Mostra quanto de algo está completo. Precisa de um nome (`aria-label` ou `aria-labelledby`) que diga o que
 * anda e quanto, como "4 of 12 tasks completed". Não recebe foco.
 */
export function ProgressBar({ progress = 0, bg = 'accent', barSize = 'md', animated = false, inline = false, children, className = '', ...props }: ProgressBarProps) {
  const classes = ['progress-bar', `progress-bar--${barSize}`, animated && 'progress-bar--animated', inline && 'progress-bar--inline', className]
    .filter(Boolean)
    .join(' ')

  return (
    <span role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={children ? undefined : Math.round(clamp(progress))} {...props} className={classes}>
      {children ?? <Item progress={progress} bg={bg} />}
    </span>
  )
}

/** Um trecho da barra. É só visual: o nome e o valor ficam na `ProgressBar`. */
function Item({ progress = 0, bg = 'accent', className = '', style, ...props }: ItemProps) {
  return <span {...props} className={`progress-bar__item progress-bar__item--${bg} ${className}`.trim()} style={{ ...style, width: `${clamp(progress)}%` }} />
}

ProgressBar.Item = Item
