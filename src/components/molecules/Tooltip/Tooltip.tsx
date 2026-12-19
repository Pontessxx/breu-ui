import {
  Children,
  cloneElement,
  isValidElement,
  useEffect,
  useId,
  useRef,
  useState,
  type FocusEvent,
  type MouseEvent,
  type ReactElement,
  type Ref,
} from 'react'
import { createPortal } from 'react-dom'
import { useAnchoredPosition, type OverlayAlign, type OverlaySide } from '../../../hooks/useAnchoredPosition.ts'
import './Tooltip.scss'

type Direction = 'n' | 'ne' | 'e' | 'se' | 's' | 'sw' | 'w' | 'nw'

/** The direction says where the tooltip appears relative to the element: `s` is below, `n` is above. */
const PLACEMENT: Record<Direction, { side: OverlaySide; align: OverlayAlign }> = {
  s: { side: 'outside-bottom', align: 'center' },
  se: { side: 'outside-bottom', align: 'start' },
  sw: { side: 'outside-bottom', align: 'end' },
  n: { side: 'outside-top', align: 'center' },
  ne: { side: 'outside-top', align: 'start' },
  nw: { side: 'outside-top', align: 'end' },
  e: { side: 'outside-right', align: 'center' },
  w: { side: 'outside-left', align: 'center' },
}

/** How long the pointer waits over the element before the tooltip appears. */
const DELAYS = { short: 50, medium: 400, long: 1200 } as const

// O tempo que o ponteiro tem para ir do elemento ao tooltip sem que ele suma.
const LEAVE_GRACE = 100

export type TooltipProps = {
  /** The text. Text only: structure does not reach screen readers. Short, preferably a word or two. */
  text: string
  /**
   * `description` (default) adds information to what the element already says, and is read after the name.
   * `label` gives the element its name: use it only on controls with no visible text, such as an icon button.
   */
  type?: 'label' | 'description'
  /** Where it appears relative to the element. Defaults to `s`, below and centered. It flips by itself if there is no room. */
  direction?: Direction
  /** The wait before appearing with the mouse: `short` 50ms (default), `medium` 400ms, `long` 1200ms. With the keyboard, it appears right away. */
  delay?: keyof typeof DELAYS
  /** The keyboard shortcut, shown in the tooltip: `'Control+K'`. A list shows several, with "or". */
  keybindingHint?: string | string[]
  /** The element. Only one, and interactive: a button or a link. */
  children: ReactElement<Record<string, unknown>>
}

const assign = <T,>(ref: Ref<T> | undefined, value: T | null) => {
  if (typeof ref === 'function') ref(value)
  else if (ref) (ref as { current: T | null }).current = value
}

const keys = (hint: string) => hint.split('+').map((key) => key.trim())

/**
 * Adds context to an interactive element. It appears on hover or on keyboard focus, stays
 * while the mouse is over the element or the tooltip (or focus is on the element), and closes with Esc without moving focus.
 *
 * The text is also in the DOM, hidden, and linked to the element through `aria-labelledby` (`label`) or `aria-describedby`
 * (`description`). Only for controls people can reach: never on a disabled element, nor on a `div` or `span`.
 */
export function Tooltip({ text, type = 'description', direction = 's', delay = 'short', keybindingHint, children }: TooltipProps) {
  const uid = useId()
  const textId = `${uid}-text`
  const child = Children.only(children)
  const triggerRef = useRef<HTMLElement | null>(null)
  const bubble = useRef<HTMLDivElement | null>(null)
  const [open, setOpen] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  const { side, align } = PLACEMENT[direction]
  const position = useAnchoredPosition(triggerRef, bubble, open, { side, align, anchorOffset: 0.375, alignmentOffset: 0 })

  const clear = () => window.clearTimeout(timer.current)
  const show = (wait: number) => {
    clear()
    timer.current = window.setTimeout(() => setOpen(true), wait)
  }
  const hide = (wait = 0) => {
    clear()
    timer.current = window.setTimeout(() => setOpen(false), wait)
  }

  useEffect(() => clear, [])

  // Esc fecha, e o foco continua onde está.
  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      clear()
      setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const own = child.props as {
    ref?: Ref<HTMLElement>
    onMouseEnter?: (event: MouseEvent<HTMLElement>) => void
    onMouseLeave?: (event: MouseEvent<HTMLElement>) => void
    onFocus?: (event: FocusEvent<HTMLElement>) => void
    onBlur?: (event: FocusEvent<HTMLElement>) => void
  }

  if (!isValidElement(child)) return null

  // As refs só são tocadas dentro da ref de callback, depois da renderização: o aviso do lint é falso positivo.
  // oxlint-disable-next-line react/refs
  const trigger = cloneElement(child, {
    // A ref do elemento continua valendo: o tooltip a repassa junto com a própria.
    ref: (node: HTMLElement | null) => {
      triggerRef.current = node
      assign(own.ref, node)
    },
    [type === 'label' ? 'aria-labelledby' : 'aria-describedby']: textId,
    onMouseEnter: (event: MouseEvent<HTMLElement>) => {
      own.onMouseEnter?.(event)
      show(DELAYS[delay])
    },
    onMouseLeave: (event: MouseEvent<HTMLElement>) => {
      own.onMouseLeave?.(event)
      hide(LEAVE_GRACE)
    },
    // Com o teclado, o foco mostra na hora. Um clique que leva o foco ao botão não conta: o mouse já cuida disso.
    onFocus: (event: FocusEvent<HTMLElement>) => {
      own.onFocus?.(event)
      if (event.currentTarget.matches(':focus-visible')) show(0)
    },
    onBlur: (event: FocusEvent<HTMLElement>) => {
      own.onBlur?.(event)
      hide()
    },
  })

  const hints = keybindingHint === undefined ? [] : Array.isArray(keybindingHint) ? keybindingHint : [keybindingHint]

  return (
    <>
      {trigger}
      {/* O texto que os leitores de tela leem: sempre no DOM, escondido. O balão abaixo é só visual. */}
      <span id={textId} className="tooltip__text">
        {text}
      </span>
      {open &&
        createPortal(
          <div
            ref={bubble}
            className="tooltip"
            role="tooltip"
            aria-hidden="true"
            data-overlay-layer=""
            // O ponteiro pode ir do elemento ao tooltip: ele continua aberto.
            onMouseEnter={clear}
            onMouseLeave={() => hide(LEAVE_GRACE)}
            style={{
              top: position?.top ?? 0,
              left: position?.left ?? 0,
              visibility: position ? 'visible' : 'hidden',
              // Numa âncora que rola com a página, a dica rola junto, por baixo do cabeçalho preso.
              ...(position && !position.pinned && { position: 'absolute', zIndex: 35 }),
            }}
          >
            {text}
            {hints.length > 0 && (
              <span className="tooltip__hint">
                {hints.map((hint, index) => (
                  <span key={hint}>
                    {index > 0 && <span className="tooltip__or"> or </span>}
                    <span className="tooltip__keys">
                      {keys(hint).map((key) => (
                        <kbd key={key}>{key}</kbd>
                      ))}
                    </span>
                  </span>
                ))}
              </span>
            )}
          </div>,
          document.body,
        )}
    </>
  )
}
