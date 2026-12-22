import { CopyButton } from '../CopyButton/CopyButton.tsx'
import './CodeBlock.scss'

type CodeBlockProps = {
  /** The code, across several lines. */
  children: string
  /** Name of the file or the language, shown at the top. */
  title?: string
}

/** A code block with a copy button. */
export function CodeBlock({ children, title }: CodeBlockProps) {
  const code = children.replace(/^\n|\n$/g, '')

  return (
    <div className="code-block">
      <div className="code-block__bar">
        <span className="code-block__title">{title}</span>
        <CopyButton value={code} label={title ? `${title} code` : 'code'} />
      </div>
      <pre className="code-block__pre" tabIndex={0}>
        <code>{code}</code>
      </pre>
    </div>
  )
}
