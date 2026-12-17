import { useEffect, useState, type HTMLAttributes } from 'react'
import './SkeletonBox.scss'

const DELAYS = { short: 300, long: 1000 }

type SkeletonBoxProps = Omit<HTMLAttributes<HTMLSpanElement>, 'children'> & {
  /** Qualquer largura CSS, como `12rem` ou `60%`. */
  width?: string
  /** Qualquer altura CSS. */
  height?: string
  /** Espera antes de aparecer, para não piscar numa carga rápida: `short` 300ms, `long` 1000ms, ou milissegundos. */
  delay?: 'short' | 'long' | number
}

/**
 * O lugar de um conteúdo que não é texto nem avatar, como uma imagem. Sem texto próprio: a região em volta leva
 * `aria-busy` e um único aviso, não um por peça.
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
