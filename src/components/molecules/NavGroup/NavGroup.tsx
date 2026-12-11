import { ChevronDown, type LucideIcon } from 'lucide-react'
import { useId, useState } from 'react'
import { useLocation } from 'react-router-dom'
import type { NavLeaf } from '../../../routes/navigation.ts'
import { NavItem } from '../NavItem/NavItem.tsx'
import './NavGroup.scss'

type NavGroupProps = {
  label: string
  /** Opcional: o grupo funciona só com texto. */
  icon?: LucideIcon
  items: NavLeaf[]
  /** Mantém o grupo aberto (ex.: durante uma busca). */
  forceOpen?: boolean
}

export function NavGroup({ label, icon: Icon, items, forceOpen = false }: NavGroupProps) {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(() => items.some((item) => item.to === pathname))
  const listId = useId()
  const expanded = open || forceOpen

  return (
    <div className="nav-group">
      <button
        type="button"
        className="nav-group__toggle"
        aria-expanded={expanded}
        aria-controls={listId}
        onClick={() => setOpen(!open)}
      >
        <span className="nav-group__label">
          {Icon && <Icon className="nav-group__icon" aria-hidden="true" />}
          {label}
        </span>
        <ChevronDown className="nav-group__chevron" aria-hidden="true" />
      </button>
      <div id={listId} className="nav-group__list" hidden={!expanded}>
        {items.map((item) => (
          <NavItem key={item.to} to={item.to} label={item.label} icon={item.icon} />
        ))}
      </div>
    </div>
  )
}
