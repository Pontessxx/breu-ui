import { Eye, EyeOff, Lock } from 'lucide-react'
import { useState, type ComponentProps, type KeyboardEvent } from 'react'
import { useFormControlProps } from '../../../hooks/FormControlContext.ts'
import { TextInput } from '../../atoms/TextInput/TextInput.tsx'
import { InlineMessage } from '../InlineMessage/InlineMessage.tsx'
import './PasswordInput.scss'

type PasswordInputProps = Omit<ComponentProps<typeof TextInput>, 'type' | 'trailingVisual' | 'trailingAction'> & {
  /** Warns "Caps Lock is on" while people type a hidden password with Caps Lock on. On by default. */
  capsLockWarning?: boolean
}

/**
 * A password field with a button that shows or hides what was typed, and a warning when Caps Lock is on. It is a
 * `TextInput`: it takes the same props (except `type`, `trailingVisual` and `trailingAction`) and reads the label,
 * caption and message from `FormControl`.
 * Set `autoComplete` to `current-password` when signing in, or `new-password` when choosing one.
 */
export function PasswordInput({ leadingVisual = Lock, capsLockWarning = true, onKeyDown, onKeyUp, onBlur, ...props }: PasswordInputProps) {
  const [shown, setShown] = useState(false)
  const [capsLock, setCapsLock] = useState(false)
  const { disabled } = useFormControlProps({ disabled: props.disabled })

  // O navegador só informa o estado do Caps Lock numa tecla: sem tecla, não há aviso (nunca um aviso falso).
  const track = (event: KeyboardEvent<HTMLInputElement>) => {
    if (capsLockWarning) setCapsLock(event.getModifierState('CapsLock'))
  }
  // Com o texto à mostra, quem digita vê o que saiu: o aviso só serve para a senha escondida.
  const warn = capsLockWarning && capsLock && !shown && !disabled

  return (
    <>
      <TextInput
        {...props}
        type={shown ? 'text' : 'password'}
        leadingVisual={leadingVisual}
        onKeyDown={(event) => {
          onKeyDown?.(event)
          track(event)
        }}
        onKeyUp={(event) => {
          onKeyUp?.(event)
          track(event)
        }}
        onBlur={(event) => {
          onBlur?.(event)
          setCapsLock(false)
        }}
        trailingAction={
          <TextInput.Action
            icon={shown ? EyeOff : Eye}
            // O nome não muda: quem usa leitor de tela ouve o estado (`aria-pressed`), não dois nomes.
            aria-label="Show password"
            aria-pressed={shown}
            disabled={disabled}
            onClick={() => setShown((current) => !current)}
          />
        }
      />
      {capsLockWarning && (
        <>
          <span role="status" className="password-input__status">
            {warn ? 'Caps Lock is on' : ''}
          </span>
          {/* A região acima é quem fala; a mensagem visível não se repete para quem usa leitor de tela. */}
          {warn && (
            <InlineMessage variant="warning" size="sm" role={undefined} aria-hidden="true">
              Caps Lock is on
            </InlineMessage>
          )}
        </>
      )}
    </>
  )
}
