import { Atom } from 'lucide-react'
import type { ReactNode } from 'react'
import { REPO_BRANCH, REPO_URL, STORYBOOK_URL } from '../../../config.ts'
import { Link } from '../../atoms/Link/Link.tsx'
import { UnderlineNav } from '../../molecules/UnderlineNav/UnderlineNav.tsx'
import { DocsPage } from '../DocsPage/DocsPage.tsx'
import './ComponentPage.scss'

type ComponentPageProps = {
  /** Nome do componente, como no código: Button. */
  name: string
  /** Pasta da página: `button` leva a /components/button. */
  slug: string
  description: string
  /** Ready: pode usar. Experimental: ainda pode mudar. Deprecated: vai sair, evite. */
  status: 'Ready' | 'Experimental' | 'Deprecated'
  /** Onde está o código, a partir da raiz do projeto. */
  source: string
  /** Id do componente no Storybook: o título da story em minúsculas, com "-" no lugar de "/". Atoms/Button vira `atoms-button`. */
  storybookId: string
  children: ReactNode
}

/** Moldura das páginas de um componente: situação, links e as três abas Overview, Guidelines e Accessibility. */
export function ComponentPage({ name, slug, description, status, source, storybookId, children }: ComponentPageProps) {
  const base = `/components/${slug}`

  return (
    <DocsPage title={name} description={description}>
      <section className="component-status" aria-label={`${name} status`}>
        <div className="component-status__head">
          <h2 className="component-status__title">React</h2>
          <Atom className="component-status__icon" aria-hidden="true" />
        </div>
        <span className={`component-status__chip component-status__chip--${status.toLowerCase()}`}>{status}</span>
        <ul className="component-status__links">
          <li>
            <Link href={`${STORYBOOK_URL}/?path=/docs/${storybookId}--docs`} external>
              Storybook
            </Link>
          </li>
          <li>
            <Link href={`${REPO_URL}/tree/${REPO_BRANCH}/${source}`} external>
              Source
            </Link>
          </li>
        </ul>
      </section>
      <UnderlineNav aria-label={`${name} documentation`}>
        <UnderlineNav.Item to={base}>Overview</UnderlineNav.Item>
        <UnderlineNav.Item to={`${base}/guidelines`}>Guidelines</UnderlineNav.Item>
        <UnderlineNav.Item to={`${base}/accessibility`}>Accessibility</UnderlineNav.Item>
      </UnderlineNav>
      {children}
    </DocsPage>
  )
}
