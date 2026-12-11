import { ChevronDown, type LucideIcon } from 'lucide-react'
import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { useClickOutside } from '../../../hooks/useClickOutside.ts'
import './ActionMenu.scss'

export type ActionMenuItem = {
  label: string
  icon?: LucideIcon
  /** Ação destrutiva: o item fica em vermelho. */
  danger?: boolean
  onSelect?: () => void
}

type ActionMenuProps = {
  /** Texto do botão que abre o menu. */
  label: string
  items: ActionMenuItem[]
  /** Título pequeno, em caixa alta, no topo da lista. */
  groupLabel?: string
  id?: string
}

/**
 * Um botão que abre uma lista de ações. Segue o padrão "botão de menu":
 * ao abrir, o foco vai para o primeiro item; Esc fecha e devolve o foco ao botão.
 */
export function ActionMenu({ label, items, groupLabel, id: idProp }: ActionMenuProps) {
  const generated = useId()
  const id = idProp ?? generated
  const listId = `${generated}-list`
  const root = useRef<HTMLSpanElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([])
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)

  useClickOutside(root, open, () => setOpen(false))

  // O foco acompanha o item ativo, enquanto o menu está aberto.
  useEffect(() => {
    if (open) itemRefs.current[active]?.focus()
  }, [open, active])

  const close = (returnFocus: boolean) => {
    setOpen(false)
    if (returnFocus) trigger.current?.focus()
  }

  const openAt = (index: number) => {
    setActive(index)
    setOpen(true)
  }

  const onTriggerKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      openAt(0)
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      openAt(items.length - 1)
    }
  }

  const onListKeyDown = (event: KeyboardEvent) => {
    const last = items.length - 1
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault()
        setActive((index) => (index === last ? 0 : index + 1))
        break
      case 'ArrowUp':
        event.preventDefault()
        setActive((index) => (index === 0 ? last : index - 1))
        break
      case 'Home':
        event.preventDefault()
        setActive(0)
        break
      case 'End':
        event.preventDefault()
        setActive(last)
        break
      case 'Escape':
        event.preventDefault()
        close(true)
        break
      case 'Tab':
        setOpen(false)
        break
    }
  }

  return (
    <span ref={root} className={`action-menu${open ? ' action-menu--open' : ''}`}>
      <button
        ref={trigger}
        id={id}
        type="button"
        className="action-menu__trigger"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => (open ? setOpen(false) : openAt(0))}
        onKeyDown={onTriggerKeyDown}
      >
        {label}
        <ChevronDown className="action-menu__chevron" aria-hidden="true" />
      </button>

      <div id={listId} className="action-menu__list" role="menu" aria-labelledby={id} hidden={!open} onKeyDown={onListKeyDown}>
        {groupLabel && (
          <div className="action-menu__group" aria-hidden="true">
            {groupLabel}
          </div>
        )}
        {items.map(({ label: itemLabel, icon: Icon, danger, onSelect }, index) => (
          <button
            key={itemLabel}
            ref={(element) => {
              itemRefs.current[index] = element
            }}
            type="button"
            role="menuitem"
            tabIndex={index === active ? 0 : -1}
            className={`action-menu__item${danger ? ' action-menu__item--danger' : ''}`}
            onMouseMove={() => setActive(index)}
            onClick={() => {
              onSelect?.()
              close(true)
            }}
          >
            {Icon && <Icon className="action-menu__icon" aria-hidden="true" />}
            {itemLabel}
          </button>
        ))}
      </div>
    </span>
  )
}
