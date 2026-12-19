import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { filterNavigation, isParent, type NavSection } from '../../../routes/navigation.ts'
import type { LucideIcon } from 'lucide-react'
import { NavList } from '../../molecules/NavList/NavList.tsx'
import { SearchField } from '../../molecules/SearchField/SearchField.tsx'
import './Sidebar.scss'

type SidebarProps = {
  /** The title at the top of the menu. */
  title: string
  /** Menu sections. Without them, it uses the site's navigation. */
  sections?: NavSection[]
}

/** The icon of a menu item, when it has one. */
function Visual({ icon: Icon }: { icon?: LucideIcon }) {
  return Icon ? (
    <NavList.LeadingVisual>
      <Icon />
    </NavList.LeadingVisual>
  ) : null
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

      <div className="sidebar__nav">
        <NavList aria-label="Main">
          {sections.map((section) => (
            <NavList.Group key={section.title} className="sidebar__section">
              <NavList.GroupHeading as="h2" className="sidebar__heading">
                {section.to ? (
                  <NavLink className={({ isActive }) => `sidebar__heading-link${isActive ? ' sidebar__heading-link--active' : ''}`} to={section.to} end>
                    {section.title}
                  </NavLink>
                ) : (
                  section.title
                )}
              </NavList.GroupHeading>
              {section.items.map((entry) =>
                isParent(entry) ? (
                  <NavList.Item key={entry.label} open={searching || undefined}>
                    <Visual icon={entry.icon} />
                    {entry.label}
                    <NavList.SubNav>
                      {entry.children.map((leaf) => (
                        <NavList.Item key={leaf.to} to={leaf.to}>
                          <Visual icon={leaf.icon} />
                          {leaf.label}
                        </NavList.Item>
                      ))}
                    </NavList.SubNav>
                  </NavList.Item>
                ) : (
                  <NavList.Item key={entry.to} to={entry.to} end={!entry.subpages}>
                    <Visual icon={entry.icon} />
                    {entry.label}
                  </NavList.Item>
                ),
              )}
            </NavList.Group>
          ))}
        </NavList>
        {sections.length === 0 && <p className="sidebar__empty">No results</p>}
      </div>
    </aside>
  )
}
