import type { ComponentType, ButtonHTMLAttributes, MouseEvent, ReactNode, Ref, SVGProps } from 'react'
import { Spinner } from '../Spinner/Spinner.tsx'
import { buttonColors } from './buttonClasses.ts'
import type { ColorToken } from '../../../theme/colorTokens.ts'
import './Button.scss'

/** An icon from lucide-react, or any component that accepts the props of an SVG. */
export type Visual = ComponentType<SVGProps<SVGSVGElement>>

/** How much attention the button asks for. Shared by Button and IconButton. */
export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'

export type ButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'color'> & {
  ref?: Ref<HTMLButtonElement>
  /** The label. A verb and, if needed, the object: "Save job", not "OK". */
  children: ReactNode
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
  /** Height and text, from the control scale. Defaults to `md`. */
  size?: 'sm' | 'md' | 'lg' | 'xl'
  /** Icon before the label. Decorative. */
  leadingVisual?: Visual
  /** Icon after the label. Decorative. */
  trailingVisual?: Visual
  /** Looks disabled, but stays focusable and accepts clicks. For a system failure, such as a service outage. */
  inactive?: boolean
  /** In progress: shows the spinner in place of the icon, ignores clicks and stays focusable. */
  loading?: boolean
  /** Text read by screen readers while loading, such as "Saving job". Only with `loading`. */
  loadingAnnouncement?: string
  /** Takes the full width of the container. */
  block?: boolean
}

/** The Breu button. Sizes, colors and states come from the `.btn` in the design system's HTML. */
export function Button({
  children,
  variant = 'secondary',
  color,
  iconColor,
  size = 'md',
  leadingVisual: Leading,
  trailingVisual: Trailing,
  inactive = false,
  loading = false,
  loadingAnnouncement,
  block = false,
  type = 'button',
  className = '',
  style,
  onClick,
  ...props
}: ButtonProps) {
  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (loading) {
      event.preventDefault()
      return
    }
    onClick?.(event)
  }
  const spinnerLabel = loadingAnnouncement ?? (typeof children === 'string' ? children : 'Loading')

  const colors = buttonColors(variant, color, iconColor, style)

  return (
    <button
      type={type}
      className={`button button--${variant}${colors.className} button--${size}${block ? ' button--block' : ''}${inactive ? ' button--inactive' : ''}${loading ? ' button--loading' : ''} ${className}`.trim()}
      style={colors.style}
      aria-busy={loading || undefined}
      onClick={handleClick}
      {...props}
    >
      {loading ? (
        <Spinner size="sm" srText={spinnerLabel} />
      ) : (
        Leading && <Leading className="button__icon" aria-hidden="true" />
      )}
      <span className="button__label">{children}</span>
      {Trailing && <Trailing className="button__icon" aria-hidden="true" />}
    </button>
  )
}
