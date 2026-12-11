import { Check, type LucideIcon } from 'lucide-react'
import { useState } from 'react'
import './MenuList.scss'

export type MenuEntry = { label: string; icon?: LucideIcon; danger?: boolean }

type MenuListProps = {
  /** Título pequeno, em caixa alta, no topo. */
  title?: string
  items: MenuEntry[]
  /** Com `selectable`, a escolha mostra um visto no item, como num filtro. */
  selectable?: boolean
  defaultSelected?: number
}

/** Lista de ações ou de filtros, como a de um menu aberto. */
export function MenuList({ title, items, selectable = false, defaultSelected = 0 }: MenuListProps) {
  const [selected, setSelected] = useState(defaultSelected)

  return (
    <div className="menu-list" role="menu" aria-label={title}>
      {title && <div className="menu-list__title">{title}</div>}
      {items.map(({ label, icon: Icon, danger }, index) => (
        <button
          key={label}
          type="button"
          role={selectable ? 'menuitemradio' : 'menuitem'}
          aria-checked={selectable ? index === selected : undefined}
          className={`menu-list__item${danger ? ' menu-list__item--danger' : ''}`}
          onClick={() => setSelected(index)}
        >
          {Icon && <Icon className="menu-list__icon" aria-hidden="true" />}
          {label}
          {selectable && <Check className="menu-list__check" aria-hidden="true" />}
        </button>
      ))}
    </div>
  )
}
