import { useEffect, useState } from 'react'
import './OnThisPage.scss'

export type TocItem = { id: string; label: string; level: 2 | 3 }

type OnThisPageProps = {
  items: TocItem[]
}

/** Índice da página. Destaca o título que está na parte de cima da tela. */
export function OnThisPage({ items }: OnThisPageProps) {
  const [active, setActive] = useState<string | null>(null)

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

  return (
    <nav className="on-this-page" aria-label="On this page">
      <h2 className="on-this-page__title">On this page</h2>
      <ul className="on-this-page__list">
        {items.map((item) => (
          <li key={item.id}>
            <a
              className={`on-this-page__link on-this-page__link--level-${item.level}${active === item.id ? ' on-this-page__link--active' : ''}`}
              href={`#${item.id}`}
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
