import { Check, ChevronsUpDown, Copy } from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'
import { Button } from '../../atoms/Button/Button.tsx'
import { DocsExample } from '../DocsExample/DocsExample.tsx'
import { highlightLine } from './highlight.tsx'
import './CodeExample.scss'

type CodeExampleProps = {
  /** O trecho que produz o exemplo, como o leitor vai escrevê-lo. */
  code: string
  /** Linhas de `import` do arquivo completo, uma por item. */
  imports: string[]
  /** Nome da função do arquivo completo, como `DefaultButton`. */
  name: string
  /** O exemplo vivo, em cima do código. */
  children: ReactNode
  layout?: 'column' | 'row'
}

/** Monta o arquivo completo: os imports e uma função que devolve o trecho. Vários elementos na raiz ganham um fragmento. */
function fullFile(snippet: string[], imports: string[], name: string) {
  const roots = snippet.filter((line) => /^<[A-Za-z]/.test(line)).length
  const wrap = roots > 1
  const pad = wrap ? '      ' : '    '
  const body = snippet.map((line) => (line ? pad + line : line))
  return [
    ...imports,
    '',
    `export default function ${name}() {`,
    '  return (',
    ...(wrap ? ['    <>', ...body, '    </>'] : body),
    '  )',
    '}',
  ]
}

/** Um exemplo vivo com o código embaixo: copiar e "Show full code", que mostra o arquivo com os imports. */
export function CodeExample({ code, imports, name, children, layout = 'row' }: CodeExampleProps) {
  const snippet = code.replace(/^\n|\n$/g, '').split('\n')
  const [expanded, setExpanded] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 1500)
    return () => clearTimeout(timer)
  }, [copied])

  // `imports` e `name` são obrigatórios no tipo; o `?? []` só evita quebrar a página se faltarem num uso antigo.
  const shown = expanded ? fullFile(snippet, imports ?? [], name ?? 'Example') : snippet

  return (
    <div className="code-example">
      <DocsExample layout={layout}>{children}</DocsExample>
      <div className="code-example__panel">
        <div className="code-example__toolbar">
          <Button
            size="sm"
            icon={copied ? Check : Copy}
            onClick={() => navigator.clipboard.writeText(shown.join('\n')).then(() => setCopied(true))}
          >
            {copied ? 'Copied' : 'Copy'}
          </Button>
          {/* O aviso fica sempre na página; só o texto muda. */}
          <span className="code-example__live" role="status">
            {copied ? 'Code copied' : ''}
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
          <Button variant="ghost" size="sm" icon={ChevronsUpDown} aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
            {expanded ? 'Hide full code' : 'Show full code'}
          </Button>
        </div>
      </div>
    </div>
  )
}
