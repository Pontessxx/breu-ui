import { Check, ChevronsUpDown, Copy, TriangleAlert } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { useCopyToClipboard } from '../../../hooks/useCopyToClipboard.ts'
import { Button } from '../../atoms/Button/Button.tsx'
import { DocsExample } from '../DocsExample/DocsExample.tsx'
import { highlightLine } from './highlight.tsx'
import './CodeExample.scss'

type CodeExampleProps = {
  /** The snippet that produces the example, as the reader will write it. */
  code: string
  /** `import` lines of the full file, one per item. */
  imports: string[]
  /** Name of the function in the full file, such as `DefaultButton`. */
  name: string
  /** Lines before the JSX, such as a `useState`. They go into the function of the full file and into the snippet. */
  setup?: string
  /** The live example, above the code. */
  children: ReactNode
  /** `column` stacks the examples, `row` puts them side by side. */
  layout?: 'column' | 'row'
}

/** Builds the full file: the imports and a function that returns the snippet. Several root elements get a fragment. */
function fullFile(snippet: string[], imports: string[], name: string, setup: string[]) {
  const roots = snippet.filter((line) => /^<[A-Za-z]/.test(line)).length
  const wrap = roots > 1
  const pad = wrap ? '      ' : '    '
  const body = snippet.map((line) => (line ? pad + line : line))
  return [
    ...imports,
    '',
    `export default function ${name}() {`,
    ...setup.map((line) => (line ? `  ${line}` : line)),
    ...(setup.length ? [''] : []),
    '  return (',
    ...(wrap ? ['    <>', ...body, '    </>'] : body),
    '  )',
    '}',
  ]
}

/** A live example with its code below: copy and "Show full code", which shows the file with its imports. */
export function CodeExample({ code, imports, name, setup, children, layout = 'row' }: CodeExampleProps) {
  const snippet = code.replace(/^\n|\n$/g, '').split('\n')
  const setupLines = setup ? setup.replace(/^\n|\n$/g, '').split('\n') : []
  const [expanded, setExpanded] = useState(false)
  const { copy, copied, error } = useCopyToClipboard()

  // `imports` e `name` são obrigatórios no tipo; o `?? []` só evita quebrar a página se faltarem num uso antigo.
  const shown = expanded
    ? fullFile(snippet, imports ?? [], name ?? 'Example', setupLines)
    : [...setupLines, ...(setupLines.length ? [''] : []), ...snippet]

  return (
    <div className="code-example">
      <DocsExample layout={layout}>{children}</DocsExample>
      <div className="code-example__panel">
        <div className="code-example__toolbar">
          <Button
            size="sm"
            leadingVisual={error ? TriangleAlert : copied ? Check : Copy}
            onClick={() => void copy(shown.join('\n'))}
          >
            {error ? 'Could not copy' : copied ? 'Copied' : 'Copy'}
          </Button>
          {/* O aviso fica sempre na página; só o texto muda. */}
          <span className="code-example__live" role="status">
            {error ? 'Could not copy the code' : copied ? 'Code copied' : ''}
          </span>
        </div>
        <pre className="code-example__pre" tabIndex={0}>
          <code>
            {shown.map((line, index) => (
              <span key={index} className="code-example__line">
                {highlightLine(line)}
                {'\n'}
              </span>
            ))}
          </code>
        </pre>
        <div className="code-example__more">
          <Button variant="ghost" size="sm" leadingVisual={ChevronsUpDown} aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
            {expanded ? 'Hide full code' : 'Show full code'}
          </Button>
        </div>
      </div>
    </div>
  )
}
