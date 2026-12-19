import type { ComponentType, ButtonHTMLAttributes, MouseEvent, ReactNode, Ref, SVGProps } from 'react'
import { Spinner } from '../Spinner/Spinner.tsx'
import './Button.scss'

/** An icon from lucide-react, or any component that accepts the props of an SVG. */
export type Visual = ComponentType<SVGProps<SVGSVGElement>>

export type ButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
  ref?: Ref<HTMLButtonElement>
  /** The label. A verb and, if needed, the object: "Save job", not "OK". */
  children: ReactNode
  /** `primary`: the main action on the screen, only one. `danger`: a destructive action. */
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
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
  size = 'md',
  leadingVisual: Leading,
  trailingVisual: Trailing,
  inactive = false,
  loading = false,
  loadingAnnouncement,
  block = false,
  type = 'button',
  className = '',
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

  return (
    <button
      type={type}
      className={`button button--${variant} button--${size}${block ? ' button--block' : ''}${inactive ? ' button--inactive' : ''}${loading ? ' button--loading' : ''} ${className}`.trim()}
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
