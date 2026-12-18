import { Check, Copy, TriangleAlert } from 'lucide-react'
import { useCopyToClipboard } from '../../../hooks/useCopyToClipboard.ts'
import './CopyButton.scss'

type CopyButtonProps = {
  /** Texto que vai para a área de transferência. */
  value: string
}

export function CopyButton({ value }: CopyButtonProps) {
  const { copy, copied, error } = useCopyToClipboard()

  const Icon = error ? TriangleAlert : copied ? Check : Copy

  return (
    <button
      type="button"
      className="copy-button"
      aria-label={error ? 'Could not copy' : copied ? 'Copied' : `Copy ${value}`}
      onClick={() => void copy(value)}
    >
      <Icon className="copy-button__icon" aria-hidden="true" />
    </button>
  )
}
