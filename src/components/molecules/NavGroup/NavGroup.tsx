import { ChevronDown } from 'lucide-react'
import { useId, useState } from 'react'
import { useLocation } from 'react-router-dom'
import type { NavLeaf } from '../../../routes/navigation.ts'
import { NavItem } from '../NavItem/NavItem.tsx'
import './NavGroup.scss'

type NavGroupProps = {
  label: string
  items: NavLeaf[]
  /** Mantém o grupo aberto (ex.: durante uma busca). */
  forceOpen?: boolean
}

export function NavGroup({ label, items, forceOpen = false }: NavGroupProps) {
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
        {label}
        <ChevronDown className="nav-group__chevron" aria-hidden="true" />
      </button>
      <div id={listId} className="nav-group__list" hidden={!expanded}>
        {items.map((item) => (
          <NavItem key={item.to} to={item.to} label={item.label} />
        ))}
      </div>
    </div>
  )
}
