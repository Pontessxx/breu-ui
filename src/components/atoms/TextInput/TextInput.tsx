import type { InputHTMLAttributes, ReactElement, Ref } from 'react'
import { useFormControlProps } from '../../../hooks/FormControlContext.ts'
import { IconButton, type IconButtonProps } from '../IconButton/IconButton.tsx'
import type { Visual } from '../Button/Button.tsx'
import { Spinner } from '../Spinner/Spinner.tsx'
import './TextInput.scss'

type TextInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> & {
  /** Height and text, from the control scale. Defaults to md. */
  controlSize?: 'sm' | 'md' | 'lg' | 'xl'
  /** Monospaced font, for code values such as a configuration token. */
  monospace?: boolean
  /** At the start of the field, inside it: an icon, or a short text such as "$". Decorative. */
  leadingVisual?: Visual | string
  /** At the end of the field, inside it. Avoid using it together with `leadingVisual`. */
  trailingVisual?: Visual | string
  /** A button at the end of the field that acts on it, usually to clear it. Use `TextInput.Action`. */
  trailingAction?: ReactElement
  /** Shows a spinner in place of a visual, without shifting the layout. Communicate the state some other way if the context does not explain it. */
  loading?: boolean
  /** Where the spinner goes. `auto`: at the end, or at the start if there is a `leadingVisual`. */
  loaderPosition?: 'auto' | 'leading' | 'trailing'
  /** The text screen readers read while loading. Say what is loading. */
  loaderText?: string
  /** Only sets aria-invalid. For the message, use `FormControl.Validation`. */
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
 * A single-line text field. Only the box: the label, the caption and the message come from `FormControl`.
 * To mark an error, use `aria-invalid="true"` (or `validationStatus`):
 * the attribute itself changes the border, so the visual and the screen reader never disagree.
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
      className={`text-input-box text-input-box--${controlSize}${leadingVisual || loaderAtStart ? ' text-input-box--leading' : ''}${invalid ? ' text-input-box--invalid' : ''}${control['data-validation'] === 'success' ? ' text-input-box--success' : ''}${control.disabled ? ' text-input-box--disabled' : ''}`}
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

/** The button inside the field. It needs `icon` and `aria-label`, like an IconButton. */
function Action(props: ActionProps) {
  return <IconButton variant="ghost" size="sm" {...props} />
}

TextInput.Action = Action
