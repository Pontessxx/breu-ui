import { useId, type InputHTMLAttributes, type ReactNode, type Ref } from 'react'
import './ToggleSwitch.scss'

type Name =
  | {
      /** Text alongside. The track has low contrast when off, so the label is required. Write the action ("Discussions"), not the state. */
      children: ReactNode
    }
  | {
      /** With no text alongside, some other text on the screen has to name the switch. */
      children?: undefined
      'aria-label': string
    }
  | {
      children?: undefined
      /** The id of the on-screen text that names the switch. */
      'aria-labelledby': string
    }

type ToggleSwitchProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'role' | 'children' | 'size'> & Name & {
  /** Supporting text under the label. Linked to the field through aria-describedby. */
  caption?: ReactNode
  /** Height of the track. Defaults to md. */
  size?: 'sm' | 'md'
  /** Shows "On" or "Off" as text, before the switch. Color alone should not tell the state. */
  statusLabel?: boolean
  /** The text of the on state. Change it only for a more specific context, such as "Show". */
  labelOn?: string
  /** The text of the off state, such as "Hide". */
  labelOff?: string
  ref?: Ref<HTMLInputElement>
}

/**
 * Turns something on and off, with immediate effect. The input is a checkbox with `role="switch"`, so the keyboard works
 * and screen readers say "switch, on".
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
