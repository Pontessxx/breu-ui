import { Check, Copy } from 'lucide-react'
import { useEffect, useState } from 'react'
import './CopyButton.scss'

type CopyButtonProps = {
  /** Texto que vai para a área de transferência. */
  value: string
}

export function CopyButton({ value }: CopyButtonProps) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 1500)
    return () => clearTimeout(timer)
  }, [copied])

  const Icon = copied ? Check : Copy

  return (
    <button
      type="button"
      className="copy-button"
      aria-label={copied ? 'Copied' : `Copy ${value}`}
      onClick={() => navigator.clipboard.writeText(value).then(() => setCopied(true))}
    >
      <Icon className="copy-button__icon" aria-hidden="true" />
    </button>
  )
}
