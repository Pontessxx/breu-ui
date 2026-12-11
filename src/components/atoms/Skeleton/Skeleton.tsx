import type { CSSProperties } from 'react'
import './Skeleton.scss'

type SkeletonProps = {
  /** `text`: uma linha de texto. `box`: bloco livre. `avatar`: círculo. */
  shape?: 'text' | 'box' | 'avatar'
  /** Largura. Qualquer valor CSS em rem ou %, como `12rem` ou `60%`. */
  width?: string
  /** Altura de um `box`. */
  height?: string
}

/**
 * Forma vaga do conteúdo que vai chegar. Sem texto próprio: a região em volta
 * leva `aria-busy` e um único aviso, não um por peça.
 */
export function Skeleton({ shape = 'text', width, height }: SkeletonProps) {
  const style: CSSProperties = { width, height }
  return <span className={`skeleton skeleton--${shape}`} style={style} aria-hidden="true" />
}
