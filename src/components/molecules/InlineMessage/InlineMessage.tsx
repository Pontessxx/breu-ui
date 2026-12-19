import { CircleCheck, CircleX, CloudOff, Info, TriangleAlert } from 'lucide-react'
import type { HTMLAttributes, ReactNode } from 'react'
import type { Visual } from '../../atoms/Button/Button.tsx'
import './InlineMessage.scss'

const icons = { critical: CircleX, warning: TriangleAlert, success: CircleCheck, unavailable: CloudOff, info: Info }

export type InlineMessageVariant = keyof typeof icons

type InlineMessageProps = HTMLAttributes<HTMLDivElement> & {
  /** `critical`: an error. `warning`: a risk. `success`: it worked. `unavailable`: something did not load. `info`: a note. */
  variant: InlineMessageVariant
  /** `medium` is the default. `small` is for dense places, such as a field's validation. */
  size?: 'sm' | 'md'
  /** Another icon in place of the variant's. Decorative. */
  leadingVisual?: Visual
  /** The message. Short: one sentence. */
  children: ReactNode
}

/**
 * The result of an action, next to where it happened. An error is `role="alert"` and is announced right away; the rest is
 * `role="status"`. Pass `role` if another part of the screen already announces the message.
 */
export function InlineMessage({ variant, size = 'md', leadingVisual, children, className = '', ...props }: InlineMessageProps) {
  const Icon = leadingVisual ?? icons[variant]

  return (
    <div
      role={variant === 'critical' ? 'alert' : 'status'}
      {...props}
      className={`inline-message inline-message--${variant} inline-message--${size} ${className}`.trim()}
    >
      <Icon className="inline-message__icon" aria-hidden="true" />
      <span>{children}</span>
    </div>
  )
}
