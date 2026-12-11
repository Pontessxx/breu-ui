import { useState } from 'react'
import { useSlidingThumb } from '../../../hooks/useSlidingThumb.ts'
import './SegmentedControl.scss'

type SegmentedControlProps = {
  options: string[]
  /** Nome do grupo, lido por leitores de tela. */
  label: string
  /** Com `value`, o controle é controlado. Sem ele, guarda a própria escolha. */
  value?: string
  defaultValue?: string
  onChange?: (value: string) => void
}

/** Escolha de uma opção entre poucas: período, formato de visualização. O destaque desliza até a opção. */
export function SegmentedControl({ options, label, value, defaultValue = options[0], onChange }: SegmentedControlProps) {
  const [own, setOwn] = useState(defaultValue)
  const current = value ?? own
  const { ref, style, measured, ready } = useSlidingThumb<HTMLDivElement>('[aria-pressed="true"]', `${current}|${options.join()}`)

  return (
    <div
      ref={ref}
      className={`segmented-control${measured ? ' segmented-control--thumb' : ''}${ready ? ' segmented-control--ready' : ''}`}
      style={style}
      role="group"
      aria-label={label}
    >
      {options.map((option) => (
        <button
          key={option}
          type="button"
          className="segmented-control__button"
          aria-pressed={current === option}
          onClick={() => {
            setOwn(option)
            onChange?.(option)
          }}
        >
          {option}
        </button>
      ))}
    </div>
  )
}
