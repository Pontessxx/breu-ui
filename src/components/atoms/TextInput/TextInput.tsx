import type { InputHTMLAttributes, ReactElement, Ref } from 'react'
import { useFormControlProps } from '../../../hooks/FormControlContext.ts'
import { IconButton, type IconButtonProps } from '../IconButton/IconButton.tsx'
import type { Visual } from '../Button/Button.tsx'
import { Spinner } from '../Spinner/Spinner.tsx'
import './TextInput.scss'

type TextInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> & {
  /** Altura e texto, da escala de controles. O padrão é md. */
  controlSize?: 'sm' | 'md' | 'lg' | 'xl'
  /** Fonte monoespaçada, para valores de código, como um token de configuração. */
  monospace?: boolean
  /** No começo do campo, dentro dele: um ícone, ou um texto curto como "$". É decorativo. */
  leadingVisual?: Visual | string
  /** No fim do campo, dentro dele. Evite usar junto com `leadingVisual`. */
  trailingVisual?: Visual | string
  /** Um botão no fim do campo que age sobre ele, em geral o de limpar. Use `TextInput.Action`. */
  trailingAction?: ReactElement
  /** Mostra um spinner no lugar de um visual, sem mexer no layout. Avise o estado por outro meio, se o contexto não explicar. */
  loading?: boolean
  /** Onde fica o spinner. `auto`: no fim, ou no começo se houver `leadingVisual`. */
  loaderPosition?: 'auto' | 'leading' | 'trailing'
  /** O texto que leitores de tela leem enquanto carrega. Diga o que carrega. */
  loaderText?: string
  /** Só informa aria-invalid. Para a mensagem, use `FormControl.Validation`. */
  validationStatus?: 'error' | 'success'
  ref?: Ref<HTMLInputElement>
}

function Visual({ visual }: { visual: Visual | string }) {
  if (typeof visual === 'string') {
    return (
      <span className="text-input-box__visual text-input-box__visual--text" aria-hidden="true">
        {visual}
      </span>
    )
  }
  const Icon = visual
  return <Icon className="text-input-box__visual text-input-box__icon" aria-hidden="true" />
}

/**
 * Campo de texto de uma linha. Só a caixa: o rótulo, a legenda e a mensagem vêm do `FormControl`.
 * Para marcar erro, use `aria-invalid="true"` (ou `validationStatus`):
 * o próprio atributo muda a borda, então visual e leitor de tela nunca se desencontram.
 */
export function TextInput({
  controlSize = 'md',
  className = '',
  monospace = false,
  leadingVisual,
  trailingVisual,
  trailingAction,
  loading = false,
  loaderPosition = 'auto',
  loaderText = 'Loading',
  validationStatus,
  ...props
}: TextInputProps) {
  const control = useFormControlProps({
    ...props,
    'aria-invalid': validationStatus === 'error' ? true : props['aria-invalid'],
    'data-validation': validationStatus === 'success' ? 'success' : undefined,
  })
  const input = `text-input text-input--${controlSize}${monospace ? ' text-input--mono' : ''}`

  // Sem nada dentro, o campo é só o input.
  if (!leadingVisual && !trailingVisual && !trailingAction && !loading) {
    return <input className={`${input} ${className}`.trim()} {...props} {...control} />
  }

  const loaderAtStart = loading && (loaderPosition === 'leading' || (loaderPosition === 'auto' && !!leadingVisual))
  const loaderAtEnd = loading && !loaderAtStart
  const invalid = control['aria-invalid'] === true || control['aria-invalid'] === 'true'

  const loader = (
    <span className="text-input-box__visual" aria-hidden="true">
      <Spinner size="sm" />
    </span>
  )

  return (
    <span
      className={`text-input-box text-input-box--${controlSize}${invalid ? ' text-input-box--invalid' : ''}${control['data-validation'] === 'success' ? ' text-input-box--success' : ''}${control.disabled ? ' text-input-box--disabled' : ''}`}
    >
      {loaderAtStart ? loader : leadingVisual && <Visual visual={leadingVisual} />}
      <input className={`${input} text-input--bare ${className}`.trim()} {...props} {...control} />
      {loaderAtEnd ? loader : trailingVisual && <Visual visual={trailingVisual} />}
      {trailingAction}
      {loading && (
        <span className="text-input-box__status" role="status">
          {loaderText}
        </span>
      )}
    </span>
  )
}

type ActionProps = Omit<IconButtonProps, 'variant' | 'size'>

/** O botão de dentro do campo. Precisa de `icon` e de `aria-label`, como um IconButton. */
function Action(props: ActionProps) {
  return <IconButton variant="ghost" size="sm" {...props} />
}

TextInput.Action = Action
