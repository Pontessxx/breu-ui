import { Check } from 'lucide-react'
import { useEffect, useId, useLayoutEffect, useRef, useState, type ChangeEvent, type InputHTMLAttributes, type KeyboardEvent, type ReactNode } from 'react'
import { useClickOutside } from '../../../hooks/useClickOutside.ts'
import type { Visual } from '../../atoms/Button/Button.tsx'
import { DropdownSurface } from '../../atoms/DropdownSurface/DropdownSurface.tsx'
import { Token } from '../../atoms/Token/Token.tsx'
import { Spinner } from '../../atoms/Spinner/Spinner.tsx'
import { TextInput } from '../../atoms/TextInput/TextInput.tsx'
import { AutocompleteContext, useAutocomplete } from './AutocompleteContext.ts'
import './Autocomplete.scss'

export type AutocompleteItem = {
  /** Identifies the item. It is what `selectedItemIds` holds. */
  id: string
  /** The suggestion's text. The filter compares against it. */
  text: string
  /** An icon before the text. Decorative. */
  leadingVisual?: Visual
}

type AutocompleteProps = {
  /** `Autocomplete.Input` and `Autocomplete.Overlay`, with the `Autocomplete.Menu` inside it. */
  children: ReactNode
}

/**
 * A text field that suggests values as you type. "Combobox with a list" pattern:
 * focus stays on the field and the active suggestion is announced through aria-activedescendant.
 * Composed with `Autocomplete.Input`, `Autocomplete.Overlay` and `Autocomplete.Menu`.
 */
export function Autocomplete({ children }: AutocompleteProps) {
  const uid = useId()
  const root = useRef<HTMLSpanElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const chooseRef = useRef<((index: number) => void) | null>(null)
  const [text, setText] = useState('')
  const [open, setOpen] = useState(false)
  const [highlighted, setActive] = useState(0)
  const [panel, setPanel] = useState({ count: 0, visible: false })
  // A lista encolhe depois de uma escolha ou quando `items` muda: o destaque fica sempre numa sugestão que existe.
  const active = Math.max(0, Math.min(highlighted, panel.count - 1))

  // A lista é desenhada no fim da página: um clique nela também é dentro.
  useClickOutside([root, list], open, () => setOpen(false))

  return (
    <AutocompleteContext.Provider
      value={{
        text,
        setText,
        open,
        setOpen,
        active,
        setActive,
        panel,
        setPanel,
        chooseRef,
        rootRef: root,
        listRef: list,
        listId: `${uid}-list`,
        optionId: (index) => `${uid}-option-${index}`,
      }}
    >
      <span ref={root} className="autocomplete">
        {children}
      </span>
    </AutocompleteContext.Provider>
  )
}

type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'role' | 'defaultValue'> & {
  /** The initial text, when the field keeps its own text. */
  defaultValue?: string
  /** Height and text, from the control scale. */
  controlSize?: 'sm' | 'md' | 'lg' | 'xl'
  /** The chosen items, as tokens inside the field. Use it for multi select. */
  tokens?: AutocompleteItem[]
  /** Called when a token's × is clicked, or when Backspace is pressed with the field empty (removes the last one). */
  onTokenRemove?: (id: string) => void
}

