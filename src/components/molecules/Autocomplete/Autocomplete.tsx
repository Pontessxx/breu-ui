import { Check } from 'lucide-react'
import { useEffect, useId, useRef, useState, type ChangeEvent, type InputHTMLAttributes, type KeyboardEvent, type ReactNode } from 'react'
import { useClickOutside } from '../../../hooks/useClickOutside.ts'
import type { Visual } from '../../atoms/Button/Button.tsx'
import { Token } from '../../atoms/Token/Token.tsx'
import { Spinner } from '../../atoms/Spinner/Spinner.tsx'
import { TextInput } from '../../atoms/TextInput/TextInput.tsx'
import { AutocompleteContext, useAutocomplete } from './AutocompleteContext.ts'
import './Autocomplete.scss'

export type AutocompleteItem = {
  /** Identifica o item. É o que `selectedItemIds` guarda. */
  id: string
  /** O texto da sugestão. O filtro compara com ele. */
  text: string
  /** Um ícone antes do texto. É decorativo. */
  leadingVisual?: Visual
}

type AutocompleteProps = {
  /** `Autocomplete.Input` e `Autocomplete.Overlay`, com o `Autocomplete.Menu` dentro dele. */
  children: ReactNode
}

/**
 * Campo de texto que sugere valores enquanto se digita. Padrão "combobox com lista":
 * o foco fica no campo e a sugestão ativa é anunciada por aria-activedescendant.
 * Compõe-se com `Autocomplete.Input`, `Autocomplete.Overlay` e `Autocomplete.Menu`.
 */
export function Autocomplete({ children }: AutocompleteProps) {
  const uid = useId()
  const root = useRef<HTMLSpanElement>(null)
  const chooseRef = useRef<((index: number) => void) | null>(null)
  const [text, setText] = useState('')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const [panel, setPanel] = useState({ count: 0, visible: false })

  useClickOutside(root, open, () => setOpen(false))

  return (
    <AutocompleteContext.Provider
      value={{ text, setText, open, setOpen, active, setActive, panel, setPanel, chooseRef, listId: `${uid}-list`, optionId: (index) => `${uid}-option-${index}` }}
    >
      <span ref={root} className="autocomplete">
        {children}
      </span>
    </AutocompleteContext.Provider>
  )
}

type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'role' | 'defaultValue'> & {
  /** O texto inicial, quando o campo guarda o próprio texto. */
  defaultValue?: string
  /** Altura e texto, da escala de controles. */
  controlSize?: 'sm' | 'md' | 'lg' | 'xl'
  /** Os itens escolhidos, como tokens dentro do campo. Use no multi select. */
  tokens?: AutocompleteItem[]
  /** Chamado ao clicar no × de um token, ou ao apertar Backspace com o campo vazio (remove o último). */
  onTokenRemove?: (id: string) => void
}

/** O campo de texto. Aceita as props de um `TextInput`, como `id`, `placeholder` e `aria-invalid`. */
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
        setActive((index) => Math.min(panel.count - 1, Math.max(0, index + step)))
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
      aria-controls={listId}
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
        <Token key={token.id} size="sm" onRemove={onTokenRemove ? () => onTokenRemove(token.id) : undefined}>
          {token.text}
        </Token>
      ))}
      {field}
    </div>
  )
}

/** A caixa que aparece sob o campo e guarda o `Autocomplete.Menu`. */
function Overlay({ children }: { children: ReactNode }) {
  const { open, panel } = useAutocomplete()
  return (
    <div className="autocomplete__overlay" hidden={!open || !panel.visible}>
      {children}
    </div>
  )
}

type AddNewItem = {
  /** O texto da linha, como `Add “my-branch”`. */
  text: string
  id?: string
  /** Roda ao escolher a linha. Crie o item e o inclua em `items`. */
  handleAddItem: (item: { id: string; text: string }) => void
}

type MenuProps = {
  items: AutocompleteItem[]
  /** Os ids dos itens escolhidos. Eles ganham um visto. */
  selectedItemIds: string[]
  /** `single`: escolher fecha o menu e põe o texto no campo. `multiple`: o menu fica aberto e cada item liga e desliga. */
  selectionVariant?: 'single' | 'multiple'
  /** Chamado ao escolher. Recebe o item, ou a lista dos itens escolhidos em `multiple`. */
  onSelectedChange?: (selected: AutocompleteItem | AutocompleteItem[]) => void
  /** Troca o filtro. O padrão compara o texto do campo com o texto do item, sem diferenciar maiúsculas. */
  filterFn?: (item: AutocompleteItem, index: number) => boolean
  /** Uma linha no fim da lista para um valor que não existe. Mostre só quando o campo tem texto e nada combina. */
  addNewItem?: AddNewItem
  /** O que mostrar sem sugestões. `false` esconde o menu. */
  emptyStateText?: ReactNode | false
  loading?: boolean
  /** Dá nome à lista. Use um dos dois: o rótulo visível do campo, ou um texto. */
  'aria-labelledby'?: string
  'aria-label'?: string
}

type Entry = { key: string; item?: AutocompleteItem }

/** A lista de sugestões. O filtro, o item ativo e a escolha são dela. */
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

  // O campo precisa saber quantas sugestões há e se o menu aparece, para o teclado e o aria-activedescendant.
  useEffect(() => {
    if (panel.count !== entries.length || panel.visible !== visible) setPanel({ count: entries.length, visible })
  }, [entries.length, visible, panel.count, panel.visible, setPanel])

  // A sugestão ativa acompanha a rolagem da lista.
  useEffect(() => {
    document.getElementById(optionId(active))?.scrollIntoView({ block: 'nearest' })
  }, [active, optionId])

  return (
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
      {loading && (
        <div className="autocomplete__status" role="status">
          <Spinner size="sm" label="Loading suggestions" />
          Loading…
        </div>
      )}
      {empty && emptyStateText !== false && <div className="autocomplete__status">{emptyStateText}</div>}
    </div>
  )
}

Autocomplete.Input = AutocompleteInput
Autocomplete.Overlay = Overlay
Autocomplete.Menu = Menu
