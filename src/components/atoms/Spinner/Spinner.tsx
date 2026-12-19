import { useEffect, useState, type SVGProps } from 'react'
import './Spinner.scss'

const DELAYS = { short: 300, long: 1000 }

type SpinnerProps = Omit<SVGProps<SVGSVGElement>, 'ref'> & {
  /** `small` 1rem, `medium` 2rem (default), `large` 4rem. */
  size?: 'sm' | 'md' | 'lg'
  /**
   * Text for screen readers. Be specific: "Loading status checks". `null` when a text on the page already says
   * that it is loading.
   */
  srText?: string | null
  /** Waits before appearing: `true` or `long` 1000ms, `short` 300ms, or milliseconds. */
  delay?: boolean | 'short' | 'long' | number
}

function toMilliseconds(delay: NonNullable<SpinnerProps['delay']>) {
  if (typeof delay === 'number') return delay
  if (typeof delay === 'string') return DELAYS[delay]
  return delay ? DELAYS.long : 0
}

/** A waiting indicator with no known end. Uses the color of the surrounding text (`currentColor`). */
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
