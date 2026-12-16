import type { ReactNode } from 'react'
import { Link } from '../../components/atoms/Link/Link.tsx'
import { DocsSection } from '../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsPage } from '../../components/templates/DocsPage/DocsPage.tsx'
import { scenarios } from './scenarios.tsx'
import './ScenarioPatterns.scss'

type ScenarioPageProps = {
  title: string
  description: string
  /** Parágrafos antes das seções. */
  intro: ReactNode
  /** Onde o cenário aparece num produto feito com Breu. */
  where: string[]
  /** Outros cenários que costumam vir junto. */
  related?: (typeof scenarios)[number]['slug'][]
  /** Itens de "Implementation guidelines". */
  guidelines: ReactNode[]
  /** As subseções de "User experience principles". */
  children: ReactNode
}

/** Estrutura comum das páginas de cenário. */
export function ScenarioPage({ title, description, intro, where, related, guidelines, children }: ScenarioPageProps) {
  return (
    <DocsPage title={title} description={description}>
      {intro}

      <DocsSection id="where-this-happens" title="Where this happens">
        <ul>
          {where.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </DocsSection>

      {related && (
        <DocsSection id="related" title="Related scenario patterns">
          <ul>
            {related.map((slug) => {
              const scenario = scenarios.find((s) => s.slug === slug)!
              return (
                <li key={slug}>
                  <Link inline to={`/scenario-patterns/${slug}`}>{scenario.title}</Link>: {scenario.summary}
                </li>
              )
            })}
          </ul>
        </DocsSection>
      )}

      <DocsSection id="implementation-guidelines" title="Implementation guidelines">
        <ul>
          {guidelines.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </DocsSection>

      <DocsSection id="user-experience-principles" title="User experience principles">
        {children}
      </DocsSection>
    </DocsPage>
  )
}

/** Uma amostra pequena, em linha, dentro de um Do ou Don't. */
export function Sample({ children, column = false }: { children: ReactNode; column?: boolean }) {
  return <div className={`scenario-sample${column ? ' scenario-sample--column' : ''}`}>{children}</div>
}
