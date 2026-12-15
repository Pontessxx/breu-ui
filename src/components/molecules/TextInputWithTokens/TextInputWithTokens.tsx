import { useId, useRef, useState } from 'react'
import type { FocusEvent, InputHTMLAttributes, KeyboardEvent, Ref } from 'react'
import { useFormControlProps } from '../../../hooks/FormControlContext.ts'
import { Token } from '../../atoms/Token/Token.tsx'
import './TextInputWithTokens.scss'

/** Um valor da lista. O `id` identifica o token ao removê-lo, e o `text` é o que aparece. */
export type TextInputToken = { id: string | number; text: string }

type TextInputWithTokensProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'children'> & {
  /** Os valores já escolhidos. Cada um vira um token dentro do campo. */
  tokens: TextInputToken[]
  /** Chamado com o `id` do token, ao clicar no × dele ou ao apertar Backspace no campo vazio (remove o último). */
  onTokenRemove: (id: string | number) => void
  /** Tira o × dos tokens. A lista passa a ser só para ler, e o Backspace não remove nada. */
  hideTokenRemoveButtons?: boolean
  /** Altura e texto, da escala de controles. O padrão é md. */
  controlSize?: 'sm' | 'md' | 'lg' | 'xl'
  /** Mantém os tokens numa linha só, com rolagem horizontal. Por padrão, eles quebram de linha. */
  preventTokenWrapping?: boolean
  /** A altura máxima, em rem, como `6rem`. O que passar disso rola na vertical. */
  maxHeight?: string
  /** Quantos tokens aparecem com o campo sem foco. O resto vira "+N", e todos voltam ao focar. */
  visibleTokenCount?: number
  /** Só informa aria-invalid e a cor da borda. Para a mensagem, use `FormControl.Validation`. */
  validationStatus?: 'error' | 'success'
  ref?: Ref<HTMLInputElement>
}

/**
 * Um campo para um valor que é uma lista: os itens já escolhidos ficam como tokens dentro do campo,
 * e o que se digita vem depois deles. Os tokens são filhos, e cada um tem o seu `onRemove`.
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
              <Token size={controlSize} onRemove={hideTokenRemoveButtons ? undefined : () => remove(token.id)}>
                {token.text}
              </Token>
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
