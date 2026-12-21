import { Check, ChevronDown } from 'lucide-react'
import { Children, Fragment, isValidElement, useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactElement, type ReactNode } from 'react'
import { useFormControlProps } from '../../../hooks/FormControlContext.ts'
import { useClickOutside } from '../../../hooks/useClickOutside.ts'
import type { Visual } from '../Button/Button.tsx'
import { DropdownSurface } from '../DropdownSurface/DropdownSurface.tsx'
import './Select.scss'

type OptionProps = {
  /** The option's value. Not shown: it is what the form submits and what `value` holds. */
  value: string
  /** The option's text. */
  children: string
  disabled?: boolean
  /** An icon, drawn on a colored square. */
  leadingVisual?: Visual
  /** Color of the icon's square, as a CSS color, e.g. `var(--color-chart-2)`. */
  color?: string
}

type OptGroupProps = {
  /** The section title, in uppercase, above the options. */
  label: string
  /** Disables every option in the group. */
  disabled?: boolean
  children: ReactNode
}

/** An option. `Select` does the drawing: this component only carries its props. */
function Option(props: OptionProps): null {
  void props
  return null
}

/** A titled section of options. `Select` does the drawing. */
function OptGroup(props: OptGroupProps): null {
  void props
  return null
}

type Entry = OptionProps & { index: number }
type Section = { label?: string; items: Entry[] }

/** The children as a list, opening fragments (`<>…</>`) and `map` lists. */
function flatten(children: ReactNode): ReactNode[] {
  return Children.toArray(children).flatMap((child) =>
    isValidElement<{ children?: ReactNode }>(child) && child.type === Fragment ? flatten(child.props.children) : [child],
  )
}

/** Reads the `Select.Option` and `Select.OptGroup` children, in order, and numbers them. */
function collect(children: ReactNode): Section[] {
  const sections: Section[] = []
  let index = 0
  const loose: Section = { items: [] }
  for (const child of flatten(children)) {
    if (!isValidElement(child)) continue
    if (child.type === OptGroup) {
      const group = child as ReactElement<OptGroupProps>
      const section: Section = { label: group.props.label, items: [] }
      for (const inner of flatten(group.props.children)) {
        if (isValidElement(inner) && inner.type === Option) {
          const option = (inner as ReactElement<OptionProps>).props
          section.items.push({ ...option, disabled: option.disabled || group.props.disabled, index: index++ })
        }
      }
      sections.push(section)
    } else if (child.type === Option) {
      loose.items.push({ ...(child as ReactElement<OptionProps>).props, index: index++ })
    }
  }
  return loose.items.length ? [loose, ...sections] : sections
}

type SelectProps = {
  /** `Select.Option` and `Select.OptGroup`. */
  children: ReactNode
  /** With `value`, the select is controlled. Without it, it keeps its own choice. */
  value?: string
  /** The option selected at first, when the select keeps its own choice. */
  defaultValue?: string
  /** Called with the `value` of the chosen option. */
  onChange?: (value: string) => void
  /** Shown when nothing is selected. It does not replace the label. */
  placeholder?: string
  /** Height and text, from the control scale. Defaults to md. */
  controlSize?: 'sm' | 'md' | 'lg' | 'xl'
  /** Takes all the width available. */
  block?: boolean
  /** Only sets aria-invalid. For the actual error, use `FormControl.Validation`. */
  validationStatus?: 'error' | 'success'
  /** The id of the button. `FormControl` fills it in. */
  id?: string
  /** The name of the field in a form. */
  name?: string
  /** Turns the select off. */
  disabled?: boolean
  /** Marks the choice as required. */
  required?: boolean
  /** The name for screen readers, when there is no visible label. */
  'aria-label'?: string
  /** The id of the text that describes the field. `FormControl` fills it in. */
  'aria-describedby'?: string
  /** Marks the value as invalid, in the markup and in the border. */
  'aria-invalid'?: boolean | 'true' | 'false'
}

function Badge({ option }: { option: OptionProps }) {
  const Icon = option.leadingVisual
  if (!Icon) return null
  const style = option.color ? ({ '--badge-color': option.color } as CSSProperties) : undefined
  return (
    <span className="select__badge" style={style} aria-hidden="true">
      <Icon className="select__badge-icon" />
    </span>
  )
}

/**
 * Picks one option, with Breu's own list (not the browser's).
 * Follows the "select-only combobox" pattern: focus stays on the button and the list is read through aria-activedescendant.
 * Composed with `Select.Option` and `Select.OptGroup`.
 */
