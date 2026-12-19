import { CircleCheck, CircleX, Info, Sparkles, TriangleAlert, X } from 'lucide-react'
import { useContext, useId, type HTMLAttributes, type ReactNode, type Ref } from 'react'
import { Button, type ButtonProps } from '../../atoms/Button/Button.tsx'
import { IconButton } from '../../atoms/IconButton/IconButton.tsx'
import { BannerContext } from './BannerContext.ts'
import './Banner.scss'

export type BannerVariant = 'info' | 'success' | 'warning' | 'critical' | 'upsell'

const VARIANTS = {
  info: { icon: Info, label: 'Information' },
  success: { icon: CircleCheck, label: 'Success' },
  warning: { icon: TriangleAlert, label: 'Warning' },
  critical: { icon: CircleX, label: 'Critical' },
  upsell: { icon: Sparkles, label: 'Recommendation' },
}

type BannerProps = Omit<HTMLAttributes<HTMLElement>, 'title'> & {
  ref?: Ref<HTMLElement>
  /** `Banner.Title` (required), `Banner.Description` and the actions. */
  children: ReactNode
  /** The kind of message. It sets the color, the icon and the name of the region. */
  variant?: BannerVariant
  /** Hides the title on screen. It stays in the heading hierarchy, for screen readers. */
  hideTitle?: boolean
  /** Another icon. Only applies to `info` and `upsell`: in the others, the icon tells the kind. */
  leadingVisual?: ReactNode
  /** Shows the close button. The consumer hides the banner and moves focus somewhere useful. */
  onDismiss?: () => void
  /** `compact` tem menos respiro. */
  layout?: 'default' | 'compact'
  /** `inline`: actions next to the text. `stacked`: below. `default`: next to it if there is a single line of text. */
  actionsLayout?: 'default' | 'inline' | 'stacked'
  /** No side borders or rounded corners, for tight places: a dialog, a table, a card. */
  flush?: boolean
}

/**
 * A prominent message about the page or a section. It is a region (`section`) named after the kind, and the title is
 * a heading. To give it focus (after a failed submission, for example), pass a `ref` and call `focus()`.
 */
export function Banner({
  children,
  variant = 'info',
  hideTitle = false,
  leadingVisual,
  onDismiss,
  layout = 'default',
  actionsLayout = 'default',
  flush = false,
  className = '',
  ...props
}: BannerProps) {
  const titleId = useId()
  const { icon: Icon, label } = VARIANTS[variant]
  const custom = variant === 'info' || variant === 'upsell' ? leadingVisual : undefined
  const classes = ['banner', `banner--${variant}`, `banner--actions-${actionsLayout}`, layout === 'compact' && 'banner--compact', flush && 'banner--flush', className]
    .filter(Boolean)
    .join(' ')

  return (
    <BannerContext.Provider value={{ titleId, hideTitle }}>
      <section aria-label={label} tabIndex={-1} {...props} className={classes}>
        <span className="banner__visual" aria-hidden="true">{custom ?? <Icon />}</span>
        <div className="banner__body">{children}</div>
        {onDismiss && (
          <IconButton className="banner__dismiss" icon={X} variant="ghost" size="sm" aria-label="Dismiss banner" onClick={onDismiss} />
        )}
      </section>
    </BannerContext.Provider>
  )
}

function Title({ as: Heading = 'h2', children, className = '' }: { as?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6'; children: ReactNode; className?: string }) {
  const banner = useContext(BannerContext)
  return (
    <Heading id={banner?.titleId} className={`banner__title${banner?.hideTitle ? ' banner__title--hidden' : ''} ${className}`.trim()}>
      {children}
    </Heading>
  )
}

function Description({ children, className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div {...props} className={`banner__description ${className}`.trim()}>
      {children}
    </div>
  )
}

/** The recommended action. Only one per banner. */
function PrimaryAction({ className = '', ...props }: Omit<ButtonProps, 'variant' | 'size'>) {
  return <Button {...props} variant="secondary" size="sm" className={`banner__action ${className}`.trim()} />
}

/** The supporting action, such as learning more. */
function SecondaryAction({ className = '', ...props }: Omit<ButtonProps, 'variant' | 'size'>) {
  return <Button {...props} variant="ghost" size="sm" className={`banner__action ${className}`.trim()} />
}

Banner.Title = Title
Banner.Description = Description
Banner.PrimaryAction = PrimaryAction
Banner.SecondaryAction = SecondaryAction
