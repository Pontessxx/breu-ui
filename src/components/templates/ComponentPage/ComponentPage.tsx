import { Atom } from 'lucide-react'
import type { ReactNode } from 'react'
import { REPO_BRANCH, REPO_URL, STORYBOOK_URL } from '../../../config.ts'
import { Link } from '../../atoms/Link/Link.tsx'
import { UnderlineTabs } from '../../molecules/UnderlineTabs/UnderlineTabs.tsx'
import { DocsPage } from '../DocsPage/DocsPage.tsx'
import './ComponentPage.scss'

type ComponentPageProps = {
  /** Name of the component, as in the code: Button. */
  name: string
  /** The page's folder: `button` leads to /components/button. */
  slug: string
  description: string
  /** Ready: pode usar. Experimental: ainda pode mudar. Deprecated: vai sair, evite. */
  status: 'Ready' | 'Experimental' | 'Deprecated'
  /** Where the code is, from the project root. */
  source: string
  /** Id of the component in Storybook: the story title in lowercase, with "-" in place of "/". Atoms/Button becomes `atoms-button`. */
  storybookId: string
  children: ReactNode
}

/** The frame of a component's pages: status, links and the three tabs Overview, Guidelines and Accessibility. */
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
      <UnderlineTabs aria-label={`${name} documentation`}>
        <UnderlineTabs.Item to={base}>Overview</UnderlineTabs.Item>
        <UnderlineTabs.Item to={`${base}/guidelines`}>Guidelines</UnderlineTabs.Item>
        <UnderlineTabs.Item to={`${base}/accessibility`}>Accessibility</UnderlineTabs.Item>
      </UnderlineTabs>
      {children}
    </DocsPage>
  )
}
