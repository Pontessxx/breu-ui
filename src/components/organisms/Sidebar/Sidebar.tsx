import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { filterNavigation, isParent, type NavSection } from '../../../routes/navigation.ts'
import { NavGroup } from '../../molecules/NavGroup/NavGroup.tsx'
import { NavItem } from '../../molecules/NavItem/NavItem.tsx'
import { SearchField } from '../../molecules/SearchField/SearchField.tsx'
import './Sidebar.scss'

type SidebarProps = {
  title: string
  /** Seções do menu. Sem elas, usa a navegação do site. */
  sections?: NavSection[]
}

export function Sidebar({ title, sections: source }: SidebarProps) {
  const [query, setQuery] = useState('')
  const sections = filterNavigation(query, source)
  const searching = query.trim() !== ''

  return (
    <aside className="sidebar">
      <Link className="sidebar__title" to="/">
        {title}
      </Link>
      <SearchField label={`Search ${title}`} placeholder={`Search ${title}`} value={query} onChange={setQuery} />

      <nav className="sidebar__nav" aria-label="Main">
        {sections.map((section) => (
          <section key={section.title} className="sidebar__section">
            <h2 className="sidebar__heading">
              {section.to ? (
                <NavLink className={({ isActive }) => `sidebar__heading-link${isActive ? ' sidebar__heading-link--active' : ''}`} to={section.to} end>
                  {section.title}
                </NavLink>
              ) : (
                section.title
              )}
            </h2>
            {section.items.map((entry) =>
              isParent(entry) ? (
                <NavGroup key={entry.label} label={entry.label} icon={entry.icon} items={entry.children} forceOpen={searching} />
              ) : (
                <NavItem key={entry.to} to={entry.to} label={entry.label} icon={entry.icon} end={!entry.subpages} />
              ),
            )}
          </section>
        ))}
        {sections.length === 0 && <p className="sidebar__empty">No results</p>}
      </nav>
    </aside>
  )
}
