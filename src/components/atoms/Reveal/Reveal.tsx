import { useRef, useState, type CSSProperties, type ElementType, type HTMLAttributes } from 'react'
import { useInView } from '../../../hooks/useInView.ts'
import './Reveal.scss'

type RevealProps = HTMLAttributes<HTMLElement> & {
  /** The HTML element to render. Use `li` inside a list. */
  as?: ElementType
  /** The place in the sequence. Each step waits a little longer, so neighbours appear one after the other. */
  index?: number
  /** Plays again every time it scrolls back into view, instead of only the first. */
  replay?: boolean
}

// Passo entre um item e o próximo, em ms, e o teto: o último não pode demorar demais.
const STEP = 80
const MAX_STEPS = 6

/** Fades in and rises when it scrolls into view: once, or every time with `replay`. With reduced motion, or without `IntersectionObserver`, it is always shown. */
export function Reveal({ as: Element = 'div', index = 0, replay = false, className = '', style, ...props }: RevealProps) {
  const ref = useRef<HTMLElement>(null)
  // Entra quando passa da margem de baixo; só volta a esconder quando sai da tela por inteiro,
  // senão o item sumiria à vista de quem rola para cima.
  const entered = useInView(ref, { rootMargin: '0px 0px -10% 0px', once: !replay })
  const onScreen = useInView(ref)
  const [seen, setSeen] = useState(false)
  // Estado derivado na renderização, sem efeito. Com `entered` verdadeiro nunca se esconde: evita ir e voltar.
  if (entered) {
    if (!seen) setSeen(true)
  } else if (replay && !onScreen && seen) {
    setSeen(false)
  }
  // Decidido uma vez, na primeira renderização: o item já nasce escondido, sem piscar.
  const [animated] = useState(
    () => typeof IntersectionObserver !== 'undefined' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const hidden = animated && !seen

  return (
    <Element
      {...props}
      ref={ref}
      className={`reveal${hidden ? ' reveal--hidden' : ''} ${className}`.trim()}
      style={{ ...style, '--reveal-delay': `${Math.min(index, MAX_STEPS) * STEP}ms` } as CSSProperties}
    />
  )
}
