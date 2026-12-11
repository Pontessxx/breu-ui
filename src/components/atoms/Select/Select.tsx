import { Check, ChevronDown, type LucideIcon } from 'lucide-react'
import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import { useClickOutside } from '../../../hooks/useClickOutside.ts'
import './Select.scss'

export type SelectOption = {
  value: string
  label: string
  /** Opcional: um ícone, desenhado num quadrado com a cor. */
  icon?: LucideIcon
  /** Cor do quadrado do ícone, como medida CSS, ex.: `var(--color-chart-2)`. */
  color?: string
}

type SelectProps = {
  options: SelectOption[]
  /** Com `value`, o seletor é controlado. Sem ele, guarda a própria escolha. */
  value?: string
  defaultValue?: string
  onChange?: (value: string) => void
  /** Título pequeno, em caixa alta, no topo da lista. */
  groupLabel?: string
  placeholder?: string
  id?: string
  name?: string
  disabled?: boolean
  required?: boolean
  'aria-label'?: string
  'aria-describedby'?: string
  'aria-invalid'?: boolean | 'true' | 'false'
}

function Badge({ option }: { option: SelectOption }) {
  const Icon = option.icon
  if (!Icon) return null
  const style = option.color ? ({ '--badge-color': option.color } as CSSProperties) : undefined
  return (
    <span className="select__badge" style={style} aria-hidden="true">
      <Icon className="select__badge-icon" />
    </span>
  )
}

/**
 * Seletor de uma opção, com a lista própria do Breu (e não a do navegador).
 * Segue o padrão "combobox só de seleção": o foco fica no botão e a lista é lida por aria-activedescendant.
 */
export function Select({
  options,
  value,
  defaultValue,
  onChange,
  groupLabel,
  placeholder = 'Select',
  id: idProp,
  name,
  disabled = false,
  required,
  'aria-label': ariaLabel,
  'aria-describedby': describedBy,
  'aria-invalid': invalid,
}: SelectProps) {
  const generated = useId()
  const id = idProp ?? generated
  const listId = `${generated}-list`
  const root = useRef<HTMLSpanElement>(null)
  const [own, setOwn] = useState(defaultValue ?? '')
  const current = value ?? own
  const selectedIndex = options.findIndex((option) => option.value === current)
  const selected = selectedIndex >= 0 ? options[selectedIndex] : undefined

  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(Math.max(selectedIndex, 0))
  const optionId = (index: number) => `${generated}-option-${index}`

  const show = () => {
    setActive(Math.max(selectedIndex, 0))
    setOpen(true)
  }

  const choose = (index: number) => {
    const option = options[index]
    setOwn(option.value)
    onChange?.(option.value)
    setOpen(false)
  }

  useClickOutside(root, open, () => setOpen(false))

  // Mantém a opção ativa à vista, quando a lista rola.
  useEffect(() => {
    if (open) document.getElementById(optionId(active))?.scrollIntoView({ block: 'nearest' })
  })

  const onKeyDown = (event: KeyboardEvent) => {
    const last = options.length - 1
    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowUp': {
        event.preventDefault()
        if (!open) return show()
        const step = event.key === 'ArrowDown' ? 1 : -1
        setActive((index) => Math.min(last, Math.max(0, index + step)))
        break
      }
      case 'Home':
      case 'End':
        if (!open) return
        event.preventDefault()
        setActive(event.key === 'Home' ? 0 : last)
        break
      case 'Enter':
      case ' ':
        event.preventDefault()
        if (open) choose(active)
        else show()
        break
      case 'Escape':
        if (open) {
          event.preventDefault()
          setOpen(false)
        }
        break
      default:
        // Digitar uma letra vai para a próxima opção que começa com ela.
        if (event.key.length === 1 && !event.ctrlKey && !event.metaKey) {
          const letter = event.key.toLowerCase()
          const from = open ? active + 1 : 0
          const found = [...options.slice(from), ...options.slice(0, from)].find((option) => option.label.toLowerCase().startsWith(letter))
          if (found) {
            if (!open) show()
            setActive(options.indexOf(found))
          }
        }
    }
  }

  return (
    <span ref={root} className={`select${open ? ' select--open' : ''}`}>
      <button
        id={id}
        type="button"
        role="combobox"
        className="select__trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open ? optionId(active) : undefined}
        aria-label={ariaLabel}
        aria-describedby={describedBy}
        aria-invalid={invalid}
        aria-required={required || undefined}
        disabled={disabled}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
        onBlur={() => setOpen(false)}
      >
        {selected && <Badge option={selected} />}
        {/* A largura se ajusta à maior opção: todas ocupam o mesmo lugar, e só a escolhida aparece. */}
        <span className="select__value">
          <span className={selected ? undefined : 'select__placeholder'}>{selected ? selected.label : placeholder}</span>
          {options.map((option) => (
            <span key={option.value} className="select__sizer" aria-hidden="true">
              {option.label}
            </span>
          ))}
        </span>
        <ChevronDown className="select__chevron" aria-hidden="true" />
      </button>

      <div id={listId} className="select__list" role="listbox" aria-label={groupLabel ?? ariaLabel} hidden={!open}>
        {groupLabel && (
          <div className="select__group" aria-hidden="true">
            {groupLabel}
          </div>
        )}
        {options.map((option, index) => (
          <div
            key={option.value}
            id={optionId(index)}
            role="option"
            aria-selected={index === selectedIndex}
            className={`select__option${index === active ? ' select__option--active' : ''}`}
            // O foco fica no botão: o clique não pode tirá-lo de lá.
            onMouseDown={(event) => event.preventDefault()}
            onMouseMove={() => setActive(index)}
            onClick={() => choose(index)}
          >
            <Badge option={option} />
            {option.label}
            <Check className="select__check" aria-hidden="true" />
          </div>
        ))}
      </div>
      {name && <input type="hidden" name={name} value={current} />}
    </span>
  )
}
