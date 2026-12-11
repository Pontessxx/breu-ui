import { Plus } from 'lucide-react'
import { useId, useState, type KeyboardEvent } from 'react'
import { TextField } from '../../atoms/TextField/TextField.tsx'
import './Autocomplete.scss'

type AutocompleteProps = {
  options: string[]
  /** Com `value`, o campo é controlado. Sem ele, guarda o próprio texto. */
  value?: string
  defaultValue?: string
  onChange?: (value: string) => void
  /** Aceita um valor que não está na lista: aparece a opção "Add …". */
  openEnded?: boolean
  placeholder?: string
  id?: string
  name?: string
  disabled?: boolean
  required?: boolean
  'aria-label'?: string
  'aria-describedby'?: string
  'aria-invalid'?: boolean | 'true' | 'false'
}

type Entry = { label: string; add?: boolean }

/**
 * Campo de texto que sugere valores enquanto se digita. Padrão "combobox com lista":
 * o foco fica no campo e a sugestão ativa é anunciada por aria-activedescendant.
 */
export function Autocomplete({
  options,
  value,
  defaultValue = '',
  onChange,
  openEnded = false,
  placeholder,
  id: idProp,
  name,
  disabled,
  required,
  'aria-label': ariaLabel,
  'aria-describedby': describedBy,
  'aria-invalid': invalid,
}: AutocompleteProps) {
  const generated = useId()
  const id = idProp ?? generated
  const listId = `${generated}-list`
  const [own, setOwn] = useState(defaultValue)
  const text = value ?? own
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)

  const query = text.trim().toLowerCase()
  const matches = options.filter((option) => option.toLowerCase().includes(query))
  const exact = options.some((option) => option.toLowerCase() === query)
  const entries: Entry[] = [
    ...(openEnded && query && !exact ? [{ label: text.trim(), add: true }] : []),
    ...matches.map((label) => ({ label })),
  ]
  const optionId = (index: number) => `${generated}-option-${index}`

  const update = (next: string) => {
    setOwn(next)
    onChange?.(next)
  }

  const choose = (entry: Entry) => {
    update(entry.label)
    setOpen(false)
  }

  const onKeyDown = (event: KeyboardEvent) => {
    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowUp': {
        event.preventDefault()
        if (!open) return setOpen(true)
        const step = event.key === 'ArrowDown' ? 1 : -1
        setActive((index) => Math.min(entries.length - 1, Math.max(0, index + step)))
        break
      }
      case 'Enter':
        if (open && entries[active]) {
          event.preventDefault()
          choose(entries[active])
        }
        break
      case 'Escape':
        if (open) {
          event.preventDefault()
          setOpen(false)
        }
        break
    }
  }

  const showList = open && (entries.length > 0 || !openEnded)

  return (
    <span className="autocomplete">
      <TextField
        id={id}
        name={name}
        role="combobox"
        autoComplete="off"
        aria-autocomplete="list"
        aria-expanded={showList}
        aria-controls={listId}
        aria-activedescendant={showList && entries[active] ? optionId(active) : undefined}
        aria-label={ariaLabel}
        aria-describedby={describedBy}
        aria-invalid={invalid}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        value={text}
        onChange={(event) => {
          update(event.target.value)
          setActive(0)
          setOpen(true)
        }}
        onKeyDown={onKeyDown}
        onBlur={() => setOpen(false)}
      />
      <div id={listId} className="autocomplete__list" role="listbox" hidden={!showList}>
        {entries.map((entry, index) => (
          <div
            key={`${entry.add ? 'add' : 'option'}-${entry.label}`}
            id={optionId(index)}
            role="option"
            aria-selected={index === active}
            className={`autocomplete__option${index === active ? ' autocomplete__option--active' : ''}`}
            // O foco fica no campo: o clique não pode tirá-lo de lá.
            onMouseDown={(event) => event.preventDefault()}
            onMouseMove={() => setActive(index)}
            onClick={() => choose(entry)}
          >
            {entry.add && <Plus className="autocomplete__icon" aria-hidden="true" />}
            {entry.add ? `Add “${entry.label}”` : entry.label}
          </div>
        ))}
        {entries.length === 0 && <div className="autocomplete__empty">No results</div>}
      </div>
    </span>
  )
}
