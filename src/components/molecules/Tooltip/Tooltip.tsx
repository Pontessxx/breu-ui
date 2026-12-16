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

/** A direção diz onde o tooltip aparece em relação ao elemento: `s` é abaixo, `n` é acima. */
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

/** Quanto tempo o ponteiro espera sobre o elemento antes do tooltip aparecer. */
const DELAYS = { short: 50, medium: 400, long: 1200 } as const

// O tempo que o ponteiro tem para ir do elemento ao tooltip sem que ele suma.
const LEAVE_GRACE = 100

export type TooltipProps = {
  /** O texto. Só texto: a estrutura não chega aos leitores de tela. Curto, de preferência uma palavra ou duas. */
  text: string
  /**
   * `description` (padrão) acrescenta uma informação ao que o elemento já diz, e é lida depois do nome.
   * `label` dá o nome ao elemento: use só em controles sem texto visível, como um botão de ícone.
   */
  type?: 'label' | 'description'
  /** Onde aparece em relação ao elemento. O padrão é `s`, abaixo e centralizado. Inverte sozinho se faltar espaço. */
  direction?: Direction
  /** A espera antes de aparecer com o mouse: `short` 50ms (padrão), `medium` 400ms, `long` 1200ms. Com o teclado, aparece na hora. */
  delay?: keyof typeof DELAYS
  /** O atalho do teclado, mostrado no tooltip: `'Control+K'`. Uma lista mostra vários, com "or". */
  keybindingHint?: string | string[]
  /** O elemento. Um só, interativo: um botão ou um link. */
  children: ReactElement<Record<string, unknown>>
}

const assign = <T,>(ref: Ref<T> | undefined, value: T | null) => {
  if (typeof ref === 'function') ref(value)
  else if (ref) (ref as { current: T | null }).current = value
}

const keys = (hint: string) => hint.split('+').map((key) => key.trim())

/**
 * Acrescenta contexto a um elemento interativo. Aparece com o mouse sobre ele ou com o foco do teclado, fica
 * enquanto o mouse estiver sobre o elemento ou o tooltip (ou o foco no elemento), e fecha com Esc sem tirar o foco.
 *
 * O texto também fica no DOM, escondido, e liga ao elemento por `aria-labelledby` (`label`) ou `aria-describedby`
 * (`description`). Só para controles que a pessoa alcança: nunca num elemento desativado, nem num `div` ou `span`.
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
