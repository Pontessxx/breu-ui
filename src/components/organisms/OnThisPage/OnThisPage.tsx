import { useEffect, useMemo, useState } from 'react'
import './OnThisPage.scss'

export type TocItem = { id: string; label: string; level: 2 | 3 }

type OnThisPageProps = {
  /** The titles of the page, in order. */
  items: TocItem[]
}

/**
 * The page index. Shows every main title (h2) and only the subtitles (h3)
 * of the section on screen, so the list does not get long.
 */
export function OnThisPage({ items }: OnThisPageProps) {
  const [active, setActive] = useState<string | null>(null)

  // A seção (h2) de cada item, para saber quais subtítulos abrir.
  const sectionOf = useMemo(() => {
    const map = new Map<string, string | null>()
    let section: string | null = null
    for (const item of items) {
      if (item.level === 2) section = item.id
      map.set(item.id, section)
    }
    return map
  }, [items])

  useEffect(() => {
    const headerHeight = document.querySelector('.header')?.getBoundingClientRect().height ?? 0
    const visible = new Set<string>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id)
          else visible.delete(entry.target.id)
        }
        const first = items.find((item) => visible.has(item.id))
        if (first) setActive(first.id)
      },
      { rootMargin: `-${headerHeight}px 0px -70% 0px` },
    )
    for (const item of items) {
      const element = document.getElementById(item.id)
      if (element) observer.observe(element)
    }
    return () => observer.disconnect()
  }, [items])

  if (items.length === 0) return null

  const openSection = (active && sectionOf.get(active)) || items.find((item) => item.level === 2)?.id
  const shown = items.filter((item) => item.level === 2 || sectionOf.get(item.id) === openSection)

  return (
    <nav className="on-this-page" aria-label="On this page">
      <h2 className="on-this-page__title">On this page</h2>
      <ul className="on-this-page__list">
        {shown.map((item) => (
          <li key={item.id}>
            <a
              className={`on-this-page__link on-this-page__link--level-${item.level}${active === item.id ? ' on-this-page__link--active' : ''}`}
              href={`#${item.id}`}
              title={item.label}
              aria-current={active === item.id ? 'location' : undefined}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
