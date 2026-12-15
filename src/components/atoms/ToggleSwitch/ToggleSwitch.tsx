import { useId, type InputHTMLAttributes, type ReactNode, type Ref } from 'react'
import './ToggleSwitch.scss'

type Name =
  | {
      /** Texto ao lado. O trilho desligado tem pouco contraste, então o rótulo é obrigatório. Escreva a ação ("Discussions"), não o estado. */
      children: ReactNode
    }
  | {
      /** Sem texto ao lado, outro texto da tela precisa nomear o interruptor. */
      children?: undefined
      'aria-label': string
    }
  | {
      children?: undefined
      /** O id do texto da tela que nomeia o interruptor. */
      'aria-labelledby': string
    }

type ToggleSwitchProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'role' | 'children' | 'size'> & Name & {
  /** Texto de apoio sob o rótulo. Fica ligado ao campo por aria-describedby. */
  caption?: ReactNode
  /** Altura do trilho. O padrão é md. */
  size?: 'sm' | 'md'
  /** Mostra "On" ou "Off" em texto, antes do interruptor. A cor sozinha não deve dizer o estado. */
  statusLabel?: boolean
  /** O texto do estado ligado. Mude só para um contexto mais específico, como "Show". */
  labelOn?: string
  /** O texto do estado desligado, como "Hide". */
  labelOff?: string
  ref?: Ref<HTMLInputElement>
}

/**
 * Liga e desliga, com efeito na hora. O input é um checkbox com `role="switch"`, então o teclado funciona
 * e o leitor de tela diz "interruptor, ligado".
 */
export function ToggleSwitch({
  children,
  caption,
  size = 'md',
  statusLabel = false,
  labelOn = 'On',
  labelOff = 'Off',
  className = '',
  id,
  ref,
  ...props
}: ToggleSwitchProps) {
  const generated = useId()
  const inputId = id ?? generated
  const captionId = `${inputId}-caption`
  const describedBy = [props['aria-describedby'], caption ? captionId : undefined].filter(Boolean).join(' ') || undefined

  return (
    <div className={`toggle-switch toggle-switch--${size}${caption ? ' toggle-switch--captioned' : ''} ${className}`.trim()}>
      <input
        {...props}
        id={inputId}
        ref={ref}
        className="toggle-switch__input"
        type="checkbox"
        role="switch"
        aria-describedby={describedBy}
      />
      {children && (
        <label className="toggle-switch__label" htmlFor={inputId}>
          {children}
        </label>
      )}
      {statusLabel && (
        <label className="toggle-switch__status" htmlFor={inputId} aria-hidden="true">
          <span className="toggle-switch__status-on">{labelOn}</span>
          <span className="toggle-switch__status-off">{labelOff}</span>
        </label>
      )}
      <span className="toggle-switch__track" aria-hidden="true" />
      {caption && (
        <p id={captionId} className="toggle-switch__caption">
          {caption}
        </p>
      )}
    </div>
  )
}
