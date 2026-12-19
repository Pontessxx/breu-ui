import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { findTrail, navigation } from '../../../routes/navigation.ts'
import { Breadcrumbs } from '../../molecules/Breadcrumbs/Breadcrumbs.tsx'
import { OnThisPage, type TocItem } from '../../organisms/OnThisPage/OnThisPage.tsx'
import './DocsPage.scss'

type DocsPageProps = {
  /** The title of the page, its `h1`. */
  title: string
  /** One sentence under the title. */
  description?: string
  /** Use `DocsSection` and `DocsSubsection`: the index is built from them. */
  children: ReactNode
}

export function DocsPage({ title, description, children }: DocsPageProps) {
  const { pathname } = useLocation()
  const contentRef = useRef<HTMLDivElement>(null)
  const [items, setItems] = useState<TocItem[]>([])
  const trail = findTrail(pathname) ?? [title]

  useEffect(() => {
    const headings = contentRef.current?.querySelectorAll<HTMLHeadingElement>('h2[id]:not(.banner__title), h3[id]:not(.banner__title)') ?? []
    setItems([...headings].map((h) => ({ id: h.id, label: h.textContent ?? '', level: h.tagName === 'H2' ? 2 : 3 })))
  }, [children])

  return (
    <div className="docs-page">
      <article className="docs-page__article">
        <Breadcrumbs>
          <Breadcrumbs.Item to="/">Home</Breadcrumbs.Item>
          {/* Uma seção com página própria, como Components, é link. Um grupo sem página fica só texto. */}
          {trail.map((label, index) => (
            <Breadcrumbs.Item
              key={label}
              to={index === trail.length - 1 ? undefined : navigation.find((section) => section.title === label)?.to}
              selected={index === trail.length - 1}
            >
              {label}
            </Breadcrumbs.Item>
          ))}
        </Breadcrumbs>
        <h1 className="docs-page__title">{title}</h1>
        {description && <p className="docs-page__description">{description}</p>}
        <div ref={contentRef} className="docs-page__content">
          {children}
        </div>
      </article>
      <aside className="docs-page__toc">
        <OnThisPage items={items} />
      </aside>
    </div>
  )
}
