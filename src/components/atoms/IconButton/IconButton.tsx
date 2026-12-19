import type { ButtonHTMLAttributes, MouseEvent, Ref } from 'react'
import { Spinner } from '../Spinner/Spinner.tsx'
import type { Visual } from '../Button/Button.tsx'
import '../Button/Button.scss'

export type IconButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'aria-label'> & {
  ref?: Ref<HTMLButtonElement>
  /** The icon, centered in the button. */
  icon: Visual
  /** The name of the action. Required: with no visible text, it is what screen readers read. It also becomes the hint. */
  'aria-label': string
  /** `primary`: the main action on the screen, only one. `danger`: a destructive action. Defaults to `secondary`. */
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  /** Height and width, from the control scale. Defaults to `md`. */
  size?: 'sm' | 'md' | 'lg' | 'xl'
  /** Looks disabled, but stays focusable and accepts clicks. */
  inactive?: boolean
  /** In progress: shows the spinner in place of the icon and ignores clicks. */
  loading?: boolean
}

/** An icon-only button. It uses the sizes and colors of Button; the `aria-label` is its name. */
export function IconButton({
  icon: Icon,
  'aria-label': ariaLabel,
  variant = 'secondary',
  size = 'md',
  inactive = false,
  loading = false,
  type = 'button',
  className = '',
  title,
  onClick,
  ...props
}: IconButtonProps) {
  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (loading) {
      event.preventDefault()
      return
    }
    onClick?.(event)
  }

  return (
    <button
      type={type}
      className={`button button--${variant} button--${size} button--icon-only${inactive ? ' button--inactive' : ''}${loading ? ' button--loading' : ''} ${className}`.trim()}
      aria-label={ariaLabel}
      aria-busy={loading || undefined}
      title={title ?? ariaLabel}
      onClick={handleClick}
      {...props}
    >
      {loading ? (
        <Spinner size="sm" srText={ariaLabel} />
      ) : (
        <Icon className="button__icon" aria-hidden="true" />
      )}
    </button>
  )
}