/** The text field. Accepts the props of a `TextInput`, such as `id`, `placeholder` and `aria-invalid`. */
function AutocompleteInput({ value, defaultValue, onChange, onKeyDown, onBlur, tokens, onTokenRemove, className = '', ...props }: InputProps) {
  const { text, setText, open, setOpen, active, setActive, panel, chooseRef, listId, optionId } = useAutocomplete()
  const controlled = typeof value === 'string'
  const initial = useRef(defaultValue)

  // O texto vive no Autocomplete, para o menu filtrar por ele. Aqui ele só é copiado de `value` ou de `defaultValue`.
  useEffect(() => {
    if (controlled) setText(value)
    else if (initial.current) setText(initial.current)
  }, [controlled, value, setText])

  const showList = open && panel.visible

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    onKeyDown?.(event)
    if (event.defaultPrevented) return
    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowUp': {
        event.preventDefault()
        if (!open) return setOpen(true)
        const step = event.key === 'ArrowDown' ? 1 : -1
        setActive(Math.min(panel.count - 1, Math.max(0, active + step)))
        break
      }
      case 'Enter':
        if (showList && panel.count > 0) {
          event.preventDefault()
          chooseRef.current?.(active)
        }
        break
      case 'Backspace':
        if (tokens?.length && onTokenRemove && event.currentTarget.value === '') onTokenRemove(tokens[tokens.length - 1].id)
        break
      case 'Escape':
        if (open) {
          event.preventDefault()
          setOpen(false)
        }
        break
    }
  }

  const field = (
    <TextInput
      {...props}
      className={`${className} ${tokens ? 'autocomplete__bare' : ''}`.trim()}
      role="combobox"
      autoComplete="off"
      aria-autocomplete="list"
      aria-expanded={showList}
      aria-controls={showList ? listId : undefined}
      aria-activedescendant={showList && panel.count > 0 ? optionId(active) : undefined}
      value={controlled ? value : text}
      onChange={(event: ChangeEvent<HTMLInputElement>) => {
        onChange?.(event)
        setText(event.target.value)
        setActive(0)
        setOpen(true)
      }}
      onKeyDown={handleKeyDown}
      onBlur={(event) => {
        onBlur?.(event)
        setOpen(false)
      }}
    />
  )

  if (!tokens) return field
  return (
    <div className={`autocomplete__field autocomplete__field--${props.controlSize ?? 'md'}`} aria-invalid={props['aria-invalid']}>
      {tokens.map((token) => (
        <Token key={token.id} size="sm" text={token.text} onRemove={onTokenRemove ? () => onTokenRemove(token.id) : undefined} />
      ))}
      {field}
    </div>
  )
}

/**
 * The box that appears under the field and holds the `Autocomplete.Menu`. It is drawn at the end of the page, so a
 * container that scrolls (a table, a dialog body) does not cut it.
 */
function Overlay({ children }: { children: ReactNode }) {
  const { open, panel, rootRef, listRef } = useAutocomplete()
  // Montada enquanto aberta: o menu decide se há algo a mostrar (sugestões, carregando ou aviso de vazio).
  if (!open) return null
  return (
    <DropdownSurface ref={listRef} anchorRef={rootRef} matchWidth className="autocomplete__overlay" hidden={!panel.visible}>
      {children}
    </DropdownSurface>
  )
}

type AddNewItem = {
  /** The row's text, such as `Add “Pets”`. */
  text: string
  id?: string
  /** Runs when the row is chosen. Create the item and include it in `items`. */
  handleAddItem: (item: { id: string; text: string }) => void
}

type MenuProps = {
  items: AutocompleteItem[]
  /** The ids of the chosen items. They get a check mark. */
  selectedItemIds: string[]
  /** `single`: choosing closes the menu and puts the text in the field. `multiple`: the menu stays open and each item toggles. */
  selectionVariant?: 'single' | 'multiple'
  /** Called on choice. Receives the item, or the list of chosen items in `multiple`. */
  onSelectedChange?: (selected: AutocompleteItem | AutocompleteItem[]) => void
  /** Replaces the filter. The default compares the field's text with the item's text, case-insensitively. */
  filterFn?: (item: AutocompleteItem, index: number) => boolean
  /** A row at the end of the list for a value that does not exist. Show it only when the field has text and nothing matches. */
  addNewItem?: AddNewItem
  /** What to show when there are no suggestions. `false` hides the menu. */
  emptyStateText?: ReactNode | false
  loading?: boolean
  /** Names the list. Use one of the two: the field's visible label, or a text. */
  'aria-labelledby'?: string
  'aria-label'?: string
}