export function Select({ children, value, defaultValue, onChange, placeholder = 'Select', controlSize = 'md', block = false, validationStatus, name, 'aria-label': ariaLabel, ...fieldProps }: SelectProps) {
  const control = useFormControlProps({
    ...fieldProps,
    'aria-invalid': validationStatus === 'error' ? true : fieldProps['aria-invalid'],
    'data-validation': validationStatus === 'success' ? 'success' : undefined,
  })
  const { id: idProp, required, 'aria-describedby': describedBy, 'aria-invalid': invalid } = control
  const disabled = control.disabled ?? false

  const generated = useId()
  const id = idProp ?? generated
  const listId = `${generated}-list`
  const root = useRef<HTMLSpanElement>(null)
  const list = useRef<HTMLDivElement>(null)

  const sections = collect(children)
  const options = sections.flatMap((section) => section.items)
  const enabled = options.filter((option) => !option.disabled)

  const [own, setOwn] = useState(defaultValue ?? '')
  const current = value ?? own
  const selected = options.find((option) => option.value === current)
  const selectedIndex = selected?.index ?? -1

  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(Math.max(selectedIndex, enabled[0]?.index ?? 0))
  const optionId = (index: number) => `${generated}-option-${index}`

  const show = () => {
    setActive(selected && !selected.disabled ? selected.index : (enabled[0]?.index ?? 0))
    setOpen(true)
  }

  const choose = (option: Entry) => {
    if (option.disabled) return
    setOwn(option.value)
    onChange?.(option.value)
    setOpen(false)
  }

  // A lista é desenhada no fim da página: um clique nela também é dentro.
  useClickOutside([root, list], open, () => setOpen(false))

  // Mantém a opção ativa à vista, quando a lista rola.
  useEffect(() => {
    if (open) document.getElementById(optionId(active))?.scrollIntoView({ block: 'nearest' })
  })

  // Anda pelas opções ligadas: as desligadas são puladas.
  const move = (step: 1 | -1) => {
    const position = enabled.findIndex((option) => option.index === active)
    const next = enabled[Math.min(enabled.length - 1, Math.max(0, position + step))]
    if (next) setActive(next.index)
  }

  const onKeyDown = (event: KeyboardEvent) => {
    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowUp':
        event.preventDefault()
        if (!open) return show()
        move(event.key === 'ArrowDown' ? 1 : -1)
        break
      case 'Home':
      case 'End':
        if (!open) return
        event.preventDefault()
        setActive((event.key === 'Home' ? enabled[0] : enabled[enabled.length - 1])?.index ?? active)
        break
      case 'Enter':
      case ' ':
        event.preventDefault()
        if (open) {
          const option = options.find((candidate) => candidate.index === active)
          if (option) choose(option)
        } else show()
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
          const position = enabled.findIndex((option) => option.index === active)
          const from = open ? position + 1 : 0
          const found = [...enabled.slice(from), ...enabled.slice(0, from)].find((option) => option.children.toLowerCase().startsWith(letter))
          if (found) {
            if (!open) show()
            setActive(found.index)
          }
        }
    }
  }

  return (
    <span ref={root} className={`select select--${controlSize}${block ? ' select--block' : ''}${open ? ' select--open' : ''}`}>
      <button
        id={id}
        type="button"
        role="combobox"
        className="select__trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-activedescendant={open ? optionId(active) : undefined}
        aria-label={ariaLabel}
        aria-describedby={describedBy}
        aria-invalid={invalid}
        data-validation={control['data-validation']}
        aria-required={required || undefined}
        disabled={disabled}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
        onBlur={() => setOpen(false)}
      >
        {selected && <Badge option={selected} />}
        {/* A largura se ajusta à maior opção: todas ocupam o mesmo lugar, e só a escolhida aparece. */}
        <span className="select__value">
          <span className={selected ? undefined : 'select__placeholder'}>{selected ? selected.children : placeholder}</span>
          {options.map((option) => (
            <span key={option.value} className="select__sizer" aria-hidden="true">
              {option.children}
            </span>
          ))}
        </span>
        <ChevronDown className="select__chevron" aria-hidden="true" />
      </button>

      {open && (
        <DropdownSurface ref={list} anchorRef={root} matchWidth id={listId} className="select__list" role="listbox" aria-label={ariaLabel} aria-labelledby={ariaLabel ? undefined : id}>
          {sections.map((section, position) => {
            const headingId = `${generated}-group-${position}`
            return (
              <div key={section.label ?? 'options'} role={section.label ? 'group' : 'presentation'} aria-labelledby={section.label ? headingId : undefined}>
                {section.label && (
                  <div id={headingId} className="select__group">
                    {section.label}
                  </div>
                )}
                {section.items.map((option) => (
                  <div
                    key={option.value}
                    id={optionId(option.index)}
                    role="option"
                    aria-selected={option.index === selectedIndex}
                    aria-disabled={option.disabled || undefined}
                    className={`select__option${option.index === active ? ' select__option--active' : ''}`}
                    // O foco fica no botão: o clique não pode tirá-lo de lá.
                    onMouseDown={(event) => event.preventDefault()}
                    onMouseMove={() => !option.disabled && setActive(option.index)}
                    onClick={() => choose(option)}
                  >
                    <Badge option={option} />
                    {option.children}
                    <Check className="select__check" aria-hidden="true" />
                  </div>
                ))}
              </div>
            )
          })}
        </DropdownSurface>
      )}
      {name && <input type="hidden" name={name} value={current} />}
    </span>
  )
}

Select.Option = Option
Select.OptGroup = OptGroup
