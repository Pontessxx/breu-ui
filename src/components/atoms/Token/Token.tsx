import { X } from 'lucide-react'
import type { HTMLAttributes, KeyboardEvent } from 'react'
import type { Visual } from '../Button/Button.tsx'
import './Token.scss'

export type TokenProps = Omit<HTMLAttributes<HTMLElement>, 'children'> & {
  /** The label, short. It also names the remove button. */
  text: string
  /** Height of the token, from the control scale. */
  size?: 'sm' | 'md' | 'lg' | 'xl'
  /** `span` only informs. `a` and `button` are interactive. */
  as?: 'span' | 'a' | 'button'
  /** Only with `as="a"`. */
  href?: string
  /** Decorative icon before the text. Not shown at the `small` size. */
  leadingVisual?: Visual
  /** Makes the token removable: through the ×, or with Backspace and Delete while it has focus. */
  onRemove?: () => void
  /** Hides the ×. It can still be removed with the keyboard. */
  hideRemoveButton?: boolean
  /** Highlights the token as the selected one. */
  isSelected?: boolean
  /** Turns the token off. It can no longer be clicked or removed. */
  disabled?: boolean
}

const HINT = ' (press backspace or delete to remove)'

/** A compact representation of an object, such as a label or a chosen value. */
export function Token({
  text,
  size = 'md',
  as: Element = 'span',
  href,
  leadingVisual: Leading,
  onRemove,
  hideRemoveButton = false,
  isSelected = false,
  disabled = false,
  className = '',
  style,
  onKeyDown,
  ...props
}: TokenProps) {
  const interactive = Element !== 'span'
  const removable = Boolean(onRemove) && !disabled
  const classes = ['token', `token--${size}`, interactive && !disabled && 'token--interactive', isSelected && 'token--selected', disabled && 'token--disabled', className]
    .filter(Boolean)
    .join(' ')

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    onKeyDown?.(event)
    if (!removable || (event.key !== 'Backspace' && event.key !== 'Delete')) return
    event.preventDefault()
    onRemove?.()
  }

  const elementProps =
    Element === 'button'
      ? { type: 'button' as const, disabled, 'aria-pressed': isSelected || undefined }
      : Element === 'a'
        ? { href: disabled ? undefined : href, 'aria-disabled': disabled || undefined, 'aria-current': isSelected || undefined }
        : {}

  return (
    <span className={classes} style={style}>
      <Element {...props} {...elementProps} className="token__body" onKeyDown={handleKeyDown}>
        {Leading && size !== 'sm' && <Leading className="token__visual" aria-hidden="true" />}
        <span className="token__text">{text}</span>
        {removable && interactive && <span className="token__hint">{HINT}</span>}
      </Element>
      {removable && !hideRemoveButton && (
        // Num token interativo o × é só para o mouse: pelo teclado, o próprio token se remove.
        <button
          type="button"
          className="token__remove"
          aria-label={`Remove ${text}`}
          tabIndex={interactive ? -1 : undefined}
          aria-hidden={interactive || undefined}
          onClick={onRemove}
          onKeyDown={interactive ? undefined : handleKeyDown}
        >
          <X className="token__icon" aria-hidden="true" />
        </button>
      )}
    </span>
  )
}