type Entry = { key: string; item?: AutocompleteItem }

/** The list of suggestions. It owns the filter, the active item and the choice. */
function Menu({
  items,
  selectedItemIds,
  selectionVariant = 'single',
  onSelectedChange,
  filterFn,
  addNewItem,
  emptyStateText = 'No results',
  loading = false,
  ...labels
}: MenuProps) {
  const { text, setText, setOpen, active, setPanel, panel, chooseRef, listId, optionId } = useAutocomplete()
  const query = text.trim().toLowerCase()
  const shown = items.filter((item, index) => (filterFn ? filterFn(item, index) : item.text.toLowerCase().includes(query)))
  const entries: Entry[] = [...shown.map((item) => ({ key: item.id, item })), ...(addNewItem ? [{ key: '__add' }] : [])]
  const empty = entries.length === 0 && !loading
  const visible = loading || entries.length > 0 || (empty && emptyStateText !== false)

  const choose = (index: number) => {
    const entry = entries[index]
    if (!entry) return
    if (!entry.item) {
      addNewItem?.handleAddItem({ id: addNewItem.id ?? addNewItem.text, text: addNewItem.text })
      setOpen(false)
      return
    }
    if (selectionVariant === 'multiple') {
      const on = selectedItemIds.includes(entry.item.id)
      const ids = on ? selectedItemIds.filter((id) => id !== entry.item?.id) : [...selectedItemIds, entry.item.id]
      onSelectedChange?.(items.filter((item) => ids.includes(item.id)))
      return
    }
    onSelectedChange?.(entry.item)
    setText(entry.item.text)
    setOpen(false)
  }

  // O campo chama a escolha no Enter: entregamos a versão atual dela depois de cada renderização.
  useEffect(() => {
    chooseRef.current = choose
  })

  // O campo precisa saber quantas sugestões há e se o menu aparece, para o teclado e o aria-activedescendant. Antes de
  // pintar: a lista recém-aberta não aparece vazia nem com a contagem da vez anterior.
  useLayoutEffect(() => {
    if (panel.count !== entries.length || panel.visible !== visible) setPanel({ count: entries.length, visible })
  }, [entries.length, visible, panel.count, panel.visible, setPanel])

  // A sugestão ativa acompanha a rolagem da lista.
  useEffect(() => {
    document.getElementById(optionId(active))?.scrollIntoView({ block: 'nearest' })
  }, [active, optionId])

  return (
    <>
      <div id={listId} className="autocomplete__menu" role="listbox" aria-multiselectable={selectionVariant === 'multiple' || undefined} {...labels}>
        {entries.map((entry, index) => {
          const Icon = entry.item?.leadingVisual
          const selected = entry.item ? selectedItemIds.includes(entry.item.id) : false
          return (
            <div
              key={entry.key}
              id={optionId(index)}
              role="option"
              aria-selected={selected}
              className={`autocomplete__option${index === active ? ' autocomplete__option--active' : ''}`}
              // O foco fica no campo: o clique não pode tirá-lo de lá.
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => choose(index)}
            >
              {Icon && <Icon className="autocomplete__icon" aria-hidden="true" />}
              {entry.item ? entry.item.text : addNewItem?.text}
              {entry.item && <Check className="autocomplete__check" aria-hidden="true" />}
            </div>
          )
        })}
      </div>
      {/* Fora da lista: uma `listbox` só pode ter opções dentro. */}
      {loading && (
        <div className="autocomplete__status" role="status">
          <Spinner size="sm" srText="Loading suggestions" />
          Loading…
        </div>
      )}
      {empty && emptyStateText !== false && (
        <div className="autocomplete__status" role="status">
          {emptyStateText}
        </div>
      )}
    </>
  )
}

Autocomplete.Input = AutocompleteInput
Autocomplete.Overlay = Overlay
Autocomplete.Menu = Menu
