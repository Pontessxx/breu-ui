import { useEffect, useEffectEvent, useRef, type PointerEvent as ReactPointerEvent, type RefObject } from 'react'

/** As camadas abertas, da mais antiga à mais nova. Só a de cima responde a Esc e a cliques fora. */
const layers: symbol[] = []
const isTop = (layer: symbol) => layers[layers.length - 1] === layer

const TABBABLE =
  'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), summary, [contenteditable="true"], [tabindex]:not([tabindex="-1"])'

/** Os elementos que o Tab alcança dentro de `root`, na ordem do DOM. */
export function getTabbables(root: HTMLElement) {
  return [...root.querySelectorAll<HTMLElement>(TABBABLE)].filter(
    (element) => !element.closest('[inert]') && element.getClientRects().length > 0 && getComputedStyle(element).visibility !== 'hidden',
  )
}

// Quantas camadas modais travam a página. A primeira trava; a última destrava.
let locks = 0
let restoreScroll: (() => void) | null = null

function lockScroll() {
  if (locks++ > 0) return
  const body = document.body
  const previous = { overflow: body.style.overflow, paddingRight: body.style.paddingRight }
  // Sem a barra de rolagem, a página ganharia largura e daria um salto: o espaço dela é reposto.
  const scrollbar = window.innerWidth - document.documentElement.clientWidth
  body.style.overflow = 'hidden'
  if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`
  restoreScroll = () => {
    body.style.overflow = previous.overflow
    body.style.paddingRight = previous.paddingRight
  }
}

function unlockScroll() {
  if (--locks > 0) return
  restoreScroll?.()
  restoreScroll = null
}

export type OverlayBehavior = {
  /** Called when Esc is pressed, while this is the top layer. */
  onEscape?: () => void
  /** Called on a click outside, while this is the top layer. */
  onClickOutside?: () => void
  /** Elements where a click does not count as "outside": usually, the button that opens it. */
  ignoreClickRefs?: RefObject<HTMLElement | null>[]
  /** Who receives focus on open. Defaults to the first element Tab reaches. */
  initialFocusRef?: RefObject<HTMLElement | null>
  /** Who receives focus on close. Defaults to whatever had focus before opening. */
  returnFocusRef?: RefObject<HTMLElement | null>
  /** Does not return focus on close. The consumer takes care of it. */
  preventFocusOnClose?: boolean
  /** Tab and Shift+Tab cycle inside the element. */
  trapFocus?: boolean
  /** Modal: locks the page scroll and makes it inert (no focus, no clicks, hidden from screen readers). */
  modal?: boolean
}

/**
 * O comportamento de qualquer superfície que flutua: Esc, clique fora, foco que entra e volta, foco preso e página
 * travada. Vale enquanto o elemento de `ref` estiver montado.
 *
 * Devolve `onPointerDownCapture`, para pôr no elemento: um clique no que a camada desenha em outro lugar da página
 * (a lista de um seletor dentro dela) não conta como fora.
 */
export function useOverlayBehavior(ref: RefObject<HTMLElement | null>, behavior: OverlayBehavior) {
  const layer = useRef(Symbol('overlay-layer'))
  // O evento do React sobe pela árvore dos componentes, não pela do documento: passa por aqui mesmo quando o clique
  // foi numa lista desenhada no fim da página. Guardamos o evento, e o listener do documento, que vem depois, o reconhece.
  const pressedInside = useRef<Event | null>(null)
  const handleEscape = useEffectEvent(() => behavior.onEscape?.())
  const handleOutside = useEffectEvent(() => behavior.onClickOutside?.())
  const ignored = useEffectEvent(() => behavior.ignoreClickRefs ?? [])
  const focusTargets = useEffectEvent(() => ({
    initial: behavior.initialFocusRef,
    back: behavior.returnFocusRef,
    prevent: behavior.preventFocusOnClose ?? false,
  }))
  const { trapFocus = false, modal = false } = behavior

  // A fila de camadas.
  useEffect(() => {
    const id = layer.current
    layers.push(id)
    return () => {
      layers.splice(layers.indexOf(id), 1)
    }
  }, [])

  // Esc e clique fora, ouvidos no documento.
  useEffect(() => {
    const id = layer.current
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || event.defaultPrevented || !isTop(id)) return
      handleEscape()
    }
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node
      if (!isTop(id) || !target.isConnected) return
      if (pressedInside.current === event || ref.current?.contains(target)) return
      // Um clique num toast não conta como "fora".
      if (target instanceof Element && target.closest('[data-toast-region]')) return
      if (ignored().some((item) => item.current?.contains(target))) return
      handleOutside()
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [ref])

  // Modal: a página fica parada e inerte atrás.
  // Vem antes do foco de propósito: ao fechar, as limpezas rodam nesta ordem, e a página precisa deixar de ser
  // inerte antes de o foco voltar a ela, ou o navegador recusa o foco.
  useEffect(() => {
    const element = ref.current
    if (!modal || !element) return
    lockScroll()
    // O que já está na página, fora desta camada, fica inerte. Camadas abertas depois não são tocadas.
    const covered = [...document.body.children].filter(
      (child): child is HTMLElement => child instanceof HTMLElement && !child.contains(element) && !child.hasAttribute('inert') && child.tagName !== 'SCRIPT' && !child.hasAttribute('data-toast-region'),
    )
    covered.forEach((child) => child.setAttribute('inert', ''))
    return () => {
      covered.forEach((child) => child.removeAttribute('inert'))
      unlockScroll()
    }
  }, [ref, modal])

  // O foco entra ao abrir e volta ao fechar.
  useEffect(() => {
    const element = ref.current
    const before = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const { initial } = focusTargets()
    const target = initial?.current ?? (element ? getTabbables(element)[0] : null) ?? element
    target?.focus({ preventScroll: true })
    return () => {
      const { back, prevent } = focusTargets()
      if (prevent) return
      const destination = back?.current ?? before
      if (destination?.isConnected) destination.focus({ preventScroll: true })
    }
  }, [ref])

  // O foco gira dentro do elemento.
  useEffect(() => {
    const element = ref.current
    if (!trapFocus || !element) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return
      const items = getTabbables(element)
      if (items.length === 0) {
        event.preventDefault()
        element.focus()
        return
      }
      const first = items[0]
      const last = items[items.length - 1]
      const active = document.activeElement
      if (event.shiftKey && (active === first || active === element)) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && active === last) {
        event.preventDefault()
        first.focus()
      } else if (!element.contains(active)) {
        event.preventDefault()
        first.focus()
      }
    }
    // Um clique ou um script que leve o foco para fora traz o foco de volta.
    const onFocusIn = (event: FocusEvent) => {
      const target = event.target as Node
      if (!isTop(layer.current) || element.contains(target)) return
      if (target instanceof HTMLElement && target.closest('[data-overlay-layer]')) return
      ;(getTabbables(element)[0] ?? element).focus()
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('focusin', onFocusIn)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('focusin', onFocusIn)
    }
  }, [ref, trapFocus])

  return {
    onPointerDownCapture: (event: ReactPointerEvent) => {
      pressedInside.current = event.nativeEvent
    },
  }
}
