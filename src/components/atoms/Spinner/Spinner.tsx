import { useEffect, useState, type SVGProps } from 'react'
import './Spinner.scss'

const DELAYS = { short: 300, long: 1000 }

type SpinnerProps = Omit<SVGProps<SVGSVGElement>, 'ref'> & {
  /** `small` 1rem, `medium` 2rem (padrão), `large` 4rem. */
  size?: 'sm' | 'md' | 'lg'
  /**
   * Texto para leitores de tela. Seja específico: "Loading status checks". `null` quando um texto na página já diz
   * que está carregando.
   */
  srText?: string | null
  /** Espera antes de aparecer: `true` ou `long` 1000ms, `short` 300ms, ou milissegundos. */
  delay?: boolean | 'short' | 'long' | number
}

function toMilliseconds(delay: NonNullable<SpinnerProps['delay']>) {
  if (typeof delay === 'number') return delay
  if (typeof delay === 'string') return DELAYS[delay]
  return delay ? DELAYS.long : 0
}

/** Indicador de espera sem fim conhecido. Usa a cor do texto em volta (`currentColor`). */
export function Spinner({ size = 'md', srText = 'Loading', delay = false, className = '', ...props }: SpinnerProps) {
  const wait = toMilliseconds(delay)
  const [ready, setReady] = useState(wait === 0)

  useEffect(() => {
    if (wait === 0) return
    const timer = window.setTimeout(() => setReady(true), wait)
    return () => window.clearTimeout(timer)
  }, [wait])

  if (!ready) return null
  return (
    <span className={`spinner spinner--${size}`}>
      <svg {...props} className={`spinner__ring ${className}`.trim()} viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
        {/* Três quartos de volta. */}
        <circle cx="8" cy="8" r="7" stroke="currentColor" pathLength="100" strokeDasharray="75 25" />
      </svg>
      {srText !== null && <span className="spinner__text">{srText}</span>}
    </span>
  )
}
