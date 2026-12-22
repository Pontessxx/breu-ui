import { Check, Copy, TriangleAlert } from 'lucide-react'
import { useCopyToClipboard } from '../../../hooks/useCopyToClipboard.ts'
import './CopyButton.scss'

type CopyButtonProps = {
  /** The text that goes to the clipboard. */
  value: string
  /** What is being copied, for the name of the button: "Copy {label}". Pass it when the value is long, like a block of code. Defaults to the value. */
  label?: string
}

export function CopyButton({ value, label = value }: CopyButtonProps) {
  const { copy, copied, error } = useCopyToClipboard()

  const Icon = error ? TriangleAlert : copied ? Check : Copy

  return (
    <>
      <button type="button" className="copy-button" aria-label={`Copy ${label}`} onClick={() => void copy(value)}>
        <Icon className="copy-button__icon" aria-hidden="true" />
      </button>
      {/* O nome do botão não muda: o resultado é dito por aqui, numa região que o leitor de tela lê sozinha. */}
      <span className="copy-button__status" role="status">
        {error ? 'Could not copy' : copied ? 'Copied' : ''}
      </span>
    </>
  )
}
