import type { CSSProperties } from 'react'
import { Code } from '../../components/atoms/Code/Code.tsx'
import { Link } from '../../components/atoms/Link/Link.tsx'
import type { HookName } from './hooks.ts'

export const c = (text: string) => <Code size="md">{text}</Code>

/** Um link para outro hook, para a lista "Related". */
export const hookLink = (name: HookName) => (
  <Link inline to={`/hooks/${name}`}>
    {name}
  </Link>
)

/** Os exemplos ficam em coluna, alinhados à esquerda. */
export const stack: CSSProperties = { display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 'var(--space-sm)' }
