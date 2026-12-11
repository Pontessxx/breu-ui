import { CopyButton } from '../CopyButton/CopyButton.tsx'
import './CodeBlock.scss'

type CodeBlockProps = {
  /** Texto do código, em várias linhas. */
  children: string
  /** Nome do arquivo ou da linguagem, mostrado no topo. */
  title?: string
}

/** Bloco de código com botão de copiar. */
export function CodeBlock({ children, title }: CodeBlockProps) {
  const code = children.replace(/^\n|\n$/g, '')

  return (
    <div className="code-block">
      <div className="code-block__bar">
        <span className="code-block__title">{title}</span>
        <CopyButton value={code} />
      </div>
      <pre className="code-block__pre" tabIndex={0}>
        <code>{code}</code>
      </pre>
    </div>
  )
}
