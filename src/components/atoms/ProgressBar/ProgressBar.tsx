import type { HTMLAttributes, ReactNode } from 'react'
import './ProgressBar.scss'

/** Bar colors: semantic Breu tokens only. */
export type ProgressBarColor = 'accent' | 'success' | 'warning' | 'danger' | 'info'

const clamp = (value: number) => Math.min(100, Math.max(0, value || 0))

type ItemProps = Omit<HTMLAttributes<HTMLSpanElement>, 'children'> & {
  /** The size of the segment, from 0 to 100. */
  progress?: number
  /** The color of the filled part. */
  bg?: ProgressBarColor
}

type ProgressBarProps = ItemProps & {
  /** Height. `md` is 0.5rem. */
  barSize?: 'sm' | 'md' | 'lg'
  /** The filled part pulses, to show that it is still moving. */
  animated?: boolean
  /** Short, next to a text, on one line. */
  inline?: boolean
  /** `ProgressBar.Item`, for several parts of a whole. Pass `aria-valuenow` as well. */
  children?: ReactNode
}

/**
 * Shows how much of something is complete. It needs a name (`aria-label` or `aria-labelledby`) that says what
 * is progressing and how far, such as "4 of 12 tasks completed". It does not receive focus.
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

/** A segment of the bar. Visual only: the name and the value belong to `ProgressBar`. */
function Item({ progress = 0, bg = 'accent', className = '', style, ...props }: ItemProps) {
  return <span {...props} className={`progress-bar__item progress-bar__item--${bg} ${className}`.trim()} style={{ ...style, width: `${clamp(progress)}%` }} />
}

ProgressBar.Item = Item
