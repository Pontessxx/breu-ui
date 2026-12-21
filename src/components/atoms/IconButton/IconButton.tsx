import type { ButtonHTMLAttributes, MouseEvent, Ref } from 'react'
import { Spinner } from '../Spinner/Spinner.tsx'
import type { ButtonVariant, Visual } from '../Button/Button.tsx'
import { buttonColors } from '../Button/buttonClasses.ts'
import type { ColorToken } from '../../../theme/colorTokens.ts'
import '../Button/Button.scss'

export type IconButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'aria-label' | 'color'> & {
  ref?: Ref<HTMLButtonElement>
  /** The icon, centered in the button. */
  icon: Visual
  /** The name of the action. Required: with no visible text, it is what screen readers read. It also becomes the hint. */
  'aria-label': string
  /**
   * The shape of the button. `primary`: filled, the main action on the screen, only one. `secondary`: with a border.
   * `ghost`: no background. `danger`: filled in red, for a destructive action. Defaults to `secondary`.
   */
  variant?: ButtonVariant
  /**
   * Any Breu color, such as `success` or `chart-1`. With `primary` it fills the background; with `secondary` it colors the
   * border and the content; with `ghost` it colors the content. Ignored by `danger`, whose name is its color.
   */
  color?: ColorToken
  /** Any Breu color for the icon only. It wins over the color that `variant` and `color` give the icon. */
  iconColor?: ColorToken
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
  color,
  iconColor,
  size = 'md',
  inactive = false,
  loading = false,
  type = 'button',
  className = '',
  style,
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

  const colors = buttonColors(variant, color, iconColor, style)

  return (
    <button
      type={type}
      className={`button button--${variant}${colors.className} button--${size} button--icon-only${inactive ? ' button--inactive' : ''}${loading ? ' button--loading' : ''} ${className}`.trim()}
      aria-label={ariaLabel}
      style={colors.style}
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
