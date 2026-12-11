import type { LucideIcon } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import './NavItem.scss'

type NavItemProps = {
  to: string
  label: string
  /** Opcional: o item funciona só com texto. */
  icon?: LucideIcon
  /** Só fica ativo na rota exata (use no item da raiz). */
  end?: boolean
}

export function NavItem({ to, label, icon: Icon, end }: NavItemProps) {
  return (
    <NavLink to={to} end={end} className={({ isActive }) => `nav-item${isActive ? ' nav-item--active' : ''}`}>
      {Icon && <Icon className="nav-item__icon" aria-hidden="true" />}
      {label}
    </NavLink>
  )
}
