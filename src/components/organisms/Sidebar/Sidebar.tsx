import { useState } from 'react'
import { Link } from 'react-router-dom'
import { filterNavigation, isParent } from '../../../routes/navigation.ts'
import { NavGroup } from '../../molecules/NavGroup/NavGroup.tsx'
import { NavItem } from '../../molecules/NavItem/NavItem.tsx'
import { SearchField } from '../../molecules/SearchField/SearchField.tsx'
import './Sidebar.scss'

type SidebarProps = {
  title: string
}

export function Sidebar({ title }: SidebarProps) {
  const [query, setQuery] = useState('')
  const sections = filterNavigation(query)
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
            <h2 className="sidebar__heading">{section.title}</h2>
            {section.items.map((entry) =>
              isParent(entry) ? (
                <NavGroup key={entry.label} label={entry.label} items={entry.children} forceOpen={searching} />
              ) : (
                <NavItem key={entry.to} to={entry.to} label={entry.label} end={entry.to === '/'} />
              ),
            )}
          </section>
        ))}
        {sections.length === 0 && <p className="sidebar__empty">No results</p>}
      </nav>
    </aside>
  )
}
