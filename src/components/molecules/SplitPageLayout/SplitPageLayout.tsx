import { useEffect, useRef, useState, type ElementType, type HTMLAttributes, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'
import './SplitPageLayout.scss'

/** The named widths of the pane, in rem. `sm` is the DS 240px sidebar. */
const PANE_WIDTHS = { sm: 15, md: 20, lg: 25 } as const
/** The limits of the drag, in rem. */
const MIN_WIDTH = 12
const MAX_WIDTH = 40
/** The space the content keeps, in rem: the pane does not grow past it. */
const MIN_CONTENT = 16
const STEP = 1
const BIG_STEP = 5

export type PaneWidth = keyof typeof PANE_WIDTHS | number

const toRem = (width: PaneWidth) => (typeof width === 'number' ? width : PANE_WIDTHS[width])
const rootSize = () => parseFloat(getComputedStyle(document.documentElement).fontSize)
const round = (value: number) => Math.round(value * 100) / 100

type SplitPageLayoutProps = HTMLAttributes<HTMLElement> & {
  /** The HTML element to render. */
  as?: ElementType
  /** A `SplitPageLayout.Pane` and a `SplitPageLayout.Content`. The order in the code is the order on screen. */
  children?: ReactNode
}

/** Two columns: a pane on the side and the content. Below 36rem of width, they stack. */
export function SplitPageLayout({ as: Element = 'div', className = '', children, ...props }: SplitPageLayoutProps) {
  // O quadro de dentro é quem vira coluna: um container não responde à própria consulta.
  return (
    <Element {...props} className={`split-layout ${className}`.trim()}>
      <div className="split-layout__frame">{children}</div>
    </Element>
  )
}

type PaneProps = HTMLAttributes<HTMLElement> & {
  /** `aside` by default; use `nav` if the pane is a list of links. */
  as?: ElementType
  /** The name of the pane for screen readers. Required. */
  'aria-label': string
  /** `sm`, `md`, `lg` or a number in rem. With `resizable`, it is the starting width. */
  width?: PaneWidth
  /** Shows a handle to drag (or to move with the arrow keys). */
  resizable?: boolean
  /** The pane follows the page scroll. */
  sticky?: boolean
  /** A CSS length: how much the `sticky` pane leaves free at the top, such as the height of the header. */
  offset?: string
  padding?: 'normal' | 'none'
  /** Called with the new width, in rem, when the handle is released or a key is pressed. Store it and pass it back in `width` to remember it. */
  onResizeEnd?: (width: number) => void
}

/** The side pane. It sits on the side where it is written: before `Content` on the left, after it on the right. */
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

  /** The largest value right now: the fixed limit, or the one that leaves `MIN_CONTENT` for the content. */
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

  /** Is the inner edge, the one you drag, on the right of the pane? It depends on which side of the screen it is on. */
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
    let done = false
    const end = () => {
      if (done) return
      done = true
      setDragging(false)
      latest.current.onResizeEnd?.(last ?? latest.current.now)
    }
    const move = (event: globalThis.PointerEvent) => {
      // Sem botão apertado, ele foi solto fora da janela e o pointerup não chegou: o arrasto acabou.
      if (event.buttons === 0) {
        end()
        return
      }
      const pane = ref.current
      if (!pane) return
      const rect = pane.getBoundingClientRect()
      const px = latest.current.innerEdgeOnRight() ? event.clientX - rect.left : rect.right - event.clientX
      last = latest.current.commit(px / rootSize())
    }
    const previous = document.body.style.userSelect
    document.body.style.userSelect = 'none'
    document.addEventListener('pointermove', move)
    document.addEventListener('pointerup', end)
    document.addEventListener('pointercancel', end)
    // Trocar de janela no meio do arrasto também o termina: a volta não traz o botão apertado.
    window.addEventListener('blur', end)
    return () => {
      document.body.style.userSelect = previous
      document.removeEventListener('pointermove', move)
      document.removeEventListener('pointerup', end)
      document.removeEventListener('pointercancel', end)
      window.removeEventListener('blur', end)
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

/** The page content. It uses `div`: if the page already has a `main`, do not put another one inside it. */
function Content({ as: Element = 'div', padding = 'normal', className = '', ...props }: ContentProps) {
  return <Element {...props} className={`split-layout__content${padding === 'none' ? ' split-layout__content--flush' : ''} ${className}`.trim()} />
}

SplitPageLayout.Pane = Pane
SplitPageLayout.Content = Content
