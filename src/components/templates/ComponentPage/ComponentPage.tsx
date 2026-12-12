import { Atom, ExternalLink } from 'lucide-react'
import type { ReactNode } from 'react'
import { REPO_BRANCH, REPO_URL, STORYBOOK_URL } from '../../../config.ts'
import { PageTabs } from '../../molecules/PageTabs/PageTabs.tsx'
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
            <a href={`${STORYBOOK_URL}/?path=/docs/${storybookId}--docs`} target="_blank" rel="noopener noreferrer">
              Storybook
              <ExternalLink className="component-status__external" aria-hidden="true" />
              <span className="component-status__hint">(opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a href={`${REPO_URL}/tree/${REPO_BRANCH}/${source}`} target="_blank" rel="noopener noreferrer">
              Source
              <ExternalLink className="component-status__external" aria-hidden="true" />
              <span className="component-status__hint">(opens in a new tab)</span>
            </a>
          </li>
        </ul>
      </section>
      <PageTabs
        label={`${name} documentation`}
        items={[
          { label: 'Overview', to: base, end: true },
          { label: 'Guidelines', to: `${base}/guidelines` },
          { label: 'Accessibility', to: `${base}/accessibility` },
        ]}
      />
      {children}
    </DocsPage>
  )
}
