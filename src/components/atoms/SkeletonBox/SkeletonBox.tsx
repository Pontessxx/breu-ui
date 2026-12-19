import { useEffect, useState, type HTMLAttributes } from 'react'
import './SkeletonBox.scss'

const DELAYS = { short: 300, long: 1000 }

type SkeletonBoxProps = Omit<HTMLAttributes<HTMLSpanElement>, 'children'> & {
  /** Any CSS width, such as `12rem` or `60%`. */
  width?: string
  /** Any CSS height. */
  height?: string
  /** Waits before appearing, so it does not flash on a quick load: `short` 300ms, `long` 1000ms, or milliseconds. */
  delay?: 'short' | 'long' | number
}

/**
 * The placeholder of content that is neither text nor an avatar, such as an image. It has no text of its own: the region around it carries
 * `aria-busy` and a single announcement, not one per piece.
 */
export function SkeletonBox({ width, height = '1rem', delay, className = '', style, ...props }: SkeletonBoxProps) {
  const wait = typeof delay === 'string' ? DELAYS[delay] : (delay ?? 0)
  const [ready, setReady] = useState(wait === 0)

  useEffect(() => {
    if (wait === 0) return
    const timer = window.setTimeout(() => setReady(true), wait)
    return () => window.clearTimeout(timer)
  }, [wait])

  if (!ready) return null
  return <span {...props} className={`skeleton-box ${className}`.trim()} style={{ ...style, width, height }} aria-hidden="true" />
}
