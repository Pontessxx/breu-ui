import { useId, useRef, useState } from 'react'
import type { FocusEvent, InputHTMLAttributes, KeyboardEvent, Ref } from 'react'
import { useFormControlProps } from '../../../hooks/FormControlContext.ts'
import { Token } from '../../atoms/Token/Token.tsx'
import './TextInputWithTokens.scss'


/** A value in the list. The `id` identifies the token when removing it, and `text` is what is shown. */
export type TextInputToken = { id: string | number; text: string }

type TextInputWithTokensProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'children'> & {
  /** The values already chosen. Each one becomes a token inside the field. */
  tokens: TextInputToken[]
  /** Called with the token's `id`, when its × is clicked or Backspace is pressed in the empty field (removes the last one). */
  onTokenRemove: (id: string | number) => void
  /** Removes the × from the tokens. The list becomes read-only, and Backspace removes nothing. */
  hideTokenRemoveButtons?: boolean
  /** Height and text, from the control scale. Defaults to md. */
  controlSize?: 'sm' | 'md' | 'lg' | 'xl'
  /** Keeps the tokens on a single line, with horizontal scrolling. By default, they wrap. */
  preventTokenWrapping?: boolean
  /** The maximum height, in rem, such as `6rem`. Anything beyond it scrolls vertically. */
  maxHeight?: string
  /** How many tokens are shown while the field is not focused. The rest becomes "+N", and all of them return on focus. */
  visibleTokenCount?: number
  /** Only sets aria-invalid and the border color. For the message, use `FormControl.Validation`. */
  validationStatus?: 'error' | 'success'
  ref?: Ref<HTMLInputElement>
}

/**
 * A field for a value that is a list: the items already chosen stay as tokens inside the field,
 * and what is typed comes after them. The tokens are children, and each one has its own `onRemove`.
 */
export function TextInputWithTokens({
  tokens,
  onTokenRemove,
  hideTokenRemoveButtons = false,
  controlSize = 'md',
  preventTokenWrapping = false,
  maxHeight,
  visibleTokenCount,
  validationStatus,
  className = '',
  onKeyDown,
  ...props
}: TextInputWithTokensProps) {
  const hintId = useId()
  const box = useRef<HTMLDivElement>(null)
  const [focused, setFocused] = useState(false)
  const control = useFormControlProps({
    ...props,
    'aria-invalid': validationStatus === 'error' ? true : props['aria-invalid'],
    'data-validation': validationStatus === 'success' ? 'success' : undefined,
  })

  const truncated = !focused && visibleTokenCount !== undefined && tokens.length > visibleTokenCount
  const shown = truncated ? tokens.slice(0, visibleTokenCount) : tokens
  const hidden = tokens.length - shown.length
  const invalid = control['aria-invalid'] === true || control['aria-invalid'] === 'true'
  const describedBy = [control['aria-describedby'], tokens.length > 0 ? hintId : undefined].filter(Boolean).join(' ') || undefined

  const handleFocus = () => setFocused(true)
  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false)
  }

  const remove = (id: string | number) => {
    onTokenRemove(id)
    box.current?.querySelector('input')?.focus()
  }

  // As setas movem o foco entre o campo e os botões de remover. Backspace no campo vazio remove o último token.
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const buttons = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('.token__remove'))
    const target = event.target as HTMLElement
    if (target instanceof HTMLInputElement) {
      const atStart = target.selectionStart === 0 && target.selectionEnd === 0
      if (event.key === 'ArrowLeft' && atStart && buttons.length) {
        event.preventDefault()
        buttons[buttons.length - 1].focus()
      } else if (event.key === 'Backspace' && target.value === '' && !hideTokenRemoveButtons && tokens.length) {
        remove(tokens[tokens.length - 1].id)
      }
      return
    }
    const index = buttons.indexOf(target as HTMLButtonElement)
    if (index === -1) return
    if (event.key === 'ArrowLeft' && index > 0) {
      event.preventDefault()
      buttons[index - 1].focus()
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      if (index < buttons.length - 1) buttons[index + 1].focus()
      else event.currentTarget.querySelector<HTMLInputElement>('input')?.focus()
    }
  }

  const status = validationStatus === 'success' || control['data-validation'] === 'success' ? 'success' : undefined

  return (
    <div
      ref={box}
      className={`token-input token-input--${controlSize}${preventTokenWrapping ? ' token-input--nowrap' : ''}${invalid ? ' token-input--invalid' : ''}${status ? ' token-input--success' : ''}${control.disabled ? ' token-input--disabled' : ''}`}
      style={maxHeight ? { maxHeight } : undefined}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
    >
      {shown.length > 0 && (
        <ul className="token-input__list" role="list" aria-label="Selected values">
          {shown.map((token) => (
            <li key={token.id} className="token-input__item" role="listitem">
              <Token size={controlSize} text={token.text} onRemove={hideTokenRemoveButtons ? undefined : () => remove(token.id)} />
            </li>
          ))}
          {hidden > 0 && <li className="token-input__more" role="listitem">+{hidden}</li>}
        </ul>
      )}
      <input
        {...props}
        {...control}
        aria-describedby={describedBy}
        className={`token-input__input ${className}`.trim()}
        onKeyDown={onKeyDown}
      />
      {tokens.length > 0 && (
        <span id={hintId} className="token-input__hint">
          {hideTokenRemoveButtons
            ? `${tokens.length} selected.`
            : `${tokens.length} selected. Press Left Arrow at the start of the field to reach them, and Backspace to remove the last one.`}
        </span>
      )}
    </div>
  )
}
