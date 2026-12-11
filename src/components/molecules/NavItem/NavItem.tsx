import type { LucideIcon } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import './NavItem.scss'

type NavItemProps = {
  to: string
  label: string
  /** Opcional: o item funciona só com texto. */
  icon?: LucideIcon
  /** Só fica ativo na rota exata. É o padrão: cada item do menu é uma página, e uma página não contém a outra. */
  end?: boolean
}

export function NavItem({ to, label, icon: Icon, end = true }: NavItemProps) {
  return (
    <NavLink to={to} end={end} className={({ isActive }) => `nav-item${isActive ? ' nav-item--active' : ''}`}>
      {Icon && <Icon className="nav-item__icon" aria-hidden="true" />}
      {label}
    </NavLink>
  )
}
