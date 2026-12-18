import { useEffect, useRef, useState, type ElementType, type HTMLAttributes, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'
import './SplitPageLayout.scss'

/** As larguras nomeadas do painel, em rem. A `sm` é a barra lateral de 240px do DS. */
const PANE_WIDTHS = { sm: 15, md: 20, lg: 25 } as const
/** Os limites do arrasto, em rem. */
const MIN_WIDTH = 12
const MAX_WIDTH = 40
/** O espaço que o conteúdo mantém, em rem: o painel não cresce além disso. */
const MIN_CONTENT = 16
const STEP = 1
const BIG_STEP = 5

export type PaneWidth = keyof typeof PANE_WIDTHS | number

const toRem = (width: PaneWidth) => (typeof width === 'number' ? width : PANE_WIDTHS[width])
const rootSize = () => parseFloat(getComputedStyle(document.documentElement).fontSize)
const round = (value: number) => Math.round(value * 100) / 100

type SplitPageLayoutProps = HTMLAttributes<HTMLElement> & {
  as?: ElementType
  /** Um `SplitPageLayout.Pane` e um `SplitPageLayout.Content`. A ordem no código é a ordem na tela. */
  children?: ReactNode
}

/** Duas colunas: um painel ao lado e o conteúdo. Abaixo de 36rem de largura, empilha. */
export function SplitPageLayout({ as: Element = 'div', className = '', children, ...props }: SplitPageLayoutProps) {
  // O quadro de dentro é quem vira coluna: um container não responde à própria consulta.
  return (
    <Element {...props} className={`split-layout ${className}`.trim()}>
      <div className="split-layout__frame">{children}</div>
    </Element>
  )
}

type PaneProps = HTMLAttributes<HTMLElement> & {
  /** `aside` por padrão; use `nav` se o painel for uma lista de links. */
  as?: ElementType
  /** O nome do painel para leitores de tela. Obrigatório. */
  'aria-label': string
  /** `sm`, `md`, `lg` ou um número em rem. Com `resizable`, é a largura de partida. */
  width?: PaneWidth
  /** Mostra uma alça para arrastar (ou usar as setas). */
  resizable?: boolean
  /** O painel acompanha a rolagem da página. */
  sticky?: boolean
  /** Uma medida CSS: quanto do topo o painel `sticky` deixa livre, como a altura do header. */
  offset?: string
  padding?: 'normal' | 'none'
  /** Chamado com a nova largura, em rem, ao soltar a alça ou apertar uma tecla. Guarde-a e devolva em `width` para lembrar. */
  onResizeEnd?: (width: number) => void
}

/** O painel lateral. Fica do lado em que está escrito: antes do `Content` à esquerda, depois dele à direita. */
function Pane({
  as: Element = 'aside',
  width = 'md',
  resizable = false,
  sticky = false,
  offset,
  padding = 'normal',
  onResizeEnd,
  className = '',
  style,
  children,
  ...props
}: PaneProps) {
  const ref = useRef<HTMLElement>(null)
  const start = toRem(width)
  const [size, setSize] = useState({ from: start, now: start })
  const [dragging, setDragging] = useState(false)
  // A largura de quando o painel apareceu: é a que `Enter` e o duplo clique restauram, mesmo que `width` já traga a guardada.
  const [initial] = useState(start)

  // Se quem usa devolve outra largura (a que guardou), ela vale de novo.
  let now = size.now
  if (size.from !== start) {
    setSize({ from: start, now: start })
    now = start
  }

  /** O maior valor de agora: o limite fixo, ou o que deixa `MIN_CONTENT` para o conteúdo. */
  const maxNow = () => {
    const frame = ref.current?.parentElement
    const room = frame ? frame.getBoundingClientRect().width / rootSize() - MIN_CONTENT : MAX_WIDTH
    return Math.max(MIN_WIDTH, Math.min(MAX_WIDTH, room))
  }

  const commit = (next: number) => {
    const value = round(Math.min(maxNow(), Math.max(MIN_WIDTH, next)))
    setSize({ from: start, now: value })
    return value
  }

  /** A borda de dentro, a que se arrasta, está à direita do painel? Depende de qual lado ele ocupa na tela. */
  const innerEdgeOnRight = () => {
    const pane = ref.current
    const other = (pane?.nextElementSibling ?? pane?.previousElementSibling) as HTMLElement | null
    if (!pane || !other) return true
    return pane.getBoundingClientRect().left <= other.getBoundingClientRect().left
  }

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return
    event.preventDefault()
    setDragging(true)
  }

  // Durante o arrasto, a janela toda escuta o ponteiro: ele sai da alça assim que se move.
  const latest = useRef({ now, commit, innerEdgeOnRight, onResizeEnd })
  useEffect(() => {
    latest.current = { now, commit, innerEdgeOnRight, onResizeEnd }
  })
  useEffect(() => {
    if (!dragging) return
    let last: number | undefined
    const move = (event: globalThis.PointerEvent) => {
      const pane = ref.current
      if (!pane) return
      const rect = pane.getBoundingClientRect()
      const px = latest.current.innerEdgeOnRight() ? event.clientX - rect.left : rect.right - event.clientX
      last = latest.current.commit(px / rootSize())
    }
    const end = () => {
      setDragging(false)
      latest.current.onResizeEnd?.(last ?? latest.current.now)
    }
    const previous = document.body.style.userSelect
    document.body.style.userSelect = 'none'
    document.addEventListener('pointermove', move)
    document.addEventListener('pointerup', end)
    document.addEventListener('pointercancel', end)
    return () => {
      document.body.style.userSelect = previous
      document.removeEventListener('pointermove', move)
      document.removeEventListener('pointerup', end)
      document.removeEventListener('pointercancel', end)
    }
  }, [dragging])

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? BIG_STEP : STEP
    const growsToRight = innerEdgeOnRight()
    let next: number | undefined
    if (event.key === 'ArrowRight') next = now + (growsToRight ? step : -step)
    else if (event.key === 'ArrowLeft') next = now + (growsToRight ? -step : step)
    else if (event.key === 'Home') next = MIN_WIDTH
    else if (event.key === 'End') next = MAX_WIDTH
    else if (event.key === 'Enter') next = initial
    if (next === undefined) return
    event.preventDefault()
    onResizeEnd?.(commit(next))
  }

  const classes = [
    'split-layout__pane',
    sticky && 'split-layout__pane--sticky',
    padding === 'none' && 'split-layout__pane--flush',
    resizable && 'split-layout__pane--resizable',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <Element
      {...props}
      ref={ref}
      className={classes}
      style={{ ...style, '--split-pane-width': `${now}rem`, ...(offset ? { '--split-offset': offset } : {}) }}
    >
      <div className="split-layout__pane-inner">{children}</div>
      {resizable && (
        <div
          role="separator"
          tabIndex={0}
          aria-orientation="vertical"
          aria-label="Resize pane"
          aria-valuemin={MIN_WIDTH}
          aria-valuemax={MAX_WIDTH}
          aria-valuenow={Math.round(now)}
          aria-valuetext={`${round(now)} rem`}
          className={`split-layout__handle${dragging ? ' split-layout__handle--dragging' : ''}`}
          onPointerDown={onPointerDown}
          onKeyDown={onKeyDown}
          onDoubleClick={() => onResizeEnd?.(commit(initial))}
        />
      )}
    </Element>
  )
}

type ContentProps = HTMLAttributes<HTMLElement> & {
  as?: ElementType
  padding?: 'normal' | 'none'
}

/** O conteúdo da página. Usa `div`: se a página já tem um `main`, não ponha outro dentro dele. */
function Content({ as: Element = 'div', padding = 'normal', className = '', ...props }: ContentProps) {
  return <Element {...props} className={`split-layout__content${padding === 'none' ? ' split-layout__content--flush' : ''} ${className}`.trim()} />
}

SplitPageLayout.Pane = Pane
SplitPageLayout.Content = Content
