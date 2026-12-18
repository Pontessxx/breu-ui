import type { CSSProperties, ReactNode } from 'react'
import { REPO_BRANCH, REPO_URL } from '../../config.ts'
import { CodeBlock } from '../../components/atoms/CodeBlock/CodeBlock.tsx'
import { Link } from '../../components/atoms/Link/Link.tsx'
import { DocsSection } from '../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsPage } from '../../components/templates/DocsPage/DocsPage.tsx'
import { hooks, type HookName } from './hooks.ts'

type HookPageProps = {
  name: HookName
  /** Onde está o código, a partir da raiz do projeto. */
  source: string
  /** O caminho do import, como o leitor o escreve. */
  importFrom: string
  /** Os "Examples" e a "API". */
  children: ReactNode
  /** Itens de "Related": outros hooks, componentes ou padrões que andam junto. */
  related?: ReactNode[]
}

/** Estrutura comum das páginas de hook: o import, os exemplos e a API (vindos de quem usa), e os relacionados. */
export function HookPage({ name, source, importFrom, children, related }: HookPageProps) {
  const summary = hooks.find((hook) => hook.name === name)!.summary
  return (
    <DocsPage title={name} description={summary}>
      <CodeBlock title="Import">{`import { ${name} } from '${importFrom}'`}</CodeBlock>
      <p>
        <Link href={`${REPO_URL}/tree/${REPO_BRANCH}/${source}`} external>
          Source
        </Link>
      </p>
      {children}
      {related && related.length > 0 && (
        <DocsSection id="related" title="Related">
          <ul>
            {related.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </DocsSection>
      )}
    </DocsPage>
  )
}

/** A caixa dos exemplos: uma superfície com borda, como um painel pequeno. */
const panel: CSSProperties = {
  padding: 'var(--space-md)',
  border: 'var(--line-width) solid var(--color-border)',
  borderRadius: 'var(--radius-md)',
  background: 'var(--color-bg-raised)',
}
export function Panel({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return <div style={{ ...panel, ...style }}>{children}</div>
}
